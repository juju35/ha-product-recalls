"""Constants for the Product Recalls integration."""

from __future__ import annotations

from datetime import timedelta
from typing import Final

DOMAIN: Final = "product_recalls"
VERSION: Final = "1.0.0"

# The Lovelace card served by the integration.
CARD_URL: Final = f"/{DOMAIN}/product-recalls-card.js"
CARD_FILE: Final = "product-recalls-card.js"

CONF_BRANDS: Final = "brands"
CONF_MONTHS: Final = "months"
DEFAULT_MONTHS: Final = 24

UPDATE_INTERVAL: Final = timedelta(hours=12)
# After a failure, the service is asked again sooner.
RETRY_INTERVAL: Final = timedelta(minutes=30)

# Recalls of a brand of the home whose model does not match: only the latest ones, for the last year.
CHECK_DAYS: Final = 365
CHECK_PER_BRAND: Final = 5
# Recalls of the brands followed: this many at most, over the same time.
FOLLOWED_MAX: Final = 20

EXACT: Final = "recalled"
CHECK: Final = "to_check"
FOLLOWED: Final = "followed"
