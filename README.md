# ⚡ Battery Manager Card `v2.1.0`

<!-- ha-marketplace:exclude-start -->
<p align="left">
  <a href="https://hacs.xyz/"><img src="badges/hacs.svg" alt="HACS: DEFAULT" height="28"></a>
  <a href="https://github.com/Eugen417/battery-manager-card/releases"><img src="badges/release.svg" alt="RELEASE: V2.1.0" height="28"></a>
  <a href="https://www.home-assistant.io/"><img src="badges/home_assistant.svg" alt="HOME ASSISTANT: 2026.9+" height="28"></a>
  <a href="https://github.com/andrew-codechimp/HA-Battery-Notes"><img src="badges/battery_notes.svg" alt="BATTERY NOTES: V3.9+" height="28"></a>
  <a href="https://github.com/Eugen417/battery-manager-card/releases"><img src="https://img.shields.io/github/downloads/Eugen417/battery-manager-card/total?style=for-the-badge&label=DOWNLOADS&color=2EA44F" alt="Downloads" height="28"></a>
  <a href="LICENSE"><img src="badges/license.svg" alt="LICENSE: MIT" height="28"></a>
</p>
<!-- ha-marketplace:exclude-end -->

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

### ✨ Ключевые возможности `v2.1`
* 📦 **В официальном каталоге HACS Default / HA Marketplace**: устанавливается в 1 клик прямо из стандартного магазина HACS (раздел *Фронтенд / Dashboard → Battery Manager Card*) без добавления пользовательского репозитория, а карточка и мини-бейдж сразу доступны в визуальном списке карточек Lovelace.
* 🪗 **Гибкие режимы отображения (`middle` / `compact` / `smart` / `expanded`)**:
  * **Стандартный (`middle`, по умолчанию):** компактная сводка с кольцом состояния, вкладкой **«Внимание»** и группировкой **«Статус»**, свёрнутые списки устройств и поиск по кнопке `🔍`.
  * **Компактная строка (`compact`):** карточка сложена в одну узкую полоску с индикатором заряда и сводкой; раскрывается по клику.
  * **Авто (`smart`):** компактная строка, пока всё в норме, и автоматическое раскрытие сводки при разряде или скорой замене (`≤ 7 дн.`).
* 🔮 **Прогноз замены батарей (ETA)**:
  * Расчёт реальной скорости разряда (`%/дн.`), остатка дней до порога замены (`~14 дн.`) и расчётной даты замены на базе `battery_last_replaced`, а при отсутствии истории — базовая оценка по химии элемента (`≈`).
  * Вкладка **«Прогноз»** формирует таймлайн ближайших замен (`до 7 дн.`, `8–30 дн.`, `> 30 дн.`) и **30-дневный прогноз закупок**.
* 🎨 **6 тем оформления**:
  * **`auto` («Авто»):** автоматически переключает светлую или тёмную палитру вслед за темой Home Assistant.
  * **`light` («Светлая»):** чистая светлая тема с высокой контрастностью текста и индикаторов.
  * **`pearl` («Белый перламутр»):** светлый жемчужный перелив с золотистым кантом и голубыми стеклянными кнопками.
  * **`dark` («Тёмное стекло»):** тёмное полупрозрачное стекло с мягкой фоновой подсветкой.
  * **`milky_way` («Млечный Путь»):** глубокая ночная тема со звёздным фоном и неоновыми акцентами.
  * **`matte` («Матовая»):** спокойная поверхность без размытия `backdrop-filter` (удобно для настенных планшетов).
* 🛒 **Прямое добавление в список покупок HA (`todo.*`)**: отправка сменных батареек в список покупок Home Assistant в 1 клик (`todo_entity` в настройках или автоопределение `todo.shopping_list` с защитой от дублей) + мгновенное копирование списка в буфер обмена.
* 🌍 **Свой перевод за 1 минуту (`/local/<lang>.json`) + модульные словари**: карточка умеет подгружать любой пользовательский JSON-файл перевода прямо из папки `/config/www/` в Home Assistant без пересборки кода (см. памятку ниже), а официальные языки упаковываются из `locales/*.json` в единый `battery-manager-card.js`.
* 🧬 **Живые интерактивные SVG-ячейки (Zero external assets)**:
  * Автоматическое распознавание форм-фактора (`CR2032` таблетка, `AA/AAA` цилиндр, `9V Крона`, `18650 / Li-Ion`, встроенный АКБ) с жидкой волной уровня заряда и ионными пузырьками при зарядке.
* ⚡ **Умная детекция активной зарядки**: автоматически распознаёт подключённую зарядку по соседним сенсорам того же устройства (`binary_sensor.*_is_charging`, `sensor.*_battery_state`, `charger_type` — `AC` / `USB` / `Qi`), исходному `source_entity_id` и росту заряда у «немых» АКБ, выводя пилюлю `⚡ N` в шапке и группу `⚡ Заряжается` во «Внимании» и «Обзоре» без ложной красной тревоги.
* 💤 **Умный буфер глубокого сна (`offline_grace_hours: 3`)**: спящие Wi-Fi / e-ink дисплеи и Zigbee-кнопки при кратковременном переходе в `unavailable` (до 3 часов по умолчанию, настраивается от `0` до `72` ч) никогда не пропадают из списка, удерживают закэшированный заряд (`💤 в сне`) и выводятся во «Внимание» только при реальном длительном обрыве связи.
* 🏷️ **Нативное именование HA `2026.11+` и дочерние устройства (`Child Devices`)**: контекстные имена устройств через `hass.formatEntityName` с автоматическим обновлением при переименовании девайса или смене комнаты, а также наследование комнаты и статуса активной зарядки от родительского узла (`parent_device_id`).
* 📐 **Секции HA (`Sections`) и `getConfigForm()`**: свободный ресайз от `3` до `12` колонок и нативный визуальный редактор без YAML (5 языков: `RU`, `EN`, `DE`, `ES`, `FR`).

<!-- ha-marketplace:exclude-start -->
### ⚠️ Важно при обновлении со старых версий (`v1.x` → `v2.x`)
Чтобы браузер и мобильное приложение не подгружали старый закэшированный скрипт:
1. Откройте **Настройки → Панели управления → ⋮ (Три точки) → Ресурсы**:
   * **Если обновляете через HACS:** удалите старые ручные записи вида `/local/community/battery-manager-card/battery-manager-card.js?v=...` или `/local/battery_manager_card/...` — оставьте только управляемый HACS ресурс `/hacsfiles/battery-manager-card/battery-manager-card.js?hacstag=...` (если его нет, нажмите в HACS **«Повторно загрузить» / Redownload**).
   * **Если заменяете файл `.js` вручную** в `/config/www/community/battery-manager-card/`: удалите старый ресурс и добавьте заново тип **«Модуль JavaScript»** с новым параметром версии, например:
     `/local/community/battery-manager-card/battery-manager-card.js?v=2.1.0`
2. **Очистите кэш фронтенда:**
   * В браузере нажмите **`Ctrl + F5`** (Windows/Linux) или **`Cmd + Shift + R`** (macOS).
   * В мобильном приложении **Home Assistant Companion**: **Настройки → Приложение-компаньон → Отладка → Сбросить кэш фронтенда** (*Reset frontend cache*).
<!-- ha-marketplace:exclude-end -->

### 🌍 Как подключить свой язык прямо в Home Assistant (на примере `nl.json`)

Если нужного языка ещё нет в стандартном списке карточки, вы можете подключить и протестировать собственный перевод **за 1 минуту без программирования и без пересборки карточки**:

1. Возьмите за основу шаблон [`locales/en.json`](locales/en.json) или готовый пример нидерландского перевода [`locales/examples/nl.json`](locales/examples/nl.json) и переведите текст справа от двоеточия (сохраняя метки `{0}`).
2. Скопируйте ваш файл (например, `nl.json`) в папку **`/config/www/nl.json`** в Home Assistant *(через File Editor, Studio Code Server или Samba; если папки `www` нет в `/config`, создайте её)*.
3. Откройте визуальный редактор карточки (или мини-бейджа) и в поле **«Свой JSON-файл перевода (`/local/...`)»** (`custom_locale_url`) укажите:
   ```text
   /local/nl.json
   ```
   *(Если вы редактируете файл и хотите сразу сбросить кэш браузера, добавьте версию: `/local/nl.json?v=2` — все непереведённые ключи автоматически возьмутся из английского).*
4. **Хотите, чтобы ваш язык появился в карточке у всех пользователей HACS?** Просто прикрепите готовый `<код_языка>.json` в [Issues на GitHub](https://github.com/Eugen417/battery-manager-card/issues) — мы включим его в следующий релиз!


<!-- ha-marketplace:exclude-start -->
[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Eugen417&repository=battery-manager-card&category=plugin)
<!-- ha-marketplace:exclude-end -->

---

## 🇬🇧 English

Compact battery monitoring & replacement forecast card for **Home Assistant 2026.9+**, built for **[HA-Battery-Notes v3.9+](https://github.com/andrew-codechimp/HA-Battery-Notes)** entities.

Registers two Lovelace elements in a single zero-dependency module:
1. **`custom:battery-manager-card`** — Compact Battery Monitor defaulting to **Attention + Status** with collapsible list groups & ETA forecasts.
2. **`custom:battery-manager-badge`** — Compact `32 px` header pill badge.

### ✨ Highlights in `v2.1`
* 📦 **Official HACS Default & HA Marketplace**: Available out of the box in HACS (*Dashboard → Battery Manager Card*) without adding a custom repository, with native Lovelace card-picker & badge-picker previews.
* 🪗 **Flexible Display Modes (`compact` / `middle` / `smart` / `expanded`)**: Defaults to **Standard** (`Attention` tab + `Status` grouping, collapsible search `🔍`, and collapsed groups) or folds into a compact 1-row strip.
* 🔮 **Battery Replacement Forecast (ETA)**: Calculates daily drain rate, remaining days to threshold, predicted replacement dates, and a **30-day shopping forecast**.
* 🎨 **6 Built-in Themes**: **`auto`** (follows Home Assistant Light/Dark), **`light`**, **`pearl`** (white pearl with gold rim & blue glass controls), **`dark`** (dark glass), **`milky_way`**, and **`matte`** (no blur, ideal for wall tablets).
* 🛒 **1-Click Home Assistant Shopping List (`todo.*`)**: Send disposable batteries straight to your HA To-Do / Shopping List (`todo_entity` selector or automatic `todo.shopping_list` detection with duplicate guard) alongside instant clipboard copy.
* 🌍 **Instant Custom Translation (`/local/<lang>.json`) & Modular Locales**: Load your own JSON translation file directly from `/config/www/` in Home Assistant without rebuilding the JS bundle (see guide below), while official locales live in `locales/*.json` (see [`locales/README.md`](locales/README.md)).
* ⚡ **Multi-Source Live Charging Detection**: Automatically detects active charging via sibling HA entities (`binary_sensor.*_is_charging`, `sensor.*_battery_state`, `charger_type` — `AC` / `USB` / `Qi`), `source_entity_id`, and live charge-gain heuristics, highlighting `⚡ N` in the header and `⚡ Charging` in both **Attention** (informational, zero false red alerts) and **Overview**.
* 💤 **Smart Deep-Sleep Grace Buffer (`offline_grace_hours: 3`)**: Sleeping e-ink / Wi-Fi / Zigbee devices never vanish from the list during brief `unavailable` cycles (retaining cached battery % with `💤 sleeping` for up to 3 hours by default, configurable `0–72 h`) and trigger an `Offline` alert only on genuine prolonged dropouts.
* 🏷️ **HA `2026.11+` Native Naming & Child Devices**: Context-aware device labels via `hass.formatEntityName` (reacting immediately to device/area renames) plus `parent_device_id` area & charging inheritance for sub-devices.
* 🧬 **Live Interactive Vector Cells**: Animated SVG silhouettes (`CR2032` coin, `AA/AAA` cylinder, `9V` snap pack, `18650/Li-Ion`, built-in pack), 1-click clipboard shopping list, and safe 2-tap `set_battery_replaced` confirmation.

<!-- ha-marketplace:exclude-start -->
### ⚠️ Important Upgrade Notice (`v1.x` → `v2.x`: Resources & Cache)
1. Go to **Settings → Dashboards → ⋮ → Resources**:
   * **HACS users:** delete any legacy manual entries like `/local/community/battery-manager-card/battery-manager-card.js?v=...` so only `/hacsfiles/battery-manager-card/battery-manager-card.js?hacstag=...` remains (use **Redownload** in HACS if needed).
   * **Manual install users:** remove the old resource and re-add **JavaScript Module** with a new cache-busting query string: `/local/community/battery-manager-card/battery-manager-card.js?v=2.1.0`.
2. **Clear frontend cache:** press **`Ctrl + F5`** / **`Cmd + Shift + R`** in your browser, and in the **Home Assistant Companion App** open **Settings → Companion App → Debugging → Reset frontend cache**.

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Eugen417&repository=battery-manager-card&category=plugin)
<!-- ha-marketplace:exclude-end -->

### 🌍 Use or Test Your Own Language in Home Assistant (e.g. `nl.json`)

Want to use or test a new translation right inside your Home Assistant **without waiting for a new release or running any build tools**?

1. Download [`locales/en.json`](locales/en.json) (or test with the ready-made Dutch example [`locales/examples/nl.json`](locales/examples/nl.json)) and translate the string values (keep `{0}` placeholders intact).
2. Place the file into **`/config/www/nl.json`** on your Home Assistant server *(via File Editor, Studio Code Server, or Samba)*.
3. Open the card (or badge) visual editor and set **Custom translation JSON path (`/local/...`)** (`custom_locale_url`) to:
   ```text
   /local/nl.json
   ```
   *(Tip: use `/local/nl.json?v=2` after edits to bypass browser cache; any missing keys safely fall back to English).*
4. **Share it with the community:** attach your `<lang>.json` file to a [GitHub Issue](https://github.com/Eugen417/battery-manager-card/issues) or Pull Request, and we will bundle it into the next HACS release!

### 🧩 YAML Examples

```yaml
# Standard compact view (Attention + Status, lists collapsed, auto Light/Dark)
type: custom:battery-manager-card
theme_preset: auto
display_mode: middle
default_tab: attention
group_by: status
lists_collapsed: true

# White Pearl theme + custom Dutch translation (/config/www/nl.json)
type: custom:battery-manager-card
theme_preset: pearl
custom_locale_url: /local/nl.json

# Header Pill Badge
type: custom:battery-manager-badge
badge_mode: smart
theme_preset: auto
```

---

## 🇩🇪 Deutsch

Kompakte Batterie-Monitor- und Prognose-Karte für **Home Assistant 2026.9+**, optimiert für **[HA-Battery-Notes v3.9+](https://github.com/andrew-codechimp/HA-Battery-Notes)**.

* **Flexible Ansichten (`middle`, `compact`, `smart`, `expanded`)**: Standardmäßig **Übersicht + eingeklappte Listen** (`Achtung` + `Status`) oder 1-zeilige Kompaktansicht.
* **ETA-Wechselprognose**: Berechnet täglichen Verbrauch (`%/T`), verbleibende Tage bis zum Schwellenwert und eine **30-Tage-Einkaufsprognose**.
* **6 Kartendesigns**: **`auto`** (Auto Hell/Dunkel), **`light`** (Hell), **`pearl`** (Weißes Perlmutt), **`dark`** (Dunkles Glas), **`milky_way`** (Milchstraße) und **`matte`** (Matt ohne Unschärfe).
* **1-Klick HA-Einkaufsliste (`todo.*`)**: Einwegbatterien direkt auf die Home-Assistant-Einkaufsliste setzen oder in die Zwischenablage kopieren.
<!-- ha-marketplace:exclude-start -->
* **⚠️ Wichtig beim Update von `v1.x`**: Entfernen Sie unter *Einstellungen → Dashboards → Ressourcen* alte manuelle `/local/...`-Einträge (bei HACS nur `/hacsfiles/...` behalten, bei manueller Installation neu als JavaScript-Modul mit `?v=2.1.0` anlegen) und leeren Sie den Browser-/Companion-App-Cache (`Strg + F5` / *Frontend-Cache zurücksetzen*).
<!-- ha-marketplace:exclude-end -->

---

## 🇪🇸 Español

Tarjeta compacta de control y pronóstico de baterías para **Home Assistant 2026.9+**, diseñada para **[HA-Battery-Notes v3.9+](https://github.com/andrew-codechimp/HA-Battery-Notes)**.

* **Modos de vista (`middle`, `compact`, `smart`, `expanded`)**: Abre por defecto **Atención + Estado** con grupos plegados.
* **Pronóstico ETA**: Estima los días restantes, la fecha de reemplazo y la lista de compras a 30 días.
* **6 temas**: **`auto`** (Auto Claro/Oscuro), **`light`** (Claro), **`pearl`** (Nácar blanco), **`dark`** (Cristal oscuro), **`milky_way`** (Vía Láctea) y **`matte`** (Mate).
* **Lista de compras HA (`todo.*`)**: Envía pilas desechables en 1 clic a tu lista de compras de Home Assistant o al portapapeles.
<!-- ha-marketplace:exclude-start -->
* **⚠️ Importante al actualizar desde `v1.x`**: Elimine en *Ajustes → Paneles → Recursos* las rutas antiguas `/local/...` (deje `/hacsfiles/...` en HACS o vuelva a añadir el módulo JS con `?v=2.1.0` en instalación manual) y limpie la caché del navegador (`Ctrl + F5`) y de la app Companion.
<!-- ha-marketplace:exclude-end -->

---

## 🇫🇷 Français

Carte compacte de suivi et de prévision des batteries pour **Home Assistant 2026.9+**, conçue pour **[HA-Battery-Notes v3.9+](https://github.com/andrew-codechimp/HA-Battery-Notes)**.

* **Modes d'affichage (`middle`, `compact`, `smart`, `expanded`)** : Ouvre par défaut **Attention + Statut** avec groupes repliés.
* **Prévision ETA** : Calcule le taux de décharge quotidien, l'autonomie restante et les achats à prévoir sous 30 jours.
* **6 thèmes** : **`auto`** (Auto Clair/Sombre), **`light`** (Clair), **`pearl`** (Nacre blanche), **`dark`** (Verre sombre), **`milky_way`** (Voie Lactée) et **`matte`** (Mat sans flou).
* **Liste d'achats HA (`todo.*`)** : Ajoutez les piles jetables en 1 clic à votre liste d'achats Home Assistant ou copiez-les dans le presse-papiers.
<!-- ha-marketplace:exclude-start -->
* **⚠️ Important lors de la mise à jour depuis `v1.x`** : Supprimez dans *Paramètres → Tableaux de bord → Ressources* l'ancienne ressource `/local/...` (gardez `/hacsfiles/...` avec HACS ou recréez le module JS avec `?v=2.1.0` en manuel) et videz le cache (`Ctrl + F5` / *Réinitialiser le cache frontend* dans Companion).
<!-- ha-marketplace:exclude-end -->


