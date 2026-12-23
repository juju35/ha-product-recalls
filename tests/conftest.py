"""Fixtures: rows of the register, shaped like the real ones."""

from __future__ import annotations

from typing import Any

import pytest
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from custom_components.product_recalls import api
from custom_components.product_recalls.const import DOMAIN


def row(reference: str, brand: str, models: str = "", **more: Any) -> dict[str, Any]:
    return {
        "numero_fiche": reference,
        "libelle": "grille-pain t200",
        "marque_produit": brand,
        "modeles_ou_references": models,
        "categorie_produit": "appareils électriques, outils",
        "sous_categorie_produit": "appareils ménagers",
        "risques_encourus": "incendie|brûlures",
        "motif_rappel": "le thermostat peut rester bloqué",
        "conduites_a_tenir_par_le_consommateur": "ne plus utiliser le produit¤rapporter le produit au point de vente",
        "modalites_de_compensation": "remboursement",
        "date_de_fin_de_la_procedure_de_rappel": "2027-03-31",
        "numero_contact": "0800000000",
        "date_debut_commercialisation": "2026-03-01",
        "date_date_fin_commercialisation": "30/11/2026",
        "date_publication": dt_util.utcnow().isoformat(),
        "liens_vers_les_images": "https://example.org/a.jpg https://example.org/b.jpg",
        "lien_vers_la_fiche_rappel": "https://example.org/fiche",
        **more,
    }


ROWS = [
    row("R1", "belmont", "t200-b et t200-w"),
    row("R2", "norvik", "chargeur 65 w", libelle="chargeur usb"),
    row("R3", "autre marque", "t200-b"),
]


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(enable_custom_integrations):
    """Load custom_components/ in every test."""
    yield


@pytest.fixture
def service(aioclient_mock: AiohttpClientMocker) -> AiohttpClientMocker:
    aioclient_mock.get(api.URL, json=ROWS)
    return aioclient_mock


@pytest.fixture
def entry() -> MockConfigEntry:
    return MockConfigEntry(domain=DOMAIN, title="Product Recalls", data={"brands": [], "months": 24})
