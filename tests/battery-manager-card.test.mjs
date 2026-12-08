import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const CARD_SOURCE = fs.readFileSync(path.join(ROOT_DIR, "battery-manager-card.js"), "utf8");

function loadCardSandbox() {
  const storage = new Map();
  const listeners = new WeakMap();

  class MockShadowRoot {
    constructor() {
      this.children = [];
      this._listeners = {};
    }
    appendChild(el) {
      this.children.push(el);
      return el;
    }
    prepend(el) {
      this.children.unshift(el);
    }
    addEventListener(type, fn) {
      (this._listeners[type] = this._listeners[type] || []).push(fn);
    }
    dispatch(type, event) {
      for (const fn of this._listeners[type] || []) fn(event);
    }
    querySelector() {
      return null;
    }
  }

  class MockHTMLElement {
    constructor() {
      this.style = { setProperty() {} };
      this.hidden = false;
      this.isConnected = true;
      this.shadowRoot = null;
    }
    attachShadow() {
      this.shadowRoot = new MockShadowRoot();
      return this.shadowRoot;
    }
    dispatchEvent(ev) {
      const fn = listeners.get(this);
      if (fn) fn(ev);
      return true;
    }
    addEventListener(_type, fn) {
      listeners.set(this, fn);
    }
  }

  const ctx = {
    console: { info() {}, warn() {}, error() {} },
    HTMLElement: MockHTMLElement,
    CustomEvent: class {
      constructor(type, init = {}) {
        this.type = type;
        this.detail = init.detail;
      }
    },
    customElements: { get: () => null, define() {} },
    window: { customCards: [], customBadges: [] },
    navigator: { language: "ru" },
    localStorage: {
      getItem: (k) => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => storage.set(k, String(v))
    },
    document: {
      querySelector: () => null,
      createElement: (tag) => ({
        tagName: String(tag).toUpperCase(),
        style: { setProperty() {} },
        attributes: {},
        setAttribute(k, v) {
          this.attributes[k] = String(v);
        },
        getAttribute(k) {
          return this.attributes[k] ?? null;
        },
        appendChild() {},
        classList: { toggle() {}, add() {}, remove() {}, contains: () => false },
        querySelector: () => ({
          hidden: false,
          value: "",
          placeholder: "",
          style: { setProperty() {} },
          setAttribute() {},
          classList: { toggle() {}, add() {}, remove() {}, contains: () => false },
          querySelector: () => null,
          querySelectorAll: () => []
        })
      })
    },
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval
  };

  vm.createContext(ctx);
  vm.runInContext(
    CARD_SOURCE +
      "\n;globalThis.__BM = { I18N_KEYS, I18N, isRechargeableBattery, detectCellProfile, computeBatteryForecast, formatEtaBadge, parseDateFlexible, normalizeCustomLocaleUrl, cleanDeviceName, collectBatteriesTelemetry, hasWatchedStatesChanged, resolveTodoTarget, BatteryManagerCard, BatteryManagerBadge };",
    ctx
  );
  return ctx;
}

const ctx = loadCardSandbox();
const BM = ctx.__BM;

test("locale packs have 100% key parity and non-empty strings across all bundled languages", () => {
  const langs = Object.keys(BM.I18N);
  assert.deepEqual(langs.sort(), ["de", "en", "es", "fr", "ru"]);
  const enKeys = Object.keys(BM.I18N.en);
  assert.equal(enKeys.length, BM.I18N_KEYS.length);
  for (const lang of langs) {
    assert.deepEqual(Object.keys(BM.I18N[lang]), enKeys);
    for (const k of enKeys) {
      assert.ok(BM.I18N[lang][k].trim().length > 0, `Empty translation for ${lang}.${k}`);
    }
  }
});

test("normalizeCustomLocaleUrl enforces strict /local/ and /hacsfiles/ allowlist", () => {
  assert.equal(BM.normalizeCustomLocaleUrl("nl.json"), "/local/nl.json");
  assert.equal(BM.normalizeCustomLocaleUrl("/local/nl.json?v=2"), "/local/nl.json?v=2");
  assert.equal(BM.normalizeCustomLocaleUrl("https://evil.example/nl.json"), "");
  assert.equal(BM.normalizeCustomLocaleUrl("//evil.example/nl.json"), "");
  assert.equal(BM.normalizeCustomLocaleUrl("/local/../secrets.json"), "");
  assert.equal(BM.normalizeCustomLocaleUrl("/api/nl.json"), "");
});

test("isRechargeableBattery distinguishes disposable, rechargeable, and empty battery types", () => {
  assert.equal(BM.isRechargeableBattery("CR2032", "1× CR2032", false), false);
  assert.equal(BM.isRechargeableBattery("CR2032", "1× CR2032", true), false);
  assert.equal(BM.isRechargeableBattery("AAA", "2× AAA", false), false);
  assert.equal(BM.isRechargeableBattery("Eneloop AAA", "2× HR03", false), true);
  assert.equal(BM.isRechargeableBattery("Li-Ion", "", false), true);
  assert.equal(BM.isRechargeableBattery("", "", false), false);
  assert.equal(BM.isRechargeableBattery("", "", true), true);
});

test("parseDateFlexible parses YYYY-MM-DD in local time without UTC day shift", () => {
  const dt = BM.parseDateFlexible("2026-11-05");
  assert.ok(dt);
  assert.equal(dt.getFullYear(), 2026);
  assert.equal(dt.getMonth(), 10);
  assert.equal(dt.getDate(), 5);
  assert.equal(BM.parseDateFlexible("2026-02-31"), null);
});

test("computeBatteryForecast calculates history drain, chemistry baseline, and urgent zero runway", () => {
  const now = Date.UTC(2026, 11, 7, 12, 0, 0);
  const hist = BM.computeBatteryForecast(
    {
      isAvailable: true,
      isCharging: false,
      isRechargeable: false,
      type: "CR2032",
      level: 80,
      effectiveThreshold: 20,
      batteryLowAttr: false,
      lastReplacedMs: now - 20 * 86400000
    },
    { enable_chemistry_estimate: true },
    now
  );
  assert.equal(hist.hasForecast, true);
  assert.equal(hist.source, "history");
  assert.equal(hist.dailyDrain, 1);
  assert.equal(hist.daysToThreshold, 60);
  assert.equal("daysToZero" in hist, false);

  const urgentRech = BM.computeBatteryForecast(
    {
      isAvailable: true,
      isCharging: false,
      isRechargeable: true,
      type: "Аккумулятор",
      level: 10,
      effectiveThreshold: 15,
      batteryLowAttr: false,
      lastReplacedMs: null
    },
    { enable_chemistry_estimate: true },
    now
  );
  assert.equal(urgentRech.hasForecast, true);
  assert.equal(urgentRech.daysToThreshold, 0);
  assert.equal(BM.formatEtaBadge("ru", urgentRech, true), "⚡ Зарядить");
});

test("HA 2026.11+ formatEntityName, child-device area/charging inheritance & unknown-type shopping guard", () => {
  const hass = {
    states: {
      "sensor.node_battery_plus": {
        entity_id: "sensor.node_battery_plus",
        state: "14",
        attributes: { device_class: "battery", battery_type: "LiPo", battery_quantity: 1 }
      },
      "binary_sensor.hub_charging": {
        entity_id: "binary_sensor.hub_charging",
        state: "on",
        attributes: { device_class: "battery_charging" }
      },
      "sensor.unknown_cell_battery_plus": {
        entity_id: "sensor.unknown_cell_battery_plus",
        state: "10",
        attributes: { device_class: "battery", battery_type: "", battery_quantity: 1 }
      },
      "todo.family": {
        entity_id: "todo.family",
        state: "0",
        attributes: { supported_features: 1 }
      }
    },
    entities: {
      "sensor.node_battery_plus": { platform: "battery_notes", device_id: "child_1", name: null },
      "binary_sensor.hub_charging": { platform: "esphome", device_id: "parent_1", name: null },
      "sensor.unknown_cell_battery_plus": { platform: "battery_notes", device_id: "dev_2", name: null },
      "todo.family": { name: "Список покупок" }
    },
    devices: {
      parent_1: { id: "parent_1", name: "ESPHome Hub", area_id: "kitchen" },
      child_1: { id: "child_1", name: "Display", parent_device_id: "parent_1", area_id: null },
      dev_2: { id: "dev_2", name: "Кнопка звонка", area_id: "hall" }
    },
    areas: {
      kitchen: { area_id: "kitchen", name: "Кухня" },
      hall: { area_id: "hall", name: "Прихожая" }
    },
    services: { todo: { add_item: {} } },
    formatEntityName(st, parts) {
      const ent = this.entities[st.entity_id];
      if (!parts) return ent?.name || "";
      const dev = ent?.device_id ? this.devices[ent.device_id] : null;
      const par = dev?.parent_device_id ? this.devices[dev.parent_device_id] : null;
      const list = Array.isArray(parts) ? parts : [parts];
      return list
        .map((p) =>
          p.type === "parent_device"
            ? par?.name_by_user || par?.name || ""
            : p.type === "device"
              ? dev?.name_by_user || dev?.name || ""
              : p.type === "entity"
                ? ent?.name || ""
                : ""
        )
        .filter(Boolean)
        .join(" ");
    }
  };

  const summary = BM.collectBatteriesTelemetry(hass, { threshold: 20, charge_threshold: 15 }, "ru");
  const childItem = summary.items.find((i) => i.entity_id === "sensor.node_battery_plus");
  const unknownItem = summary.items.find((i) => i.entity_id === "sensor.unknown_cell_battery_plus");

  assert.equal(childItem.name, "ESPHome Hub Display");
  assert.equal(childItem.area, "Кухня");
  assert.equal(childItem.isCharging, true);

  assert.equal(unknownItem.isRechargeable, false);
  assert.equal(unknownItem.hasUnknownType, true);
  assert.equal(unknownItem.type, "Тип не указан");
  assert.equal(summary.lowDisposableCount, 1);
  assert.deepEqual(Object.keys(summary.typesToBuy), []);
  assert.equal(BM.resolveTodoTarget(hass, {})?.entityId, "todo.family");

  const summaryEn = BM.collectBatteriesTelemetry(hass, { threshold: 20, charge_threshold: 15 }, "en");
  assert.equal(
    summaryEn.items.find((i) => i.entity_id === "sensor.unknown_cell_battery_plus").type,
    "Unspecified"
  );
});

test("computeBatteryForecast profile is language-independent via origType", () => {
  const now = Date.UTC(2026, 11, 7, 12, 0, 0);
  const baseItem = {
    isAvailable: true,
    isCharging: false,
    isRechargeable: false,
    origType: "9V",
    level: 70,
    effectiveThreshold: 20,
    batteryLowAttr: false,
    lastReplacedMs: null
  };
  const ruFc = BM.computeBatteryForecast({ ...baseItem, type: "Крона" }, { enable_chemistry_estimate: true }, now);
  const enFc = BM.computeBatteryForecast({ ...baseItem, type: "9V" }, { enable_chemistry_estimate: true }, now);
  assert.equal(ruFc.daysToThreshold, enFc.daysToThreshold);
  assert.equal(ruFc.dailyDrain, enFc.dailyDrain);
});

test("O(K) watchedStates filter skips telemetry recalculation on unrelated HA state updates", () => {
  const batState = {
    entity_id: "sensor.door_battery_plus",
    state: "85",
    attributes: { device_class: "battery", battery_type: "CR2032" }
  };
  const baseEntities = {
    "sensor.door_battery_plus": { platform: "battery_notes", device_id: "d1", name: null },
    "sensor.living_power": { platform: "mqtt", device_id: "d2", name: "Power" }
  };
  const baseDevices = { d1: { id: "d1", name: "Датчик двери", area_id: null } };

  const card = new BM.BatteryManagerCard();
  let renderCount = 0;
  card._render = () => {
    renderCount++;
  };
  card.setConfig({ type: "custom:battery-manager-card" });

  const hass1 = {
    states: {
      "sensor.door_battery_plus": batState,
      "sensor.living_power": { entity_id: "sensor.living_power", state: "120", attributes: {} }
    },
    entities: baseEntities,
    devices: baseDevices,
    areas: {}
  };
  card.hass = hass1;
  const firstSummary = card._summary;
  assert.equal(renderCount, 1);

  const hass2 = {
    ...hass1,
    states: {
      ...hass1.states,
      "sensor.living_power": { entity_id: "sensor.living_power", state: "245", attributes: {} }
    }
  };
  card.hass = hass2;
  assert.equal(card._summary, firstSummary, "Unrelated state update must not recalculate telemetry");
  assert.equal(renderCount, 1);

  const hass3 = {
    ...hass2,
    states: {
      ...hass2.states,
      "sensor.door_battery_plus": { ...batState, state: "15" }
    }
  };
  card.hass = hass3;
  assert.notEqual(card._summary, firstSummary);
  assert.equal(card._summary.criticalCount, 1);
  assert.equal(renderCount, 2);
});

test("prefix-scoped _pruneGroupOverrides & native <button> A11y markup", () => {
  const card = new BM.BatteryManagerCard();
  card.setConfig({ type: "custom:battery-manager-card", lists_collapsed: true });
  card._toggleGroup("st:good");
  card._toggleGroup("hz:urgent");
  assert.equal(card._isGroupOpen("st:good"), true);
  assert.equal(card._isGroupOpen("hz:urgent"), true);

  // Pruning Overview st:* groups preserves Forecast hz:* state
  card._pruneGroupOverrides(["st:need_replace"], "st:");
  assert.equal(card._isGroupOpen("st:good"), false);
  assert.equal(card._isGroupOpen("hz:urgent"), true);

  const sampleItem = {
    entity_id: "sensor.test_battery_plus",
    name: "Датчик окна",
    level: 40,
    isAvailable: true,
    isSleeping: false,
    isStale: false,
    isCharging: false,
    isRechargeable: false,
    type: "CR2032",
    typeStr: "CR2032",
    qty: 1,
    shape: "coin",
    area: "Спальня",
    note: "",
    status: "good",
    forecast: { hasForecast: true, source: "chemistry", dailyDrain: 0.2, daysToThreshold: 90, horizon: "safe" }
  };
  const rowHtml = card._renderDeviceRow(sampleItem, "ru", false, false, false);
  assert.equal(rowHtml.includes('class="bm-row" role="button"'), false, "bm-row must not carry nested role=button");
  assert.equal(rowHtml.includes('<button type="button" class="bm-eta-tag'), true);

  const accHtml = card._renderAccordionCard({ key: "st:good", title: "В норме", icon: "mdi:check", items: [sampleItem] }, "ru");
  assert.equal(accHtml.includes('<button type="button" class="bm-group-head"'), true);

  card._toast = "Готово";
  const noticeHtml = card._renderNoticesHtml("ru");
  assert.equal(noticeHtml.includes('role="status" aria-live="polite"'), true);

  const badge = new BM.BatteryManagerBadge();
  badge._hass = {
    states: {
      "sensor.test_battery_plus": {
        entity_id: "sensor.test_battery_plus",
        state: "80",
        attributes: { device_class: "battery", battery_type: "CR2032" }
      }
    },
    entities: { "sensor.test_battery_plus": { platform: "battery_notes", device_id: "d1" } },
    devices: { d1: { id: "d1", name: "Датчик" } },
    areas: {}
  };
  badge._render();
  assert.equal(badge._badgeEls.pill.tagName, "BUTTON");
  assert.ok(badge._badgeEls.pill.getAttribute("aria-label").includes("80%"));
});
