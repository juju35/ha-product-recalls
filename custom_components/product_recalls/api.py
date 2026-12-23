"""Client of RappelConso, the French register of product recalls (data.economie.gouv.fr, Opendatasoft API v2.1)."""

from __future__ import annotations

import asyncio
import json
import re
from dataclasses import dataclass, field
from datetime import date
from typing import Any

from aiohttp import ClientError, ClientSession, ClientTimeout

URL = "https://data.economie.gouv.fr/api/explore/v2.1/catalog/datasets/rappelconso-v2-gtin-espaces/exports/json"
TIMEOUT = ClientTimeout(total=120)
# What is read of a recall: a third of its fields.
FIELDS = (
    "numero_fiche",
    "libelle",
    "marque_produit",
    "modeles_ou_references",
    "categorie_produit",
    "sous_categorie_produit",
    "risques_encourus",
    "motif_rappel",
    "conduites_a_tenir_par_le_consommateur",
    "modalites_de_compensation",
    "date_de_fin_de_la_procedure_de_rappel",
    "numero_contact",
    "date_debut_commercialisation",
    "date_date_fin_commercialisation",
    "date_publication",
    "liens_vers_les_images",
    "lien_vers_la_fiche_rappel",
)
# Several values in one text.
_SEPARATORS = re.compile(r"\s*[|¤]\s*")


class ApiError(Exception):
    """The service could not be read."""


@dataclass(slots=True)
class Recall:
    """A recall, as published."""

    reference: str
    name: str
    brand: str
    references: str = ""
    category: str = ""
    risks: list[str] = field(default_factory=list)
    reason: str = ""
    actions: list[str] = field(default_factory=list)
    compensation: str = ""
    end: str | None = None
    phone: str = ""
    sold_from: str | None = None
    sold_to: str | None = None
    published: str | None = None
    image: str | None = None
    url: str | None = None


def _text(row: dict[str, Any], key: str) -> str:
    value = row.get(key)
    return " ".join(str(value).split()) if value is not None else ""


def _sentence(text: str) -> str:
    """The register writes in lower case."""
    return text[:1].upper() + text[1:]


def _list(row: dict[str, Any], key: str) -> list[str]:
    value = row.get(key)
    parts = value if isinstance(value, list) else _SEPARATORS.split(_text(row, key))
    return [_sentence(str(part).strip()) for part in parts if str(part).strip()]


def _day(row: dict[str, Any], key: str) -> str | None:
    """A day, written 2026-12-21, with or without a time, or 21/12/2026."""
    text = _text(row, key)
    if french := re.match(r"(\d{2})/(\d{2})/(\d{4})", text):
        text = "-".join(reversed(french.groups()))
    try:
        return date.fromisoformat(text[:10]).isoformat()
    except ValueError:
        return None


def _address(row: dict[str, Any], key: str) -> str | None:
    """The first web address of a field."""
    value = row.get(key)
    text = " ".join(map(str, value)) if isinstance(value, list) else str(value or "")
    found = re.search(r"https?://[^\s|¤]+", text)
    return found[0] if found else None


def parse(row: dict[str, Any]) -> Recall | None:
    """A row of the register; None without its number."""
    reference = _text(row, "numero_fiche")
    if not reference:
        return None
    brand = _text(row, "marque_produit").title()
    return Recall(
        reference=reference,
        name=_sentence(_text(row, "libelle") or _text(row, "sous_categorie_produit") or brand),
        brand=brand,
        references=", ".join(_list(row, "modeles_ou_references")),
        category=_text(row, "categorie_produit"),
        risks=_list(row, "risques_encourus"),
        reason=_sentence(_text(row, "motif_rappel")),
        actions=_list(row, "conduites_a_tenir_par_le_consommateur"),
        compensation=" / ".join(_list(row, "modalites_de_compensation")),
        end=_day(row, "date_de_fin_de_la_procedure_de_rappel"),
        phone=_text(row, "numero_contact"),
        sold_from=_day(row, "date_debut_commercialisation"),
        sold_to=_day(row, "date_date_fin_commercialisation"),
        published=_day(row, "date_publication"),
        image=_address(row, "liens_vers_les_images"),
        url=_address(row, "lien_vers_la_fiche_rappel"),
    )


class RecallsApi:
    """RappelConso, without an account."""

    def __init__(self, session: ClientSession) -> None:
        self._session = session

    async def _async_read(self, where: str) -> list[Recall]:
        params = {"select": ",".join(FIELDS), "where": where, "order_by": "date_publication desc"}
        try:
            async with self._session.get(URL, params=params, timeout=TIMEOUT) as response:
                if response.status != 200:
                    raise ApiError(f"HTTP {response.status}")
                raw = await response.read()
        except (ClientError, TimeoutError) as err:
            raise ApiError(type(err).__name__) from err
        # Some megabytes: read out of the event loop.
        return await asyncio.get_running_loop().run_in_executor(None, _rows, raw)

    async def async_products(self, since: date) -> list[Recall]:
        """Every recall since a day, food left out."""
        recalls = await self._async_read(
            f"date_publication >= date'{since.isoformat()}' and not (categorie_produit = \"alimentation\")"
        )
        return [recall for recall in recalls if "alimentation" not in recall.category.split()]

    async def async_brand(self, brand: str, since: date) -> list[Recall]:
        """The recalls of a brand since a day, food included."""
        words = re.sub(r"[^\w ]+", " ", brand).strip()
        if not words:
            return []
        return await self._async_read(
            f"date_publication >= date'{since.isoformat()}' and search(marque_produit, \"{words}\")"
        )


def _rows(raw: bytes) -> list[Recall]:
    try:
        rows = json.loads(raw)
    except ValueError as err:
        raise ApiError("unexpected answer") from err
    if not isinstance(rows, list):
        raise ApiError("unexpected answer")
    # A recall has one row per version: the latest one is kept.
    recalls: dict[str, Recall] = {}
    for row in rows:
        if isinstance(row, dict) and (recall := parse(row)):
            recalls.setdefault(recall.reference, recall)
    return list(recalls.values())
