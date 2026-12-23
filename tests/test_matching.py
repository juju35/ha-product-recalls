"""Brands and references: what matches, and above all what does not."""

from __future__ import annotations

import pytest

from custom_components.product_recalls.api import Recall, parse
from custom_components.product_recalls.matching import Device, brand_key, match, reference_key, references, same_brand

from .conftest import row


@pytest.mark.parametrize(
    ("one", "other", "same"),
    [
        ("Philips", "philips hue", True),
        ("Xiaomi Communications Co., Ltd.", "xiaomi", True),
        ("Électrolux", "ELECTROLUX", True),
        ("One", "OnePlus", False),
        ("Hue", "Philips Hue", False),
        ("Sans marque", "sans marque", False),
        ("", "", False),
    ],
)
def test_brands(one: str, other: str, same: bool) -> None:
    assert same_brand(brand_key(one), brand_key(other)) is same


def test_references() -> None:
    assert reference_key("T200-B") == "t200b"
    assert reference_key("T200-B") in references("modèles t 200 b et t200-w")
    # Whole references only, and precise ones.
    assert reference_key("T200") not in references("t2000 et at200")
    assert reference_key("Pro") is None
    assert reference_key("X1") is None


def test_match() -> None:
    recalls = [Recall("R1", "Toaster", "Belmont", "T200-B"), Recall("R2", "Kettle", "Belmont", "K10-X")]
    toaster = Device("1", "Toaster", "BELMONT SAS", ("", "T200-B"))
    other = Device("2", "Plug", "Norvik", ("T200-B",))
    twin = Device("3", "Toaster of the office", "Belmont", ("T200-B",))
    found = [(r.reference, [d.id for d in owned], exact) for r, owned, exact in match(recalls, [other, toaster, twin])]
    # Every device of the recalled model; a single one when only the brand matches.
    assert found == [("R1", ["1", "3"], True), ("R2", ["1"], False)]


def test_parse() -> None:
    recall = parse(row("R1", "belmont", "t200-b¤t200-w"))
    assert recall
    assert (recall.name, recall.brand, recall.references) == ("Grille-pain t200", "Belmont", "T200-b, T200-w")
    assert recall.risks == ["Incendie", "Brûlures"]
    assert recall.actions == ["Ne plus utiliser le produit", "Rapporter le produit au point de vente"]
    assert (recall.sold_to, recall.end) == ("2026-11-30", "2027-03-31")
    assert recall.image == "https://example.org/a.jpg"


def test_parse_what_is_missing() -> None:
    assert parse({}) is None
    recall = parse({"numero_fiche": "R9", "risques_encourus": ["chutes"], "date_publication": "soon"})
    assert recall and (recall.name, recall.risks, recall.published, recall.url) == ("", ["Chutes"], None, None)
