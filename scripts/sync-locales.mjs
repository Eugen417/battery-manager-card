#!/usr/bin/env node
/**
 * Zero-dependency locale validator & single-file bundler for Battery Manager Card.
 *
 * Usage:
 *   node scripts/sync-locales.mjs          # Validate locales/*.json and update battery-manager-card.js
 *   node scripts/sync-locales.mjs --check  # Verify parity, placeholders & bundle sync (CI mode)
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const LOCALES_DIR = path.join(ROOT_DIR, "locales");
const EXAMPLES_DIR = path.join(LOCALES_DIR, "examples");
const CARD_JS_PATH = path.join(ROOT_DIR, "battery-manager-card.js");

const START_MARKER = "// @BM-I18N-START";
const END_MARKER = "// @BM-I18N-END";

const checkOnly = process.argv.includes("--check");

function extractPlaceholders(str) {
  const matches = String(str).match(/\{\d+\}/g) || [];
  return Array.from(new Set(matches)).sort().join(",");
}

function loadLocales() {
  if (!fs.existsSync(LOCALES_DIR)) {
    throw new Error(`Locales directory not found: ${LOCALES_DIR}`);
  }

  const files = fs
    .readdirSync(LOCALES_DIR)
    .filter((f) => f.endsWith(".json") && !f.startsWith("."))
    .sort();

  if (!files.includes("en.json") || !files.includes("ru.json")) {
    throw new Error("Both locales/en.json and locales/ru.json are required.");
  }

  const rawMap = new Map();
  for (const file of files) {
    const code = path.basename(file, ".json").toLowerCase();
    if (!/^[a-z]{2}(-[a-z0-9]{2,8})?$/.test(code)) {
      throw new Error(`Invalid locale filename "${file}". Expected BCP-47 code like it.json or pt-br.json.`);
    }
    const fullPath = path.join(LOCALES_DIR, file);
    const parsed = JSON.parse(fs.readFileSync(fullPath, "utf8"));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error(`Locale ${file} must contain a flat JSON object.`);
    }
    rawMap.set(code, parsed);
  }

  const orderedCodes = [
    "ru",
    "en",
    ...Array.from(rawMap.keys())
      .filter((c) => c !== "ru" && c !== "en")
      .sort()
  ];

  const baseEn = rawMap.get("en");
  const keys = Object.keys(baseEn);
  if (keys.length === 0) {
    throw new Error("locales/en.json cannot be empty.");
  }

  const errors = [];
  const validateDict = (label, dict) => {
    const dictKeys = Object.keys(dict);
    const missing = keys.filter((k) => !(k in dict));
    const extra = dictKeys.filter((k) => !(k in baseEn));

    if (missing.length > 0) {
      errors.push(`[${label}] Missing keys (${missing.length}): ${missing.join(", ")}`);
    }
    if (extra.length > 0) {
      errors.push(`[${label}] Unknown extra keys (${extra.length}): ${extra.join(", ")}`);
    }

    for (const key of keys) {
      if (!(key in dict)) continue;
      const val = dict[key];
      if (typeof val !== "string" || val.trim().length === 0) {
        errors.push(`[${label}] Key "${key}" must be a non-empty string.`);
        continue;
      }
      const expectedPh = extractPlaceholders(baseEn[key]);
      const actualPh = extractPlaceholders(val);
      if (expectedPh !== actualPh) {
        errors.push(
          `[${label}] Placeholder mismatch in "${key}": expected (${expectedPh || "none"}), got (${actualPh || "none"}).`
        );
      }
    }
  };

  for (const code of orderedCodes) {
    validateDict(code, rawMap.get(code));
  }

  const exampleCodes = [];
  if (fs.existsSync(EXAMPLES_DIR)) {
    const exFiles = fs
      .readdirSync(EXAMPLES_DIR)
      .filter((f) => f.endsWith(".json") && !f.startsWith("."))
      .sort();
    for (const exFile of exFiles) {
      const exCode = path.basename(exFile, ".json").toLowerCase();
      const exParsed = JSON.parse(fs.readFileSync(path.join(EXAMPLES_DIR, exFile), "utf8"));
      validateDict(`examples/${exCode}`, exParsed);
      exampleCodes.push(exCode);
    }
  }

  if (errors.length > 0) {
    throw new Error(`Locale validation failed:\n  - ${errors.join("\n  - ")}`);
  }

  return { orderedCodes, keys, rawMap, exampleCodes };
}

function generateI18nBlock(orderedCodes, keys, rawMap) {
  const lines = [];
  lines.push(`${START_MARKER} (auto-generated from locales/*.json via node scripts/sync-locales.mjs)`);
  lines.push(`const I18N_KEYS = ${JSON.stringify(keys, null, 2)};`);
  lines.push("");
  lines.push("const I18N_PACKS = {");
  orderedCodes.forEach((code, idx) => {
    const dict = rawMap.get(code);
    const values = keys.map((k) => dict[k]);
    const prop = /^[a-z_][a-z0-9_]*$/i.test(code) ? code : JSON.stringify(code);
    const comma = idx < orderedCodes.length - 1 ? "," : "";
    lines.push(`  ${prop}: ${JSON.stringify(values)}${comma}`);
  });
  lines.push("};");
  lines.push("");
  lines.push(
    "const I18N = Object.fromEntries(\n" +
      "  Object.entries(I18N_PACKS).map(([lang, vals]) => {\n" +
      "    if (vals.length !== I18N_KEYS.length) {\n" +
      "      console.error(`[Battery Manager Card] Locale pack \"${lang}\" length mismatch (${vals.length} vs ${I18N_KEYS.length})`);\n" +
      "    }\n" +
      "    return [\n" +
      "      lang,\n" +
      "      Object.fromEntries(I18N_KEYS.map((k, idx) => [k, vals[idx] || I18N_PACKS.en?.[idx] || \"\"]))\n" +
      "    ];\n" +
      "  })\n" +
      ");"
  );
  lines.push(END_MARKER);
  return lines.join("\n");
}

function findUnusedLocaleKeys(keys, logicSource) {
  const dynamicAllowed = new Set([
    "native_name",
    "st_good",
    "st_warning",
    "st_critical",
    "st_offline",
    "st_charging",
    "grp_area",
    "grp_status",
    "grp_type",
    "grp_flat"
  ]);
  return keys.filter((k) => {
    if (dynamicAllowed.has(k)) return false;
    return !logicSource.includes(`"${k}"`) && !logicSource.includes(`'${k}'`);
  });
}

function main() {
  const { orderedCodes, keys, rawMap, exampleCodes } = loadLocales();
  const generatedBlock = generateI18nBlock(orderedCodes, keys, rawMap);
  const exSuffix = exampleCodes.length ? ` (+ validated examples: ${exampleCodes.join(", ")})` : "";

  const cardSource = fs.readFileSync(CARD_JS_PATH, "utf8");
  const startIdx = cardSource.indexOf(START_MARKER);
  const endIdx = cardSource.indexOf(END_MARKER);

  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    throw new Error(
      `Markers "${START_MARKER}" ... "${END_MARKER}" were not found in ${path.basename(CARD_JS_PATH)}.`
    );
  }

  const logicSource = cardSource.slice(0, startIdx) + cardSource.slice(endIdx + END_MARKER.length);
  const unusedKeys = findUnusedLocaleKeys(keys, logicSource);
  if (unusedKeys.length > 0) {
    throw new Error(`Unused locale keys detected (${unusedKeys.length}): ${unusedKeys.join(", ")}`);
  }

  const existingBlock = cardSource.slice(startIdx, endIdx + END_MARKER.length);

  if (checkOnly) {
    if (existingBlock !== generatedBlock) {
      throw new Error(
        "battery-manager-card.js I18N bundle is out of sync with locales/*.json. Run: node scripts/sync-locales.mjs"
      );
    }
    console.log(
      `Locales check OK: ${orderedCodes.length} bundled (${orderedCodes.join(", ")}) × ${keys.length} keys${exSuffix}.`
    );
    return;
  }

  const updatedSource =
    cardSource.slice(0, startIdx) + generatedBlock + cardSource.slice(endIdx + END_MARKER.length);

  if (updatedSource !== cardSource) {
    fs.writeFileSync(CARD_JS_PATH, updatedSource, "utf8");
    console.log(
      `Synced ${orderedCodes.length} languages (${orderedCodes.join(", ")}) × ${keys.length} keys -> battery-manager-card.js${exSuffix}`
    );
  } else {
    console.log(
      `Already up to date: ${orderedCodes.length} languages (${orderedCodes.join(", ")}) × ${keys.length} keys${exSuffix}.`
    );
  }
}

main();
