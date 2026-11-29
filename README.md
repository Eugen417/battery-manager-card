# ⚡ Battery Manager Card `v2.0.0`

<p align="left">
  <img src="badges/hacs.svg" alt="HACS: CUSTOM" height="28">
  <img src="badges/release.svg" alt="RELEASE: V2.0.0" height="28">
  <img src="badges/home_assistant.svg" alt="HOME ASSISTANT: 2026.9+" height="28">
  <img src="badges/battery_notes.svg" alt="BATTERY NOTES: V3.9+" height="28">
  <img src="badges/license.svg" alt="LICENSE: MIT" height="28">
</p>

[🇷🇺 Русский](#-русский) | [🇬🇧 English](#-english) | [🇩🇪 Deutsch](#-deutsch) | [🇪🇸 Español](#-español) | [🇫🇷 Français](#-français)

---

## 🇷🇺 Русский

Премиальный компактный комбайн мониторинга и прогнозирования элементов питания для **Home Assistant 2026.9+**, созданный в пару к интеграции **[HA-Battery-Notes v3.9+](https://github.com/andrew-codechimp/HA-Battery-Notes)** (с автоматической поддержкой и стандартных сенсоров `device_class: battery`).

В комплект одного JS-модуля входят:
1. **`custom:battery-manager-card`** — основная карточка с интерактивным энергетическим HUD, свёрнутыми по умолчанию аккордеонами списков и прогнозом замен (ETA).
2. **`custom:battery-manager-badge`** — компактная капсула-бейдж (`32 px`) для шапки дашборда.

### ✨ Ключевые возможности `v2.0.0`
* 🪗 **Двухуровневая компактность (Origami Architecture)**:
  * **Мидл HUD (`middle`, по умолчанию):** показывает компактную шапку, живое интерактивное кольцо здоровья парка и 3 мини-плитки сводки, а **все списки устройств по комнатам/статусам/типам свёрнуты в аккордеоны**.
  * **Капсула (`compact`):** вся карточка сложена в одну тонкую строку (`1 row`) с живым орбом заряда и сводкой; раскрывается по клику.
  * **Умный режим (`smart`):** карточка сложена в узкую капсулу, пока всё в норме, и автоматически раскрывает HUD при разряде или скорой замене (`≤ 7 дн.`).
* 🔮 **Движок прогнозирования батарей (ETA Forecast)**:
  * Расчёт реальной скорости разряда (`%/дн.`), остатка дней до порога замены (`~14 дн.`) и расчётной даты замены на базе `battery_last_replaced`, а при отсутствии истории — деликатная базовая оценка по химии элемента (`≈`).
  * Вкладка **«Прогноз»** формирует таймлайн ближайших замен (`до 7 дн.`, `8–30 дн.`, `> 30 дн.`) и **30-дневный прогноз закупок**.
* 🎨 **4 авторских стиля поверхности (включая полноценную Светлую тему)**:
  * **`Adaptive Prism` («Хамелеон»):** автоматически переключает светлую или тёмную палитру вслед за темой Home Assistant.
  * **`Pearl Quartz` («Белый кварц»):** фирменная воздушная светлая тема с высокой контрастностью текста и индикаторов.
  * **`Obsidian Pulse` («Обсидиановый импульс»):** глубокое тёмное матовое стекло с живым энергетическим свечением фона.
  * **`Titanium Silk` («Шёлковый титан»):** спокойная матовая поверхность без `backdrop-filter` (идеально для настенных панелей).
* 🧬 **Живые интерактивные SVG-ячейки (Zero external assets)**:
  * Автоматическое распознавание реального форм-фактора (`CR2032` таблетка, `AA/AAA` цилиндр, `9V Крона`, `18650 / Li-Ion`, встроенный АКБ) с переливающимся жидким уровнем заряда и ионными пузырьками при зарядке.
  * Клик по сегментам кольца здоровья или плиткам вкладки **«Склад»** мгновенно фильтрует устройства, а список покупок копируется в буфер обмена в 1 клик.
* 🛡️ **Паспорт ячейки и безопасная отметка замены**:
  * Клик по строке открывает график `hass-more-info` (включая оффлайн/зависшие датчики).
  * Встроенный паспорт ячейки показывает заметку `note`, дату замены и двухшаговую кнопку обновления даты (`↻` → `Подтвердить ✓`) с защитой от случайного нажатия.
* 📐 **Секции HA (`Sections`) и `getConfigForm()`**: свободный ресайз от `3` до `12` колонок и нативный визуальный редактор без YAML (6 языков: `RU`, `EN`, `DE`, `ES`, `FR`, `UK`).

### 🛠 Установка
1. Установите через **HACS** (Пользовательский репозиторий категории **Dashboard / Lovelace**) либо скопируйте `battery-manager-card.js` в `/config/www/battery-manager-card/`.
2. При ручной установке добавьте ресурс `/local/battery-manager-card/battery-manager-card.js?v=2.0.0` (`Модуль JavaScript`) и обновите кэш браузера.

---

## 🇬🇧 English

Next-generation compact battery monitoring & predictive maintenance suite for **Home Assistant 2026.9+**, built for **[HA-Battery-Notes v3.9+](https://github.com/andrew-codechimp/HA-Battery-Notes)** (while seamlessly supporting native `device_class: battery` sensors with automatic `source_entity_id` deduplication).

Registers two Lovelace elements in a single zero-dependency module:
1. **`custom:battery-manager-card`** — Interactive Energy HUD with collapsed-by-default Origami list accordions & ETA forecasts.
2. **`custom:battery-manager-badge`** — Compact `32 px` header pill badge.

### ✨ Highlights in `v2.0.0`
* 🪗 **Origami Multi-Density Modes (`compact` / `middle` / `smart` / `expanded`)**: Defaults to **Middle HUD** with all room/status/type list accordions neatly collapsed until tapped, or folds completely into a 1-row capsule strip.
* 🔮 **Predictive Battery Runway (ETA Engine)**: Calculates daily drain rate, remaining days to threshold, predicted replacement dates, and a **30-day shopping forecast** (using replacement history or optional chemistry baseline).
* 🎨 **4 Signature Surface Presets**: **`Adaptive Prism`** (auto Light/Dark), **`Pearl Quartz`** (dedicated crisp Light theme), **`Obsidian Pulse`** (deep dark glass), and **`Titanium Silk`** (zero-blur matte for wall tablets).
* 🧬 **Live Interactive Vector Cells**: True-to-life animated SVG silhouettes (`CR2032` coin, `AA/AAA` cylinder, `9V` snap pack, `18650/Li-Ion`, built-in pack) with liquid wave fill, charging bubbles, interactive donut ring filtering, 1-click clipboard shopping list, and safe 2-tap `set_battery_replaced` confirmation.

### 🧩 YAML Examples

```yaml
# Default Middle HUD (lists collapsed by default, auto Light/Dark)
type: custom:battery-manager-card
theme_preset: prism_auto
display_mode: middle
lists_collapsed: true
group_by: area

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

Kompakte Energie- und Prognose-Suite für **Home Assistant 2026.9+**, optimiert für **[HA-Battery-Notes v3.9+](https://github.com/andrew-codechimp/HA-Battery-Notes)** sowie native `battery`-Sensoren.

* **Origami-Kompaktmodi**: **Middle HUD** (Zusammenfassung + standardmäßig eingeklappte Raum-/Status-Akkordeons), **Kapsel-Leiste** (1 Zeile) und **Smart Origami**.
* **ETA-Wechselprognose**: Berechnet täglichen Verbrauch (`%/T`), verbleibende Tage bis zum Schwellenwert und eine **30-Tage-Einkaufsprognose**.
* **4 Oberflächen-Designs**: **`Adaptive Prism`** (Auto Hell/Dunkel), **`Pearl Quartz`** (Helles Quarz-Design), **`Obsidian Pulse`** (Dunkles Milchglas) und **`Titanium Silk`** (Matt ohne Blur).
* **Animierte SVG-Zellen & Header-Badge**: Realistische Vektor-Formate (`CR2032`, `AA/AAA`, `9V`, `18650`), Kopieren der Einkaufsliste und `custom:battery-manager-badge`.

---

## 🇪🇸 Español

Suite compacta de monitoreo y pronóstico energético para **Home Assistant 2026.9+**, diseñada para **[HA-Battery-Notes v3.9+](https://github.com/andrew-codechimp/HA-Battery-Notes)** y sensores `battery` estándar.

* **Modos Origami (`middle`, `compact`, `smart`)**: Listas agrupadas por áreas, estado o tipo **plegadas por defecto**.
* **Motor de pronóstico ETA**: Estima los días restantes, la fecha de reemplazo y la lista de compras a 30 días.
* **4 estilos exclusivos**: **`Adaptive Prism`** (Auto Claro/Oscuro), **`Pearl Quartz`** (Tema Claro), **`Obsidian Pulse`** (Cristal Oscuro) y **`Titanium Silk`** (Mate).
* **Celdas SVG interactivas e insignia superior**: Formatos `CR2032`, `AA/AAA`, `9V`, `18650` animados y `custom:battery-manager-badge`.

---

## 🇫🇷 Français

Suite compacte de suivi et de prévision des batteries pour **Home Assistant 2026.9+**, conçue pour **[HA-Battery-Notes v3.9+](https://github.com/andrew-codechimp/HA-Battery-Notes)** et les capteurs `battery` natifs.

* **Compacité Origami (`middle`, `compact`, `smart`)** : HUD interactif avec accordéons de pièces/types **repliés par défaut**.
* **Prévision ETA** : Calcule le taux de décharge quotidien, l'autonomie restante et les achats à prévoir sous 30 jours.
* **4 styles exclusifs** : **`Adaptive Prism`** (Auto Clair/Sombre), **`Pearl Quartz`** (Thème Clair), **`Obsidian Pulse`** (Verre Sombre) et **`Titanium Silk`** (Mat sans flou).
* **Cellules SVG vivantes & Badge** : Silhouettes `CR2032`, `AA/AAA`, `9V`, `18650` animées et `custom:battery-manager-badge`.

