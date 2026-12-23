"""Data update coordinator: the recalls published, compared with the devices of the home."""

from __future__ import annotations

import logging
from dataclasses import asdict, dataclass, field
from datetime import datetime, timedelta
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.debounce import Debouncer
from homeassistant.helpers.storage import Store
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed
from homeassistant.util import dt as dt_util

from .api import ApiError, Recall, RecallsApi
from .const import (
    CHECK,
    CHECK_DAYS,
    CHECK_PER_BRAND,
    CONF_BRANDS,
    CONF_MONTHS,
    DEFAULT_MONTHS,
    DOMAIN,
    EXACT,
    FOLLOWED,
    FOLLOWED_MAX,
    RETRY_INTERVAL,
    UPDATE_INTERVAL,
)
from .matching import Device, match

_LOGGER = logging.getLogger(__name__)

type RecallsConfigEntry = ConfigEntry[RecallsCoordinator]


@dataclass
class RecallsData:
    """The recalls that concern the home, by list, and what was compared."""

    recalled: list[dict[str, Any]] = field(default_factory=list)
    to_check: list[dict[str, Any]] = field(default_factory=list)
    followed: list[dict[str, Any]] = field(default_factory=list)
    compared: int = 0
    updated: datetime | None = None


class RecallsCoordinator(DataUpdateCoordinator[RecallsData]):
    """Reads the register twice a day, and compares again when a device comes or changes."""

    config_entry: RecallsConfigEntry

    def __init__(self, hass: HomeAssistant, entry: RecallsConfigEntry) -> None:
        super().__init__(hass, _LOGGER, config_entry=entry, name=DOMAIN, update_interval=UPDATE_INTERVAL)
        self.api = RecallsApi(async_get_clientsession(hass))
        settings = {**entry.data, **entry.options}
        self.brands: list[str] = [brand for brand in settings.get(CONF_BRANDS, []) if brand.strip()]
        self.months = int(settings.get(CONF_MONTHS, DEFAULT_MONTHS))
        self._store: Store[dict[str, list[str]]] = Store(hass, 1, DOMAIN)
        self._handled: list[str] = []
        self._products: list[Recall] = []
        self._followed: list[Recall] = []
        self._read_at: datetime | None = None
        # Many devices can come at once: they are compared together.
        self._compare = Debouncer(hass, _LOGGER, cooldown=10, immediate=False, function=self._async_compare)

    async def _async_setup(self) -> None:
        self._handled = (await self._store.async_load() or {}).get("handled", [])
        self.config_entry.async_on_unload(
            self.hass.bus.async_listen(dr.EVENT_DEVICE_REGISTRY_UPDATED, self._device_changed)
        )
        self.config_entry.async_on_unload(self._compare.async_shutdown)

    @callback
    def _device_changed(self, event: Event[dr.EventDeviceRegistryUpdatedData]) -> None:
        changes = event.data.get("changes") or {}
        named = {"name", "name_by_user", "manufacturer", "model", "model_id", "area_id", "disabled_by"}
        if event.data["action"] != "update" or named & set(changes):
            self._compare.async_schedule_call()

    async def _async_compare(self) -> None:
        if self._read_at:
            self.async_update_listeners_with(self._result())

    @callback
    def async_update_listeners_with(self, data: RecallsData) -> None:
        """Shows other lists without putting off the next reading."""
        self.data = data
        self.async_update_listeners()

    def devices(self) -> list[Device]:
        """The devices of the home with a brand."""
        areas = ar.async_get(self.hass)
        found = []
        for device in dr.async_get(self.hass).devices.values():
            if device.disabled_by or device.entry_type or not device.manufacturer:
                continue
            area = areas.async_get_area(device.area_id) if device.area_id else None
            found.append(
                Device(
                    id=device.id,
                    name=device.name_by_user or device.name or "",
                    manufacturer=device.manufacturer,
                    models=(device.model_id or "", device.model or ""),
                    area=area.name if area else None,
                )
            )
        return found

    async def _async_update_data(self) -> RecallsData:
        since = dt_util.now().date() - timedelta(days=round(self.months * 30.5))
        try:
            products = await self.api.async_products(since)
            followed: dict[str, Recall] = {}
            for brand in self.brands:
                followed |= {recall.reference: recall for recall in await self.api.async_brand(brand, since)}
        except ApiError as err:
            self.update_interval = RETRY_INTERVAL
            raise UpdateFailed(f"RappelConso could not be read: {err}") from err
        self.update_interval = UPDATE_INTERVAL
        self._products, self._followed = products, list(followed.values())
        self._read_at = dt_util.utcnow()
        return self._result()

    def _result(self) -> RecallsData:
        devices = self.devices()
        recent = (dt_util.now().date() - timedelta(days=CHECK_DAYS)).isoformat()
        data = RecallsData(compared=len(devices), updated=self._read_at)
        handled, shown = set(self._handled), set()
        per_brand: dict[str, int] = {}

        def row(recall: Recall, found: list[Device] | None = None) -> dict[str, Any]:
            shown.add(recall.reference)
            out: dict[str, Any] = asdict(recall)
            if found:
                out["devices"] = [
                    {"id": device.id, "name": device.name, "model": device.model, "area": device.area}
                    for device in found
                ]
            return out

        newest = sorted(self._products, key=lambda recall: recall.published or "", reverse=True)
        for recall, found, exact in match(newest, devices):
            if recall.reference in handled:
                continue
            if exact:
                data.recalled.append(row(recall, found))
            elif (recall.published or "") >= recent and per_brand.get(recall.brand, 0) < CHECK_PER_BRAND:
                per_brand[recall.brand] = per_brand.get(recall.brand, 0) + 1
                data.to_check.append(row(recall, found))
        for recall in sorted(self._followed, key=lambda recall: recall.published or "", reverse=True):
            if len(data.followed) >= FOLLOWED_MAX:
                break
            if recall.reference not in handled | shown and (recall.published or "") >= recent:
                data.followed.append(row(recall))
        return data

    async def async_handle(self, reference: str, handled: bool) -> None:
        """Hides a recall, or shows it again."""
        kept = [other for other in self._handled if other != reference]
        self._handled = [*kept, reference] if handled else kept
        await self._store.async_save({"handled": self._handled})
        self.async_update_listeners_with(self._result())

    def rows(self, key: str) -> list[dict[str, Any]]:
        """A list of the data by its name."""
        return {EXACT: self.data.recalled, CHECK: self.data.to_check, FOLLOWED: self.data.followed}[key]
