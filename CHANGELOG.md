# Changelog

## 1.1.0 - 2027-01-01

### Features
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.
- The card shows faster the first time after an update, away from home above all: Home Assistant now sends the files of the integration compressed, 20 KB instead of 70 KB

## 1.0.2 - 2026-12-27

### Fixes
- When a value changes, the card is updated in place instead of being written again: hover, focus, scroll and animations are kept.

## 1.0.1 - 2026-12-26

### Fixes
- The dashboard no longer jumps back up when the card is drawn again.
- The keyboard focus stays on its button when the card is drawn again.

## 1.0.0 - 2026-12-23

### Features
- **Recalled products among your devices**: the brand and the model are compared inside Home Assistant with the French register RappelConso.
- **Recalls to check** for the brands you own, and **brands to follow**, food included.
- Actions to mark a recall as handled, or to show it again.
- **Product Recalls Card** (`custom:product-recalls-card`): the risk, what to do step by step, the refund, the official sheet and the phone number.
- **Product Recalls Mini Card** (`custom:product-recalls-mini-card`), with a zoom to the full card.
- Illustrated header with a recall scanner, night with a dark theme, 22 languages.
