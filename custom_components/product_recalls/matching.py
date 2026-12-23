"""Which recalls concern the home: pure functions on names, brands and references."""

from __future__ import annotations

import re
import unicodedata
from collections.abc import Iterable
from dataclasses import dataclass

from .api import Recall

# Not a brand: what the register and some integrations write when there is none.
_NO_BRAND = {"", "sans marque", "sans", "inconnu", "inconnue", "unknown", "none", "n a", "na", "generic", "divers"}
# Words of a company's name that are not its brand.
_COMPANY = {
    "ag",
    "bv",
    "co",
    "communications",
    "corp",
    "corporation",
    "electronics",
    "france",
    "gmbh",
    "group",
    "inc",
    "international",
    "limited",
    "llc",
    "ltd",
    "sa",
    "sas",
    "technologies",
    "technology",
}


@dataclass(frozen=True, slots=True)
class Device:
    """A device of the home, as far as recalls go."""

    id: str
    name: str
    manufacturer: str
    models: tuple[str, ...]
    area: str | None = None

    @property
    def model(self) -> str:
        return next((model for model in self.models if model), "")


def words(text: str) -> list[str]:
    """Lower-case words, without accents."""
    plain = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode().lower()
    return re.findall(r"[a-z0-9]+", plain)


def brand_key(text: str) -> tuple[str, ...]:
    """The words that make a brand; empty when there is none."""
    found = words(text)
    if " ".join(found) in _NO_BRAND:
        return ()
    return tuple(word for word in found if word not in _COMPANY) or tuple(found)


def same_brand(one: tuple[str, ...], other: tuple[str, ...]) -> bool:
    """Whether a brand is the start of the other: "Philips" and "Philips Hue", not "One" and "OnePlus"."""
    if not one or not other:
        return False
    size = min(len(one), len(other))
    return one[:size] == other[:size]


def references(text: str) -> set[str]:
    """Every reference a text may hold: up to five words in a row, joined ("T200-B" and "T 200 B" are the same)."""
    found = words(text)
    return {"".join(found[i : i + n]) for n in range(1, 6) for i in range(len(found) - n + 1)}


def reference_key(model: str) -> str | None:
    """A model precise enough to be looked for: three characters with a digit."""
    key = "".join(words(model))
    return key if len(key) >= 3 and any(char.isdigit() for char in key) else None


def match(recalls: Iterable[Recall], devices: Iterable[Device]) -> list[tuple[Recall, list[Device], bool]]:
    """The recalls of the brands of the home, each with every device of that very model, else with one of the brand."""
    brands: dict[str, list[tuple[tuple[str, ...], Device]]] = {}
    for device in devices:
        if key := brand_key(device.manufacturer):
            brands.setdefault(key[0], []).append((key, device))
    found: list[tuple[Recall, list[Device], bool]] = []
    for recall in recalls:
        key = brand_key(recall.brand)
        owned = [device for other, device in brands.get(key[0], []) if same_brand(key, other)] if key else []
        if not owned:
            continue
        known = references(f"{recall.references} {recall.name}")
        exact = [device for device in owned if any(reference_key(model) in known for model in device.models)]
        found.append((recall, exact or owned[:1], bool(exact)))
    return found
