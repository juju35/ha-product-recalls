#!/usr/bin/env python3
"""Render the README captures of the Product Recalls cards (light and dark, PNG and GIF).

The card file is loaded in a bare page with a mock `hass` (neutral, made-up data) and the Home Assistant theme
variables, then captured with Playwright. Animations are frozen for the stills and stepped frame by frame for the
GIF, so a render is byte-identical from one run to the next.

    python scripts/screenshots.py            # Chromium from `playwright install chromium`
    CHROME_PATH=/usr/bin/google-chrome python scripts/screenshots.py
"""

from __future__ import annotations

import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from playwright.sync_api import Page, sync_playwright

ROOT = Path(__file__).resolve().parent.parent
CARD = ROOT / "custom_components" / "product_recalls" / "frontend" / "product-recalls-card.js"
OUT = ROOT / "screenshots"

THEMES = {
    "light": {
        "page": "#f2f2f2",
        "vars": {
            "--card-background-color": "#ffffff",
            "--primary-text-color": "#212121",
            "--secondary-text-color": "#5e5e5e",
            "--secondary-background-color": "#f3f3f3",
            "--divider-color": "rgba(0, 0, 0, 0.12)",
        },
    },
    "dark": {
        "page": "#111111",
        "vars": {
            "--card-background-color": "#1c1c1c",
            "--primary-text-color": "#e1e1e1",
            "--secondary-text-color": "#9b9b9b",
            "--secondary-background-color": "#282828",
            "--divider-color": "rgba(225, 225, 225, 0.12)",
        },
    },
}

NOW = "2026-12-23T11:00:00+00:00"


def recall(reference: str, name: str, brand: str, **more) -> dict:
    return {"reference": reference, "name": name, "brand": brand, "category": "", "risks": [], "actions": [], **more}


TOASTER = recall(
    "2026-12-0101",
    "Belmont T200 toaster",
    "Belmont",
    category="appareils électriques, outils",
    references="T200-B, T200-W",
    risks=["Fire", "Burns"],
    reason="The thermostat can stay stuck and set the bread on fire.",
    actions=["Stop using the product", "Bring the product back to the shop", "Contact the customer service"],
    compensation="Refund",
    end="2027-03-31",
    phone="0800000000",
    sold_from="2026-03-01",
    sold_to="2026-11-30",
    published="2026-12-21",
    url="https://example.org/recall",
    device={"name": "Toaster plug", "model": "T200-B", "area": "Kitchen"},
)
CHARGER = recall(
    "2026-12-0088",
    "Norvik 65 W USB charger",
    "Norvik",
    category="appareils électriques, outils",
    risks=["Electric shock"],
    actions=["Stop using the product"],
    published="2026-12-18",
    device={"name": "Desk charger", "model": "N45", "area": "Office"},
)
LAMP = recall(
    "2026-12-0110",
    "Little Moon night light",
    "Little Moon",
    category="bébés-enfants (hors alimentaire)",
    risks=["Choking"],
    published="2026-12-22",
)
SAUCE = recall(
    "2026-12-0107",
    "Golden Orchard apple sauce",
    "Golden Orchard",
    category="alimentation",
    risks=["Foreign body"],
    published="2026-12-21",
)


def hass_state(scene: str, dark: bool) -> dict:
    """A mock `hass` with the sensors of the integration."""
    clear = scene == "clear"
    sensors = {
        "recalled": ([] if clear else [TOASTER]),
        "to_check": ([] if clear else [CHARGER]),
        "followed": [LAMP, SAUCE],
    }
    states = {
        f"sensor.{key}": {"entity_id": f"sensor.{key}", "state": str(len(rows)), "attributes": {"recalls": rows}}
        for key, rows in sensors.items()
    }
    states["sensor.compared"] = {
        "entity_id": "sensor.compared",
        "state": "34",
        "attributes": {"updated": "2026-12-23T09:00:00+00:00"},
    }
    return {
        "language": "en",
        "locale": {"language": "en"},
        "config": {"time_zone": "UTC"},
        "themes": {"darkMode": dark},
        "devices": {},
        "entities": {
            entity: {"entity_id": entity, "platform": "product_recalls", "translation_key": entity.split(".")[1]}
            for entity in states
        },
        "states": states,
    }


CONFIGS: dict[str, dict] = {}
# name -> (card type, scene, width, actions)
SCENES = {
    "card": ("product-recalls-card", "recalled", 440, []),
    "sheet": ("product-recalls-card", "recalled", 440, ["[data-act=open]"]),
    "clear": ("product-recalls-card", "clear", 440, []),
    "narrow": ("product-recalls-card", "recalled", 300, []),
    "mini": ("product-recalls-mini-card", "recalled", 440, []),
    "mini-clear": ("product-recalls-mini-card", "clear", 440, []),
}
GIFS = {"scan": ("product-recalls-mini-card", "recalled", 440, [])}

FREEZE = """(t) => {
  const roots = [document];
  const walk = (node) => {
    if (!node.shadowRoot) return;
    roots.push(node.shadowRoot);
    node.shadowRoot.querySelectorAll('*').forEach(walk);
  };
  document.querySelectorAll('*').forEach(walk);
  for (const root of roots) for (const a of root.getAnimations()) { a.pause(); a.currentTime = t; }
}"""


def ha_elements() -> str:
    """Stand-ins for <ha-card> and <ha-icon>, with the icons the card names."""
    icons = json.loads((ROOT / "scripts" / "icons.json").read_text(encoding="utf-8"))
    return (
        f"const ICONS = {json.dumps(icons)};"
        """
customElements.define('ha-card', class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML =
      '<style>:host{display:block;background:var(--card-background-color);border-radius:12px;' +
      'border:1px solid var(--divider-color);color:var(--primary-text-color);overflow:hidden}</style><slot></slot>';
  }
});
customElements.define('ha-icon', class extends HTMLElement {
  static get observedAttributes() { return ["icon"]; }
  attributeChangedCallback() { if (this.isConnected) this.connectedCallback(); }
  connectedCallback() {
    const path = ICONS[this.getAttribute('icon').slice(4)] || '';
    this.attachShadow({ mode: 'open' }).innerHTML =
      '<style>:host{display:inline-flex}</style><svg viewBox="0 0 24 24" style="width:var(--mdc-icon-size,24px);' +
      'height:var(--mdc-icon-size,24px);fill:currentColor"><path d="' + path + '"/></svg>';
  }
});"""
    )


def page_html(theme: dict, width: int) -> str:
    scripts = f"<script>{ha_elements()}</script><script>{CARD.read_text(encoding='utf-8')}</script>"
    variables = "".join(f"{k}:{v};" for k, v in theme["vars"].items())
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>
html,body{{margin:0;background:{theme["page"]};font-family:Roboto,sans-serif}}
#frame{{display:inline-block;padding:16px;background:{theme["page"]};{variables}}}
#frame>*{{display:block;width:{width}px}}
</style></head><body><div id="frame"></div>{scripts}</body></html>"""


def mount(page: Page, kind: str, scene: str, width: int, dark: bool) -> None:
    theme = THEMES["dark" if dark else "light"]
    # A new document each time: the card's script declares names that cannot be declared twice.
    page.goto("about:blank")
    page.set_content(page_html(theme, width))
    page.evaluate(
        """([kind, hass, config]) => {
          const card = document.createElement(kind);
          card.setConfig(config);
          document.getElementById('frame').appendChild(card);
          card.hass = hass;
        }""",
        [kind, hass_state(scene, dark), CONFIGS.get(scene, {})],
    )
    page.wait_for_timeout(50)


def act(page: Page, selectors: list[str]) -> None:
    for selector in selectors:
        page.locator(f"#frame > * >> {selector}").first.click()
        page.wait_for_timeout(50)


def stills(page: Page) -> list[str]:
    written = []
    for name, (kind, scene, width, actions) in SCENES.items():
        for dark in (False, True):
            mount(page, kind, scene, width, dark)
            act(page, actions)
            page.evaluate(FREEZE, 0)
            file = OUT / f"{name}{'-dark' if dark else ''}.png"
            page.locator("#frame").screenshot(path=str(file), animations="disabled")
            written.append(file.name)
    return written


def gifs(page: Page) -> list[str]:
    written = []
    frames, period = 40, 4000  # one loop of the animation, in ms
    for name, (kind, scene, width, actions) in GIFS.items():
        for dark in (False, True):
            mount(page, kind, scene, width, dark)
            act(page, actions)
            with tempfile.TemporaryDirectory() as tmp:
                for i in range(frames):
                    page.evaluate(FREEZE, i * period / frames)
                    page.locator("#frame").screenshot(path=f"{tmp}/f{i:03d}.png")
                file = OUT / f"{name}{'-dark' if dark else ''}.gif"
                fps = frames * 1000 / period
                palette = f"{tmp}/palette.png"
                subprocess.run(
                    [
                        "ffmpeg",
                        "-loglevel",
                        "error",
                        "-y",
                        "-framerate",
                        str(fps),
                        "-i",
                        f"{tmp}/f%03d.png",
                        "-vf",
                        "palettegen=stats_mode=diff",
                        palette,
                    ],
                    check=True,
                )
                subprocess.run(
                    [
                        "ffmpeg",
                        "-loglevel",
                        "error",
                        "-y",
                        "-framerate",
                        str(fps),
                        "-i",
                        f"{tmp}/f%03d.png",
                        "-i",
                        palette,
                        "-lavfi",
                        "paletteuse=dither=none",
                        "-loop",
                        "0",
                        "-fflags",
                        "+bitexact",
                        str(file),
                    ],
                    check=True,
                )
            written.append(file.name)
    return written


def main() -> int:
    if not shutil.which("ffmpeg"):
        print("ffmpeg is required for the GIF captures", file=sys.stderr)
        return 1
    OUT.mkdir(exist_ok=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=os.environ.get("CHROME_PATH") or None,
            args=["--disable-partial-raster", "--font-render-hinting=none", "--disable-lcd-text"],
        )
        page = browser.new_page(device_scale_factor=2, timezone_id="Europe/Paris", locale="en-US")
        page.clock.set_fixed_time(NOW)
        written = stills(page) + gifs(page)
        browser.close()
    expected = set(written)
    for stale in OUT.iterdir():
        if stale.name not in expected:
            stale.unlink()
    print(json.dumps(sorted(written)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
