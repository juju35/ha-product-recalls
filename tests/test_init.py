"""The integration: its lists, the actions, a device added later, the failures."""

from __future__ import annotations

from datetime import timedelta

from homeassistant.config_entries import SOURCE_USER, ConfigEntryState
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.helpers import device_registry as dr
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_fire_time_changed

from custom_components.product_recalls import api
from custom_components.product_recalls.const import DOMAIN
from custom_components.product_recalls.diagnostics import async_get_config_entry_diagnostics

from .conftest import ROWS, row


def _device(hass: HomeAssistant, manufacturer: str, model: str, name: str = "Thing") -> None:
    home = MockConfigEntry(domain="test")
    home.add_to_hass(hass)
    dr.async_get(hass).async_get_or_create(
        config_entry_id=home.entry_id, identifiers={("test", name)}, manufacturer=manufacturer, model=model, name=name
    )


async def _setup(hass: HomeAssistant, entry: MockConfigEntry) -> None:
    entry.add_to_hass(hass)
    await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()


def _state(hass: HomeAssistant, key: str) -> str:
    return hass.states.get(f"sensor.product_recalls_{key}").state


def _references(hass: HomeAssistant, key: str) -> list[str]:
    recalls = hass.states.get(f"sensor.product_recalls_{key}").attributes["recalls"]
    return [recall["reference"] for recall in recalls]


async def test_lists(hass: HomeAssistant, service, entry) -> None:
    _device(hass, "Belmont", "T200-B", "Toaster")
    _device(hass, "Norvik", "N45", "Charger")
    await _setup(hass, entry)
    assert _references(hass, "recalled_products") == ["R1"]
    assert _references(hass, "recalls_to_check") == ["R2"]
    assert _state(hass, "devices_compared") == "2"
    assert hass.states.get("binary_sensor.product_recalls_recalled_product_at_home").state == "on"
    # The devices of the home are never sent: the only request asks for everything but food.
    assert len(service.mock_calls) == 1
    assert "belmont" not in str(service.mock_calls[0][1]).lower()


async def test_handled_and_back(hass: HomeAssistant, service, entry, hass_storage) -> None:
    _device(hass, "Belmont", "T200-B")
    await _setup(hass, entry)
    await hass.services.async_call(DOMAIN, "handle", {"reference": "R1"}, blocking=True)
    assert _state(hass, "recalled_products") == "0"
    assert hass_storage[DOMAIN]["data"] == {"handled": ["R1"]}
    # Kept over a restart of the integration.
    await hass.config_entries.async_reload(entry.entry_id)
    assert _state(hass, "recalled_products") == "0"
    await hass.services.async_call(DOMAIN, "restore", {"reference": "R1"}, blocking=True)
    assert _state(hass, "recalled_products") == "1"


async def test_a_device_added_later(hass: HomeAssistant, service, entry) -> None:
    await _setup(hass, entry)
    assert _state(hass, "recalled_products") == "0"
    _device(hass, "Belmont", "T200-B")
    await hass.async_block_till_done()
    async_fire_time_changed(hass, dt_util.utcnow() + timedelta(seconds=15))
    await hass.async_block_till_done()
    assert _state(hass, "recalled_products") == "1"
    assert len(service.mock_calls) == 1


async def test_followed_brands(hass: HomeAssistant, aioclient_mock) -> None:
    old = (dt_util.utcnow() - timedelta(days=500)).isoformat()
    aioclient_mock.get(api.URL, json=[row("F1", "petit lune"), row("F2", "petit lune", date_publication=old)])
    entry = MockConfigEntry(domain=DOMAIN, data={"brands": ['Petit "Lune"', " "], "months": 24})
    await _setup(hass, entry)
    assert _references(hass, "recalls_of_followed_brands") == ["F1"]
    asked = aioclient_mock.mock_calls[1][1].query["where"]
    assert 'search(marque_produit, "Petit  Lune")' in asked


async def test_failure_then_back(hass: HomeAssistant, aioclient_mock, entry) -> None:
    aioclient_mock.get(api.URL, status=503)
    await _setup(hass, entry)
    assert entry.state is ConfigEntryState.SETUP_RETRY
    aioclient_mock.clear_requests()
    aioclient_mock.get(api.URL, json=ROWS)
    await hass.config_entries.async_reload(entry.entry_id)
    coordinator = entry.runtime_data
    aioclient_mock.clear_requests()
    aioclient_mock.get(api.URL, text="<html>maintenance</html>")
    await coordinator.async_refresh()
    assert not coordinator.last_update_success
    assert coordinator.update_interval == timedelta(minutes=30)


async def test_config_and_options(hass: HomeAssistant, service) -> None:
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    result = await hass.config_entries.flow.async_configure(result["flow_id"], {"brands": ["Lego"], "months": 12})
    assert result["type"] is FlowResultType.CREATE_ENTRY
    await hass.async_block_till_done()
    entry = result["result"]
    result = await hass.config_entries.options.async_init(entry.entry_id)
    await hass.config_entries.options.async_configure(result["flow_id"], {"brands": [], "months": 6})
    await hass.async_block_till_done()
    assert entry.runtime_data.brands == []
    assert entry.runtime_data.months == 6


async def test_diagnostics_without_names(hass: HomeAssistant, service, entry) -> None:
    _device(hass, "Belmont", "T200-B", "Secret toaster")
    await _setup(hass, entry)
    assert "Secret" not in str(await async_get_config_entry_diagnostics(hass, entry))
