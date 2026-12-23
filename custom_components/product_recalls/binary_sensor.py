"""Binary sensor: a product of the home is recalled."""

from __future__ import annotations

from homeassistant.components.binary_sensor import BinarySensorDeviceClass, BinarySensorEntity
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .coordinator import RecallsConfigEntry
from .entity import RecallsEntity


async def async_setup_entry(
    hass: HomeAssistant, entry: RecallsConfigEntry, async_add_entities: AddEntitiesCallback
) -> None:
    async_add_entities([RecalledAtHome(entry.runtime_data, "recall")])


class RecalledAtHome(RecallsEntity, BinarySensorEntity):
    """On while the very model of a device of the home is recalled."""

    _attr_device_class = BinarySensorDeviceClass.SAFETY

    @property
    def is_on(self) -> bool:
        return bool(self.coordinator.data.recalled)
