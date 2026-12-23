"""Sensors: how many recalls concern the home, with their details as attributes."""

from __future__ import annotations

from typing import Any

from homeassistant.components.sensor import SensorEntity, SensorStateClass
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import CHECK, EXACT, FOLLOWED
from .coordinator import RecallsConfigEntry
from .entity import RecallsEntity


async def async_setup_entry(
    hass: HomeAssistant, entry: RecallsConfigEntry, async_add_entities: AddEntitiesCallback
) -> None:
    coordinator = entry.runtime_data
    async_add_entities(
        [
            *(RecallsSensor(coordinator, key) for key in (EXACT, CHECK, FOLLOWED)),
            ComparedSensor(coordinator, "compared"),
        ]
    )


class RecallsSensor(RecallsEntity, SensorEntity):
    """The number of recalls of a list; the recalls themselves, for the card, are not recorded in the database."""

    _attr_state_class = SensorStateClass.MEASUREMENT
    _unrecorded_attributes = frozenset({"recalls"})

    @property
    def native_value(self) -> int:
        return len(self.coordinator.rows(str(self.translation_key)))

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {"recalls": self.coordinator.rows(str(self.translation_key))}


class ComparedSensor(RecallsEntity, SensorEntity):
    """How many devices were compared, and when the register was read."""

    _attr_entity_category = EntityCategory.DIAGNOSTIC

    @property
    def native_value(self) -> int:
        return self.coordinator.data.compared

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        updated = self.coordinator.data.updated
        return {"updated": updated.isoformat() if updated else None}
