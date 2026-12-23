// Card tests: the card file runs in a VM with minimal DOM stand-ins, then its rendered HTML is checked.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

const ROOT = new URL('..', import.meta.url);
const SOURCE = readFileSync(new URL('custom_components/product_recalls/frontend/product-recalls-card.js', ROOT), 'utf8');
const MANIFEST = JSON.parse(readFileSync(new URL('custom_components/product_recalls/manifest.json', ROOT), 'utf8'));

function load() {
  const registry = new Map();
  class HTMLElement {
    attachShadow() {
      this.shadowRoot = { innerHTML: '', querySelector: () => null, querySelectorAll: () => [] };
      return this.shadowRoot;
    }
    dispatchEvent() {}
  }
  const context = {
    HTMLElement,
    CustomEvent: class {},
    customElements: { define: (name, cls) => registry.set(name, cls), get: (name) => registry.get(name) },
    document: { addEventListener() {}, removeEventListener() {}, createElement: () => ({ addEventListener() {} }) },
    console: { info() {} },
    getComputedStyle: () => ({}),
    Intl,
    Date,
    setInterval: () => 0,
    clearInterval() {},
    CSS: { escape: (s) => s },
  };
  context.window = context;
  vm.createContext(context);
  vm.runInContext(SOURCE, context);
  return { context, registry };
}

const TOASTER = { reference: 'R1', name: 'Belmont T200 toaster', brand: 'Belmont', category: 'appareils électriques, outils', risks: ['Fire'], actions: ['Stop using it', 'Bring it back'], compensation: 'Refund', end: '2027-03-31', phone: '0800 00 00 00', url: 'https://example.org/r1', published: '2026-12-21', devices: [{ name: 'Toaster plug', model: 'T200-B', area: 'Kitchen' }] };
const CHARGER = { reference: 'R2', name: 'Norvik charger', brand: 'Norvik', category: '', risks: [], actions: [], devices: [{ name: 'Charger', model: 'N45' }] };
const LAMP = { reference: 'R3', name: 'Night light', brand: 'Little Moon', category: 'jouets', risks: ['Choking'], actions: [], published: '2026-12-22' };

function hass(lists = {}, { language = 'en', dark = false } = {}) {
  const sensors = { recalled: [TOASTER], to_check: [CHARGER], followed: [LAMP], ...lists };
  const states = Object.fromEntries(Object.entries(sensors).map(([k, recalls]) => [`sensor.${k}`, { state: String(recalls.length), attributes: { recalls } }]));
  states['sensor.compared'] = { state: '34', attributes: {} };
  return {
    locale: { language },
    config: { time_zone: 'UTC' },
    themes: { darkMode: dark },
    devices: {},
    entities: Object.fromEntries(Object.keys(states).map((id) => [id, { entity_id: id, platform: 'product_recalls', translation_key: id.slice(7) }])),
    states,
    calls: [],
    callService(...args) {
      this.calls.push(args);
    },
  };
}

function render(h, { type = 'product-recalls-card', config = {} } = {}) {
  const card = new (load().registry.get(type))();
  card.setConfig(config);
  card.hass = h;
  return card;
}
const html = (card) => card.shadowRoot.innerHTML.replace(/<style>[\s\S]*?<\/style>/, '');

test('version matches the manifest', () => {
  assert.ok(SOURCE.includes(`CARD_VERSION = '${MANIFEST.version}'`));
});

test('every language has every string, with the same placeholders', () => {
  const strings = vm.runInContext('STRINGS', load().context);
  const keys = Object.keys(strings.en).sort();
  for (const lang of ['fr', 'de', 'es', 'it', 'nl', 'pt', 'pt-BR', 'pl', 'sr', 'sr-Latn', 'ro', 'da', 'sv', 'bg', 'ru', 'uk', 'hu', 'sk', 'cs', 'sl', 'lv', 'el']) {
    assert.deepEqual(Object.keys(strings[lang]).sort(), keys, lang);
    for (const key of keys) {
      assert.ok(strings[lang][key].trim(), `${lang}.${key}`);
      assert.deepEqual((strings[lang][key].match(/\{\w+\}/g) || []).sort(), (strings.en[key].match(/\{\w+\}/g) || []).sort(), `${lang}.${key}`);
    }
  }
});

test('both cards are offered in the card picker, with a preview', () => {
  const { context } = load();
  assert.deepEqual(JSON.parse(JSON.stringify(context.customCards.map((card) => [card.type, card.preview]))), [['product-recalls-card', true], ['product-recalls-mini-card', true]]);
});

test('charter: no filled button', () => {
  const styles = vm.runInContext('STYLES', load().context);
  for (const [, selector, body] of styles.matchAll(/([^{}]*\.bt[^{}]*)\{([^}]*)\}/g)) if (!/:hover/.test(selector)) assert.doesNotMatch(body, /background(-color)?:(?!\s*(none|transparent))/, selector);
});

test('no entity yet, a title of your own, night with a dark theme or forced', () => {
  assert.match(html(render({ states: {}, entities: {} })), /class="hint"/);
  assert.match(html(render(hass(), { config: { title: '<b>Mine</b>' } })), /&lt;b&gt;Mine/);
  assert.match(html(render(hass({}, { dark: true }))), /class="banner [^"]*night/);
  assert.doesNotMatch(html(render(hass({}, { dark: true }), { config: { illustration_theme: 'day' } })), /class="banner [^"]*night/);
});

test('mini card: zoomed it is the full card, folded again by a click elsewhere', () => {
  const card = render(hass(), { type: 'product-recalls-mini-card' });
  assert.doesNotMatch(html(card), /class="(?:bod|list)"/);
  card._zoomed = true;
  card._show({});
  assert.match(html(card), /class="(?:bod|list)"/);
  card._onOutside({ composedPath: () => [] });
  assert.doesNotMatch(html(card), /class="(?:bod|list)"/);
});

test('another entity of the home does not redraw the card, one of its own does', () => {
  const first = hass();
  const card = render(first);
  card._sig = 'kept';
  card.hass = { ...first, states: { ...first.states, 'light.kitchen': { state: 'on', attributes: {} } } };
  assert.equal(card._sig, 'kept');
  const id = Object.keys(first.states)[0];
  card.hass = { ...first, states: { ...first.states, [id]: { ...first.states[id] } } };
  assert.notEqual(card._sig, 'kept');
});

test('the editor names every field, and keeps the YAML minimal', () => {
  const { context, registry } = load();
  const strings = vm.runInContext('STRINGS', context);
  const editor = new (registry.get('product-recalls-card-editor'))();
  let form;
  context.document.createElement = () => (form = { listeners: {}, addEventListener(type, handler) { this.listeners[type] = handler; } });
  editor.appendChild = () => {};
  let sent;
  context.CustomEvent = class { constructor(_type, init) { sent = init.detail.config; } };
  editor.setConfig({ type: 'custom:product-recalls-card' });
  editor.hass = hass();
  const names = (schema) => schema.flatMap((field) => (field.schema ? names(field.schema) : [field.name]));
  for (const name of names(form.schema)) assert.ok(strings.en[`ed_${name}`], name);
  form.listeners['value-changed']({ detail: { value: { ...form.data, title: '' } } });
  assert.deepEqual(JSON.parse(JSON.stringify(sent)), { type: 'custom:product-recalls-card' });
});

test('the recalled product first, then what to check, then the followed brands', () => {
  const h = html(render(hass()));
  assert.match(h, /banner al f-recall/);
  assert.match(h, /At home: 1.*34 devices compared/s);
  assert.match(h, /Belmont T200 toaster.*Exact model.*Toaster plug · Kitchen.*Fire.*Stop using it · Refund until March 31.*Handled/s);
  assert.match(h, /href="https:\/\/example\.org\/r1".*href="tel:0800000000"/s);
  assert.match(h, /To check · the brand matches.*Norvik charger.*You have: N45 · Charger/s);
  assert.match(h, /Followed brands.*Night light/s);
});

test('the status: a brand to check, nothing recalled, no data yet', () => {
  assert.match(html(render(hass({ recalled: [] }))), /banner wa".*To check: 1/s);
  const clear = html(render(hass({ recalled: [], to_check: [] })));
  assert.match(clear, /banner ok".*No recall.*None of your devices is recalled/s);
  assert.doesNotMatch(clear, /f-recall/);
});

test('an unavailable register never says that all is well', () => {
  const h = hass();
  for (const id of Object.keys(h.states)) h.states[id] = { state: 'unavailable', attributes: {} };
  assert.match(html(render(h)), /banner na".*The register could not be read/s);
  assert.doesNotMatch(html(render(h)), /None of your devices is recalled/);
});

test('every device of the recalled model is named', () => {
  const twins = { ...TOASTER, devices: [...TOASTER.devices, { name: 'Office plug', model: 'T200-B' }] };
  assert.match(html(render(hass({ recalled: [twins] }))), /Toaster plug · Kitchen, Office plug/);
});

test('a sheet: its steps, the next one, back to the list; closed by a click elsewhere', () => {
  const card = render(hass());
  card._act('open', 'R1');
  assert.match(html(card), /All recalls.*Stop using it.*Bring it back.*Refund until March 31.*Sheet 1 of 3.*Next: Norvik charger/s);
  card._act('back');
  assert.doesNotMatch(html(card), /Sheet 1 of 3/);
  card._act('open', 'R1');
  card._onOutside({ composedPath: () => [] });
  assert.doesNotMatch(html(card), /Sheet 1 of 3/);
});

test('« Handled » calls the integration with the reference', () => {
  const h = hass();
  const card = render(h);
  card._act('handle', 'R1');
  assert.deepEqual(JSON.parse(JSON.stringify(h.calls)), [['product_recalls', 'handle', { reference: 'R1' }]]);
});

test('texts and addresses of the service are not trusted', () => {
  const h = html(render(hass({ recalled: [{ ...TOASTER, name: '<img src=x>', url: 'javascript:alert(1)', image: '"><script>' }] })));
  assert.doesNotMatch(h, /<img src=x|javascript:|<script>/);
});

test('show_followed hides the followed brands', () => {
  assert.doesNotMatch(html(render(hass(), { config: { show_followed: false } })), /Night light/);
});

test('mini card: the first recall under the banner, nothing when all is well', () => {
  assert.match(html(render(hass(), { type: 'product-recalls-mini-card' })), /class="mi al".*Belmont T200 toaster.*Fire/s);
  assert.doesNotMatch(html(render(hass({ recalled: [], to_check: [] }), { type: 'product-recalls-mini-card' })), /class="mi/);
});
