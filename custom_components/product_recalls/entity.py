"""Base entity: one service device."""

from __future__ import annotations

from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .const import DOMAIN
from .coordinator import RecallsCoordinator


class RecallsEntity(CoordinatorEntity[RecallsCoordinator]):
    """An entity of the integration."""

    _attr_has_entity_name = True

    def __init__(self, coordinator: RecallsCoordinator, key: str) -> None:
        super().__init__(coordinator)
        self._attr_translation_key = key
        self._attr_unique_id = f"{DOMAIN}_{key}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, DOMAIN)},
            name="Product Recalls",
            manufacturer="RappelConso",
            entry_type=DeviceEntryType.SERVICE,
            configuration_url="https://rappel.conso.gouv.fr/",
        )
