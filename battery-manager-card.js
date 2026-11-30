/**
 * Battery Manager Card & Header Badge — v2.0.6b1 (HA 2026.9+ Edition)
 *
 * Registers:
 *   1. custom:battery-manager-card   (Origami HUD, Collapsible Lists, ETA Forecast & Live SVG Cells)
 *   2. custom:battery-manager-badge  (Compact Header Pill Badge)
 */

const CARD_VERSION = "2.0.6b1";
const BADGE_THROTTLE_MS = 1200;

console.info(
  `%c ⚡ BATTERY-MANAGER-SUITE %c v${CARD_VERSION} `,
  "color:#fff;background:#0f172a;font-weight:700;padding:2px 7px;border-radius:4px 0 0 4px;",
  "color:#052e16;background:#34d399;font-weight:700;padding:2px 7px;border-radius:0 4px 4px 0;"
);

const I18N = {
  ru: {
    native_name: "Русский",
    card_name: "Менеджер батарей",
    card_desc: "Компактный контроль батарей со свёрнутыми списками, прогнозом замены ETA и живыми SVG-ячейками",
    badge_name: "Батареи: Мини-бейдж",
    badge_desc: "Компактная капсула состояния батарей и ближайшего прогноза в шапку дашборда",
    title_default: "Контроль батарей",
    sub_all_ok: "Все {0} в норме",
    sub_attention: "Внимание: {0}",
    sub_charging: "Зарядка: {0}",
    sub_next_eta: "Замена {0}",
    sub_next_charge: "К зарядке {0}",
    sub_urgent_replace: "Срочно заменить",
    sub_urgent_charge: "⚡ Срочно зарядить",
    sub_avg: "Ø {0}%",
    tab_overview: "Обзор",
    tab_attention: "Внимание",
    tab_forecast: "Прогноз",
    tab_inventory: "Склад",
    hud_healthy: "В норме",
    hud_attention: "Внимание",
    hud_next_replace: "Замена",
    hud_next_charge: "К зарядке",
    hud_none_soon: "> 30 дн.",
    hud_filter_active: "Фильтр: {0} (сбросить)",
    search_ph: "Поиск: устройство, комната, тип...",
    expand_all: "Развернуть все списки",
    collapse_all: "Свернуть все списки",
    fold_card: "Свернуть / развернуть карточку",
    grp_area: "Комнаты",
    grp_status: "Статус",
    grp_type: "Типы",
    grp_flat: "Список",
    area_unassigned: "Без комнаты",
    rechargeable_type: "Аккумулятор",
    st_good: "В норме",
    st_warning: "Скоро замена",
    st_warn_charge: "Скоро на зарядку",
    st_critical: "Критично",
    st_need_replace: "Требуют замены",
    st_need_charge: "Требуют зарядки",
    st_offline: "Нет связи / завис",
    st_charging: "Заряжается",
    devices_cnt: "{0} устр.",
    pcs: "шт.",
    days_short: "дн.",
    months_short: "мес.",
    per_day: "%/дн.",
    eta_now: "Срочно",
    eta_replace_now: "Заменить",
    eta_charge_now: "⚡ Зарядить",
    eta_in_days: "~{0} дн.",
    eta_in_months: "~{0} мес.",
    eta_over_year: "> 1 года",
    eta_no_data: "Сбор истории",
    eta_chem_hint: "≈ оценка по типу",
    eta_hist_hint: "по истории замен",
    hz_urgent: "Срочно · до 7 дней",
    hz_month: "Планово · 8–30 дней",
    hz_safe: "Запас хода · более 30 дней",
    forecast_summary_30d: "Прогноз закупки на 30 дн.",
    forecast_all_calm: "В ближайшие 30 дней замен не прогнозируется",
    no_forecast_items: "Недостаточно данных для расчёта прогноза",
    att_all_good: "Все элементы питания работают штатно",
    att_banner_crit: "На замену: {0}",
    att_banner_offline: "Нет связи: {0}",
    att_banner_stale: "Зависли: {0}",
    att_banner_charge: "На зарядку: {0}",
    att_banner_charging: "⚡ Заряжается: {0}",
    chg_badge: "⚡ Зарядка",
    inv_to_charge: "Зарядить сейчас (<{0}%)",
    inv_to_buy_now: "Купить срочно (<{0}%)",
    inv_to_buy_30d: "Понадобятся за 30 дней (прогноз)",
    inv_all_stocked: "Срочных закупок и зарядки не требуется",
    inv_in_home: "Парк элементов в доме",
    inv_copy_btn: "Скопировать список",
    inv_copied_btn: "Скопировано!",
    inv_copied: "Список покупок скопирован в буфер",
    inv_copy_manual: "Выделите и скопируйте список:",
    inv_filter_tip: "Нажмите на плитку типа, чтобы показать устройства",
    drw_type: "Форм-фактор",
    drw_area: "Пространство",
    drw_replaced: "Последняя замена",
    drw_charged: "Последняя зарядка",
    drw_reported: "Отчёт датчика",
    drw_drain: "Темп разряда",
    drw_eta: "Прогноз ресурса",
    drw_note: "Заметка",
    drw_history: "График HA",
    drw_mark_replaced: "Обновить дату замены",
    drw_mark_charged: "Отметить зарядку",
    drw_confirm: "Подтвердить ✓",
    toast_replaced: "✓ Дата замены обновлена: {0}",
    toast_charged: "✓ Дата зарядки обновлена: {0}",
    toast_replace_err: "Не удалось вызвать сервис Battery Notes",
    never_replaced: "Не указана",
    stale_ago: "{0} дн. назад",
    sleep_cached: "💤 в сне",
    ed_title: "Свой заголовок карточки (необязательно)",
    ed_theme: "Фирменный стиль оформления",
    ed_theme_prism: "Хамелеон — Адаптивная призма (Авто Светлая / Тёмная)",
    ed_theme_quartz: "Белый кварц — Светлая фарфоровая тема",
    ed_theme_obsidian: "Обсидиановый импульс — Тёмное матовое стекло",
    ed_theme_titanium: "Шёлковый титан — Спокойный мат (без размытия)",
    ed_display_mode: "Компактность при открытии",
    ed_mode_middle: "Мидл HUD (сводка + свёрнутые списки)",
    ed_mode_compact: "Капсула (1 тонкая строка)",
    ed_mode_smart: "Умный (капсула в норме → HUD при проблемах)",
    ed_mode_expanded: "Развёрнутый вид",
    ed_lists_collapsed: "Сворачивать аккордеоны списков по умолчанию",
    ed_group_by: "Группировка устройств в списках",
    ed_default_tab: "Стартовая вкладка",
    ed_threshold: "Порог замены батареек (%)",
    ed_charge_threshold: "Порог зарядки аккумуляторов (%)",
    ed_warning_threshold: "Порог предупреждения «Скоро» (%)",
    ed_offline_grace_hours: "Игнорировать кратковременный сон / оффлайн (часов, 0 = сразу во Внимание)",
    ed_stale_days: "Дней без отчёта до статуса «Завис» (0 = выкл)",
    ed_chem_estimate: "Оценочный прогноз по химии, если нет даты замены",
    ed_ambient_pulse: "Живое энергетическое свечение фона",
    ed_hide_good: "Скрывать карточку, если все устройства в норме",
    ed_lang: "Язык интерфейса карточки",
    ed_badge_mode: "Режим отображения мини-бейджа",
    ed_badge_smart: "Умный (средний заряд / проблемы)",
    ed_badge_problems: "Только проблемы (скрывать, если 0)",
    ed_badge_forecast: "Ближайший прогноз замены"
  },
  en: {
    native_name: "English",
    card_name: "Battery Manager",
    card_desc: "Compact Origami battery monitor with collapsed lists, ETA replacement forecast & live SVG cells",
    badge_name: "Batteries: Header Badge",
    badge_desc: "Compact battery health & upcoming replacement pill badge for dashboard headers",
    title_default: "Battery Monitor",
    sub_all_ok: "All {0} healthy",
    sub_attention: "Attention: {0}",
    sub_charging: "Charging: {0}",
    sub_next_eta: "Next {0}",
    sub_next_charge: "Charge {0}",
    sub_urgent_replace: "Replace now",
    sub_urgent_charge: "⚡ Recharge now",
    sub_avg: "Ø {0}%",
    tab_overview: "Overview",
    tab_attention: "Attention",
    tab_forecast: "Forecast",
    tab_inventory: "Inventory",
    hud_healthy: "Healthy",
    hud_attention: "Attention",
    hud_next_replace: "Next ETA",
    hud_next_charge: "Next charge",
    hud_none_soon: "> 30 d.",
    hud_filter_active: "Filter: {0} (clear)",
    search_ph: "Search device, room or cell type...",
    expand_all: "Expand all groups",
    collapse_all: "Collapse all groups",
    fold_card: "Fold / unfold card",
    grp_area: "Rooms",
    grp_status: "Status",
    grp_type: "Types",
    grp_flat: "Flat list",
    area_unassigned: "Unassigned",
    rechargeable_type: "Rechargeable",
    st_good: "Healthy",
    st_warning: "Replace soon",
    st_warn_charge: "Charge soon",
    st_critical: "Critical",
    st_need_replace: "Need replacement",
    st_need_charge: "Need charging",
    st_offline: "Offline / Stale",
    st_charging: "Charging",
    devices_cnt: "{0} dev.",
    pcs: "pcs",
    days_short: "d.",
    months_short: "mo.",
    per_day: "%/d",
    eta_now: "Now",
    eta_replace_now: "Replace",
    eta_charge_now: "⚡ Recharge",
    eta_in_days: "~{0} d.",
    eta_in_months: "~{0} mo.",
    eta_over_year: "> 1 yr",
    eta_no_data: "Learning",
    eta_chem_hint: "≈ chemistry est.",
    eta_hist_hint: "from history",
    hz_urgent: "Urgent · within 7 days",
    hz_month: "Upcoming · 8–30 days",
    hz_safe: "Long runway · over 30 days",
    forecast_summary_30d: "30-Day Shopping Forecast",
    forecast_all_calm: "No battery replacements predicted in the next 30 days",
    no_forecast_items: "Not enough telemetry to estimate battery runway",
    att_all_good: "All battery-powered devices are healthy",
    att_banner_crit: "Replace: {0}",
    att_banner_offline: "Offline: {0}",
    att_banner_stale: "Stale: {0}",
    att_banner_charge: "Charge: {0}",
    att_banner_charging: "⚡ Charging: {0}",
    chg_badge: "⚡ Charging",
    inv_to_charge: "Recharge now (<{0}%)",
    inv_to_buy_now: "Buy urgently (<{0}%)",
    inv_to_buy_30d: "Needed within 30 days (forecast)",
    inv_all_stocked: "No urgent charging or purchases needed",
    inv_in_home: "Active Home Cell Fleet",
    inv_copy_btn: "Copy shopping list",
    inv_copied_btn: "Copied!",
    inv_copied: "Shopping list copied to clipboard",
    inv_copy_manual: "Select and copy the list:",
    inv_filter_tip: "Tap any cell tile to inspect matching devices",
    drw_type: "Cell format",
    drw_area: "Area",
    drw_replaced: "Last replaced",
    drw_charged: "Last charged",
    drw_reported: "Last report",
    drw_drain: "Drain rate",
    drw_eta: "Est. runway",
    drw_note: "Note",
    drw_history: "HA History",
    drw_mark_replaced: "Mark replaced today",
    drw_mark_charged: "Mark charged today",
    drw_confirm: "Confirm ✓",
    toast_replaced: "✓ Replacement date updated: {0}",
    toast_charged: "✓ Charge date updated: {0}",
    toast_replace_err: "Failed to call Battery Notes service",
    never_replaced: "Not recorded",
    stale_ago: "{0} d. ago",
    sleep_cached: "💤 sleeping",
    ed_title: "Custom card title (optional)",
    ed_theme: "Signature surface style",
    ed_theme_prism: "Adaptive Prism — Auto Light / Dark",
    ed_theme_quartz: "Pearl Quartz — Crisp Light Theme",
    ed_theme_obsidian: "Obsidian Pulse — Deep Dark Glass",
    ed_theme_titanium: "Titanium Silk — Matte Minimalist (no blur)",
    ed_display_mode: "Initial compactness mode",
    ed_mode_middle: "Middle HUD (summary + collapsed lists)",
    ed_mode_compact: "Capsule Strip (1 compact row)",
    ed_mode_smart: "Smart Origami (capsule when OK → HUD on alert)",
    ed_mode_expanded: "Expanded View",
    ed_lists_collapsed: "Collapse list accordions by default",
    ed_group_by: "Group devices by",
    ed_default_tab: "Default active tab",
    ed_threshold: "Disposable battery low threshold (%)",
    ed_charge_threshold: "Rechargeable battery low threshold (%)",
    ed_warning_threshold: "Replace-soon warning threshold (%)",
    ed_offline_grace_hours: "Ignore brief sleep / offline before alert (hours, 0 = immediate)",
    ed_stale_days: "Days without report before Stale (0 = off)",
    ed_chem_estimate: "Use chemistry baseline estimate when history is missing",
    ed_ambient_pulse: "Enable subtle ambient energy glow",
    ed_hide_good: "Hide card completely when all devices are healthy",
    ed_lang: "Card interface language",
    ed_badge_mode: "Header badge display mode",
    ed_badge_smart: "Smart (average % or alerts)",
    ed_badge_problems: "Alerts only (auto-hide when 0)",
    ed_badge_forecast: "Nearest replacement ETA"
  },
  de: {
    native_name: "Deutsch",
    card_name: "Batterie-Manager",
    card_desc: "Kompakter Batterie-Monitor mit eingeklappten Listen, ETA-Wechselprognose & animierten SVG-Zellen",
    badge_name: "Batterien: Header-Badge",
    badge_desc: "Kompakte Batteriezustands- und Prognose-Pille für Dashboard-Kopfzeilen",
    title_default: "Batterie-Monitor",
    sub_all_ok: "Alle {0} intakt",
    sub_attention: "Achtung: {0}",
    sub_charging: "Lädt: {0}",
    sub_next_eta: "Wechsel {0}",
    sub_next_charge: "Laden {0}",
    sub_urgent_replace: "Sofort wechseln",
    sub_urgent_charge: "⚡ Jetzt laden",
    sub_avg: "Ø {0}%",
    tab_overview: "Übersicht",
    tab_attention: "Achtung",
    tab_forecast: "Prognose",
    tab_inventory: "Bestand",
    hud_healthy: "Intakt",
    hud_attention: "Achtung",
    hud_next_replace: "Wechsel",
    hud_next_charge: "Aufladen",
    hud_none_soon: "> 30 T.",
    hud_filter_active: "Filter: {0} (löschen)",
    search_ph: "Gerät, Raum oder Zelltyp suchen...",
    expand_all: "Alle Gruppen ausklappen",
    collapse_all: "Alle Gruppen einklappen",
    fold_card: "Karte ein- / ausklappen",
    grp_area: "Räume",
    grp_status: "Status",
    grp_type: "Typen",
    grp_flat: "Liste",
    area_unassigned: "Ohne Raum",
    rechargeable_type: "Akku",
    st_good: "In Ordnung",
    st_warning: "Bald wechseln",
    st_warn_charge: "Bald laden",
    st_critical: "Kritisch",
    st_need_replace: "Wechsel nötig",
    st_need_charge: "Aufladen nötig",
    st_offline: "Offline / Inaktiv",
    st_charging: "Wird geladen",
    devices_cnt: "{0} Ger.",
    pcs: "Stk.",
    days_short: "T.",
    months_short: "Mon.",
    per_day: "%/T",
    eta_now: "Sofort",
    eta_replace_now: "Wechseln",
    eta_charge_now: "⚡ Laden",
    eta_in_days: "~{0} T.",
    eta_in_months: "~{0} Mon.",
    eta_over_year: "> 1 J.",
    eta_no_data: "Lernphase",
    eta_chem_hint: "≈ Chemie-Schätz.",
    eta_hist_hint: "aus Historie",
    hz_urgent: "Dringend · bis 7 Tage",
    hz_month: "Geplant · 8–30 Tage",
    hz_safe: "Reserve · über 30 Tage",
    forecast_summary_30d: "30-Tage-Einkaufsprognose",
    forecast_all_calm: "Keine Batteriewechsel in den nächsten 30 Tagen prognostiziert",
    no_forecast_items: "Nicht genügend Daten für eine Laufzeitprognose",
    att_all_good: "Alle batteriebetriebenen Geräte arbeiten normal",
    att_banner_crit: "Wechseln: {0}",
    att_banner_offline: "Offline: {0}",
    att_banner_stale: "Inaktiv: {0}",
    att_banner_charge: "Laden: {0}",
    att_banner_charging: "⚡ Lädt: {0}",
    chg_badge: "⚡ Lädt",
    inv_to_charge: "Jetzt laden (<{0}%)",
    inv_to_buy_now: "Dringend kaufen (<{0}%)",
    inv_to_buy_30d: "Bedarf in 30 Tagen (Prognose)",
    inv_all_stocked: "Kein dringendes Laden oder Kaufen erforderlich",
    inv_in_home: "Aktiver Batteriebestand im Haus",
    inv_copy_btn: "Liste kopieren",
    inv_copied_btn: "Kopiert!",
    inv_copied: "Einkaufsliste in die Zwischenablage kopiert",
    inv_copy_manual: "Liste markieren und kopieren:",
    inv_filter_tip: "Tippen Sie auf einen Typ, um Geräte anzuzeigen",
    drw_type: "Zellformat",
    drw_area: "Bereich",
    drw_replaced: "Letzter Wechsel",
    drw_charged: "Zuletzt geladen",
    drw_reported: "Letzte Meldung",
    drw_drain: "Verbrauch",
    drw_eta: "Restlaufzeit",
    drw_note: "Notiz",
    drw_history: "HA-Verlauf",
    drw_mark_replaced: "Wechsel heute speichern",
    drw_mark_charged: "Ladung heute speichern",
    drw_confirm: "Bestätigen ✓",
    toast_replaced: "✓ Wechseldatum aktualisiert: {0}",
    toast_charged: "✓ Ladedatum aktualisiert: {0}",
    toast_replace_err: "Battery-Notes-Dienst konnte nicht aufgerufen werden",
    never_replaced: "Nicht erfasst",
    stale_ago: "vor {0} T.",
    sleep_cached: "💤 Ruhemodus",
    ed_title: "Eigener Kartentitel (optional)",
    ed_theme: "Oberflächen-Design",
    ed_theme_prism: "Adaptive Prism — Auto Hell / Dunkel",
    ed_theme_quartz: "Pearl Quartz — Helles Quarz-Design",
    ed_theme_obsidian: "Obsidian Pulse — Dunkles Milchglas",
    ed_theme_titanium: "Titanium Silk — Matt Minimalistisch (ohne Blur)",
    ed_display_mode: "Kompaktmodus beim Öffnen",
    ed_mode_middle: "Middle HUD (Übersicht + eingeklappte Listen)",
    ed_mode_compact: "Kapsel-Leiste (1 schmale Zeile)",
    ed_mode_smart: "Smart Origami (Kapsel bei OK → HUD bei Warnung)",
    ed_mode_expanded: "Ausgeklappter Modus",
    ed_lists_collapsed: "Listen-Akkordeons standardmäßig einklappen",
    ed_group_by: "Geräte gruppieren nach",
    ed_default_tab: "Standard-Tab",
    ed_threshold: "Schwellenwert Batterien (%)",
    ed_charge_threshold: "Schwellenwert Akkus (%)",
    ed_warning_threshold: "Vorwarnung „Bald wechseln“ (%)",
    ed_offline_grace_hours: "Kurzen Ruhemodus / Offline ignorieren (Stunden, 0 = sofort Warnung)",
    ed_stale_days: "Tage ohne Meldung bis Inaktiv (0 = aus)",
    ed_chem_estimate: "Chemie-Schätzung nutzen, wenn Wechseldatum fehlt",
    ed_ambient_pulse: "Dezentes Energie-Hintergrundleuchten",
    ed_hide_good: "Karte ausblenden, wenn alle Geräte intakt sind",
    ed_lang: "Sprache der Karte",
    ed_badge_mode: "Anzeigemodus Header-Badge",
    ed_badge_smart: "Smart (Durchschnitt % oder Warnungen)",
    ed_badge_problems: "Nur Warnungen (ausblenden bei 0)",
    ed_badge_forecast: "Nächste Wechselprognose"
  },
  es: {
    native_name: "Español",
    card_name: "Gestor de Baterías",
    card_desc: "Control compacto de baterías con listas plegadas, pronóstico ETA y celdas SVG animadas",
    badge_name: "Baterías: Insignia",
    badge_desc: "Píldora compacta del estado y pronóstico de baterías para el encabezado",
    title_default: "Control de Baterías",
    sub_all_ok: "Los {0} en orden",
    sub_attention: "Atención: {0}",
    sub_charging: "Cargando: {0}",
    sub_next_eta: "Cambio {0}",
    sub_next_charge: "Carga {0}",
    sub_urgent_replace: "Cambiar ya",
    sub_urgent_charge: "⚡ Cargar ya",
    sub_avg: "Ø {0}%",
    tab_overview: "Resumen",
    tab_attention: "Atención",
    tab_forecast: "Pronóstico",
    tab_inventory: "Inventario",
    hud_healthy: "En orden",
    hud_attention: "Atención",
    hud_next_replace: "Cambio",
    hud_next_charge: "Recarga",
    hud_none_soon: "> 30 d.",
    hud_filter_active: "Filtro: {0} (limpiar)",
    search_ph: "Buscar dispositivo, área o tipo...",
    expand_all: "Expandir todos los grupos",
    collapse_all: "Plegar todos los grupos",
    fold_card: "Plegar / desplegar tarjeta",
    grp_area: "Áreas",
    grp_status: "Estado",
    grp_type: "Tipos",
    grp_flat: "Lista",
    area_unassigned: "Sin área",
    rechargeable_type: "Recargable",
    st_good: "En orden",
    st_warning: "Cambiar pronto",
    st_warn_charge: "Cargar pronto",
    st_critical: "Crítico",
    st_need_replace: "Requieren cambio",
    st_need_charge: "Requieren carga",
    st_offline: "Sin conexión",
    st_charging: "Cargando",
    devices_cnt: "{0} disp.",
    pcs: "uds.",
    days_short: "d.",
    months_short: "mes.",
    per_day: "%/d",
    eta_now: "Ya",
    eta_replace_now: "Cambiar",
    eta_charge_now: "⚡ Cargar",
    eta_in_days: "~{0} d.",
    eta_in_months: "~{0} mes.",
    eta_over_year: "> 1 año",
    eta_no_data: "Aprendiendo",
    eta_chem_hint: "≈ est. química",
    eta_hist_hint: "por historial",
    hz_urgent: "Urgente · hasta 7 días",
    hz_month: "Próximo · 8–30 días",
    hz_safe: "Reserva · más de 30 días",
    forecast_summary_30d: "Pronóstico de compra (30 días)",
    forecast_all_calm: "No se prevén reemplazos en los próximos 30 días",
    no_forecast_items: "Datos insuficientes para calcular pronóstico",
    att_all_good: "Todos los dispositivos funcionan correctamente",
    att_banner_crit: "Cambiar: {0}",
    att_banner_offline: "Offline: {0}",
    att_banner_stale: "Inactivos: {0}",
    att_banner_charge: "Cargar: {0}",
    att_banner_charging: "⚡ Cargando: {0}",
    chg_badge: "⚡ Carga",
    inv_to_charge: "Cargar ahora (<{0}%)",
    inv_to_buy_now: "Comprar urgente (<{0}%)",
    inv_to_buy_30d: "Necesarias en 30 días (pronóstico)",
    inv_all_stocked: "No se requiere carga ni compra urgente",
    inv_in_home: "Parque de baterías en casa",
    inv_copy_btn: "Copiar lista",
    inv_copied_btn: "¡Copiado!",
    inv_copied: "Lista de compra copiada al portapapeles",
    inv_copy_manual: "Seleccione y copie la lista:",
    inv_filter_tip: "Toca un tipo para ver sus dispositivos",
    drw_type: "Formato",
    drw_area: "Área",
    drw_replaced: "Último cambio",
    drw_charged: "Última carga",
    drw_reported: "Último reporte",
    drw_drain: "Descarga",
    drw_eta: "Autonomía est.",
    drw_note: "Nota",
    drw_history: "Historial HA",
    drw_mark_replaced: "Marcar cambio hoy",
    drw_mark_charged: "Marcar carga hoy",
    drw_confirm: "Confirmar ✓",
    toast_replaced: "✓ Fecha de cambio actualizada: {0}",
    toast_charged: "✓ Fecha de carga actualizada: {0}",
    toast_replace_err: "Error al llamar al servicio Battery Notes",
    never_replaced: "Sin registro",
    stale_ago: "hace {0} d.",
    sleep_cached: "💤 en reposo",
    ed_title: "Título personalizado (opcional)",
    ed_theme: "Estilo de superficie",
    ed_theme_prism: "Adaptive Prism — Auto Claro / Oscuro",
    ed_theme_quartz: "Pearl Quartz — Tema Claro Cuarzo",
    ed_theme_obsidian: "Obsidian Pulse — Cristal Oscuro",
    ed_theme_titanium: "Titanium Silk — Mate Minimalista (sin blur)",
    ed_display_mode: "Modo de compacidad inicial",
    ed_mode_middle: "Middle HUD (resumen + listas plegadas)",
    ed_mode_compact: "Cápsula (1 fila compacta)",
    ed_mode_smart: "Smart Origami (cápsula si OK → HUD en alerta)",
    ed_mode_expanded: "Vista expandida",
    ed_lists_collapsed: "Plegar acordeones de listas por defecto",
    ed_group_by: "Agrupar dispositivos por",
    ed_default_tab: "Pestaña inicial",
    ed_threshold: "Umbral pilas desechables (%)",
    ed_charge_threshold: "Umbral baterías recargables (%)",
    ed_warning_threshold: "Umbral de aviso previo (%)",
    ed_offline_grace_hours: "Ignorar reposo / desconexión breve (horas, 0 = alerta inmediata)",
    ed_stale_days: "Días sin reporte para inactivo (0 = off)",
    ed_chem_estimate: "Usar estimación química si falta fecha de cambio",
    ed_ambient_pulse: "Brillo ambiental de energía en vivo",
    ed_hide_good: "Ocultar tarjeta si todo está bien",
    ed_lang: "Idioma de la tarjeta",
    ed_badge_mode: "Modo de insignia superior",
    ed_badge_smart: "Inteligente (promedio % o alertas)",
    ed_badge_problems: "Solo alertas (ocultar si 0)",
    ed_badge_forecast: "Próximo reemplazo ETA"
  },
  fr: {
    native_name: "Français",
    card_name: "Gestionnaire de Batteries",
    card_desc: "Suivi compact des batteries avec listes pliées, prévision ETA et cellules SVG animées",
    badge_name: "Batteries : Badge",
    badge_desc: "Pilule compacte d'état et de prévision des batteries pour l'en-tête",
    title_default: "Suivi des Batteries",
    sub_all_ok: "Les {0} sont OK",
    sub_attention: "Attention : {0}",
    sub_charging: "En charge : {0}",
    sub_next_eta: "Rempl. {0}",
    sub_next_charge: "Charge {0}",
    sub_urgent_replace: "Remplacer",
    sub_urgent_charge: "⚡ Recharger",
    sub_avg: "Ø {0}%",
    tab_overview: "Aperçu",
    tab_attention: "Attention",
    tab_forecast: "Prévision",
    tab_inventory: "Inventaire",
    hud_healthy: "En ordre",
    hud_attention: "Attention",
    hud_next_replace: "Rempl.",
    hud_next_charge: "Recharge",
    hud_none_soon: "> 30 j.",
    hud_filter_active: "Filtre : {0} (effacer)",
    search_ph: "Rechercher appareil, pièce ou type...",
    expand_all: "Déplier tous les groupes",
    collapse_all: "Replier tous les groupes",
    fold_card: "Plier / déplier la carte",
    grp_area: "Pièces",
    grp_status: "Statut",
    grp_type: "Types",
    grp_flat: "Liste",
    area_unassigned: "Sans pièce",
    rechargeable_type: "Batterie rech.",
    st_good: "En ordre",
    st_warning: "Bientôt à changer",
    st_warn_charge: "Bientôt à charger",
    st_critical: "Critique",
    st_need_replace: "À remplacer",
    st_need_charge: "À recharger",
    st_offline: "Hors ligne / Figé",
    st_charging: "En charge",
    devices_cnt: "{0} app.",
    pcs: "pcs",
    days_short: "j.",
    months_short: "m.",
    per_day: "%/j",
    eta_now: "Urgent",
    eta_replace_now: "Remplacer",
    eta_charge_now: "⚡ Charger",
    eta_in_days: "~{0} j.",
    eta_in_months: "~{0} m.",
    eta_over_year: "> 1 an",
    eta_no_data: "Apprentissage",
    eta_chem_hint: "≈ est. chimie",
    eta_hist_hint: "via historique",
    hz_urgent: "Urgent · sous 7 jours",
    hz_month: "Prévu · 8–30 jours",
    hz_safe: "Autonomie · plus de 30 jours",
    forecast_summary_30d: "Prévision d'achat sur 30 j.",
    forecast_all_calm: "Aucun remplacement prévu dans les 30 prochains jours",
    no_forecast_items: "Données insuffisantes pour estimer l'autonomie",
    att_all_good: "Tous les appareils fonctionnent normalement",
    att_banner_crit: "À remplacer : {0}",
    att_banner_offline: "Hors ligne : {0}",
    att_banner_stale: "Figés : {0}",
    att_banner_charge: "À charger : {0}",
    att_banner_charging: "⚡ En charge : {0}",
    chg_badge: "⚡ Charge",
    inv_to_charge: "Recharger (<{0}%)",
    inv_to_buy_now: "Acheter d'urgence (<{0}%)",
    inv_to_buy_30d: "À prévoir sous 30 jours",
    inv_all_stocked: "Aucun rechargement ni achat urgent requis",
    inv_in_home: "Parc de piles de la maison",
    inv_copy_btn: "Copier la liste",
    inv_copied_btn: "Copié !",
    inv_copied: "Liste d'achats copiée dans le presse-papiers",
    inv_copy_manual: "Sélectionnez et copiez la liste :",
    inv_filter_tip: "Touchez un type pour afficher les appareils",
    drw_type: "Format",
    drw_area: "Pièce",
    drw_replaced: "Dernier changement",
    drw_charged: "Dernière charge",
    drw_reported: "Dernier rapport",
    drw_drain: "Décharge",
    drw_eta: "Autonomie est.",
    drw_note: "Note",
    drw_history: "Historique HA",
    drw_mark_replaced: "Marquer remplacée",
    drw_mark_charged: "Marquer chargée",
    drw_confirm: "Confirmer ✓",
    toast_replaced: "✓ Date de remplacement mise à jour : {0}",
    toast_charged: "✓ Date de charge mise à jour : {0}",
    toast_replace_err: "Impossible d'appeler le service Battery Notes",
    never_replaced: "Non renseignée",
    stale_ago: "il y a {0} j.",
    sleep_cached: "💤 en veille",
    ed_title: "Titre personnalisé (optionnel)",
    ed_theme: "Style de surface",
    ed_theme_prism: "Adaptive Prism — Auto Clair / Sombre",
    ed_theme_quartz: "Pearl Quartz — Thème Clair Quartz",
    ed_theme_obsidian: "Obsidian Pulse — Verre Sombre",
    ed_theme_titanium: "Titanium Silk — Mat Minimaliste (sans flou)",
    ed_display_mode: "Mode de compacité à l'ouverture",
    ed_mode_middle: "Middle HUD (résumé + listes repliées)",
    ed_mode_compact: "Capsule (1 ligne fine)",
    ed_mode_smart: "Smart Origami (capsule si OK → HUD sur alerte)",
    ed_mode_expanded: "Vue déployée",
    ed_lists_collapsed: "Replier les accordéons de listes par défaut",
    ed_group_by: "Grouper les appareils par",
    ed_default_tab: "Onglet par défaut",
    ed_threshold: "Seuil piles jetables (%)",
    ed_charge_threshold: "Seuil batteries rechargeables (%)",
    ed_warning_threshold: "Seuil d'alerte préventive (%)",
    ed_offline_grace_hours: "Ignorer la veille / hors-ligne bref (heures, 0 = alerte immédiate)",
    ed_stale_days: "Jours sans rapport avant inactivité (0 = off)",
    ed_chem_estimate: "Utiliser l'estimation chimique sans historique",
    ed_ambient_pulse: "Halo énergétique ambiant",
    ed_hide_good: "Masquer la carte si tout est en ordre",
    ed_lang: "Langue de l'interface",
    ed_badge_mode: "Mode du badge d'en-tête",
    ed_badge_smart: "Intelligent (moyenne % ou alertes)",
    ed_badge_problems: "Alertes seules (masquer si 0)",
    ed_badge_forecast: "Prochain remplacement ETA"
  }
};

function escapeHtml(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function resolveLang(hass, cfgLang) {
  if (cfgLang && cfgLang !== "auto" && I18N[cfgLang]) return cfgLang;
  const haEl = typeof document !== "undefined" ? document.querySelector("home-assistant") : null;
  const raw = String(
    hass?.language ||
      hass?.locale?.language ||
      haEl?.hass?.language ||
      (typeof navigator !== "undefined" ? navigator.language : "en") ||
      "en"
  );
  const short = raw.slice(0, 2).toLowerCase();
  return I18N[short] ? short : "en";
}

function tr(lang, key, ...args) {
  const str = I18N[lang]?.[key] ?? I18N.en[key] ?? key;
  return args.reduce((acc, v, idx) => acc.replace(`{${idx}}`, String(v ?? "")), str);
}

function openMoreInfo(node, entityId) {
  if (!node || !entityId) return;
  node.dispatchEvent(
    new CustomEvent("hass-more-info", {
      detail: { entityId },
      bubbles: true,
      composed: true
    })
  );
}

function detectIsDarkMode(hass, hostEl) {
  if (hass?.themes && typeof hass.themes.darkMode === "boolean") {
    return hass.themes.darkMode;
  }
  const haEl = typeof document !== "undefined" ? document.querySelector("home-assistant") : null;
  if (haEl?.hass?.themes && typeof haEl.hass.themes.darkMode === "boolean") {
    return haEl.hass.themes.darkMode;
  }
  if (hostEl && typeof getComputedStyle === "function") {
    try {
      const bg = getComputedStyle(hostEl).getPropertyValue("--card-background-color").trim();
      const m = bg.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
      if (m) {
        return 0.299 * Number(m[1]) + 0.587 * Number(m[2]) + 0.114 * Number(m[3]) < 140;
      }
      if (bg.startsWith("#") && (bg.length === 7 || bg.length === 4)) {
        const hex = bg.length === 4 ? `#${bg[1]}${bg[1]}${bg[2]}${bg[2]}${bg[3]}${bg[3]}` : bg;
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return 0.299 * r + 0.587 * g + 0.114 * b < 140;
      }
    } catch (_e) {
      // ignore
    }
  }
  return typeof matchMedia === "function"
    ? matchMedia("(prefers-color-scheme: dark)").matches
    : true;
}

const CHEMISTRY_PROFILES = [
  { re: /cr2450|cr2477/i, shape: "coin", typicalDays: 540 },
  { re: /cr2032|cr2025|cr2016|cr1632|cr1620/i, shape: "coin", typicalDays: 365 },
  { re: /lr44|ag13|sr44|a76|pr44|675|312/i, shape: "coin", typicalDays: 210 },
  { re: /cr123|cr2|er14250|ls14250|14250/i, shape: "cylinder", typicalDays: 720 },
  { re: /9v|6lr61|6f22|pp3/i, shape: "pack9v", typicalDays: 365 },
  { re: /18650|21700|14500|16340|10440|li-?ion|li-?po|lipo|rechargeable|nimh/i, shape: "lithium", typicalDays: 95 },
  { re: /\baaa\b|lr03|hr03/i, shape: "cylinder", typicalDays: 300 },
  { re: /\baa\b|lr6|hr6|fr6/i, shape: "cylinder", typicalDays: 420 },
  { re: /\b(c|d)\b|lr14|lr20/i, shape: "cylinder", typicalDays: 500 }
];

const DISPOSABLE_CELL_RE =
  /\b(cr\d{3,4}[a-z]?|cr2|cr123a?|lr\d{1,3}|sr\d{1,3}|ag\d{1,2}|pr\d{1,3}|er\d{4,5}|ls\d{4,5}|fr6|fr03|6lr61|6f22|pp3|23a|27a|aaaa|a76|alkaline|щелочн)\b/i;

const RECHARGEABLE_CELL_RE =
  /rechargeable|built[ _-]?in|internal|integrated|non[ _-]?replaceable|pouch|polymer|li-?ion|li-?po|lipo|lifepo4|lfp|nimh|ni-mh|nicd|ni-cd|eneloop|\bhr03\b|\bhr6\b|\blir\d+|\bml\d+|18650|21700|14500|16340|10440|18350|26650|32650|\busb\b|type-?c|\bagm\b|\bsla\b|lead[ _-]?acid|аккум|акб|встроен|перезаряж|заряжаем|akku|recargable|batterie rech/i;

function isRechargeableBattery(origType, rawTypeAndQty, hasChargingSignal = false) {
  const combined = `${String(origType || "")} ${String(rawTypeAndQty || "")}`.trim();
  if (!combined) return true;
  if (RECHARGEABLE_CELL_RE.test(combined)) return true;
  if (hasChargingSignal && !DISPOSABLE_CELL_RE.test(combined)) return true;
  return false;
}

function detectCellProfile(batteryType, isRechargeable, hasBatteryNotes) {
  const raw = String(batteryType || "");
  for (const p of CHEMISTRY_PROFILES) {
    if (p.re.test(raw)) {
      return {
        shape: isRechargeable && p.shape === "cylinder" ? "lithium" : p.shape,
        typicalDays: isRechargeable ? Math.min(p.typicalDays, 110) : p.typicalDays
      };
    }
  }
  if (isRechargeable || !hasBatteryNotes) {
    return { shape: isRechargeable ? "lithium" : "pack", typicalDays: 90 };
  }
  return { shape: "cylinder", typicalDays: 330 };
}

function computeBatteryForecast(item, config, nowMs) {
  if (!item.isAvailable || isNaN(item.level) || item.isCharging) {
    return {
      hasForecast: false,
      source: "none",
      dailyDrain: 0,
      daysToThreshold: null,
      daysToZero: null,
      predictedDate: null,
      horizon: "none"
    };
  }
  const effThreshold = item.effectiveThreshold;
  const profile = detectCellProfile(item.type, item.isRechargeable, item.hasBatteryNotes);
  const baselineDrain = 85 / Math.max(30, profile.typicalDays);

  let dailyDrain = 0;
  let source = "none";

  if (item.lastReplacedMs && nowMs > item.lastReplacedMs) {
    const daysElapsed = (nowMs - item.lastReplacedMs) / 86400000;
    if (daysElapsed >= 0.8 && item.level < 99.5) {
      dailyDrain = Math.min(45, Math.max(0.02, (100 - item.level) / daysElapsed));
      source = "history";
    } else if (!item.isRechargeable && daysElapsed >= 2 && config.enable_chemistry_estimate !== false) {
      dailyDrain = Math.min(baselineDrain, 100 / Math.max(profile.typicalDays, daysElapsed * 3));
      source = "chemistry";
    }
  }

  if (!dailyDrain && !item.isRechargeable && config.enable_chemistry_estimate !== false) {
    dailyDrain = baselineDrain;
    source = "chemistry";
  }

  if (item.level <= effThreshold || item.batteryLowAttr === true) {
    return {
      hasForecast: true,
      source: dailyDrain ? source : "threshold",
      dailyDrain,
      daysToThreshold: 0,
      daysToZero: dailyDrain ? Math.max(0, Math.round(item.level / dailyDrain)) : 0,
      predictedDate: new Date(nowMs),
      horizon: "now"
    };
  }

  if (!dailyDrain) {
    return {
      hasForecast: false,
      source: "none",
      dailyDrain: 0,
      daysToThreshold: null,
      daysToZero: null,
      predictedDate: null,
      horizon: "none"
    };
  }

  const daysToThreshold = Math.max(1, Math.round((item.level - effThreshold) / dailyDrain));
  const daysToZero = Math.max(daysToThreshold, Math.round(item.level / dailyDrain));
  const predictedDate = new Date(nowMs + daysToThreshold * 86400000);
  const horizon = daysToThreshold <= 7 ? "week" : daysToThreshold <= 30 ? "month" : "safe";

  return {
    hasForecast: true,
    source,
    dailyDrain,
    daysToThreshold,
    daysToZero,
    predictedDate,
    horizon
  };
}

function formatEtaBadge(lang, fc, isRechargeable = false) {
  if (!fc || !fc.hasForecast) return tr(lang, "eta_no_data");
  if (fc.daysToThreshold <= 0) return tr(lang, isRechargeable ? "eta_charge_now" : "eta_replace_now");
  if (fc.daysToThreshold > 365) return tr(lang, "eta_over_year");
  if (fc.daysToThreshold >= 60) return tr(lang, "eta_in_months", Math.round(fc.daysToThreshold / 30));
  return tr(lang, "eta_in_days", fc.daysToThreshold);
}

function parseDateFlexible(raw) {
  if (raw === null || raw === undefined || raw === "") return null;
  if (raw instanceof Date) return isNaN(raw.getTime()) ? null : raw;
  if (typeof raw === "number") {
    const dt = new Date(raw);
    return isNaN(dt.getTime()) ? null : dt;
  }
  const str = String(raw).trim();
  if (!str) return null;
  const dateOnly = str.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (dateOnly) {
    const y = Number(dateOnly[1]);
    const m = Number(dateOnly[2]) - 1;
    const d = Number(dateOnly[3]);
    const dt = new Date(y, m, d, 0, 0, 0, 0);
    return isNaN(dt.getTime()) || dt.getFullYear() !== y || dt.getMonth() !== m || dt.getDate() !== d
      ? null
      : dt;
  }
  const dt = new Date(str);
  return isNaN(dt.getTime()) ? null : dt;
}

async function copyTextToClipboard(text) {
  const payload = String(text ?? "");
  if (!payload) return false;

  if (
    typeof window !== "undefined" &&
    window.isSecureContext &&
    typeof navigator !== "undefined" &&
    navigator?.clipboard?.writeText
  ) {
    try {
      await navigator.clipboard.writeText(payload);
      return true;
    } catch (_err) {
      // Fall through to execCommand fallback
    }
  }

  if (typeof document !== "undefined" && document.body) {
    const prevActive = document.activeElement;
    const ta = document.createElement("textarea");
    ta.value = payload;
    ta.setAttribute("readonly", "");
    ta.setAttribute("aria-hidden", "true");
    ta.style.cssText =
      "position:fixed;top:0;left:-9999px;width:2em;height:2em;padding:0;border:0;outline:0;box-shadow:none;background:transparent;opacity:0;font-size:16px;pointer-events:none;";
    document.body.appendChild(ta);
    let copied = false;
    try {
      ta.focus({ preventScroll: true });
      ta.select();
      ta.setSelectionRange(0, payload.length);
      copied = Boolean(document.execCommand && document.execCommand("copy"));
    } catch (_err) {
      copied = false;
    } finally {
      if (ta.parentNode) ta.parentNode.removeChild(ta);
      if (prevActive && typeof prevActive.focus === "function") {
        try {
          prevActive.focus({ preventScroll: true });
        } catch (_focusErr) {
          // ignore
        }
      }
    }
    if (copied) return true;
  }

  return false;
}

function formatShortDate(rawDate, lang, includeYear = false) {
  const dt = parseDateFlexible(rawDate);
  if (!dt) return "";
  const opts = includeYear
    ? { day: "numeric", month: "short", year: "numeric" }
    : { day: "numeric", month: "short" };
  try {
    return dt.toLocaleDateString(lang, opts);
  } catch (_e) {
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    const d = String(dt.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }
}

function cleanDeviceName(rawName, deviceNameAttr) {
  const cleaned = String(rawName || "")
    .replace(/\s*(Батарея\+|Battery\+|Batterie\+|Batería\+|Batteria\+|Акумулятор\+)\s*$/i, "")
    .replace(/\s+(Батарея|Battery|Batterie|Уровень заряда|Battery Level)\s*$/i, "")
    .trim();
  if (cleaned) return cleaned;
  if (deviceNameAttr && String(deviceNameAttr).trim()) {
    return String(deviceNameAttr).trim();
  }
  return "";
}

const SLEEP_CACHE_STORAGE_KEY = "bm_card_last_known_v2";
const LAST_KNOWN_CACHE = new Map();
let sleepCacheLoaded = false;

function loadSleepCache() {
  if (sleepCacheLoaded) return;
  sleepCacheLoaded = true;
  try {
    if (typeof localStorage === "undefined") return;
    const raw = localStorage.getItem(SLEEP_CACHE_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      for (const [eid, entry] of Object.entries(parsed)) {
        if (Array.isArray(entry) && typeof entry[0] === "number" && !isNaN(entry[0])) {
          LAST_KNOWN_CACHE.set(eid, {
            level: entry[0],
            ts: Number(entry[1]) || 0,
            rep: typeof entry[2] === "string" ? entry[2] : "",
            chgUntil: Number(entry[3]) || 0
          });
        }
      }
    }
  } catch (_e) {
    // ignore storage restrictions in private/webview contexts
  }
}

function persistSleepCache(activeEntityIds) {
  try {
    if (typeof localStorage === "undefined") return;
    const out = {};
    for (const [eid, val] of LAST_KNOWN_CACHE.entries()) {
      if (activeEntityIds && !activeEntityIds.has(eid)) {
        LAST_KNOWN_CACHE.delete(eid);
        continue;
      }
      out[eid] = [val.level, val.ts, val.rep || "", val.chgUntil || 0];
    }
    localStorage.setItem(SLEEP_CACHE_STORAGE_KEY, JSON.stringify(out));
  } catch (_e) {
    // ignore storage quota / privacy errors
  }
}

function extractBnBaseSlug(entityId) {
  return String(entityId || "")
    .replace(/^(sensor|binary_sensor|button)\./, "")
    .replace(/_battery_(plus_low|plus|type|last_replaced|replaced)(_\d+)?$/, "$2");
}

function extractDeviceRootSlug(entityId) {
  return String(entityId || "")
    .replace(/^(sensor|binary_sensor|button)\./, "")
    .replace(
      /_(battery_plus_low|battery_plus|battery_type|battery_last_replaced|battery_replaced|battery_level|battery_state|battery_charging|charging_state|charge_state|charger_type|power_supply_status|is_charging|charging|zarjad_batarei|battery)(_\d+)?$/,
      ""
    );
}

function inspectChargingEntitySignal(eid, st) {
  const attrs = st?.attributes || {};
  const rawState = String(st?.state ?? "").trim().toLowerCase();
  if (!rawState || rawState === "unknown" || rawState === "unavailable") {
    return null;
  }

  let isCharging = false;
  let explicitOff = false;
  let chargerType = "";

  if (
    eid.startsWith("binary_sensor.") &&
    (attrs.device_class === "battery_charging" || /_(is_charging|battery_charging|charging)(_\d+)?$/.test(eid))
  ) {
    if (rawState === "on") isCharging = true;
    else if (rawState === "off") explicitOff = true;
  } else if (eid.startsWith("sensor.") && /_(battery_state|charging_state|charge_state|power_supply_status)(_\d+)?$/.test(eid)) {
    if (/^(discharging|not_charging|not charging|unplugged|disconnected|none|idle|off|разрядка|не заряжается)$/.test(rawState)) {
      explicitOff = true;
    } else if (/^(charging|fast[ _-]?charging|quick[ _-]?charging|wireless[ _-]?charging|usb[ _-]?charging|ac[ _-]?charging|trickle|зарядка|заряжается)$/.test(rawState)) {
      isCharging = true;
    }
  } else if (eid.startsWith("sensor.") && /_charger_type(_\d+)?$/.test(eid)) {
    if (/^(none|unplugged|disconnected|off|нет)$/.test(rawState)) {
      explicitOff = true;
    } else if (rawState.includes("wireless") || rawState === "qi") {
      isCharging = true;
      chargerType = "Qi";
    } else if (rawState.includes("usb")) {
      isCharging = true;
      chargerType = "USB";
    } else if (rawState === "ac" || rawState.includes("mains")) {
      isCharging = true;
      chargerType = "AC";
    } else if (rawState.includes("dock")) {
      isCharging = true;
      chargerType = "Dock";
    }
  } else if (eid.startsWith("sensor.") && attrs.device_class === "battery") {
    const icon = String(attrs.icon || "").toLowerCase();
    const attrState = String(attrs.battery_state || attrs.charging_state || attrs.charge_state || "").trim().toLowerCase();
    if (attrs.is_charging === true || attrs.charging === true || icon.includes("battery-charging") || attrState === "charging") {
      isCharging = true;
    } else if (attrs.is_charging === false || attrs.charging === false || attrState === "discharging" || attrState === "not_charging") {
      explicitOff = true;
    }
  }

  if (!isCharging && !explicitOff && !chargerType) return null;
  return { isCharging, explicitOff, chargerType };
}

function collectBatteriesTelemetry(hass, config, lang) {
  if (!hass?.states) {
    return finalizeTelemetrySummary([], 0, 0);
  }
  loadSleepCache();

  const statesList = Object.values(hass.states);
  const hasRegistry = Boolean(hass.entities && Object.keys(hass.entities).length > 0);
  const nowMs = Date.now();
  const staleLimit = Number(config.stale_days) > 0 ? Number(config.stale_days) : 0;
  const graceRaw = Number(config.offline_grace_hours);
  const graceHours = !isNaN(graceRaw) && graceRaw >= 0 ? graceRaw : 3;
  const dispThr = Number(config.threshold ?? 20);
  const chgThr = Number(config.charge_threshold ?? 15);
  const warnThr = Number(config.warning_threshold ?? 35);

  const satBySlug = new Map();
  const satByDevice = new Map();
  const chgByDevice = new Map();
  const chgByRootSlug = new Map();

  const mergeCharging = (map, key, sig) => {
    if (!key || !sig) return;
    const prev = map.get(key) || { isCharging: false, explicitOff: false, chargerType: "" };
    map.set(key, {
      isCharging: prev.isCharging || sig.isCharging,
      explicitOff: prev.explicitOff || sig.explicitOff,
      chargerType: sig.chargerType || prev.chargerType
    });
  };

  const mergeSatellite = (map, key, patch) => {
    if (!key) return;
    const prev = map.get(key) || {};
    map.set(key, {
      battery_type: patch.battery_type || prev.battery_type || "",
      battery_quantity: patch.battery_quantity ?? prev.battery_quantity,
      battery_type_and_quantity: patch.battery_type_and_quantity || prev.battery_type_and_quantity || "",
      battery_last_replaced: patch.battery_last_replaced || prev.battery_last_replaced || null,
      battery_last_reported: patch.battery_last_reported || prev.battery_last_reported || null,
      battery_last_reported_level: patch.battery_last_reported_level ?? prev.battery_last_reported_level,
      device_name: patch.device_name || prev.device_name || "",
      note: patch.note || prev.note || ""
    });
  };

  for (const st of statesList) {
    if (!st?.entity_id) continue;
    const eid = st.entity_id;
    const attrs = st.attributes || {};
    const entReg = hass.entities?.[eid];
    if (entReg?.disabled_by || entReg?.hidden_by) continue;

    const devId = attrs.device_id || entReg?.device_id || "";
    const rootSlug = extractDeviceRootSlug(eid);
    const chgSig = inspectChargingEntitySignal(eid, st);
    if (chgSig) {
      mergeCharging(chgByDevice, devId, chgSig);
      mergeCharging(chgByRootSlug, rootSlug, chgSig);
    }

    const isBnPlatform = hasRegistry
      ? entReg?.platform === "battery_notes"
      : attrs.battery_type !== undefined ||
        attrs.battery_type_and_quantity !== undefined ||
        /_battery_(plus_low|plus|type|last_replaced)(_\d+)?$/.test(eid);

    if (!isBnPlatform) continue;

    const slug = extractBnBaseSlug(eid);
    const isValidState = st.state && st.state !== "unknown" && st.state !== "unavailable";

    const patch = {
      battery_type: attrs.battery_type,
      battery_quantity: attrs.battery_quantity,
      battery_type_and_quantity: attrs.battery_type_and_quantity,
      battery_last_replaced: attrs.battery_last_replaced,
      battery_last_reported: attrs.battery_last_reported,
      battery_last_reported_level: attrs.battery_last_reported_level,
      device_name: attrs.device_name,
      note: attrs.note
    };

    if (/_battery_type(_\d+)?$/.test(eid) && isValidState && !patch.battery_type_and_quantity) {
      patch.battery_type_and_quantity = st.state;
      if (!patch.battery_type) {
        patch.battery_type = st.state.replace(/^\d+\s*[×x]\s*/i, "").trim();
      }
    }
    if (/_battery_last_replaced(_\d+)?$/.test(eid) && isValidState && !patch.battery_last_replaced) {
      patch.battery_last_replaced = st.state;
    }

    mergeSatellite(satBySlug, slug, patch);
    mergeSatellite(satByDevice, devId, patch);
  }

  const items = [];
  const activeBnEntityIds = new Set();
  let cacheDirty = false;
  let levelSum = 0;
  let levelCnt = 0;

  for (const state of statesList) {
    if (!state?.entity_id?.startsWith("sensor.")) continue;
    const eid = state.entity_id;
    const attrs = state.attributes || {};
    if (attrs.device_class !== "battery") continue;

    const entReg = hass.entities?.[eid];
    if (entReg?.disabled_by || entReg?.hidden_by) continue;

    const slug = extractBnBaseSlug(eid);
    const isBnSensor = entReg?.platform
      ? entReg.platform === "battery_notes"
      : !hasRegistry &&
        (attrs.battery_type !== undefined ||
          attrs.battery_type_and_quantity !== undefined ||
          /_battery_plus(_\d+)?$/.test(eid) ||
          satBySlug.has(slug));

    if (!isBnSensor) continue;
    activeBnEntityIds.add(eid);

    const deviceId = attrs.device_id || entReg?.device_id || "";
    const sat = satBySlug.get(slug) || (deviceId ? satByDevice.get(deviceId) : null) || {};

    const rawAvailable = state.state !== "unknown" && state.state !== "unavailable" && state.state !== "";
    const parsed = rawAvailable ? parseFloat(state.state) : NaN;
    const liveLevel = !isNaN(parsed) ? Math.max(0, Math.min(100, parsed)) : NaN;
    const hasLiveLevel = rawAvailable && !isNaN(liveLevel);

    const bnReportedRaw = attrs.battery_last_reported || sat.battery_last_reported || null;

    let isSleeping = false;
    let level = liveLevel;
    let realAvailable = hasLiveLevel;
    let gainDetectedCharging = false;

    const origType = String(attrs.battery_type ?? sat.battery_type ?? "").trim();
    const rawTypeAndQty = attrs.battery_type_and_quantity ?? sat.battery_type_and_quantity;
    const qty = Math.max(1, parseInt(attrs.battery_quantity ?? sat.battery_quantity, 10) || 1);

    const rootSlug = extractDeviceRootSlug(eid);
    const directSig = inspectChargingEntitySignal(eid, state);
    const srcState = attrs.source_entity_id ? hass.states?.[attrs.source_entity_id] : null;
    const srcSig = srcState ? inspectChargingEntitySignal(attrs.source_entity_id, srcState) : null;
    const devSig = (deviceId && chgByDevice.get(deviceId)) || chgByRootSlug.get(rootSlug) || null;
    const hasChargingSignal = Boolean(directSig || srcSig || devSig);

    const isRechargeable = isRechargeableBattery(origType, rawTypeAndQty, hasChargingSignal);

    if (hasLiveLevel) {
      const rounded = Math.round(liveLevel * 10) / 10;
      const prevCache = LAST_KNOWN_CACHE.get(eid);
      let nextChgUntil = prevCache?.chgUntil || 0;

      if (isRechargeable && prevCache && typeof prevCache.level === "number") {
        if (rounded - prevCache.level >= 2) {
          nextChgUntil = nowMs + 45 * 60000;
        } else if (rounded < prevCache.level - 0.3 || (rounded >= 100 && nowMs > nextChgUntil)) {
          nextChgUntil = 0;
        }
      } else if (!isRechargeable) {
        nextChgUntil = 0;
      }

      if (isRechargeable && nextChgUntil > nowMs && rounded < 100) {
        gainDetectedCharging = true;
      }

      if (!prevCache || prevCache.level !== rounded || (prevCache.chgUntil || 0) !== nextChgUntil) {
        LAST_KNOWN_CACHE.set(eid, {
          level: rounded,
          ts: nowMs,
          rep: bnReportedRaw || state.last_updated || "",
          chgUntil: nextChgUntil
        });
        cacheDirty = true;
      }
    } else if (graceHours > 0) {
      const cached = LAST_KNOWN_CACHE.get(eid);
      const changedDt = parseDateFlexible(state.last_changed);
      const repDt = parseDateFlexible(bnReportedRaw);
      const changedMs = changedDt ? changedDt.getTime() : NaN;
      const repMs = repDt ? repDt.getTime() : NaN;
      const refMs = !isNaN(changedMs)
        ? changedMs
        : cached?.ts
          ? cached.ts
          : !isNaN(repMs)
            ? repMs
            : NaN;
      const offlineHours = !isNaN(refMs) ? Math.max(0, (nowMs - refMs) / 3600000) : Infinity;

      if (offlineHours < graceHours) {
        isSleeping = true;
        const satReportedLvl = parseFloat(attrs.battery_last_reported_level ?? sat.battery_last_reported_level);
        if (!isNaN(satReportedLvl)) {
          level = Math.max(0, Math.min(100, satReportedLvl));
          realAvailable = true;
        } else if (cached && typeof cached.level === "number" && !isNaN(cached.level)) {
          level = cached.level;
          realAvailable = true;
        }
      }
    }

    const displayType = /^(rechargeable|built[ _-]?in|internal|integrated)$/i.test(origType)
      ? tr(lang, "rechargeable_type")
      : origType || tr(lang, "rechargeable_type");

    let typeStr = rawTypeAndQty
      ? String(rawTypeAndQty).replace(/\b(Rechargeable|Built[ _-]?in|Internal)\b/gi, tr(lang, "rechargeable_type"))
      : displayType;
    if (qty > 1 && !/[×x]/i.test(typeStr)) {
      typeStr = `${qty}× ${displayType}`;
    }

    const explicitNotCharging = Boolean(
      (directSig?.explicitOff && !directSig?.isCharging) ||
      (srcSig?.explicitOff && !srcSig?.isCharging) ||
      (devSig?.explicitOff && !devSig?.isCharging)
    );
    const isCharging = Boolean(
      directSig?.isCharging ||
      srcSig?.isCharging ||
      devSig?.isCharging ||
      (!explicitNotCharging && gainDetectedCharging)
    );
    const chargerType = isCharging ? (devSig?.chargerType || srcSig?.chargerType || directSig?.chargerType || "") : "";

    const effectiveThreshold = isRechargeable ? chgThr : dispThr;

    const lastReplacedRaw = attrs.battery_last_replaced || sat.battery_last_replaced || null;
    const lastReplacedDt = parseDateFlexible(lastReplacedRaw);
    const lastReplacedMs = lastReplacedDt ? lastReplacedDt.getTime() : null;
    const cachedEntry = LAST_KNOWN_CACHE.get(eid);
    const lastReportedRaw = bnReportedRaw || (hasLiveLevel ? state.last_updated : cachedEntry?.rep) || state.last_updated || null;
    const lastReportedDt = parseDateFlexible(lastReportedRaw);
    const lastReportedMs = lastReportedDt ? lastReportedDt.getTime() : null;

    let daysSinceReport = 0;
    let isStale = false;
    if (realAvailable && bnReportedRaw && lastReportedMs && !isNaN(lastReportedMs)) {
      daysSinceReport = Math.max(0, Math.floor((nowMs - lastReportedMs) / 86400000));
      if (staleLimit > 0 && daysSinceReport >= staleLimit) isStale = true;
    }

    let areaName = attrs.area_name ? String(attrs.area_name).trim() : "";
    if (!areaName && hass) {
      let areaId = entReg?.area_id || "";
      if (!areaId && deviceId && hass.devices?.[deviceId]) {
        areaId = hass.devices[deviceId].area_id || "";
      }
      if (areaId && hass.areas?.[areaId]?.name) areaName = hass.areas[areaId].name;
    }

    const batteryLowAttr = attrs.battery_low === true;
    let status = "good";
    if ((!realAvailable && !isSleeping) || isStale) status = "offline";
    else if (isCharging) status = "charging";
    else if (realAvailable && (level <= effectiveThreshold || batteryLowAttr)) status = "critical";
    else if (realAvailable && level <= Math.max(effectiveThreshold + 5, warnThr)) status = "warning";

    const profile = detectCellProfile(origType, isRechargeable, true);
    const item = {
      entity_id: eid,
      source_entity_id: attrs.source_entity_id || "",
      device_id: deviceId,
      name: cleanDeviceName(attrs.friendly_name || eid, attrs.device_name || sat.device_name),
      level: realAvailable ? Math.round(level * 10) / 10 : NaN,
      isAvailable: realAvailable,
      isSleeping,
      isStale,
      daysSinceReport,
      isCharging,
      chargerType,
      hasBatteryNotes: true,
      isRechargeable,
      type: displayType,
      qty,
      typeStr,
      shape: profile.shape,
      area: areaName,
      note: String(attrs.note || sat.note || "").trim(),
      effectiveThreshold,
      batteryLowAttr,
      lastReplacedRaw,
      lastReplacedMs: lastReplacedMs && !isNaN(lastReplacedMs) ? lastReplacedMs : null,
      lastReportedRaw,
      status
    };
    item.forecast = computeBatteryForecast(item, config, nowMs);
    items.push(item);

    if (realAvailable) {
      levelSum += item.level;
      levelCnt++;
    }
  }

  if (cacheDirty || LAST_KNOWN_CACHE.size > activeBnEntityIds.size) {
    persistSleepCache(activeBnEntityIds);
  }

  return finalizeTelemetrySummary(items, levelSum, levelCnt);
}

function finalizeTelemetrySummary(items, levelSum, levelCnt) {
  let goodCount = 0;
  let warningCount = 0;
  let criticalCount = 0;
  let lowDisposableCount = 0;
  let needChargeCount = 0;
  let offlineCount = 0;
  let staleCount = 0;
  let chargingCount = 0;
  let nearestEtaDays = null;
  let nearestEtaItem = null;

  const typesToBuy = {};
  const typesToCharge = {};
  const typesForecast30d = {};
  const allTypesInventory = {};

  const statusRank = { critical: 0, offline: 1, charging: 2, warning: 3, good: 4 };
  items.sort((a, b) => {
    const rDiff = (statusRank[a.status] ?? 5) - (statusRank[b.status] ?? 5);
    if (rDiff !== 0) return rDiff;
    const la = isNaN(a.level) ? -1 : a.level;
    const lb = isNaN(b.level) ? -1 : b.level;
    if (la !== lb) return la - lb;
    return a.name.localeCompare(b.name);
  });

  for (const it of items) {
    if (it.isCharging) chargingCount++;
    if (it.hasBatteryNotes) {
      if (!allTypesInventory[it.type]) {
        allTypesInventory[it.type] = { qty: 0, devices: 0, shape: it.shape, isRechargeable: it.isRechargeable };
      }
      allTypesInventory[it.type].qty += it.qty;
      allTypesInventory[it.type].devices += 1;
    }

    if (!it.isAvailable && !it.isSleeping) {
      offlineCount++;
    } else if (it.isStale) {
      staleCount++;
    } else if (it.status === "critical") {
      criticalCount++;
      if (it.isRechargeable) {
        needChargeCount++;
        if (it.hasBatteryNotes) typesToCharge[it.type] = (typesToCharge[it.type] || 0) + 1;
      } else {
        lowDisposableCount++;
        if (it.hasBatteryNotes) typesToBuy[it.type] = (typesToBuy[it.type] || 0) + it.qty;
      }
    } else if (it.status === "warning") {
      warningCount++;
    } else {
      goodCount++;
    }

    if (it.forecast?.hasForecast && it.status !== "offline" && !it.isCharging) {
      const d = it.forecast.daysToThreshold;
      if (d !== null && (nearestEtaDays === null || d < nearestEtaDays)) {
        nearestEtaDays = d;
        nearestEtaItem = it;
      }
      if (d !== null && d > 0 && d <= 30 && it.hasBatteryNotes && !it.isRechargeable) {
        typesForecast30d[it.type] = (typesForecast30d[it.type] || 0) + it.qty;
      }
    }
  }

  const totalProblems = criticalCount + offlineCount + staleCount;
  const avgLevel = levelCnt > 0 ? Math.round(levelSum / levelCnt) : 0;

  return {
    items,
    goodCount,
    warningCount,
    criticalCount,
    lowDisposableCount,
    needChargeCount,
    offlineCount,
    staleCount,
    chargingCount,
    totalProblems,
    avgLevel,
    nearestEtaDays,
    nearestEtaItem,
    typesToBuy,
    typesToCharge,
    typesForecast30d,
    allTypesInventory
  };
}

let _svgSeq = 0;

function renderLiveBatterySvg(bat, size = 34) {
  const uid = `bmc${(++_svgSeq) % 99999}`;
  const shape = bat.shape || "cylinder";
  const pct = bat.isAvailable && !isNaN(bat.level) ? Math.max(5, Math.min(100, bat.level)) : 0;
  const tone = bat.isCharging
    ? "charging"
    : bat.status === "critical"
      ? "critical"
      : bat.status === "warning"
        ? "warning"
        : bat.status === "offline"
          ? "offline"
          : "good";

  const boltOverlay = bat.isCharging
    ? `<path class="bm-svg-bolt" d="M21 10 L15.5 19.5 H19.5 L17 28 L24.5 17.5 H20.2 Z" />
       <circle class="bm-bubble b1" cx="16" cy="26" r="1.4" />
       <circle class="bm-bubble b2" cx="23" cy="24" r="1.1" />`
    : "";

  if (shape === "coin") {
    const fillY = (30 - (pct / 100) * 22).toFixed(1);
    const wavePeak = (Number(fillY) - 2.1).toFixed(1);
    return `<svg class="bm-cell-svg tone-${tone}" width="${size}" height="${size}" viewBox="0 0 38 38" aria-hidden="true">
      <defs><clipPath id="${uid}"><circle cx="19" cy="19" r="11.2" /></clipPath></defs>
      <circle cx="19" cy="19" r="14.4" fill="none" stroke="currentColor" stroke-opacity="0.32" stroke-width="1.5" />
      <circle cx="19" cy="19" r="11.8" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity="0.56" stroke-width="1.2" />
      <g clip-path="url(#${uid})">
        <rect class="bm-liquid" x="6" y="${fillY}" width="26" height="26" rx="3" />
        <path class="bm-wave" d="M4 ${fillY} Q11 ${wavePeak} 19 ${fillY} T34 ${fillY} V34 H4 Z" />
      </g>
      <path d="M19 11.2 V15.2 M17 13.2 H21" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" opacity="0.74" />
      ${boltOverlay}
    </svg>`;
  }

  if (shape === "pack9v") {
    const fillY = (31 - (pct / 100) * 20).toFixed(1);
    const wavePeak = (Number(fillY) - 2).toFixed(1);
    return `<svg class="bm-cell-svg tone-${tone}" width="${size}" height="${size}" viewBox="0 0 38 38" aria-hidden="true">
      <defs><clipPath id="${uid}"><rect x="10.5" y="10.5" width="17" height="21" rx="3.2" /></clipPath></defs>
      <rect x="13" y="5.5" width="3.6" height="3.2" rx="0.9" fill="currentColor" opacity="0.68" />
      <polygon points="21.5,5.5 25.2,5.5 26,8.7 20.7,8.7" fill="currentColor" opacity="0.68" />
      <rect x="9.5" y="9" width="19" height="24" rx="4.2" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.56" stroke-width="1.5" />
      <g clip-path="url(#${uid})">
        <rect class="bm-liquid" x="9" y="${fillY}" width="20" height="24" />
        <path class="bm-wave" d="M7 ${fillY} Q14 ${wavePeak} 20 ${fillY} T33 ${fillY} V34 H7 Z" />
      </g>
      ${boltOverlay}
    </svg>`;
  }

  const isWide = shape === "pack";
  const bx = isWide ? 8.5 : 11;
  const bw = isWide ? 21 : 16;
  const rx = shape === "lithium" ? 4.8 : 3.8;
  const fillY = (31 - (pct / 100) * 20.5).toFixed(1);
  const wavePeak = (Number(fillY) - 2.1).toFixed(1);

  return `<svg class="bm-cell-svg tone-${tone}" width="${size}" height="${size}" viewBox="0 0 38 38" aria-hidden="true">
    <defs><clipPath id="${uid}"><rect x="${bx + 1.3}" y="10.3" width="${bw - 2.6}" height="21" rx="${rx - 1}" /></clipPath></defs>
    <rect x="15.2" y="5.3" width="7.6" height="3" rx="1.3" fill="currentColor" opacity="0.68" />
    <rect x="${bx}" y="8.8" width="${bw}" height="24" rx="${rx}" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.56" stroke-width="1.5" />
    <g clip-path="url(#${uid})">
      <rect class="bm-liquid" x="${bx}" y="${fillY}" width="${bw}" height="24" />
      <path class="bm-wave" d="M6 ${fillY} Q13 ${wavePeak} 20 ${fillY} T34 ${fillY} V34 H6 Z" />
    </g>
    ${shape === "lithium" && !bat.isCharging ? `<circle cx="19" cy="20.5" r="2.1" fill="currentColor" opacity="0.45" />` : ""}
    ${boltOverlay}
  </svg>`;
}

function renderHeaderOrbSvg(summary) {
  const tone =
    summary.criticalCount > 0
      ? "critical"
      : summary.offlineCount + summary.staleCount > 0
        ? "offline"
        : summary.warningCount > 0
          ? "warning"
          : "good";
  const pct = Math.max(6, Math.min(100, summary.avgLevel || 0));
  const c = 2 * Math.PI * 13;
  const dash = ((pct / 100) * c).toFixed(1);
  return `<svg class="bm-orb-svg tone-${tone}" width="32" height="32" viewBox="0 0 34 34" aria-hidden="true">
    <circle cx="17" cy="17" r="13" fill="none" stroke="currentColor" stroke-opacity="0.18" stroke-width="2.6" />
    <circle cx="17" cy="17" r="13" fill="none" stroke="currentColor" stroke-width="2.6"
      stroke-linecap="round" stroke-dasharray="${dash} ${c.toFixed(1)}" transform="rotate(-90 17 17)" />
    <rect x="13.2" y="10.8" width="7.6" height="12.8" rx="2.1" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.3" />
    <rect x="15.3" y="8.8" width="3.4" height="1.8" rx="0.8" fill="currentColor" />
  </svg>`;
}

function renderInteractiveHudRing(summary, activeFilter, lang) {
  const total = Math.max(1, summary.items.length);
  const r = 21;
  const circ = 2 * Math.PI * r;
  const pureGood = Math.max(0, summary.goodCount - summary.chargingCount);
  const segments = [
    { key: "good", count: pureGood, cls: "seg-good", title: tr(lang, "st_good") },
    { key: "charging", count: summary.chargingCount, cls: "seg-chg", title: tr(lang, "st_charging") },
    { key: "warning", count: summary.warningCount, cls: "seg-warn", title: tr(lang, "st_warning") },
    { key: "critical", count: summary.criticalCount, cls: "seg-crit", title: tr(lang, "st_critical") },
    { key: "offline", count: summary.offlineCount + summary.staleCount, cls: "seg-off", title: tr(lang, "st_offline") }
  ].filter((s) => s.count > 0);

  let offset = 0;
  const arcs = segments
    .map((seg) => {
      const len = (seg.count / total) * circ;
      const gap = segments.length > 1 ? Math.min(2, len * 0.25) : 0;
      const draw = Math.max(1, len - gap);
      const isSelected = activeFilter === seg.key;
      const dimmed = activeFilter && !isSelected ? "is-dim" : "";
      const svgArc = `<circle class="bm-ring-seg ${seg.cls} ${isSelected ? "is-active" : ""} ${dimmed}"
        data-ring-filter="${seg.key}" cx="27" cy="27" r="${r}" fill="none"
        stroke-width="${isSelected ? "5.6" : "4.5"}" stroke-linecap="round"
        stroke-dasharray="${draw.toFixed(2)} ${circ.toFixed(2)}"
        stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 27 27)">
        <title>${escapeHtml(`${seg.title}: ${seg.count}`)}</title>
      </circle>`;
      offset += len;
      return svgArc;
    })
    .join("");

  const centerVal = activeFilter
    ? segments.find((s) => s.key === activeFilter)?.count ?? summary.avgLevel
    : `${summary.avgLevel}%`;
  const centerSub = activeFilter
    ? tr(lang, `st_${activeFilter}`).slice(0, 8)
    : tr(lang, "devices_cnt", summary.items.length);

  return `<div class="bm-ring-wrap">
    <svg class="bm-ring-svg" width="54" height="54" viewBox="0 0 54 54">
      <circle cx="27" cy="27" r="${r}" fill="none" stroke="var(--bm-track)" stroke-width="4.5" />
      ${arcs}
    </svg>
    <div class="bm-ring-center" ${activeFilter ? `data-ring-filter="${activeFilter}"` : ""}>
      <div class="bm-ring-val">${escapeHtml(centerVal)}</div>
      <div class="bm-ring-sub">${escapeHtml(centerSub)}</div>
    </div>
  </div>`;
}

const CARD_STYLES_1 = `
  :host {
    display: block;
    --bm-radius: var(--ha-card-border-radius, 22px);
    --bm-font: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif;
  }
  :host([hidden]) {
    display: none !important;
  }

  ha-card.bm-card {
    --bm-bg: rgba(16, 19, 29, 0.76);
    --bm-blur: blur(24px) saturate(1.48);
    --bm-text: #f3f5f9;
    --bm-sub: rgba(226, 232, 240, 0.72);
    --bm-muted: rgba(148, 163, 184, 0.64);
    --bm-tile: rgba(255, 255, 255, 0.065);
    --bm-tile-hover: rgba(255, 255, 255, 0.115);
    --bm-pill: rgba(255, 255, 255, 0.10);
    --bm-pill-hover: rgba(255, 255, 255, 0.18);
    --bm-track: rgba(255, 255, 255, 0.10);
    --bm-border: rgba(255, 255, 255, 0.12);
    --bm-rim: 0.5px 0.5px 1px 0 rgba(255, 255, 255, 0.30) inset,
              -0.5px -0.5px 1px 0 rgba(255, 255, 255, 0.08) inset;
    --bm-shadow: 0 10px 28px rgba(0, 0, 0, 0.24);
    --bm-good: #34d399;
    --bm-warn: #fbbf24;
    --bm-crit: #fb7185;
    --bm-off: #94a3b8;
    --bm-chg: #38bdf8;
    --bm-seg-active: rgba(255, 255, 255, 0.18);

    position: relative;
    container-type: inline-size;
    overflow: hidden;
    box-sizing: border-box;
    border-radius: var(--bm-radius);
    background: var(--bm-bg);
    backdrop-filter: var(--bm-blur);
    -webkit-backdrop-filter: var(--bm-blur);
    box-shadow: var(--ha-card-box-shadow, var(--bm-rim), var(--bm-shadow));
    border: var(--ha-card-border-width, 1px) solid var(--bm-border);
    color: var(--bm-text);
    font-family: var(--bm-font);
    padding: 11px 13px;
    transition: padding 0.24s cubic-bezier(0.22, 1, 0.36, 1), background 0.25s ease;
  }

  /* Signature Light Theme: Pearl Quartz */
  ha-card.bm-card.mode-light {
    --bm-bg: rgba(250, 252, 255, 0.92);
    --bm-blur: blur(22px) saturate(1.35);
    --bm-text: #0f172a;
    --bm-sub: #475569;
    --bm-muted: #64748b;
    --bm-tile: rgba(15, 23, 42, 0.044);
    --bm-tile-hover: rgba(15, 23, 42, 0.082);
    --bm-pill: rgba(15, 23, 42, 0.065);
    --bm-pill-hover: rgba(15, 23, 42, 0.12);
    --bm-track: rgba(15, 23, 42, 0.095);
    --bm-border: rgba(15, 23, 42, 0.09);
    --bm-rim: 0.5px 0.5px 1px 0 rgba(255, 255, 255, 0.92) inset,
              0 1px 2px rgba(15, 23, 42, 0.04);
    --bm-shadow: 0 8px 24px rgba(15, 23, 42, 0.07);
    --bm-good: #059669;
    --bm-warn: #d97706;
    --bm-crit: #e11d48;
    --bm-off: #64748b;
    --bm-chg: #0284c7;
    --bm-seg-active: #ffffff;
  }

  /* Titanium Silk — Matte Minimalist Zero-Blur */
  ha-card.bm-card.preset-titanium_silk {
    --bm-blur: none;
    background: var(--ha-card-background, var(--card-background-color, #1b1e26));
    box-shadow: var(--ha-card-box-shadow, 0 2px 10px rgba(0, 0, 0, 0.10));
  }
  ha-card.bm-card.preset-titanium_silk.mode-light {
    background: var(--ha-card-background, var(--card-background-color, #ffffff));
  }
  ha-card.bm-card.preset-titanium_silk .bm-ambient { display: none; }
  ha-card.bm-card.is-folded { padding: 8px 13px; }

  .bm-ambient {
    position: absolute;
    inset: -30%;
    pointer-events: none;
    z-index: 0;
    background:
      radial-gradient(circle at 86% 18%, var(--bm-glow, rgba(52, 211, 153, 0.18)), transparent 52%),
      radial-gradient(circle at 12% 85%, rgba(56, 189, 248, 0.09), transparent 50%);
    animation: bm-pulse 8s ease-in-out infinite alternate;
  }
  ha-card.bm-card.mode-light .bm-ambient { opacity: 0.52; }
  @keyframes bm-pulse {
    0% { transform: scale(1); }
    100% { transform: scale(1.06) translate3d(-1.5%, 1.5%, 0); }
  }

  .bm-head {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    gap: 9px;
    min-height: 32px;
  }
  .bm-orb-btn {
    width: 34px;
    height: 34px;
    border-radius: 999px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    background: var(--bm-tile);
    box-shadow: var(--bm-rim);
    cursor: pointer;
    user-select: none;
    transition: transform 0.16s ease, background 0.16s ease;
  }
  .bm-orb-btn:hover { background: var(--bm-tile-hover); transform: scale(1.04); }
  .bm-titles { flex: 1; min-width: 0; cursor: pointer; }
  .bm-title {
    font-size: 13.5px;
    font-weight: 650;
    letter-spacing: -0.01em;
    line-height: 1.2;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .bm-sub {
    font-size: 11px;
    color: var(--bm-sub);
    display: flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-top: 1.5px;
    font-variant-numeric: tabular-nums;
  }
  .bm-dot { width: 6.5px; height: 6.5px; border-radius: 50%; flex-shrink: 0; background: var(--bm-good); }
  .bm-controls { display: flex; align-items: center; gap: 5px; flex-shrink: 0; }
`;

const CARD_STYLES_2 = `
  .bm-pill {
    appearance: none;
    border: none;
    outline: none;
    height: 27px;
    border-radius: 999px;
    background: var(--bm-pill);
    box-shadow: var(--bm-rim);
    color: var(--bm-text);
    font-family: inherit;
    font-size: 11px;
    font-weight: 600;
    padding: 0 9px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    cursor: pointer;
    font-variant-numeric: tabular-nums;
    transition: background 0.16s ease, transform 0.14s ease;
  }
  .bm-pill.icon-only { width: 27px; padding: 0; }
  .bm-pill ha-icon { --mdc-icon-size: 15px; }
  .bm-pill:hover { background: var(--bm-pill-hover); }
  .bm-pill:active { transform: scale(0.94); }
  .bm-pill.alert-pill {
    background: color-mix(in srgb, var(--bm-crit) 18%, var(--bm-pill));
    color: var(--bm-crit);
  }
  .bm-pill.eta-pill {
    background: color-mix(in srgb, var(--bm-warn) 16%, var(--bm-pill));
    color: var(--bm-warn);
  }
  .bm-pill.chg-pill {
    background: color-mix(in srgb, var(--bm-chg) 18%, var(--bm-pill));
    color: var(--bm-chg);
  }

  /* SVG Cell & Ring Animations */
  .tone-good { color: var(--bm-good); }
  .tone-warning { color: var(--bm-warn); }
  .tone-critical { color: var(--bm-crit); }
  .tone-offline { color: var(--bm-off); }
  .tone-charging { color: var(--bm-chg); }
  .bm-cell-svg .bm-liquid { fill: currentColor; opacity: 0.34; transition: y 0.35s ease; }
  .bm-cell-svg .bm-wave {
    fill: currentColor;
    opacity: 0.68;
    animation: bm-wave-shift 3.4s ease-in-out infinite alternate;
  }
  .bm-svg-bolt {
    fill: #fff;
    stroke: currentColor;
    stroke-width: 0.8;
    animation: bm-bolt-glow 1.3s ease-in-out infinite alternate;
  }
  ha-card.bm-card.mode-light .bm-svg-bolt { fill: var(--bm-chg); stroke: #fff; }
  .bm-bubble { fill: currentColor; animation: bm-rise 1.6s ease-in infinite; }
  .bm-bubble.b2 { animation-delay: 0.7s; }
  @keyframes bm-wave-shift { 0% { transform: translateX(-1.5px); } 100% { transform: translateX(1.5px); } }
  @keyframes bm-bolt-glow { 0% { opacity: 0.65; } 100% { opacity: 1; } }
  @keyframes bm-rise { 0% { transform: translateY(2px); opacity: 0; } 50% { opacity: 0.9; } 100% { transform: translateY(-9px); opacity: 0; } }

  /* Origami Collapsible Card Body */
  .bm-fold {
    position: relative;
    z-index: 2;
    display: grid;
    grid-template-rows: 1fr;
    margin-top: 8px;
    opacity: 1;
    transition: grid-template-rows 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease, margin-top 0.22s ease;
  }
  .bm-fold.folded {
    grid-template-rows: 0fr;
    margin-top: 0;
    opacity: 0;
    pointer-events: none;
  }
  .bm-fold-inner {
    overflow: hidden;
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
  }

  /* Interactive Middle HUD */
  .bm-hud {
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 6px 9px;
    border-radius: 14px;
    background: var(--bm-tile);
    box-shadow: var(--bm-rim);
  }
  .bm-ring-wrap {
    position: relative;
    width: 54px;
    height: 54px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .bm-ring-seg { cursor: pointer; transition: opacity 0.18s ease, stroke-width 0.18s ease; }
  .bm-ring-seg.seg-good { stroke: var(--bm-good); }
  .bm-ring-seg.seg-chg { stroke: var(--bm-chg); }
  .bm-ring-seg.seg-warn { stroke: var(--bm-warn); }
  .bm-ring-seg.seg-crit { stroke: var(--bm-crit); }
  .bm-ring-seg.seg-off { stroke: var(--bm-off); }
  .bm-ring-seg.is-dim { opacity: 0.28; }
  .bm-ring-center {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    text-align: center;
  }
  .bm-ring-center[data-ring-filter] { pointer-events: auto; cursor: pointer; }
  .bm-ring-val { font-size: 12.5px; font-weight: 750; line-height: 1.05; font-variant-numeric: tabular-nums; }
  .bm-ring-sub { font-size: 8.4px; color: var(--bm-sub); margin-top: 1px; max-width: 40px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

  .bm-kpi-grid {
    flex: 1;
    min-width: 0;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 5px;
  }
  .bm-kpi {
    padding: 5px 7px;
    border-radius: 11px;
    background: var(--bm-pill);
    box-shadow: var(--bm-rim);
    cursor: pointer;
    min-width: 0;
    transition: background 0.15s ease, transform 0.14s ease;
  }
  .bm-kpi:hover { background: var(--bm-pill-hover); transform: translateY(-1px); }
  .bm-kpi.is-active { outline: 1.5px solid var(--bm-good); }
  .bm-kpi-lbl { font-size: 9.5px; color: var(--bm-sub); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .bm-kpi-val { font-size: 13px; font-weight: 700; margin-top: 1px; line-height: 1.15; font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

  /* Segmented Tabs */
  .bm-tabs {
    display: flex;
    align-items: center;
    gap: 3px;
    padding: 2.5px;
    border-radius: 999px;
    background: var(--bm-tile);
    box-shadow: var(--bm-rim);
  }
  .bm-tab {
    flex: 1 1 auto;
    border: none;
    background: transparent;
    color: var(--bm-sub);
    font-family: inherit;
    font-size: 10.6px;
    font-weight: 600;
    height: 25px;
    border-radius: 999px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 3.5px;
    padding: 0 6px;
    min-width: 0;
    transition: background 0.16s ease, color 0.16s ease;
  }
  .bm-tab ha-icon { --mdc-icon-size: 13px; flex-shrink: 0; }
  .bm-tab span.t-lbl { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .bm-tab.active {
    background: var(--bm-seg-active);
    box-shadow: var(--bm-rim);
    color: var(--bm-text);
  }
  .bm-tab-badge {
    background: var(--bm-crit);
    color: #fff;
    font-size: 9.5px;
    font-weight: 700;
    border-radius: 999px;
    padding: 1px 5px;
    line-height: 1.2;
    flex-shrink: 0;
  }
  @container (max-width: 395px) {
    .bm-tab ha-icon { display: none; }
  }
`;

const CARD_STYLES_3 = `
  .bm-toolbar { display: flex; align-items: center; gap: 6px; }
  .bm-search {
    flex: 1;
    min-width: 0;
    height: 30px;
    border-radius: 999px;
    background: var(--bm-tile);
    box-shadow: var(--bm-rim);
    display: flex;
    align-items: center;
    padding: 0 10px;
    gap: 6px;
  }
  .bm-search ha-icon { --mdc-icon-size: 15px; color: var(--bm-sub); flex-shrink: 0; }
  .bm-search input {
    flex: 1;
    min-width: 0;
    border: none;
    outline: none;
    background: transparent;
    color: var(--bm-text);
    font-family: inherit;
    font-size: 12px;
  }
  .bm-search input::placeholder { color: var(--bm-muted); }
  .bm-clear-btn {
    border: none;
    background: transparent;
    color: var(--bm-sub);
    padding: 0;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
  }
  .bm-grp-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    flex-wrap: wrap;
  }
  .bm-chips { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
  .bm-chip {
    border: none;
    height: 23px;
    padding: 0 8px;
    border-radius: 999px;
    font-family: inherit;
    font-size: 10.5px;
    font-weight: 600;
    background: var(--bm-tile);
    color: var(--bm-sub);
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    transition: background 0.15s ease, color 0.15s ease;
  }
  .bm-chip.active {
    background: color-mix(in srgb, var(--bm-good) 20%, var(--bm-pill));
    color: var(--bm-text);
    box-shadow: var(--bm-rim);
  }
  .bm-chip.filter-reset {
    background: color-mix(in srgb, var(--bm-warn) 22%, var(--bm-pill));
    color: var(--bm-text);
  }

  /* Origami Collapsible List Groups */
  .bm-groups { display: flex; flex-direction: column; gap: 5px; }
  .bm-group {
    border-radius: 13px;
    background: var(--bm-tile);
    box-shadow: var(--bm-rim);
    overflow: hidden;
  }
  .bm-group-head {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 5.5px 9px;
    cursor: pointer;
    user-select: none;
    transition: background 0.15s ease;
  }
  .bm-group-head:hover { background: var(--bm-tile-hover); }
  .bm-group-icon {
    width: 24px;
    height: 24px;
    border-radius: 8px;
    background: var(--bm-pill);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .bm-group-icon ha-icon { --mdc-icon-size: 14px; }
  .bm-group-title {
    flex: 1;
    min-width: 0;
    font-size: 12.2px;
    font-weight: 650;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .bm-group-cnt {
    font-size: 10px;
    font-weight: 600;
    color: var(--bm-sub);
    padding: 1px 6px;
    border-radius: 999px;
    background: var(--bm-pill);
  }
  .bm-mini-dots { display: inline-flex; align-items: center; gap: 2.5px; }
  .bm-mini-dot { width: 5.5px; height: 10px; border-radius: 3px; opacity: 0.92; }
  .bm-group-worst { font-size: 11px; font-weight: 700; font-variant-numeric: tabular-nums; }
  .bm-group-chev {
    --mdc-icon-size: 16px;
    color: var(--bm-sub);
    transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .bm-group.is-open .bm-group-chev { transform: rotate(180deg); }
  .bm-group-body {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.24s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .bm-group.is-open .bm-group-body { grid-template-rows: 1fr; }
  .bm-group-inner {
    overflow: hidden;
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 0 6px;
  }
  .bm-group.is-open .bm-group-inner { padding: 2px 6px 7px; }
`;

const CARD_STYLES_4 = `
  /* Compact Device Rows & Forecast Bar */
  .bm-row-wrap { border-radius: 11px; overflow: hidden; }
  .bm-row {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 5px 7px;
    border-radius: 11px;
    cursor: pointer;
    transition: background 0.14s ease;
  }
  .bm-row:hover { background: var(--bm-tile-hover); }
  .bm-cell-box { width: 32px; height: 32px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
  .bm-main { flex: 1; min-width: 0; }
  .bm-name {
    font-size: 12.5px;
    font-weight: 620;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .bm-meta {
    font-size: 10.4px;
    color: var(--bm-sub);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-top: 1px;
  }
  .bm-life-bar {
    height: 3px;
    border-radius: 999px;
    background: var(--bm-track);
    margin-top: 4px;
    overflow: hidden;
    display: flex;
  }
  .bm-life-fill { height: 100%; border-radius: 999px; transition: width 0.3s ease; }

  .bm-right { display: flex; align-items: center; gap: 5px; flex-shrink: 0; }
  .bm-eta-tag {
    font-size: 10px;
    font-weight: 600;
    padding: 2px 6px;
    border-radius: 999px;
    background: var(--bm-pill);
    color: var(--bm-sub);
    font-variant-numeric: tabular-nums;
    cursor: pointer;
    white-space: nowrap;
  }
  .bm-eta-tag.urgent { color: var(--bm-crit); background: color-mix(in srgb, var(--bm-crit) 15%, var(--bm-pill)); }
  .bm-eta-tag.soon { color: var(--bm-warn); background: color-mix(in srgb, var(--bm-warn) 15%, var(--bm-pill)); }
  .bm-eta-tag.charging { color: var(--bm-chg); background: color-mix(in srgb, var(--bm-chg) 16%, var(--bm-pill)); }
  .bm-lvl {
    font-size: 13.5px;
    font-weight: 740;
    min-width: 35px;
    text-align: right;
    font-variant-numeric: tabular-nums;
  }
  .bm-mini-act {
    border: none;
    height: 24px;
    min-width: 24px;
    padding: 0 5px;
    border-radius: 999px;
    background: var(--bm-pill);
    color: var(--bm-sub);
    font-family: inherit;
    font-size: 10.5px;
    font-weight: 650;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 3px;
    transition: background 0.15s ease, color 0.15s ease;
  }
  .bm-mini-act ha-icon { --mdc-icon-size: 13px; }
  .bm-mini-act:hover { background: var(--bm-pill-hover); color: var(--bm-text); }
  .bm-mini-act.confirming { background: var(--bm-good); color: #fff; padding: 0 8px; }

  /* Inline Cell Passport Drawer */
  .bm-drawer {
    margin: 2px 6px 6px;
    padding: 8px 10px;
    border-radius: 12px;
    background: var(--bm-pill);
    box-shadow: var(--bm-rim);
    font-size: 11px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .bm-drw-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(112px, 1fr));
    gap: 5px 10px;
  }
  .bm-drw-k { font-size: 9.8px; color: var(--bm-sub); }
  .bm-drw-v { font-size: 11.2px; font-weight: 630; font-variant-numeric: tabular-nums; }
  .bm-drw-note {
    padding: 5px 8px;
    border-radius: 8px;
    background: var(--bm-tile);
    color: var(--bm-text);
    font-size: 10.8px;
  }
  .bm-drw-actions { display: flex; align-items: center; justify-content: flex-end; gap: 6px; flex-wrap: wrap; }

  /* Inventory & Forecast Showcase */
  .bm-banner {
    padding: 8px 10px;
    border-radius: 13px;
    background: var(--bm-tile);
    box-shadow: var(--bm-rim);
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .bm-banner-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 11.5px; font-weight: 650; }
  .bm-tag-row { display: flex; flex-wrap: wrap; gap: 5px; }
  .bm-buy-pill {
    appearance: none;
    border: none;
    font-family: inherit;
    font-size: 10.8px;
    font-weight: 650;
    padding: 3px 9px;
    border-radius: 999px;
    background: var(--bm-pill);
    color: var(--bm-text);
    box-shadow: var(--bm-rim);
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
  .bm-buy-pill.is-btn {
    cursor: pointer;
    transition: transform 0.14s ease, filter 0.14s ease;
  }
  .bm-buy-pill.is-btn:hover { transform: translateY(-1px); filter: brightness(1.08); }
  .bm-buy-pill.is-btn:active { transform: scale(0.95); }
  .bm-buy-pill.is-selected { outline: 1.6px solid currentColor; outline-offset: 1px; }
  .bm-buy-pill.buy-now { color: var(--bm-crit); background: color-mix(in srgb, var(--bm-crit) 15%, var(--bm-pill)); }
  .bm-buy-pill.chg-now { color: var(--bm-chg); background: color-mix(in srgb, var(--bm-chg) 15%, var(--bm-pill)); }
  .bm-buy-pill.plan-30d { color: var(--bm-warn); background: color-mix(in srgb, var(--bm-warn) 15%, var(--bm-pill)); }

  .bm-inv-hint {
    font-size: 10.4px;
    color: var(--bm-sub);
    line-height: 1.32;
    padding: 0 2px;
  }
  .bm-inv-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(136px, 1fr));
    gap: 7px;
  }
  .bm-inv-tile {
    padding: 8px 9px;
    border-radius: 13px;
    background: var(--bm-tile);
    box-shadow: var(--bm-rim);
    display: flex;
    align-items: center;
    gap: 7px;
    cursor: pointer;
    transition: transform 0.15s ease, background 0.15s ease;
  }
  .bm-inv-tile:hover { transform: translateY(-1.5px); background: var(--bm-tile-hover); }
  .bm-inv-info { min-width: 0; flex: 1; }
  .bm-inv-type { font-size: 11.5px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .bm-inv-sub { font-size: 10px; color: var(--bm-sub); margin-top: 1px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

  .bm-empty { padding: 12px 8px; text-align: center; font-size: 11.8px; color: var(--bm-sub); }
  .bm-toast {
    padding: 6px 11px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 600;
    text-align: center;
    background: color-mix(in srgb, var(--bm-good) 24%, var(--bm-pill));
    box-shadow: var(--bm-rim);
  }
  .bm-copy-fallback {
    padding: 7px 9px;
    border-radius: 12px;
    background: var(--bm-tile);
    box-shadow: var(--bm-rim);
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .bm-copy-fallback-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    font-size: 10.6px;
    font-weight: 600;
    color: var(--bm-sub);
  }
  .bm-copy-area {
    width: 100%;
    box-sizing: border-box;
    border: 1px solid var(--bm-border);
    border-radius: 8px;
    background: var(--bm-pill);
    color: var(--bm-text);
    font-family: inherit;
    font-size: 11px;
    line-height: 1.35;
    padding: 6px 8px;
    resize: none;
    outline: none;
  }
`;

const FULL_CARD_STYLES = CARD_STYLES_1 + CARD_STYLES_2 + CARD_STYLES_3 + CARD_STYLES_4;

function normalizeLegacyTab(tab) {
  if (tab === "all" || tab === "maintenance") return "overview";
  if (tab === "drain") return "forecast";
  if (tab === "type") return "inventory";
  if (["overview", "attention", "forecast", "inventory"].includes(tab)) return tab;
  return "overview";
}

class BatteryManagerCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
    this._hass = null;
    this._summary = null;
    this._activeTab = "attention";
    this._groupBy = "status";
    this._attGroupBy = "status";
    this._manualFold = null;
    this._openGroups = new Set();
    this._statusFilter = "";
    this._typeFilter = "";
    this._attSubFilter = "";
    this._searchOpen = false;
    this._searchQuery = "";
    this._drawerEntity = "";
    this._confirmEntity = "";
    this._confirmTimer = null;
    this._copyDone = false;
    this._copyTimer = null;
    this._manualCopyText = "";
    this._toast = "";
    this._toastTimer = null;
    this._sleepWatchTimer = null;
    this._lastStatesRef = null;
    this._lastDarkFlag = "";
    this._lastLang = "";
    this._lastSig = "";
  }

  connectedCallback() {
    if (!this._sleepWatchTimer) {
      this._sleepWatchTimer = setInterval(() => {
        if (this._hass && this._summary?.items?.some((it) => it.isSleeping)) {
          this._lastStatesRef = null;
          this.hass = this._hass;
        }
      }, 60000);
    }
  }

  disconnectedCallback() {
    if (this._sleepWatchTimer) {
      clearInterval(this._sleepWatchTimer);
      this._sleepWatchTimer = null;
    }
    if (this._toastTimer) {
      clearTimeout(this._toastTimer);
      this._toastTimer = null;
    }
    if (this._confirmTimer) {
      clearTimeout(this._confirmTimer);
      this._confirmTimer = null;
    }
    if (this._copyTimer) {
      clearTimeout(this._copyTimer);
      this._copyTimer = null;
    }
  }

  static getStubConfig() {
    return {
      type: "custom:battery-manager-card",
      theme_preset: "prism_auto",
      display_mode: "middle",
      lists_collapsed: true,
      group_by: "status",
      default_tab: "attention",
      threshold: 20,
      charge_threshold: 15,
      warning_threshold: 35,
      offline_grace_hours: 3,
      stale_days: 5,
      enable_chemistry_estimate: true,
      ambient_pulse: true,
      hide_if_all_good: false
    };
  }

  static getConfigForm() {
    return buildBatteryCardConfigForm();
  }

  get lang() {
    return resolveLang(this._hass, this._config.language);
  }

  setConfig(config) {
    if (!config) throw new Error("Invalid configuration");
    const legacyFolded = config.start_folded === true ? "compact" : undefined;
    this._config = {
      theme_preset: "prism_auto",
      display_mode: legacyFolded || "middle",
      lists_collapsed: true,
      group_by: "status",
      default_tab: "attention",
      threshold: 20,
      charge_threshold: 15,
      warning_threshold: 35,
      offline_grace_hours: 3,
      stale_days: 5,
      enable_chemistry_estimate: true,
      ambient_pulse: true,
      hide_if_all_good: false,
      language: "auto",
      ...config
    };
    this._activeTab = normalizeLegacyTab(this._config.default_tab);
    this._groupBy = ["status", "area", "type", "flat"].includes(this._config.group_by)
      ? this._config.group_by
      : "status";
    this._attGroupBy = "status";
    this._manualFold = null;
    this._openGroups = new Set();
    this._lastStatesRef = null;
    this._lastSig = "";
    if (this._hass) {
      this._summary = collectBatteriesTelemetry(this._hass, this._config, this.lang);
      this._render();
    }
  }

  set hass(hass) {
    this._hass = hass;
    const lang = this.lang;
    const darkFlag = detectIsDarkMode(hass, this) ? "D" : "L";
    if (
      hass?.states &&
      hass.states === this._lastStatesRef &&
      darkFlag === this._lastDarkFlag &&
      lang === this._lastLang &&
      this._summary
    ) {
      return;
    }
    this._lastStatesRef = hass?.states || null;
    this._lastDarkFlag = darkFlag;
    this._lastLang = lang;

    const summary = collectBatteriesTelemetry(hass, this._config, lang);
    this._summary = summary;

    if (this._config.hide_if_all_good && summary.totalProblems === 0) {
      this.hidden = true;
      this.style.display = "none";
      this._lastSig = "hidden";
      return;
    }
    if (this.hidden) this.hidden = false;
    this.style.display = "block";

    const sig =
      `${darkFlag}|${lang}|` +
      summary.items
        .map((b) => `${b.entity_id}:${b.name}:${b.area}:${b.typeStr}:${b.level}:${b.status}:${b.isSleeping}:${b.isCharging}:${b.chargerType || ""}:${b.lastReplacedMs || 0}:${b.note}`)
        .join("|");

    if (sig === this._lastSig) return;
    this._lastSig = sig;

    const activeEl = this.shadowRoot?.activeElement;
    const isTypingSearch = activeEl && activeEl.id === "bmSearchInput";
    const selStart = isTypingSearch ? activeEl.selectionStart : null;
    const selEnd = isTypingSearch ? activeEl.selectionEnd : null;

    this._render();

    if (isTypingSearch) {
      const nextInput = this.shadowRoot?.querySelector("#bmSearchInput");
      if (nextInput) {
        nextInput.focus();
        try {
          if (selStart !== null) nextInput.setSelectionRange(selStart, selEnd ?? selStart);
        } catch (_e) {
          // ignore
        }
      }
    }
  }

  _isCardFolded(summary) {
    if (this._manualFold !== null) return this._manualFold;
    const mode = this._config.display_mode || "middle";
    if (mode === "compact") return true;
    if (mode === "smart") {
      const hasUrgentForecast = summary.nearestEtaDays !== null && summary.nearestEtaDays <= 7;
      return summary.totalProblems === 0 && !hasUrgentForecast;
    }
    return false;
  }

  _showToast(msg) {
    this._toast = msg;
    if (this._toastTimer) clearTimeout(this._toastTimer);
    this._render();
    this._toastTimer = setTimeout(() => {
      this._toast = "";
      this._render();
    }, 2800);
  }

  async _handleReplaceBattery(item, ev) {
    ev.stopPropagation();
    if (!this._hass || !item) return;
    const lang = this.lang;

    if (this._confirmEntity !== item.entity_id) {
      this._confirmEntity = item.entity_id;
      if (this._confirmTimer) clearTimeout(this._confirmTimer);
      this._render();
      this._confirmTimer = setTimeout(() => {
        this._confirmEntity = "";
        this._render();
      }, 3500);
      return;
    }

    this._confirmEntity = "";
    if (this._confirmTimer) clearTimeout(this._confirmTimer);

    try {
      let called = false;
      if (this._hass.states) {
        for (const [eid, st] of Object.entries(this._hass.states)) {
          if (!eid.startsWith("button.") || !eid.includes("battery_replaced")) continue;
          const bDev = st?.attributes?.device_id || this._hass.entities?.[eid]?.device_id || "";
          const bSrc = st?.attributes?.source_entity_id || "";
          if ((item.source_entity_id && bSrc === item.source_entity_id) || (!item.source_entity_id && item.device_id && bDev === item.device_id)) {
            await this._hass.callService("button", "press", { entity_id: eid });
            called = true;
            break;
          }
        }
      }
      if (!called) {
        if (item.device_id) {
          try {
            await this._hass.callService("battery_notes", "set_battery_replaced", { device_id: item.device_id });
            called = true;
          } catch (_devErr) {
            if (item.source_entity_id) {
              await this._hass.callService("battery_notes", "set_battery_replaced", { source_entity_id: item.source_entity_id });
              called = true;
            } else {
              throw _devErr;
            }
          }
        } else if (item.source_entity_id) {
          await this._hass.callService("battery_notes", "set_battery_replaced", { source_entity_id: item.source_entity_id });
          called = true;
        }
      }
      if (called) {
        this._showToast(tr(lang, item.isRechargeable ? "toast_charged" : "toast_replaced", item.name));
      } else {
        this._showToast(tr(lang, "toast_replace_err"));
      }
    } catch (_err) {
      this._showToast(tr(lang, "toast_replace_err"));
    }
  }

  async _handleCopyShoppingList(summary, ev) {
    ev.stopPropagation();
    const lang = this.lang;
    const lines = [];
    for (const [t, q] of Object.entries(summary.typesToBuy)) {
      lines.push(`• ${t}: ${q} ${tr(lang, "pcs")} (${tr(lang, "st_critical")})`);
    }
    for (const [t, q] of Object.entries(summary.typesForecast30d)) {
      if (!summary.typesToBuy[t]) {
        lines.push(`• ${t}: ${q} ${tr(lang, "pcs")} (≤30 ${tr(lang, "days_short")})`);
      }
    }
    const text = lines.join("\n");
    if (!text) return;
    const copied = await copyTextToClipboard(text);
    if (copied) {
      this._manualCopyText = "";
      this._copyDone = true;
      if (this._copyTimer) clearTimeout(this._copyTimer);
      this._copyTimer = setTimeout(() => {
        this._copyDone = false;
        this._render();
      }, 2600);
      this._showToast(`✓ ${tr(lang, "inv_copied")}`);
    } else {
      this._copyDone = false;
      this._manualCopyText = text;
      this._render();
      const area = this.shadowRoot?.querySelector(".bm-copy-area");
      if (area) {
        area.focus();
        area.select();
      }
    }
  }

  _filterItems(items, applyAttSub = false) {
    const q = this._searchQuery.trim().toLowerCase();
    return items.filter((it) => {
      if (this._statusFilter && it.status !== this._statusFilter) return false;
      if (this._typeFilter && it.type !== this._typeFilter) return false;
      if (applyAttSub && this._attSubFilter) {
        if (this._attSubFilter === "low_disp" && !(it.status === "critical" && !it.isRechargeable)) return false;
        if (this._attSubFilter === "charge" && !(it.status === "critical" && it.isRechargeable)) return false;
        if (this._attSubFilter === "charging" && !it.isCharging) return false;
        if (this._attSubFilter === "offline" && (it.isAvailable || it.isSleeping)) return false;
        if (this._attSubFilter === "stale" && !(it.isAvailable && it.isStale)) return false;
      }
      if (!q) return true;
      return (
        it.name.toLowerCase().includes(q) ||
        it.entity_id.toLowerCase().includes(q) ||
        it.area.toLowerCase().includes(q) ||
        it.typeStr.toLowerCase().includes(q) ||
        it.note.toLowerCase().includes(q)
      );
    });
  }

  _buildGroups(items, groupBy, lang) {
    const map = new Map();
    const ensure = (key, title, icon) => {
      if (!map.has(key)) map.set(key, { key, title, icon, items: [] });
      return map.get(key);
    };

    if (groupBy === "status") {
      const orderKeys = [
        "st:need_replace",
        "st:need_charge",
        "st:offline",
        "st:charging",
        "st:warn_replace",
        "st:warn_charge",
        "st:good"
      ];
      for (const it of items) {
        if (it.status === "critical") {
          if (it.isRechargeable) {
            ensure("st:need_charge", tr(lang, "st_need_charge"), "mdi:battery-charging-low").items.push(it);
          } else {
            ensure("st:need_replace", tr(lang, "st_need_replace"), "mdi:battery-alert-variant-outline").items.push(it);
          }
        } else if (it.status === "offline") {
          ensure("st:offline", tr(lang, "st_offline"), "mdi:lan-disconnect").items.push(it);
        } else if (it.status === "charging") {
          ensure("st:charging", tr(lang, "st_charging"), "mdi:battery-charging-high").items.push(it);
        } else if (it.status === "warning") {
          if (it.isRechargeable) {
            ensure("st:warn_charge", tr(lang, "st_warn_charge"), "mdi:battery-clock-outline").items.push(it);
          } else {
            ensure("st:warn_replace", tr(lang, "st_warning"), "mdi:clock-alert-outline").items.push(it);
          }
        } else {
          ensure("st:good", tr(lang, "st_good"), "mdi:shield-check-outline").items.push(it);
        }
      }
      return orderKeys.filter((k) => map.has(k)).map((k) => map.get(k));
    } else if (groupBy === "type") {
      for (const it of items) {
        const icon = it.shape === "coin" ? "mdi:circle-double" : it.isRechargeable ? "mdi:battery-charging" : "mdi:battery";
        ensure(`tp:${it.type}`, it.type, icon).items.push(it);
      }
    } else {
      for (const it of items) {
        const area = it.area || tr(lang, "area_unassigned");
        ensure(`ar:${area}`, area, it.area ? "mdi:home-floor-1" : "mdi:devices").items.push(it);
      }
    }

    const groups = Array.from(map.values());
    if (groupBy !== "status") {
      const rank = { critical: 0, offline: 1, charging: 2, warning: 3, good: 4 };
      groups.sort((ga, gb) => {
        const wa = Math.min(...ga.items.map((i) => rank[i.status] ?? 4));
        const wb = Math.min(...gb.items.map((i) => rank[i.status] ?? 4));
        if (wa !== wb) return wa - wb;
        return ga.title.localeCompare(gb.title);
      });
    }
    return groups;
  }

  _renderDeviceRow(it, lang, showForecastDetail = false, hideArea = false, hideSingleType = false) {
    const fc = it.forecast;
    const etaStr = formatEtaBadge(lang, fc, it.isRechargeable);
    const etaTone = fc?.horizon === "now" || fc?.horizon === "week" ? "urgent" : fc?.horizon === "month" ? "soon" : "";
    const barColor =
      it.isCharging
        ? "var(--bm-chg)"
        : it.status === "critical"
          ? "var(--bm-crit)"
          : it.status === "warning"
            ? "var(--bm-warn)"
            : it.status === "offline"
              ? "var(--bm-off)"
              : "var(--bm-good)";
    const lvlColor = barColor;
    const lvlText = it.isAvailable && !isNaN(it.level) ? `${Math.round(it.level)}%` : "—";
    const pctWidth = it.isAvailable && !isNaN(it.level) ? Math.max(4, Math.min(100, it.level)) : 0;

    const metaParts = [];
    if (!(hideSingleType && it.qty === 1)) metaParts.push(it.typeStr);
    if (it.area && !hideArea) metaParts.push(it.area);
    if (it.isCharging) {
      metaParts.push(`⚡ ${tr(lang, "st_charging")}${it.chargerType ? ` (${it.chargerType})` : ""}`);
    } else if (!it.isAvailable && !it.isSleeping) {
      metaParts.push(tr(lang, "st_offline"));
    } else if (it.isStale) {
      metaParts.push(tr(lang, "stale_ago", it.daysSinceReport));
    } else if (showForecastDetail && fc?.hasForecast) {
      if (fc.dailyDrain > 0) {
        const dtStr = fc.predictedDate ? formatShortDate(fc.predictedDate, lang, fc.daysToThreshold > 280) : "";
        metaParts.push(`${fc.dailyDrain.toFixed(2)}${tr(lang, "per_day")}${dtStr ? ` · ${dtStr}` : ""}`);
      } else {
        metaParts.push(tr(lang, it.isRechargeable ? "st_need_charge" : "st_need_replace"));
      }
    } else if (it.lastReplacedRaw) {
      metaParts.push(formatShortDate(it.lastReplacedRaw, lang, true));
    }
    if (it.isSleeping && !it.isCharging) {
      metaParts.push(tr(lang, "sleep_cached"));
    }

    const isConfirm = this._confirmEntity === it.entity_id;
    const markLabelKey = it.isRechargeable ? "drw_mark_charged" : "drw_mark_replaced";
    const quickReplaceBtn =
      it.hasBatteryNotes && (it.status === "critical" || it.status === "warning" || isConfirm)
        ? `<button class="bm-mini-act ${isConfirm ? "confirming" : ""}" data-replace-eid="${escapeHtml(it.entity_id)}"
            title="${escapeHtml(tr(lang, markLabelKey))}">
            ${isConfirm ? escapeHtml(tr(lang, "drw_confirm")) : `<ha-icon icon="${it.isRechargeable ? "mdi:battery-charging-100" : "mdi:autorenew"}"></ha-icon>`}
          </button>`
        : "";

    const isDrawerOpen = this._drawerEntity === it.entity_id;
    let drawerHtml = "";
    if (isDrawerOpen) {
      const replDate = it.lastReplacedRaw ? formatShortDate(it.lastReplacedRaw, lang, true) : tr(lang, "never_replaced");
      const repDate = it.lastReportedRaw ? formatShortDate(it.lastReportedRaw, lang, true) : "—";
      const drainTxt =
        fc?.hasForecast && fc.dailyDrain > 0
          ? `${fc.dailyDrain.toFixed(2)}${tr(lang, "per_day")} (${tr(lang, fc.source === "history" ? "eta_hist_hint" : "eta_chem_hint")})`
          : tr(lang, "eta_no_data");
      const etaFull =
        fc?.hasForecast && fc.predictedDate && fc.daysToThreshold > 0
          ? `${etaStr} · ${formatShortDate(fc.predictedDate, lang, true)}`
          : etaStr;

      drawerHtml = `<div class="bm-drawer">
        <div class="bm-drw-grid">
          <div><div class="bm-drw-k">${escapeHtml(tr(lang, "drw_type"))}</div><div class="bm-drw-v">${escapeHtml(it.typeStr)}</div></div>
          <div><div class="bm-drw-k">${escapeHtml(tr(lang, "drw_area"))}</div><div class="bm-drw-v">${escapeHtml(it.area || tr(lang, "area_unassigned"))}</div></div>
          <div><div class="bm-drw-k">${escapeHtml(tr(lang, it.isRechargeable ? "drw_charged" : "drw_replaced"))}</div><div class="bm-drw-v">${escapeHtml(replDate)}</div></div>
          <div><div class="bm-drw-k">${escapeHtml(tr(lang, "drw_drain"))}</div><div class="bm-drw-v">${escapeHtml(drainTxt)}</div></div>
          <div><div class="bm-drw-k">${escapeHtml(tr(lang, "drw_eta"))}</div><div class="bm-drw-v">${escapeHtml(etaFull)}</div></div>
          <div><div class="bm-drw-k">${escapeHtml(tr(lang, "drw_reported"))}</div><div class="bm-drw-v">${escapeHtml(repDate)}</div></div>
        </div>
        ${it.note ? `<div class="bm-drw-note"><b>${escapeHtml(tr(lang, "drw_note"))}:</b> ${escapeHtml(it.note)}</div>` : ""}
        <div class="bm-drw-actions">
          <button class="bm-mini-act" data-more-eid="${escapeHtml(it.entity_id)}" style="padding:0 9px;">
            <ha-icon icon="mdi:chart-line"></ha-icon>${escapeHtml(tr(lang, "drw_history"))}
          </button>
          ${
            it.hasBatteryNotes
              ? `<button class="bm-mini-act ${isConfirm ? "confirming" : ""}" data-replace-eid="${escapeHtml(it.entity_id)}" style="padding:0 9px;">
                  <ha-icon icon="${it.isRechargeable ? "mdi:battery-charging-100" : "mdi:battery-sync"}"></ha-icon>${escapeHtml(tr(lang, isConfirm ? "drw_confirm" : markLabelKey))}
                </button>`
              : ""
          }
        </div>
      </div>`;
    }

    const etaHintTitle =
      fc?.source === "history"
        ? tr(lang, "eta_hist_hint")
        : fc?.source === "chemistry"
          ? tr(lang, "eta_chem_hint")
          : tr(lang, it.isRechargeable ? "st_need_charge" : "st_need_replace");

    return `<div class="bm-row-wrap">
      <div class="bm-row" data-row-eid="${escapeHtml(it.entity_id)}">
        <div class="bm-cell-box">${renderLiveBatterySvg(it, 31)}</div>
        <div class="bm-main">
          <div class="bm-name">${escapeHtml(it.name)}</div>
          <div class="bm-meta">${escapeHtml(metaParts.join(" · "))}</div>
          ${
            showForecastDetail && it.isAvailable
              ? `<div class="bm-life-bar"><div class="bm-life-fill" style="width:${pctWidth}%;background:${barColor};"></div></div>`
              : ""
          }
        </div>
        <div class="bm-right">
          ${
            it.isCharging
              ? `<span class="bm-eta-tag charging" data-drawer-eid="${escapeHtml(it.entity_id)}">${escapeHtml(tr(lang, "chg_badge"))}</span>`
              : fc?.hasForecast && it.status !== "offline"
                ? `<span class="bm-eta-tag ${etaTone}" data-drawer-eid="${escapeHtml(it.entity_id)}" title="${escapeHtml(etaHintTitle)}">${escapeHtml(fc.source === "chemistry" && fc.daysToThreshold > 0 ? (etaStr.startsWith("~") ? `≈ ${etaStr.slice(1)}` : `≈ ${etaStr}`) : etaStr)}</span>`
                : `<button class="bm-mini-act" data-drawer-eid="${escapeHtml(it.entity_id)}">i</button>`
          }
          ${quickReplaceBtn}
          <span class="bm-lvl" style="color:${lvlColor}">${escapeHtml(lvlText)}</span>
        </div>
      </div>
      ${drawerHtml}
    </div>`;
  }

  _isGroupOpen(key) {
    if (this._searchQuery.trim().length > 0 || this._typeFilter || (this._activeTab === "attention" && this._attSubFilter)) return true;
    if (this._openGroups.has(key)) return true;
    if (this._config.lists_collapsed === false && this._config.display_mode === "expanded") {
      return !this._openGroups.has(`closed:${key}`);
    }
    return false;
  }

  _toggleGroup(key) {
    const defaultOpen = this._config.lists_collapsed === false && this._config.display_mode === "expanded";
    if (defaultOpen) {
      const closedKey = `closed:${key}`;
      if (this._openGroups.has(closedKey)) this._openGroups.delete(closedKey);
      else this._openGroups.add(closedKey);
    } else if (this._openGroups.has(key)) {
      this._openGroups.delete(key);
    } else {
      this._openGroups.add(key);
    }
  }

  _renderAccordionCard(group, lang, showForecastDetail = false, hideArea = false) {
    const open = this._isGroupOpen(group.key);
    const first = group.items[0];
    const firstAvail = group.items.find((b) => b.isAvailable && !isNaN(b.level));
    const worstTone =
      first?.status === "critical"
        ? "var(--bm-crit)"
        : first?.status === "offline"
          ? "var(--bm-off)"
          : first?.isCharging || first?.status === "charging"
            ? "var(--bm-chg)"
            : first?.status === "warning"
              ? "var(--bm-warn)"
              : "var(--bm-good)";
    const worstText =
      !first
        ? ""
        : showForecastDetail && firstAvail?.forecast?.hasForecast
          ? formatEtaBadge(lang, firstAvail.forecast, firstAvail.isRechargeable)
          : firstAvail
            ? `${Math.round(firstAvail.level)}%`
            : "—";

    const dots = group.items
      .slice(0, 5)
      .map((b) => {
        const col =
          b.isCharging
            ? "var(--bm-chg)"
            : b.status === "critical"
              ? "var(--bm-crit)"
              : b.status === "warning"
                ? "var(--bm-warn)"
                : b.status === "offline"
                  ? "var(--bm-off)"
                  : "var(--bm-good)";
        return `<span class="bm-mini-dot" style="background:${col}"></span>`;
      })
      .join("");

    return `<div class="bm-group ${open ? "is-open" : ""}">
      <div class="bm-group-head" data-grp-key="${escapeHtml(group.key)}">
        <span class="bm-group-icon" style="color:${worstTone}"><ha-icon icon="${escapeHtml(group.icon)}"></ha-icon></span>
        <span class="bm-group-title">${escapeHtml(group.title)}</span>
        <span class="bm-mini-dots">${dots}</span>
        <span class="bm-group-worst" style="color:${worstTone}">${escapeHtml(worstText)}</span>
        <span class="bm-group-cnt">${group.items.length}</span>
        <ha-icon class="bm-group-chev" icon="mdi:chevron-down"></ha-icon>
      </div>
      <div class="bm-group-body">
        <div class="bm-group-inner">
          ${group.items.map((it) => this._renderDeviceRow(it, lang, showForecastDetail, hideArea, group.key.startsWith("tp:"))).join("")}
        </div>
      </div>
    </div>`;
  }

  _renderForecastTab(summary, lang) {
    const filtered = this._filterItems(summary.items).filter((i) => i.forecast?.hasForecast && i.status !== "offline");
    filtered.sort((a, b) => (a.forecast.daysToThreshold ?? 9999) - (b.forecast.daysToThreshold ?? 9999));

    const buy30Entries = [
      ...Object.entries(summary.typesToBuy).map(([t, q]) => ({ t, q, cls: "buy-now" })),
      ...Object.entries(summary.typesForecast30d)
        .filter(([t]) => !summary.typesToBuy[t])
        .map(([t, q]) => ({ t, q, cls: "plan-30d" }))
    ];

    const copyBtnLabel = tr(lang, this._copyDone ? "inv_copied_btn" : "inv_copy_btn");
    const copyBtnIcon = this._copyDone ? "mdi:check" : "mdi:content-copy";
    const bannerHtml = `<div class="bm-banner">
      <div class="bm-banner-head">
        <span>⏳ ${escapeHtml(tr(lang, "forecast_summary_30d"))}</span>
        ${
          buy30Entries.length
            ? `<button class="bm-mini-act ${this._copyDone ? "confirming" : ""}" data-copy-list="1" style="padding:0 8px;"><ha-icon icon="${copyBtnIcon}"></ha-icon>${escapeHtml(copyBtnLabel)}</button>`
            : ""
        }
      </div>
      ${
        buy30Entries.length
          ? `<div class="bm-tag-row">${buy30Entries
              .map((e) => `<button class="bm-buy-pill is-btn ${e.cls}" data-inv-type="${escapeHtml(e.t)}">${escapeHtml(e.t)} · <b>${e.q} ${escapeHtml(tr(lang, "pcs"))}</b></button>`)
              .join("")}</div>`
          : `<div class="bm-meta">${escapeHtml(tr(lang, "forecast_all_calm"))}</div>`
      }
    </div>`;

    if (!filtered.length) {
      return `${bannerHtml}<div class="bm-empty">${escapeHtml(tr(lang, "no_forecast_items"))}</div>`;
    }

    const buckets = [
      {
        key: "hz:urgent",
        title: tr(lang, "hz_urgent"),
        icon: "mdi:lightning-bolt-circle",
        items: filtered.filter((i) => (i.forecast.daysToThreshold ?? 999) <= 7)
      },
      {
        key: "hz:month",
        title: tr(lang, "hz_month"),
        icon: "mdi:calendar-clock",
        items: filtered.filter((i) => i.forecast.daysToThreshold > 7 && i.forecast.daysToThreshold <= 30)
      },
      {
        key: "hz:safe",
        title: tr(lang, "hz_safe"),
        icon: "mdi:shield-sun-outline",
        items: filtered.filter((i) => i.forecast.daysToThreshold > 30)
      }
    ].filter((b) => b.items.length > 0);

    return `${bannerHtml}<div class="bm-groups">${buckets
      .map((g) => this._renderAccordionCard(g, lang, true))
      .join("")}</div>`;
  }

  _renderInventoryTab(summary, lang) {
    const hasBuy = Object.keys(summary.typesToBuy).length > 0;
    const hasChg = Object.keys(summary.typesToCharge).length > 0;
    const plan30 = Object.entries(summary.typesForecast30d).filter(([t]) => !summary.typesToBuy[t]);
    const hasShopping = hasBuy || plan30.length > 0;

    const blocks = [];
    if (hasShopping) {
      const buyPills = [
        ...Object.entries(summary.typesToBuy).map(
          ([t, q]) => `<button class="bm-buy-pill is-btn buy-now" data-inv-type="${escapeHtml(t)}">🛒 ${escapeHtml(t)} · <b>${q} ${escapeHtml(tr(lang, "pcs"))}</b></button>`
        ),
        ...plan30.map(
          ([t, q]) => `<button class="bm-buy-pill is-btn plan-30d" data-inv-type="${escapeHtml(t)}">⏳ ${escapeHtml(t)} · <b>${q} ${escapeHtml(tr(lang, "pcs"))}</b></button>`
        )
      ].join("");

      const copyBtnLabel = tr(lang, this._copyDone ? "inv_copied_btn" : "inv_copy_btn");
      const copyBtnIcon = this._copyDone ? "mdi:check" : "mdi:content-copy";
      blocks.push(`<div class="bm-banner">
        <div class="bm-banner-head">
          <span>${escapeHtml(hasBuy ? tr(lang, "inv_to_buy_now", this._config.threshold) : tr(lang, "inv_to_buy_30d"))}</span>
          <button class="bm-mini-act ${this._copyDone ? "confirming" : ""}" data-copy-list="1" style="padding:0 8px;">
            <ha-icon icon="${copyBtnIcon}"></ha-icon>${escapeHtml(copyBtnLabel)}
          </button>
        </div>
        <div class="bm-tag-row">${buyPills}</div>
      </div>`);
    }

    if (hasChg) {
      const chgPills = Object.entries(summary.typesToCharge)
        .map(
          ([t, q]) => `<button class="bm-buy-pill is-btn chg-now" data-inv-type="${escapeHtml(t)}">⚡ ${escapeHtml(t)} · <b>${escapeHtml(tr(lang, "devices_cnt", q))}</b></button>`
        )
        .join("");
      blocks.push(`<div class="bm-banner">
        <div class="bm-banner-head">
          <span>⚡ ${escapeHtml(tr(lang, "inv_to_charge", this._config.charge_threshold))}</span>
        </div>
        <div class="bm-tag-row">${chgPills}</div>
      </div>`);
    }

    if (!blocks.length) {
      blocks.push(`<div class="bm-banner"><div class="bm-meta">✅ ${escapeHtml(tr(lang, "inv_all_stocked"))}</div></div>`);
    }
    const actionHtml = blocks.join("");

    const invEntries = Object.entries(summary.allTypesInventory).sort((a, b) => b[1].qty - a[1].qty);
    const tilesHtml = invEntries.length
      ? `<div class="bm-inv-grid">
          ${invEntries
            .map(([typeName, info]) => {
              const needNow = summary.typesToBuy[typeName] || summary.typesToCharge[typeName] || 0;
              const mockCell = {
                shape: info.shape,
                isAvailable: true,
                level: needNow > 0 ? 15 : 85,
                status: needNow > 0 ? "critical" : "good",
                isCharging: false
              };
              return `<div class="bm-inv-tile" data-inv-type="${escapeHtml(typeName)}" title="${escapeHtml(tr(lang, "inv_filter_tip"))}">
                ${renderLiveBatterySvg(mockCell, 32)}
                <div class="bm-inv-info">
                  <div class="bm-inv-type">${escapeHtml(typeName)}</div>
                  <div class="bm-inv-sub">${info.qty} ${escapeHtml(tr(lang, "pcs"))} · ${escapeHtml(tr(lang, "devices_cnt", info.devices))}</div>
                </div>
              </div>`;
            })
            .join("")}
        </div>`
      : `<div class="bm-empty">${escapeHtml(tr(lang, "no_forecast_items"))}</div>`;

    return `${actionHtml}<div class="bm-inv-hint">${escapeHtml(tr(lang, "inv_in_home"))} · ${escapeHtml(tr(lang, "inv_filter_tip"))}</div>${tilesHtml}`;
  }

  _renderMainListTab(summary, lang, onlyAttention) {
    const baseItems = onlyAttention
      ? summary.items.filter((i) => i.status !== "good")
      : summary.items;
    const filtered = this._filterItems(baseItems, onlyAttention);

    let banner = "";
    if (onlyAttention) {
      if (summary.totalProblems === 0 && summary.warningCount === 0 && summary.chargingCount === 0) {
        return `<div class="bm-banner"><div class="bm-meta" style="text-align:center;">✅ ${escapeHtml(tr(lang, "att_all_good"))}</div></div>`;
      }
      const tags = [];
      if (summary.lowDisposableCount > 0) {
        tags.push(`<button class="bm-buy-pill is-btn buy-now ${this._attSubFilter === "low_disp" ? "is-selected" : ""}" data-att-sub="low_disp">${escapeHtml(tr(lang, "att_banner_crit", summary.lowDisposableCount))}</button>`);
      }
      if (summary.needChargeCount > 0) {
        tags.push(`<button class="bm-buy-pill is-btn chg-now ${this._attSubFilter === "charge" ? "is-selected" : ""}" data-att-sub="charge">${escapeHtml(tr(lang, "att_banner_charge", summary.needChargeCount))}</button>`);
      }
      if (summary.chargingCount > 0) {
        tags.push(`<button class="bm-buy-pill is-btn chg-now ${this._attSubFilter === "charging" ? "is-selected" : ""}" data-att-sub="charging">${escapeHtml(tr(lang, "att_banner_charging", summary.chargingCount))}</button>`);
      }
      if (summary.offlineCount > 0) {
        tags.push(`<button class="bm-buy-pill is-btn ${this._attSubFilter === "offline" ? "is-selected" : ""}" data-att-sub="offline">${escapeHtml(tr(lang, "att_banner_offline", summary.offlineCount))}</button>`);
      }
      if (summary.staleCount > 0) {
        tags.push(`<button class="bm-buy-pill is-btn plan-30d ${this._attSubFilter === "stale" ? "is-selected" : ""}" data-att-sub="stale">${escapeHtml(tr(lang, "att_banner_stale", summary.staleCount))}</button>`);
      }
      if (tags.length) banner = `<div class="bm-tag-row">${tags.join("")}</div>`;
    }

    if (!filtered.length) {
      return `${banner}<div class="bm-empty">${escapeHtml(tr(lang, "att_all_good"))}</div>`;
    }

    const effGroupBy = onlyAttention ? (this._attGroupBy || "status") : this._groupBy;
    const hideArea = effGroupBy === "area";

    if (effGroupBy === "flat") {
      const flatGroup = {
        key: "flat:all",
        title: tr(lang, onlyAttention ? "tab_attention" : "tab_overview"),
        icon: "mdi:format-list-bulleted",
        items: filtered
      };
      return `${banner}<div class="bm-groups">${this._renderAccordionCard(flatGroup, lang, false, false)}</div>`;
    }

    const groups = this._buildGroups(filtered, effGroupBy, lang);
    return `${banner}<div class="bm-groups">${groups
      .map((g) => this._renderAccordionCard(g, lang, false, hideArea))
      .join("")}</div>`;
  }

  _renderToolbarHtml(summary, lang) {
    if (this._activeTab === "inventory") return "";
    const hasFilter = Boolean(this._statusFilter || this._typeFilter);
    if (
      this._activeTab === "attention" &&
      summary.totalProblems === 0 &&
      summary.warningCount === 0 &&
      summary.chargingCount === 0 &&
      !this._searchOpen &&
      !this._searchQuery &&
      !hasFilter
    ) {
      return "";
    }

    const anyGroupOpen = this._openGroups.size > 0;
    const isSearchVisible = this._searchOpen || Boolean(this._searchQuery);
    const activeGrp = this._activeTab === "attention" ? (this._attGroupBy || "status") : this._groupBy;

    const filterChipHtml = hasFilter
      ? `<button class="bm-chip filter-reset" data-clear-filters="1">
          ✕ ${escapeHtml(tr(lang, "hud_filter_active", this._typeFilter || tr(lang, `st_${this._statusFilter}`)))}
        </button>`
      : "";

    const chips =
      this._activeTab !== "forecast"
        ? ["status", "area", "type", "flat"]
            .map(
              (g) =>
                `<button class="bm-chip ${activeGrp === g ? "active" : ""}" data-grp-mode="${g}">${escapeHtml(tr(lang, `grp_${g}`))}</button>`
            )
            .join("")
        : "";

    const actionsHtml = `<div class="bm-chips" style="margin-left:auto;">
      <button class="bm-chip ${isSearchVisible ? "active" : ""}" data-toggle-search="1" title="${escapeHtml(tr(lang, "search_ph"))}">
        <ha-icon icon="mdi:magnify" style="--mdc-icon-size:13px;"></ha-icon>
      </button>
      <button class="bm-chip" data-toggle-all-groups="1" title="${escapeHtml(tr(lang, anyGroupOpen ? "collapse_all" : "expand_all"))}">
        <ha-icon icon="${anyGroupOpen ? "mdi:unfold-less-horizontal" : "mdi:unfold-more-horizontal"}" style="--mdc-icon-size:14px;"></ha-icon>
      </button>
    </div>`;

    const barHtml = `<div class="bm-grp-bar"><div class="bm-chips">${chips}${filterChipHtml}</div>${actionsHtml}</div>`;

    const searchHtml = isSearchVisible
      ? `<div class="bm-toolbar">
          <div class="bm-search">
            <ha-icon icon="mdi:magnify"></ha-icon>
            <input id="bmSearchInput" type="text" value="${escapeHtml(this._searchQuery)}" placeholder="${escapeHtml(tr(lang, "search_ph"))}" />
            ${this._searchQuery ? `<button class="bm-clear-btn" data-clear-search="1"><ha-icon icon="mdi:close-circle"></ha-icon></button>` : ""}
          </div>
        </div>`
      : "";

    return `${barHtml}${searchHtml}`;
  }

  _renderHudAndTabsHtml(summary, lang, nextEtaKpi) {
    const nextEtaCol =
      summary.nearestEtaDays !== null && summary.nearestEtaDays <= 7
        ? "var(--bm-crit)"
        : summary.nearestEtaDays !== null && summary.nearestEtaDays <= 30
          ? "var(--bm-warn)"
          : "var(--bm-text)";
    const probNum = summary.totalProblems;
    const warnSuffix =
      summary.warningCount > 0
        ? `<span style="color:var(--bm-warn);font-size:10.5px;font-weight:600;margin-left:3px;">+${summary.warningCount}</span>`
        : "";

    const hudNextLbl = summary.nearestEtaItem?.isRechargeable ? "hud_next_charge" : "hud_next_replace";

    return `
      <div class="bm-hud">
        ${renderInteractiveHudRing(summary, this._statusFilter, lang)}
        <div class="bm-kpi-grid">
          <div class="bm-kpi ${this._statusFilter === "good" ? "is-active" : ""}" data-kpi-filter="good">
            <div class="bm-kpi-lbl">${escapeHtml(tr(lang, "hud_healthy"))}</div>
            <div class="bm-kpi-val" style="color:var(--bm-good)">${summary.goodCount}</div>
          </div>
          <div class="bm-kpi" data-jump-tab="attention">
            <div class="bm-kpi-lbl">${escapeHtml(tr(lang, "hud_attention"))}</div>
            <div class="bm-kpi-val" style="color:${probNum > 0 ? "var(--bm-crit)" : "var(--bm-text)"}">${probNum}${warnSuffix}</div>
          </div>
          <div class="bm-kpi" data-jump-tab="forecast">
            <div class="bm-kpi-lbl">${escapeHtml(tr(lang, hudNextLbl))}</div>
            <div class="bm-kpi-val" style="color:${nextEtaCol}">${escapeHtml(nextEtaKpi)}</div>
          </div>
        </div>
      </div>
      <div class="bm-tabs">
        <button class="bm-tab ${this._activeTab === "attention" ? "active" : ""}" data-tab="attention"><ha-icon icon="mdi:alert-octagon-outline"></ha-icon><span class="t-lbl">${escapeHtml(tr(lang, "tab_attention"))}</span>${summary.totalProblems > 0 ? `<span class="bm-tab-badge">${summary.totalProblems}</span>` : ""}</button>
        <button class="bm-tab ${this._activeTab === "overview" ? "active" : ""}" data-tab="overview"><ha-icon icon="mdi:view-grid-outline"></ha-icon><span class="t-lbl">${escapeHtml(tr(lang, "tab_overview"))}</span></button>
        <button class="bm-tab ${this._activeTab === "forecast" ? "active" : ""}" data-tab="forecast"><ha-icon icon="mdi:timeline-clock-outline"></ha-icon><span class="t-lbl">${escapeHtml(tr(lang, "tab_forecast"))}</span></button>
        <button class="bm-tab ${this._activeTab === "inventory" ? "active" : ""}" data-tab="inventory"><ha-icon icon="mdi:package-variant-closed"></ha-icon><span class="t-lbl">${escapeHtml(tr(lang, "tab_inventory"))}</span></button>
      </div>
    `;
  }

  _render() {
    if (!this.shadowRoot) return;
    const lang = this.lang;
    const summary = this._summary || collectBatteriesTelemetry(this._hass, this._config, lang);
    const isFolded = this._isCardFolded(summary);

    const preset = ["prism_auto", "pearl_quartz", "obsidian_pulse", "titanium_silk"].includes(
      this._config.theme_preset
    )
      ? this._config.theme_preset
      : "prism_auto";

    const isLight =
      preset === "pearl_quartz"
        ? true
        : preset === "obsidian_pulse"
          ? false
          : !detectIsDarkMode(this._hass, this);

    const glowCol =
      summary.criticalCount > 0
        ? "rgba(244,63,94,0.22)"
        : summary.warningCount > 0
          ? "rgba(245,158,11,0.20)"
          : "rgba(52,211,153,0.18)";
    const dotCol =
      summary.criticalCount > 0
        ? "var(--bm-crit)"
        : summary.offlineCount + summary.staleCount > 0
          ? "var(--bm-off)"
          : summary.warningCount > 0
            ? "var(--bm-warn)"
            : "var(--bm-good)";
    const title =
      this._config.title && String(this._config.title).trim()
        ? this._config.title
        : tr(lang, "title_default");

    const subChunks = [
      summary.totalProblems > 0
        ? tr(lang, "sub_attention", summary.totalProblems)
        : tr(lang, "sub_all_ok", summary.items.length),
      tr(lang, "sub_avg", summary.avgLevel)
    ];
    if (summary.chargingCount > 0) subChunks.push(`⚡ ${summary.chargingCount}`);
    else if (summary.nearestEtaItem && summary.nearestEtaDays !== null && summary.nearestEtaDays <= 30) {
      if (summary.nearestEtaDays <= 0) {
        if (summary.lowDisposableCount > 0 && summary.needChargeCount > 0) {
          subChunks.push(`${tr(lang, "sub_urgent_replace")} · ${tr(lang, "sub_urgent_charge")}`);
        } else {
          subChunks.push(tr(lang, summary.nearestEtaItem.isRechargeable ? "sub_urgent_charge" : "sub_urgent_replace"));
        }
      } else {
        const badgeStr = formatEtaBadge(lang, summary.nearestEtaItem.forecast, summary.nearestEtaItem.isRechargeable);
        subChunks.push(
          tr(lang, summary.nearestEtaItem.isRechargeable ? "sub_next_charge" : "sub_next_eta", badgeStr)
        );
      }
    }

    const nextEtaKpi =
      summary.nearestEtaItem && summary.nearestEtaDays !== null
        ? formatEtaBadge(lang, summary.nearestEtaItem.forecast, summary.nearestEtaItem.isRechargeable)
        : tr(lang, "hud_none_soon");

    const tabBodyHtml =
      this._activeTab === "attention"
        ? this._renderMainListTab(summary, lang, true)
        : this._activeTab === "forecast"
          ? this._renderForecastTab(summary, lang)
          : this._activeTab === "inventory"
            ? this._renderInventoryTab(summary, lang)
            : this._renderMainListTab(summary, lang, false);

    this.shadowRoot.innerHTML = `
      <style>${FULL_CARD_STYLES}</style>
      <ha-card class="bm-card preset-${preset} ${isLight ? "mode-light" : "mode-dark"} ${isFolded ? "is-folded" : ""}" style="--bm-glow:${glowCol}">
        ${this._config.ambient_pulse !== false ? `<div class="bm-ambient"></div>` : ""}
        <div class="bm-head">
          <div class="bm-orb-btn" data-fold-card="1" title="${escapeHtml(tr(lang, "fold_card"))}">${renderHeaderOrbSvg(summary)}</div>
          <div class="bm-titles" data-fold-card="1">
            <div class="bm-title">${escapeHtml(title)}</div>
            <div class="bm-sub"><span class="bm-dot" style="background:${dotCol}"></span><span>${escapeHtml(subChunks.join(" · "))}</span></div>
          </div>
          <div class="bm-controls">
            ${
              summary.chargingCount > 0
                ? `<button class="bm-pill chg-pill" data-kpi-filter="charging" title="${escapeHtml(tr(lang, "st_charging"))}">⚡ ${summary.chargingCount}</button>`
                : ""
            }
            ${
              summary.totalProblems > 0
                ? `<button class="bm-pill alert-pill" data-jump-tab="attention">⚠️ ${summary.totalProblems}</button>`
                : summary.nearestEtaDays !== null && summary.nearestEtaDays <= 14
                  ? `<button class="bm-pill eta-pill" data-jump-tab="forecast">⏳ ${escapeHtml(nextEtaKpi)}</button>`
                  : ""
            }
            <button class="bm-pill icon-only" data-fold-card="1" title="${escapeHtml(tr(lang, "fold_card"))}">
              <ha-icon icon="${isFolded ? "mdi:chevron-down" : "mdi:chevron-up"}"></ha-icon>
            </button>
          </div>
        </div>
        <div class="bm-fold ${isFolded ? "folded" : ""}">
          <div class="bm-fold-inner">
            ${this._renderHudAndTabsHtml(summary, lang, nextEtaKpi)}
            ${this._renderToolbarHtml(summary, lang)}
            ${this._toast ? `<div class="bm-toast">${escapeHtml(this._toast)}</div>` : ""}
            ${
              this._manualCopyText
                ? `<div class="bm-copy-fallback">
                    <div class="bm-copy-fallback-head">
                      <span>${escapeHtml(tr(lang, "inv_copy_manual"))}</span>
                      <button class="bm-clear-btn" data-close-manual-copy="1"><ha-icon icon="mdi:close-circle"></ha-icon></button>
                    </div>
                    <textarea class="bm-copy-area" rows="${Math.min(6, Math.max(2, this._manualCopyText.split("\n").length))}" readonly>${escapeHtml(this._manualCopyText)}</textarea>
                  </div>`
                : ""
            }
            ${tabBodyHtml}
          </div>
        </div>
      </ha-card>
    `;

    this._bindEvents(summary, isFolded);
  }

  _bindEvents(summary, isFolded) {
    const root = this.shadowRoot;
    if (!root) return;

    root.querySelectorAll("[data-fold-card]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        this._manualFold = !isFolded;
        this._render();
      });
    });

    root.querySelectorAll("[data-jump-tab]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        this._activeTab = el.getAttribute("data-jump-tab") || "overview";
        this._manualFold = false;
        this._render();
      });
    });

    root.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const next = btn.getAttribute("data-tab");
        if (next && next !== this._activeTab) {
          this._activeTab = next;
          this._render();
        }
      });
    });

    root.querySelectorAll("[data-ring-filter], [data-kpi-filter]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const f = el.getAttribute("data-ring-filter") || el.getAttribute("data-kpi-filter") || "";
        this._statusFilter = this._statusFilter === f ? "" : f;
        this._attSubFilter = "";
        this._manualFold = false;
        if (this._statusFilter && (this._activeTab === "inventory" || (this._statusFilter === "good" && this._activeTab === "attention"))) {
          this._activeTab = "overview";
        }
        this._render();
      });
    });

    root.querySelectorAll("[data-grp-mode]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const mode = btn.getAttribute("data-grp-mode");
        if (!mode) return;
        if (this._activeTab === "attention") {
          if (mode !== this._attGroupBy) {
            this._attGroupBy = mode;
            this._openGroups.clear();
            this._render();
          }
        } else if (mode !== this._groupBy) {
          this._groupBy = mode;
          this._openGroups.clear();
          this._render();
        }
      });
    });

    root.querySelectorAll("[data-att-sub]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const sub = btn.getAttribute("data-att-sub") || "";
        this._attSubFilter = this._attSubFilter === sub ? "" : sub;
        this._render();
      });
    });

    const clearFiltersBtn = root.querySelector("[data-clear-filters]");
    if (clearFiltersBtn) {
      clearFiltersBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this._statusFilter = "";
        this._typeFilter = "";
        this._attSubFilter = "";
        this._render();
      });
    }

    const toggleSearchBtn = root.querySelector("[data-toggle-search]");
    if (toggleSearchBtn) {
      toggleSearchBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this._searchOpen = !this._searchOpen;
        if (!this._searchOpen) this._searchQuery = "";
        this._render();
        if (this._searchOpen) {
          this.shadowRoot?.querySelector("#bmSearchInput")?.focus();
        }
      });
    }

    const toggleAllBtn = root.querySelector("[data-toggle-all-groups]");
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const heads = Array.from(root.querySelectorAll("[data-grp-key]")).map((h) => h.getAttribute("data-grp-key"));
        if (this._openGroups.size > 0) {
          this._openGroups.clear();
        } else {
          heads.forEach((k) => {
            if (k) this._openGroups.add(k);
          });
        }
        this._render();
      });
    }

    root.querySelectorAll("[data-grp-key]").forEach((head) => {
      head.addEventListener("click", (e) => {
        e.stopPropagation();
        const key = head.getAttribute("data-grp-key");
        if (key) {
          this._toggleGroup(key);
          this._render();
        }
      });
    });

    const searchInput = root.querySelector("#bmSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        const val = e.target.value;
        const pos = e.target.selectionStart ?? val.length;
        this._searchQuery = val;
        this._render();
        const nextIn = this.shadowRoot?.querySelector("#bmSearchInput");
        if (nextIn) {
          nextIn.focus();
          try {
            nextIn.setSelectionRange(pos, pos);
          } catch (_err) {
            // ignore
          }
        }
      });
    }

    const clearSearch = root.querySelector("[data-clear-search]");
    if (clearSearch) {
      clearSearch.addEventListener("click", (e) => {
        e.stopPropagation();
        this._searchQuery = "";
        this._render();
        this.shadowRoot?.querySelector("#bmSearchInput")?.focus();
      });
    }

    root.querySelectorAll("[data-drawer-eid]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const eid = el.getAttribute("data-drawer-eid") || "";
        this._drawerEntity = this._drawerEntity === eid ? "" : eid;
        this._render();
      });
    });

    root.querySelectorAll("[data-replace-eid]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const eid = btn.getAttribute("data-replace-eid");
        const item = summary.items.find((i) => i.entity_id === eid);
        if (item) this._handleReplaceBattery(item, e);
      });
    });

    root.querySelectorAll("[data-more-eid]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openMoreInfo(this, btn.getAttribute("data-more-eid"));
      });
    });

    root.querySelectorAll("[data-row-eid]").forEach((row) => {
      row.addEventListener("click", (e) => {
        if (e.target.closest("button") || e.target.closest("[data-drawer-eid]")) return;
        openMoreInfo(this, row.getAttribute("data-row-eid"));
      });
    });

    root.querySelectorAll("[data-inv-type]").forEach((tile) => {
      tile.addEventListener("click", (e) => {
        e.stopPropagation();
        const tp = tile.getAttribute("data-inv-type") || "";
        this._typeFilter = tp;
        this._activeTab = "overview";
        this._render();
      });
    });

    root.querySelectorAll("[data-copy-list]").forEach((btn) => {
      btn.addEventListener("click", (e) => this._handleCopyShoppingList(summary, e));
    });

    const manualArea = root.querySelector(".bm-copy-area");
    if (manualArea) {
      manualArea.addEventListener("click", (e) => {
        e.stopPropagation();
        manualArea.select();
      });
    }

    const closeManualBtn = root.querySelector("[data-close-manual-copy]");
    if (closeManualBtn) {
      closeManualBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this._manualCopyText = "";
        this._render();
      });
    }
  }

  getCardSize() {
    if (this._summary && this._isCardFolded(this._summary)) return 1;
    if (this._activeTab === "attention" && this._summary && this._summary.totalProblems === 0 && this._summary.warningCount === 0) return 2;
    return this._openGroups.size > 0 ? 4 : 3;
  }

  getGridOptions() {
    return {
      columns: 6,
      min_columns: 3,
      max_columns: 12,
      min_rows: 1
    };
  }
}

function buildBatteryCardConfigForm() {
  const lang = resolveLang(null, "auto");
  const langOpts = [
    { value: "auto", label: lang === "ru" ? "Авто (язык Home Assistant)" : "Auto (Home Assistant)" },
    ...Object.entries(I18N).map(([k, v]) => ({ value: k, label: `${v.native_name} (${k})` }))
  ];

  const labels = {
    title: tr(lang, "ed_title"),
    theme_preset: tr(lang, "ed_theme"),
    display_mode: tr(lang, "ed_display_mode"),
    lists_collapsed: tr(lang, "ed_lists_collapsed"),
    group_by: tr(lang, "ed_group_by"),
    default_tab: tr(lang, "ed_default_tab"),
    threshold: tr(lang, "ed_threshold"),
    charge_threshold: tr(lang, "ed_charge_threshold"),
    warning_threshold: tr(lang, "ed_warning_threshold"),
    offline_grace_hours: tr(lang, "ed_offline_grace_hours"),
    stale_days: tr(lang, "ed_stale_days"),
    enable_chemistry_estimate: tr(lang, "ed_chem_estimate"),
    ambient_pulse: tr(lang, "ed_ambient_pulse"),
    hide_if_all_good: tr(lang, "ed_hide_good"),
    language: tr(lang, "ed_lang")
  };

  const schema = [
    { name: "title", selector: { text: {} } },
    {
      name: "theme_preset",
      selector: {
        select: {
          mode: "dropdown",
          options: [
            { value: "prism_auto", label: tr(lang, "ed_theme_prism") },
            { value: "pearl_quartz", label: tr(lang, "ed_theme_quartz") },
            { value: "obsidian_pulse", label: tr(lang, "ed_theme_obsidian") },
            { value: "titanium_silk", label: tr(lang, "ed_theme_titanium") }
          ]
        }
      }
    },
    {
      name: "display_mode",
      selector: {
        select: {
          mode: "dropdown",
          options: [
            { value: "middle", label: tr(lang, "ed_mode_middle") },
            { value: "compact", label: tr(lang, "ed_mode_compact") },
            { value: "smart", label: tr(lang, "ed_mode_smart") },
            { value: "expanded", label: tr(lang, "ed_mode_expanded") }
          ]
        }
      }
    },
    { name: "lists_collapsed", selector: { boolean: {} } },
    {
      name: "group_by",
      selector: {
        select: {
          mode: "dropdown",
          options: [
            { value: "status", label: tr(lang, "grp_status") },
            { value: "area", label: tr(lang, "grp_area") },
            { value: "type", label: tr(lang, "grp_type") },
            { value: "flat", label: tr(lang, "grp_flat") }
          ]
        }
      }
    },
    {
      name: "default_tab",
      selector: {
        select: {
          mode: "dropdown",
          options: [
            { value: "attention", label: tr(lang, "tab_attention") },
            { value: "overview", label: tr(lang, "tab_overview") },
            { value: "forecast", label: tr(lang, "tab_forecast") },
            { value: "inventory", label: tr(lang, "tab_inventory") }
          ]
        }
      }
    },
    { name: "threshold", selector: { number: { min: 5, max: 50, step: 1, mode: "slider" } } },
    { name: "charge_threshold", selector: { number: { min: 5, max: 50, step: 1, mode: "slider" } } },
    { name: "warning_threshold", selector: { number: { min: 15, max: 70, step: 5, mode: "slider" } } },
    { name: "offline_grace_hours", selector: { number: { min: 0, max: 72, step: 1, mode: "box" } } },
    { name: "stale_days", selector: { number: { min: 0, max: 60, step: 1, mode: "box" } } },
    { name: "enable_chemistry_estimate", selector: { boolean: {} } },
    { name: "ambient_pulse", selector: { boolean: {} } },
    { name: "hide_if_all_good", selector: { boolean: {} } },
    { name: "language", selector: { select: { mode: "dropdown", options: langOpts } } }
  ];

  return {
    schema,
    computeLabel: (s) => labels[s.name] || s.name
  };
}

class BatteryManagerBadge extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = { badge_mode: "smart", theme_preset: "prism_auto" };
    this._hass = null;
    this._lastStatesRef = null;
    this._lastDarkFlag = "";
    this._lastLang = "";
    this._lastCalcTs = 0;
    this._throttleTimer = null;
    this._lastSig = "";
  }

  disconnectedCallback() {
    if (this._throttleTimer) {
      clearTimeout(this._throttleTimer);
      this._throttleTimer = null;
    }
  }

  static getStubConfig() {
    return {
      type: "custom:battery-manager-badge",
      badge_mode: "smart",
      theme_preset: "prism_auto",
      threshold: 20,
      charge_threshold: 15
    };
  }

  static getConfigForm() {
    const lang = resolveLang(null, "auto");
    const labels = {
      badge_mode: tr(lang, "ed_badge_mode"),
      theme_preset: tr(lang, "ed_theme"),
      threshold: tr(lang, "ed_threshold")
    };
    return {
      schema: [
        {
          name: "badge_mode",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "smart", label: tr(lang, "ed_badge_smart") },
                { value: "problems", label: tr(lang, "ed_badge_problems") },
                { value: "forecast", label: tr(lang, "ed_badge_forecast") }
              ]
            }
          }
        },
        {
          name: "theme_preset",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "prism_auto", label: tr(lang, "ed_theme_prism") },
                { value: "pearl_quartz", label: tr(lang, "ed_theme_quartz") },
                { value: "obsidian_pulse", label: tr(lang, "ed_theme_obsidian") },
                { value: "titanium_silk", label: tr(lang, "ed_theme_titanium") }
              ]
            }
          }
        },
        { name: "threshold", selector: { number: { min: 5, max: 50, step: 1, mode: "slider" } } }
      ],
      computeLabel: (s) => labels[s.name] || s.name
    };
  }

  setConfig(config) {
    this._config = {
      badge_mode: "smart",
      theme_preset: "prism_auto",
      threshold: 20,
      charge_threshold: 15,
      warning_threshold: 35,
      offline_grace_hours: 3,
      stale_days: 5,
      enable_chemistry_estimate: true,
      ...config
    };
    this._lastStatesRef = null;
    this._lastCalcTs = 0;
    this._lastSig = "";
    if (this._hass) this._render();
  }

  set hass(hass) {
    this._hass = hass;
    const darkFlag = detectIsDarkMode(hass, this) ? "D" : "L";
    const lang = resolveLang(hass, this._config.language);
    if (
      hass?.states &&
      hass.states === this._lastStatesRef &&
      darkFlag === this._lastDarkFlag &&
      lang === this._lastLang
    ) {
      return;
    }
    const now = Date.now();
    const elapsed = now - this._lastCalcTs;
    if (this._lastCalcTs === 0 || elapsed >= BADGE_THROTTLE_MS) {
      if (this._throttleTimer) {
        clearTimeout(this._throttleTimer);
        this._throttleTimer = null;
      }
      this._lastCalcTs = now;
      this._lastStatesRef = hass?.states || null;
      this._lastDarkFlag = darkFlag;
      this._lastLang = lang;
      this._render();
    } else if (!this._throttleTimer) {
      this._throttleTimer = setTimeout(() => {
        this._throttleTimer = null;
        if (!this._hass) return;
        this._lastCalcTs = Date.now();
        this._lastStatesRef = this._hass?.states || null;
        this._lastDarkFlag = detectIsDarkMode(this._hass, this) ? "D" : "L";
        this._lastLang = resolveLang(this._hass, this._config.language);
        this._render();
      }, BADGE_THROTTLE_MS - elapsed);
    }
  }

  _render() {
    if (!this.shadowRoot) return;
    const lang = resolveLang(this._hass, this._config.language);
    const summary = collectBatteriesTelemetry(this._hass, this._config, lang);
    const mode = this._config.badge_mode || "smart";

    if (mode === "problems" && summary.totalProblems === 0) {
      this.hidden = true;
      this.style.display = "none";
      this._lastSig = "hidden";
      return;
    }
    if (this.hidden) this.hidden = false;
    this.style.display = "inline-block";

    const preset = this._config.theme_preset || "prism_auto";
    const isLight =
      preset === "pearl_quartz"
        ? true
        : preset === "obsidian_pulse"
          ? false
          : !detectIsDarkMode(this._hass, this);

    const col =
      summary.criticalCount > 0
        ? isLight ? "#e11d48" : "#fb7185"
        : summary.chargingCount > 0 && summary.totalProblems === 0
          ? isLight ? "#0284c7" : "#38bdf8"
          : summary.warningCount > 0
            ? isLight ? "#d97706" : "#fbbf24"
            : isLight ? "#059669" : "#34d399";

    const chgSuffix = summary.chargingCount > 0 ? ` · ⚡ ${summary.chargingCount}` : "";
    let label = `${summary.avgLevel}% · ${summary.items.length}${chgSuffix}`;
    if (mode === "problems" || (mode === "smart" && summary.totalProblems > 0)) {
      label = `⚠️ ${summary.totalProblems} · Ø ${summary.avgLevel}%${chgSuffix}`;
    } else if (mode === "forecast" && summary.nearestEtaItem) {
      const fBadge = formatEtaBadge(lang, summary.nearestEtaItem.forecast, summary.nearestEtaItem.isRechargeable);
      label = `${fBadge.startsWith("⚡") ? fBadge : `⏳ ${fBadge}`}${chgSuffix}`;
    }

    const bg = isLight ? "rgba(250, 252, 255, 0.92)" : "rgba(16, 19, 29, 0.76)";
    const fg = isLight ? "#0f172a" : "#f3f5f9";
    const sig = `${isLight}|${col}|${label}`;
    if (sig === this._lastSig) return;
    this._lastSig = sig;

    const targetEntity = summary.items[0]?.entity_id || "";
    this.shadowRoot.innerHTML = `
      <style>
        :host([hidden]) { display: none !important; }
        .bm-b {
          display: inline-flex; align-items: center; gap: 6px;
          height: 32px; padding: 0 11px; border-radius: 999px;
          background: ${bg}; color: ${fg};
          backdrop-filter: blur(18px) saturate(1.4);
          -webkit-backdrop-filter: blur(18px) saturate(1.4);
          box-shadow: 0.5px 0.5px 1px rgba(255,255,255,0.34) inset, 0 2px 8px rgba(0,0,0,0.12);
          border: 1px solid ${isLight ? "rgba(15,23,42,0.09)" : "rgba(255,255,255,0.12)"};
          font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif;
          font-size: 12px; font-weight: 650; cursor: pointer; user-select: none;
          font-variant-numeric: tabular-nums;
        }
        .bm-b ha-icon { --mdc-icon-size: 16px; color: ${col}; }
      </style>
      <div class="bm-b">
        <ha-icon icon="${summary.totalProblems > 0 ? "mdi:battery-alert-variant-outline" : "mdi:battery-heart-variant"}"></ha-icon>
        <span>${escapeHtml(label)}</span>
      </div>
    `;
    this.shadowRoot.querySelector(".bm-b")?.addEventListener("click", () => {
      if (targetEntity) openMoreInfo(this, targetEntity);
    });
  }
}

if (!customElements.get("battery-manager-card")) {
  customElements.define("battery-manager-card", BatteryManagerCard);
}
if (!customElements.get("battery-manager-badge")) {
  customElements.define("battery-manager-badge", BatteryManagerBadge);
}

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "battery-manager-card")) {
  window.customCards.push({
    type: "battery-manager-card",
    get name() {
      return tr(resolveLang(null, "auto"), "card_name");
    },
    get description() {
      return tr(resolveLang(null, "auto"), "card_desc");
    },
    preview: true
  });
}

window.customBadges = window.customBadges || [];
if (!window.customBadges.some((b) => b.type === "battery-manager-badge")) {
  window.customBadges.push({
    type: "battery-manager-badge",
    get name() {
      return tr(resolveLang(null, "auto"), "badge_name");
    },
    get description() {
      return tr(resolveLang(null, "auto"), "badge_desc");
    },
    preview: true
  });
}

