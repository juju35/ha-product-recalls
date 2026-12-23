"""Config flow and options: the brands to follow, and how far back to look."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.config_entries import ConfigEntry, ConfigFlow, ConfigFlowResult, OptionsFlow
from homeassistant.core import callback
from homeassistant.helpers.selector import (
    NumberSelector,
    NumberSelectorConfig,
    NumberSelectorMode,
    TextSelector,
    TextSelectorConfig,
)

from .const import CONF_BRANDS, CONF_MONTHS, DEFAULT_MONTHS, DOMAIN


def _schema(current: dict[str, Any]) -> vol.Schema:
    months = NumberSelectorConfig(min=1, max=60, step=1, mode=NumberSelectorMode.BOX)
    return vol.Schema(
        {
            vol.Optional(CONF_BRANDS, default=current.get(CONF_BRANDS, [])): TextSelector(
                TextSelectorConfig(multiple=True)
            ),
            vol.Required(CONF_MONTHS, default=current.get(CONF_MONTHS, DEFAULT_MONTHS)): NumberSelector(months),
        }
    )


class ProductRecallsConfigFlow(ConfigFlow, domain=DOMAIN):
    """One entry for the home."""

    VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if user_input is not None:
            return self.async_create_entry(title="Product Recalls", data=user_input)
        return self.async_show_form(step_id="user", data_schema=_schema({}))

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        return ProductRecallsOptionsFlow()


class ProductRecallsOptionsFlow(OptionsFlow):
    """The same choices."""

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if user_input is not None:
            return self.async_create_entry(data=user_input)
        return self.async_show_form(
            step_id="init", data_schema=_schema({**self.config_entry.data, **self.config_entry.options})
        )
