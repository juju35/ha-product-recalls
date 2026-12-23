# Product Recalls Integration — Agent Context

## Purpose
Compares the devices of the home with the products recalled in France, and ships its own Lovelace cards.

## Architecture

```
custom_components/product_recalls/
├── __init__.py       # The products of the home recalled in France, from the public register RappelConso, without any account
├── api.py            # Client of RappelConso, the French register of product recalls (data.economie.gouv.fr, Opendatasoft API v2.1)
├── binary_sensor.py  # Binary sensor: a product of the home is recalled
├── config_flow.py    # Config flow and options: the brands to follow, and how far back to look
├── const.py          # Constants for the Product Recalls integration
├── coordinator.py    # Data update coordinator: the recalls published, compared with the devices of the home
├── diagnostics.py    # Diagnostics: the settings and what was found; the names given to the devices and areas stay out
├── entity.py         # Base entity: one service device
├── frontend.py       # Serve the Product Recalls card and load it on every dashboard
├── matching.py       # Which recalls concern the home: pure functions on names, brands and references
├── sensor.py         # Sensors: how many recalls concern the home, with their details as attributes
├── icons.json / strings.json / translations/*.json / brand/
└── frontend/product-recalls-card.js   # Vanilla JS cards, one classic script, no build
```

## Rules
- The devices of the home are never sent, logged or put in the diagnostics.
- A recall is known by its `reference`; the handled ones are kept in `.storage/product_recalls`.
- The texts of the register go to the card escaped, its addresses only when they are web addresses.
- The card finds the entities by `translation_key` in the entity registry: a renamed key breaks it.
- The data and its traps are in « Data sources » of the repository's `CLAUDE.md`.

## Release
The version is in `manifest.json`, `const.py` and the card; see `CLAUDE.md`.
