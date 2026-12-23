"""The products of the home recalled in France, from the public register RappelConso, without any account."""

from __future__ import annotations

import voluptuous as vol
from homeassistant.const import Platform
from homeassistant.core import CoreState, HomeAssistant, ServiceCall
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.typing import ConfigType

from .const import DOMAIN
from .coordinator import RecallsConfigEntry, RecallsCoordinator
from .frontend import async_register_resource, async_remove_resource, async_setup_frontend

PLATFORMS: list[Platform] = [Platform.BINARY_SENSOR, Platform.SENSOR]
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)
SERVICE_SCHEMA = vol.Schema({vol.Required("reference"): cv.string})


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Serve the card, load it on every dashboard and register the actions."""
    await async_setup_frontend(hass)

    async def _mark(call: ServiceCall) -> None:
        for entry in hass.config_entries.async_loaded_entries(DOMAIN):
            await entry.runtime_data.async_handle(call.data["reference"], call.service == "handle")

    for service in ("handle", "restore"):
        hass.services.async_register(DOMAIN, service, _mark, SERVICE_SCHEMA)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: RecallsConfigEntry) -> bool:
    """Set up the integration."""
    if hass.state is CoreState.running:
        # async_setup runs once per start: when the entry was removed (which drops the card resource) and added again,
        # the resource has to come back without a restart.
        await async_register_resource(hass)
    coordinator = RecallsCoordinator(hass, entry)
    await coordinator.async_config_entry_first_refresh()
    entry.runtime_data = coordinator
    entry.async_on_unload(entry.add_update_listener(_options_updated))
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def _options_updated(hass: HomeAssistant, entry: RecallsConfigEntry) -> None:
    hass.config_entries.async_schedule_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: RecallsConfigEntry) -> bool:
    """Unload the integration."""
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)


async def async_remove_entry(hass: HomeAssistant, entry: RecallsConfigEntry) -> None:
    """Drop the card resource with the entry."""
    await async_remove_resource(hass)
