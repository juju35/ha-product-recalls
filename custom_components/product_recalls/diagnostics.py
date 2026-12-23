"""Diagnostics: the settings and what was found; the names given to the devices and areas stay out."""

from __future__ import annotations

from dataclasses import asdict
from typing import Any

from homeassistant.components.diagnostics import async_redact_data
from homeassistant.core import HomeAssistant

from .coordinator import RecallsConfigEntry

TO_REDACT = {"devices"}


async def async_get_config_entry_diagnostics(hass: HomeAssistant, entry: RecallsConfigEntry) -> dict[str, Any]:
    """Return diagnostics for a config entry."""
    coordinator = entry.runtime_data
    return {
        "brands": coordinator.brands,
        "months": coordinator.months,
        "last_update_success": coordinator.last_update_success,
        "data": async_redact_data(asdict(coordinator.data), TO_REDACT),
    }
