/* Text helpers: localized fields, dates, names.
   A localized field is either a plain string (shared by every language) or an
   object keyed by language code: { en: "Career", es: "Carrera" }. */

export const isLocalized = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);

/** Resolve a localized field for `lang`, falling back to `fallbackLang`. */
export function tr(value, lang, fallbackLang) {
  if (value === null || value === undefined) return "";
  if (!isLocalized(value)) return String(value);
  return value[lang] ?? value[fallbackLang] ?? Object.values(value)[0] ?? "";
}

/** "2024" → "2024"; "2024-03" → "Mar 2024" / "mar 2024". */
export function formatDate(value, lang) {
  if (!value) return "";
  const [year, month] = String(value).split("-");
  if (!month) return year;
  const date = new Date(Date.UTC(Number(year), Number(month) - 1, 1));
  return new Intl.DateTimeFormat(lang, { month: "short", year: "numeric", timeZone: "UTC" })
    .format(date)
    .replace(/\./g, "");
}

/** "Mar 2021 — Present". `end: null` means ongoing. */
export function formatRange(start, end, lang, presentLabel) {
  const from = formatDate(start, lang);
  const to = end === null || end === undefined ? presentLabel : formatDate(end, lang);
  if (!from) return to;
  return from === to ? from : `${from} — ${to}`;
}

export const yearOf = (value) => (value ? String(value).slice(0, 4) : "");

/** "CO" → "Colombia" in the active language. */
export function regionName(code, lang) {
  try {
    return new Intl.DisplayNames([lang], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
}

/** "CO" → the flag emoji. Systems whose fonts have no flags show the two
    letters instead, which still reads. */
export const flagOf = (code) =>
  /^[A-Z]{2}$/.test(String(code ?? ""))
    ? String.fromCodePoint(...Array.from(code, (letter) => 0x1f1a5 + letter.charCodeAt(0)))
    : "";

/** [4.71, -74.07] → "4.71° N · 74.07° W". */
export function formatCoords([lat, lon], lang) {
  const number = new Intl.NumberFormat(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return `${number.format(Math.abs(lat))}° ${lat < 0 ? "S" : "N"} · ${number.format(Math.abs(lon))}° ${lon < 0 ? "W" : "E"}`;
}

export const fullName = (identity) => `${identity.name.given} ${identity.name.family}`;

/** First letters of the first words: "Kite Analytics" → "KA". */
export function initials(text, max = 2) {
  return String(text ?? "")
    .split(/[\s\-–—/·.,&]+/)
    .filter((word) => /^[\p{L}\p{N}]/u.test(word))
    .slice(0, max)
    .map((word) => Array.from(word)[0].toUpperCase())
    .join("");
}

export const monogramOf = (identity) =>
  identity.monogram ?? initials(`${identity.name.given.split(" ")[0]} ${identity.name.family}`);

/** "assets/cv-es.pdf" → "pdf"; "" when the path has no extension. */
export const fileExtension = (path) =>
  /\.([a-z0-9]{1,5})(?:[?#].*)?$/i.exec(String(path ?? ""))?.[1].toLowerCase() ?? "";

/** Resolve a path from content/profile.js against the deployed base URL. */
export function asset(path) {
  if (!path) return "";
  if (/^(?:https?:)?\/\//.test(path) || path.startsWith("data:")) return path;
  const base = import.meta.env?.BASE_URL ?? "./";
  return `${base}${path.replace(/^\/+/, "")}`;
}
