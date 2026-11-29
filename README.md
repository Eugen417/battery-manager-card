# ⚡ Battery Manager Card `v2.0.4`

<p align="left">
  <img src="badges/hacs.svg" alt="HACS: CUSTOM" height="28">
  <img src="badges/release.svg" alt="RELEASE: V2.0.4" height="28">
  <img src="badges/home_assistant.svg" alt="HOME ASSISTANT: 2026.9+" height="28">
  <img src="badges/battery_notes.svg" alt="BATTERY NOTES: V3.9+" height="28">
  <a href="https://github.com/Eugen417/battery-manager-card/releases"><img src="https://img.shields.io/github/downloads/Eugen417/battery-manager-card/total?style=for-the-badge&label=DOWNLOADS&color=2EA44F" alt="Downloads" height="28"></a>
  <img src="badges/license.svg" alt="LICENSE: MIT" height="28">
</p>

[🇷🇺 Русский](#-русский) | [🇬🇧 English](#-english) | [🇩🇪 Deutsch](#-deutsch) | [🇪🇸 Español](#-español) | [🇫🇷 Français](#-français)

---

### 📸 Галерея / Showcase

<p align="center">
  <b>Капсула в 1 строку (<code>display_mode: compact</code>)</b><br>
  <img src="docs/images/card_compact.png" width="76%" alt="Compact 1-row capsule mode">
</p>

<table>
  <tr>
    <td width="33.3%" align="center" valign="top">
      <b>Мидл HUD · Внимание + Статус</b><br>
      <img src="docs/images/card_attention_status.png" width="100%" alt="Middle HUD Attention + Status">
    </td>
    <td width="33.3%" align="center" valign="top">
      <b>Прогноз замен (ETA · 30 дн.)</b><br>
      <img src="docs/images/card_forecast.png" width="100%" alt="30-day ETA Forecast">
    </td>
    <td width="33.3%" align="center" valign="top">
      <b>Склад и список покупок</b><br>
      <img src="docs/images/card_inventory.png" width="100%" alt="Inventory & Shopping List">
    </td>
  </tr>
</table>

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <b>Живые SVG-ячейки (<code>CR2450</code>, <code>CR2032</code>, <code>AAA</code>)</b><br>
      <img src="docs/images/card_types_cells.png" width="100%" alt="Live SVG Battery Cells">
    </td>
    <td width="50%" align="center" valign="top">
      <b>Обзор по комнатам (свёрнутые списки)</b><br>
      <img src="docs/images/card_overview_areas.png" width="100%" alt="Collapsed Area Accordions">
    </td>
  </tr>
</table>

---

## 🇷🇺 Русский

Компактный инструмент контроля и прогнозирования батарей для **Home Assistant 2026.9+**, созданный специально для объектов интеграции **[HA-Battery-Notes v3.9+](https://github.com/andrew-codechimp/HA-Battery-Notes)** (показывает исключительно устройства, добавленные в `Battery Notes`, без мусорных системных дублей).

В комплект одного JS-модуля входят:
1. **`custom:battery-manager-card`** — карточка «Контроль батарей» с интерактивным HUD, вкладкой «Внимание» + группировкой «Статус» по умолчанию, свёрнутыми аккордеонами списков и прогнозом замен (ETA).
2. **`custom:battery-manager-badge`** — компактная капсула-бейдж (`32 px`) для шапки дашборда.

### ✨ Ключевые возможности `v2.0`
* 🪗 **Многоуровневая компактность (Origami Architecture)**:
  * **Мидл HUD (`middle`, по умолчанию):** открывает компактную сводку с кольцом здоровья, вкладкой **«Внимание»** и группировкой **«Статус»**, где все списки устройств свёрнуты в аккордеоны, а поиск спрятан под кнопку `🔍`.
  * **Капсула (`compact`):** вся карточка сложена в одну тонкую строку (`1 row`) с живым орбом заряда и сводкой; раскрывается по клику.
  * **Умный режим (`smart`):** карточка сложена в узкую капсулу, пока всё в норме, и автоматически раскрывает HUD при разряде или скорой замене (`≤ 7 дн.`).
* 🔮 **Движок прогнозирования батарей (ETA Forecast)**:
  * Расчёт реальной скорости разряда (`%/дн.`), остатка дней до порога замены (`~14 дн.`) и расчётной даты замены на базе `battery_last_replaced`, а при отсутствии истории — базовая оценка по химии элемента (`≈`).
  * Вкладка **«Прогноз»** формирует таймлайн ближайших замен (`до 7 дн.`, `8–30 дн.`, `> 30 дн.`) и **30-дневный прогноз закупок**.
* 🎨 **4 авторских стиля поверхности (включая полноценную Светлую тему)**:
  * **`Adaptive Prism` («Хамелеон»):** автоматически переключает светлую или тёмную палитру вслед за темой Home Assistant.
  * **`Pearl Quartz` («Белый кварц»):** фирменная воздушная светлая тема с высокой контрастностью текста и индикаторов.
  * **`Obsidian Pulse` («Обсидиановый импульс»):** глубокое тёмное матовое стекло с живым свечением фона.
  * **`Titanium Silk` («Шёлковый титан»):** спокойная матовая поверхность без `backdrop-filter` (идеально для настенных панелей).
* 🧬 **Живые интерактивные SVG-ячейки (Zero external assets)**:
  * Автоматическое распознавание форм-фактора (`CR2032` таблетка, `AA/AAA` цилиндр, `9V Крона`, `18650 / Li-Ion`, встроенный АКБ) с жидкой волной уровня заряда и ионными пузырьками при зарядке.
* ⚡ **Умная детекция активной зарядки**: автоматически распознаёт подключённую зарядку по соседним сенсорам того же устройства (`binary_sensor.*_is_charging`, `sensor.*_battery_state`, `charger_type` — `AC` / `USB` / `Qi`), исходному `source_entity_id` и росту заряда у «немых» АКБ, выводя пилюлю `⚡ N` в шапке и группу `⚡ Заряжается` во «Внимании» и «Обзоре» без ложной красной тревоги.
* 💤 **Умный буфер глубокого сна (`offline_grace_hours: 3`)**: спящие Wi-Fi / e-ink дисплеи и Zigbee-кнопки при кратковременном переходе в `unavailable` (до 3 часов по умолчанию, настраивается от `0` до `72` ч) никогда не пропадают из списка, удерживают закэшированный заряд (`💤 в сне`) и выводятся во «Внимание» только при реальном длительном обрыве связи.
* 📐 **Секции HA (`Sections`) и `getConfigForm()`**: свободный ресайз от `3` до `12` колонок и нативный визуальный редактор без YAML (5 языков: `RU`, `EN`, `DE`, `ES`, `FR`).

### ⚠️ Важно при обновлении со старых версий (`v1.x` → `v2.0`)
Чтобы браузер и мобильное приложение не подгружали старый закэшированный скрипт:
1. Откройте **Настройки → Панели управления → ⋮ (Три точки) → Ресурсы**:
   * **Если обновляете через HACS:** удалите старые ручные записи вида `/local/community/battery-manager-card/battery-manager-card.js?v=...` или `/local/battery_manager_card/...` — оставьте только управляемый HACS ресурс `/hacsfiles/battery-manager-card/battery-manager-card.js?hacstag=...` (если его нет, нажмите в HACS **«Повторно загрузить» / Redownload**).
   * **Если заменяете файл `.js` вручную** в `/config/www/community/battery-manager-card/`: удалите старый ресурс и добавьте заново тип **«Модуль JavaScript»** с новым параметром версии, например:
     `/local/community/battery-manager-card/battery-manager-card.js?v=2.0.4`
2. **Очистите кэш фронтенда:**
   * В браузере нажмите **`Ctrl + F5`** (Windows/Linux) или **`Cmd + Shift + R`** (macOS).
   * В мобильном приложении **Home Assistant Companion**: **Настройки → Приложение-компаньон → Отладка → Сбросить кэш фронтенда** (*Reset frontend cache*).

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Eugen417&repository=battery-manager-card&category=plugin)

---

## 🇬🇧 English

Next-generation compact battery monitoring & predictive maintenance suite for **Home Assistant 2026.9+**, built exclusively for **[HA-Battery-Notes v3.9+](https://github.com/andrew-codechimp/HA-Battery-Notes)** entities.

Registers two Lovelace elements in a single zero-dependency module:
1. **`custom:battery-manager-card`** — Compact Battery Monitor HUD defaulting to **Attention + Status** with collapsed Origami list accordions & ETA forecasts.
2. **`custom:battery-manager-badge`** — Compact `32 px` header pill badge.

### ✨ Highlights in `v2.0`
* 🪗 **Origami Multi-Density Modes (`compact` / `middle` / `smart` / `expanded`)**: Defaults to **Middle HUD** (`Attention` tab + `Status` grouping, collapsible search `🔍`, and collapsed list accordions) or folds into a 1-row capsule strip.
* 🔮 **Predictive Battery Runway (ETA Engine)**: Calculates daily drain rate, remaining days to threshold, predicted replacement dates, and a **30-day shopping forecast**.
* 🎨 **4 Signature Surface Presets**: **`Adaptive Prism`** (auto Light/Dark), **`Pearl Quartz`** (dedicated crisp Light theme), **`Obsidian Pulse`** (deep dark glass), and **`Titanium Silk`** (zero-blur matte for wall tablets).
* ⚡ **Multi-Source Live Charging Detection**: Automatically detects active charging via sibling HA entities (`binary_sensor.*_is_charging`, `sensor.*_battery_state`, `charger_type` — `AC` / `USB` / `Qi`), `source_entity_id`, and live charge-gain heuristics, highlighting `⚡ N` in the header and `⚡ Charging` in both **Attention** (informational, zero false red alerts) and **Overview**.
* 💤 **Smart Deep-Sleep Grace Buffer (`offline_grace_hours: 3`)**: Sleeping e-ink / Wi-Fi / Zigbee devices never vanish from the list during brief `unavailable` cycles (retaining cached battery % with `💤 sleeping` for up to 3 hours by default, configurable `0–72 h`) and trigger an `Offline` alert only on genuine prolonged dropouts.
* 🧬 **Live Interactive Vector Cells**: Animated SVG silhouettes (`CR2032` coin, `AA/AAA` cylinder, `9V` snap pack, `18650/Li-Ion`, built-in pack), 1-click clipboard shopping list, and safe 2-tap `set_battery_replaced` confirmation.

### ⚠️ Important Upgrade Notice (`v1.x` → `v2.0`: Resources & Cache)
1. Go to **Settings → Dashboards → ⋮ → Resources**:
   * **HACS users:** delete any legacy manual entries like `/local/community/battery-manager-card/battery-manager-card.js?v=...` so only `/hacsfiles/battery-manager-card/battery-manager-card.js?hacstag=...` remains (use **Redownload** in HACS if needed).
   * **Manual install users:** remove the old resource and re-add **JavaScript Module** with a new cache-busting query string: `/local/community/battery-manager-card/battery-manager-card.js?v=2.0.4`.
2. **Clear frontend cache:** press **`Ctrl + F5`** / **`Cmd + Shift + R`** in your browser, and in the **Home Assistant Companion App** open **Settings → Companion App → Debugging → Reset frontend cache**.

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Eugen417&repository=battery-manager-card&category=plugin)

### 🧩 YAML Examples

```yaml
# Default Compact Middle HUD (Attention + Status, lists collapsed, auto Light/Dark)
type: custom:battery-manager-card
theme_preset: prism_auto
display_mode: middle
default_tab: attention
group_by: status
lists_collapsed: true

# Crisp Light Theme ("Pearl Quartz") in 1-Row Capsule Mode
type: custom:battery-manager-card
theme_preset: pearl_quartz
display_mode: compact

# Header Pill Badge
type: custom:battery-manager-badge
badge_mode: smart
theme_preset: prism_auto
```

---

## 🇩🇪 Deutsch

Kompakte Batterie-Monitor- und Prognose-Suite für **Home Assistant 2026.9+**, exklusiv für **[HA-Battery-Notes v3.9+](https://github.com/andrew-codechimp/HA-Battery-Notes)** optimiert.

* **Origami-Kompaktmodi**: **Middle HUD** (Standard: Tab `Achtung` + Gruppierung `Status` + eingeklappte Listen), **Kapsel-Leiste** (1 Zeile) und **Smart Origami**.
* **ETA-Wechselprognose**: Berechnet täglichen Verbrauch (`%/T`), verbleibende Tage bis zum Schwellenwert und eine **30-Tage-Einkaufsprognose**.
* **4 Oberflächen-Designs**: **`Adaptive Prism`** (Auto Hell/Dunkel), **`Pearl Quartz`** (Helles Quarz-Design), **`Obsidian Pulse`** (Dunkles Milchglas) und **`Titanium Silk`** (Matt ohne Blur).
* **⚠️ Wichtig beim Update von `v1.x`**: Entfernen Sie unter *Einstellungen → Dashboards → Ressourcen* alte manuelle `/local/...`-Einträge (bei HACS nur `/hacsfiles/...` behalten, bei manueller Installation neu als JavaScript-Modul mit `?v=2.0.4` anlegen) und leeren Sie den Browser-/Companion-App-Cache (`Strg + F5` / *Frontend-Cache zurücksetzen*).

---

## 🇪🇸 Español

Suite compacta de control y pronóstico de baterías para **Home Assistant 2026.9+**, diseñada exclusivamente para **[HA-Battery-Notes v3.9+](https://github.com/andrew-codechimp/HA-Battery-Notes)**.

* **Modos Origami (`middle`, `compact`, `smart`)**: Por defecto abre **Atención + Estado** con listas plegadas en acordeones.
* **Motor de pronóstico ETA**: Estima los días restantes, la fecha de reemplazo y la lista de compras a 30 días.
* **4 estilos exclusivos**: **`Adaptive Prism`** (Auto Claro/Oscuro), **`Pearl Quartz`** (Tema Claro), **`Obsidian Pulse`** (Cristal Oscuro) y **`Titanium Silk`** (Mate).
* **⚠️ Importante al actualizar desde `v1.x`**: Elimine en *Ajustes → Paneles → Recursos* las rutas antiguas `/local/...` (deje `/hacsfiles/...` en HACS o vuelva a añadir el módulo JS con `?v=2.0.4` en instalación manual) y limpie la caché del navegador (`Ctrl + F5`) y de la app Companion.

---

## 🇫🇷 Français

Suite compacte de suivi et de prévision des batteries pour **Home Assistant 2026.9+**, conçue exclusivement pour **[HA-Battery-Notes v3.9+](https://github.com/andrew-codechimp/HA-Battery-Notes)**.

* **Compacité Origami (`middle`, `compact`, `smart`)** : Ouvre par défaut **Attention + Statut** avec accordéons repliés.
* **Prévision ETA** : Calcule le taux de décharge quotidien, l'autonomie restante et les achats à prévoir sous 30 jours.
* **4 styles exclusifs** : **`Adaptive Prism`** (Auto Clair/Sombre), **`Pearl Quartz`** (Thème Clair), **`Obsidian Pulse`** (Verre Sombre) et **`Titanium Silk`** (Mat sans flou).
* **⚠️ Important lors de la mise à jour depuis `v1.x`** : Supprimez dans *Paramètres → Tableaux de bord → Ressources* l'ancienne ressource `/local/...` (gardez `/hacsfiles/...` avec HACS ou recréez le module JS avec `?v=2.0.4` en manuel) et videz le cache (`Ctrl + F5` / *Réinitialiser le cache frontend* dans Companion).


