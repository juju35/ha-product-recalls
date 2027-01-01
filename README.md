# ha-product-recalls

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-product-recalls/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-product-recalls/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-product-recalls/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-product-recalls/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-product-recalls/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-product-recalls/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-product-recalls)](https://github.com/juju35/ha-product-recalls/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-product-recalls/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-product-recalls/main/custom_components/product_recalls/brand/icon.png" alt="Product Recalls" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-product-recalls">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

Home Assistant integration that tells you when **a product you own is recalled** in France: the brand and the model of your devices are compared, every half day, with the public register RappelConso. With a **Lovelace card** that says what the risk is, what to do and until when you can be refunded.

The comparison is made **inside Home Assistant**: the list of your devices is never sent anywhere.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-product-recalls&category=integration)

| Card | Type | What it shows |
|---|---|---|
| [Product Recalls](#product-recalls) | `custom:product-recalls-card` | The recalled products of the home first, with what to do; then the recalls of a brand you own, and those of the brands you follow. A tap opens the sheet of a recall. |
| [Product Recalls mini](#product-recalls-mini) | `custom:product-recalls-mini-card` | The state on one banner and the most serious recall under it, with a zoom to the full card. |

| Card | Mini card |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-product-recalls/main/screenshots/card.png" alt="A recalled toaster, a brand to check and two followed brands" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-product-recalls/main/screenshots/mini.png" alt="Mini card" width="400"> |

## Features

- **Exact model**: a device whose brand and whole reference are in a recall turns the **Recalled product at home** sensor on
- **To check**: the latest recalls of a brand you own, when the model is another one or is not known
- **Brands to follow**, for what has no device in Home Assistant: food, toys, tools, cosmetics
- New devices are compared as soon as they are added
- Set up from the interface, 22 languages, no account and no key

### Product Recalls

- The recalled products of the home first, then the recalls to check, then those of the brands you follow
- A tap opens the sheet of a recall: the risk, **what to do** step by step (stop using it, bring it back, how and until when you are refunded), the official sheet and the phone number
- **Handled**: a recall dealt with goes away, on every dashboard, and stays away
- Illustrated header, by day or by night with a dark theme; `prefers-reduced-motion` honoured

### Product Recalls mini

- The state of the home on the banner, and the most serious recall under it
- A button opens the full card

## Prerequisites

- Home Assistant 2025.8 or later
- Internet access to `data.economie.gouv.fr`
- The recalls are those published **in France**, in French

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-product-recalls&category=integration)

Then click **Install** and restart Home Assistant.

Or manually:

1. Open **Settings → Marketplace → Add from link** (top right; this needs a GitHub account connected)
2. Add `https://github.com/juju35/ha-product-recalls` — Type: **Integration**
3. Open **Product Recalls** and click **Install**
4. Restart Home Assistant

### Manual

1. Download `product_recalls.zip` from the [latest release](https://github.com/juju35/ha-product-recalls/releases/latest)
2. Extract it to `/config/custom_components/product_recalls/`
3. Restart Home Assistant and add the **Product Recalls** integration
<!-- ha-marketplace:exclude-end -->

## Configuration

[![Add integration](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=product_recalls)

**Settings → Devices & services → Add integration → Product Recalls**. Both choices can be changed later with **Configure**.

| Option | Default | Description |
|---|---|---|
| Brands to follow | — | Brands without a device in Home Assistant. Food is searched for these brands only |
| Recalls of the last months | 24 | How far back the recalls are compared with your devices (1 to 60) |

### Entities

| Entity | State | Attributes |
|---|---|---|
| Recalled product at home | on / off (`safety`) | |
| Recalled products | how many | `recalls` |
| Recalls to check | how many | `recalls`: at most 5 per brand, over a year |
| Recalls of followed brands | how many | `recalls`: at most 20, over a year |
| Devices compared | how many | `updated` |

Each recall has its `reference`, `name`, `brand`, `references`, `risks`, `reason`, `actions`, `compensation`, `end`, `phone`, `published`, `url`, and the `devices` it was found with. These lists are for the card and are not recorded in the database.

### Actions

| Action | Description |
|---|---|
| `product_recalls.handle` | Hides a recall, by its `reference` (the **Handled** button of the card) |
| `product_recalls.restore` | Shows it again |

### Automation

```yaml
triggers:
  - trigger: state
    entity_id: binary_sensor.product_recalls_recalled_product_at_home
    to: "on"
actions:
  - variables:
      recall: "{{ state_attr('sensor.product_recalls_recalled_products', 'recalls')[0] }}"
  - action: notify.notify
    data:
      title: "Recalled: {{ recall.name }}"
      message: "{{ recall.risks | join(', ') }}. {{ recall.actions | join('. ') }}"
```

### Card

The integration serves the card and adds it to **Settings → Dashboards → Resources** (`/product_recalls/product-recalls-card.js`); with dashboard resources in YAML mode it is loaded on every page instead. There is nothing to copy to `/local/community/`.

#### Card types

| Card | Type |
|---|---|
| Product Recalls | `custom:product-recalls-card` |
| Product Recalls mini | `custom:product-recalls-mini-card` |

#### Visual editor

Edit a dashboard, click **Add card** and search for **Product Recalls**. Every option is there, for both cards.

#### Minimal

```yaml
type: custom:product-recalls-card
```

```yaml
type: custom:product-recalls-mini-card
```

#### Options reference

| Option | Card | Type | Default | Description |
|---|---|---|---|---|
| `show_followed` | both | boolean | `true` | The recalls of the brands you follow |
| `title` | both | string | `Product Recalls`, translated | Title of the header |
| `illustration_theme` | both | string | `auto` | `auto` (night with a dark theme), `day` or `night` |
| `animations` | both | boolean | `true` | The animations and the transitions: `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |

"Both": the mini card uses the option in its opened view, and its visual editor offers it too.

### Diagnostics

To report a problem, download the diagnostics from **Settings → Devices & services → Product Recalls → ⋮ → Download diagnostics** and attach them to the issue (they are cleared of what is private).

## Screenshots

A recalled toaster, a brand to check and two followed brands:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-product-recalls/main/screenshots/card.png" alt="A recalled toaster, a brand to check and two followed brands" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-product-recalls/main/screenshots/card-dark.png" alt="A recalled toaster, a brand to check and two followed brands, dark" width="400"> |

The sheet of a recall:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-product-recalls/main/screenshots/sheet.png" alt="The sheet of a recall" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-product-recalls/main/screenshots/sheet-dark.png" alt="The sheet of a recall, dark" width="400"> |

Nothing recalled:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-product-recalls/main/screenshots/clear.png" alt="Nothing recalled" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-product-recalls/main/screenshots/clear-dark.png" alt="Nothing recalled, dark" width="400"> |

On a narrow column:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-product-recalls/main/screenshots/narrow.png" alt="On a narrow column" width="280"> | <img src="https://raw.githubusercontent.com/juju35/ha-product-recalls/main/screenshots/narrow-dark.png" alt="On a narrow column, dark" width="280"> |

### Mini card

Mini card:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-product-recalls/main/screenshots/mini.png" alt="Mini card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-product-recalls/main/screenshots/mini-dark.png" alt="Mini card, dark" width="400"> |

Mini card, nothing recalled:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-product-recalls/main/screenshots/mini-clear.png" alt="Mini card, nothing recalled" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-product-recalls/main/screenshots/mini-clear-dark.png" alt="Mini card, nothing recalled, dark" width="400"> |

### Animations

The scanner of the header, while a product is recalled:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-product-recalls/main/screenshots/scan.gif" alt="The scanner of the header, while a product is recalled" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-product-recalls/main/screenshots/scan-dark.gif" alt="The scanner of the header, while a product is recalled, dark" width="400"> |

With `prefers-reduced-motion`, everything stays still.

## How it works

- The register is read twice a day in one request, food left out; it is then compared here with the devices that have a manufacturer. The brands to follow are the only thing sent, as search terms
- **Brands** are compared by their first words, without accents or company names: « Xiaomi Communications Co., Ltd. » and « Xiaomi » are the same, « One » and « OnePlus » are not
- **Models** have to match as a whole: « T200-B » is found in « T 200 B », « T200 » is not found in « T2000 ». A model without a digit, or shorter than three characters, is too vague: its recalls are only « to check »
- Many devices report the chip or the module inside instead of the product: **no recall found does not mean that none exists**. When in doubt, look at [the register](https://rappel.conso.gouv.fr/)
- Data: [RappelConso](https://rappel.conso.gouv.fr/), published on data.economie.gouv.fr under the French Open Licence (Etalab). This project is not affiliated with it. The brands and products of the screenshots are fictional.

To debug:

```yaml
logger:
  logs:
    custom_components.product_recalls: debug
```

## Development

```bash
pip install -r requirements_test.txt && pytest
node --test test/*.test.mjs
python scripts/screenshots.py   # README captures (Playwright + ffmpeg)
```

The card is one classic script, `custom_components/product_recalls/frontend/product-recalls-card.js`, without a build. The screenshots are rendered by the **Screenshots** workflow on each pull request and committed to its branch by the screenshots bot.

### Releasing

1. Bump the version in `custom_components/product_recalls/manifest.json`, `const.py` and `PRODUCT_RECALLS_CARD_VERSION` in the card
2. Add a `## <version>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-product-recalls/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`): it creates the tag and the GitHub release with the changelog sections as notes

## Translations

The integration and the card follow the language of Home Assistant. Currently supported:

| Language | Code |
|---|---|
| Français | `fr` |
| English | `en` |
| Deutsch | `de` |
| Español | `es` |
| Српски | `sr` |
| Srpski (latinica) | `sr-Latn` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português | `pt` |
| Português (Brasil) | `pt-BR` |
| Polski | `pl` |
| Română | `ro` |
| Dansk | `da` |
| Svenska | `sv` |
| Български | `bg` |
| Русский | `ru` |
| Українська | `uk` |
| Magyar | `hu` |
| Slovenčina | `sk` |
| Čeština | `cs` |
| Slovenščina | `sl` |
| Latviešu | `lv` |
| Ελληνικά | `el` |

Contributions for additional languages are welcome!

## License

[MIT](https://github.com/juju35/ha-product-recalls/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
