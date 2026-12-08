# 🌍 Locales / Переводы (`Battery Manager Card`)

Поддерживаются **два сценария**:
1. **Мгновенный пользовательский перевод без пересборки (`custom_locale_url`)** — любой пользователь Home Assistant может положить свой `<lang>.json` в `/config/www/<lang>.json` и указать `/local/<lang>.json` в визуальном редакторе карточки или мини-бейджа. Готовый пример полного перевода на нидерландский язык (`Nederlands`) лежит в [`locales/examples/nl.json`](examples/nl.json).
2. **Официальные вшитые языки (`locales/*.json`)** — упаковываются в компактную таблицу `I18N_KEYS` + `I18N_PACKS` внутри единого `battery-manager-card.js` (`"filename": "battery-manager-card.js"`, ~`1.5 КБ gzip` на один язык, без проблем кэширования чанков в HA Companion).

---

## Вариант А: Проверить или использовать свой перевод прямо в Home Assistant

1. Скопируйте шаблон `locales/en.json` (или возьмите готовый пример `locales/examples/nl.json`) и переведите значения справа от двоеточия, сохранив подстановки `{0}`.
2. Загрузите файл в папку `/config/www/` вашего Home Assistant (например `/config/www/nl.json`).
3. В настройках карточки или бейджа в поле **«Свой JSON-файл перевода (`/local/...`)»** (`custom_locale_url`) пропишите `/local/nl.json` (или просто `nl.json`).
   - Внешние адреса (`http://`, `https://`) и выход за пределы `/local/` или `/hacsfiles/` заблокированы в целях безопасности.
   - Если каких-то ключей в вашем файле нет, карточка автоматически подставит английский текст без ошибок.
4. Пришлите готовый JSON-файл в [GitHub Issues](https://github.com/Eugen417/battery-manager-card/issues), чтобы мы включили его в официальный релиз.

---

## Вариант Б: Вшить новый язык в релиз карточки (для мейнтейнера)

1. Положите проверенный файл `<lang>.json` (код по стандарту BCP-47 в нижнем регистре: `nl.json`, `it.json`, `pl.json`, `uk.json`, `pt-br.json`) в корневую папку `locales/`.
2. Запустите zero-dependency синхронизацию на стандартном Node.js:
   ```bash
   node scripts/sync-locales.mjs
   ```
   Скрипт проверит 100%-е совпадение ключей и плейсхолдеров `{0}` во всех `locales/*.json` (и заодно в `locales/examples/*.json`) и обновит блок `I18N` в `battery-manager-card.js`.
3. Проверка без изменения файлов (используется в CI):
   ```bash
   node scripts/sync-locales.mjs --check
   ```
