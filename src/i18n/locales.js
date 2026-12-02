// The site's languages (the same set the Mzar app offers for its tours).
// Arabic and English are the source languages; the others are translated from them.

export const LOCALES = ["ar", "en", "fr", "tr", "ur", "ms", "ru"];
export const DEFAULT_LOCALE = "en";
export const RTL_LOCALES = ["ar", "ur"];

// Pages that exist only in Arabic and English (articles, short-lived campaigns).
// In the other languages these paths redirect to the English page.
export const AR_EN_ONLY_PATHS = [
	/^\/blog(\/|$)/,
	/^\/blogs(\/|$)/,
	/^\/mzar-hajjexpo2026\/?$/,
	/^\/hadiyah\/?$/,
	/^\/invitation\/?$/,
	/^\/national-day(\/|-success|$)/,
	/^\/saad-(alqurashi|new)(\/|$)/,
	/^\/raslania(\/|$)/,
	/^\/special-day(\/|$)/,
	/^\/saira(\/|$)/,
	/^\/diyafah-athar(\/|-participation|$)/,
	/^\/hotel(\/|$)/,
];

export const LOCALE_META = {
	ar: { name: "العربية", short: "ع", og: "ar_SA", bcp47: "ar-SA", dir: "rtl" },
	en: { name: "English", short: "EN", og: "en_US", bcp47: "en-US", dir: "ltr" },
	fr: { name: "Français", short: "FR", og: "fr_FR", bcp47: "fr-FR", dir: "ltr" },
	tr: { name: "Türkçe", short: "TR", og: "tr_TR", bcp47: "tr-TR", dir: "ltr" },
	ur: { name: "اردو", short: "اردو", og: "ur_PK", bcp47: "ur-PK", dir: "rtl" },
	ms: { name: "Bahasa Melayu", short: "MS", og: "ms_MY", bcp47: "ms-MY", dir: "ltr" },
	ru: { name: "Русский", short: "RU", og: "ru_RU", bcp47: "ru-RU", dir: "ltr" },
};

export const LOCALE_GROUP = LOCALES.join("|");
export const LOCALE_PREFIX_REGEX = new RegExp(`^/(${LOCALE_GROUP})(/|$)`);

export function isLocale(value) {
	return typeof value === "string" && LOCALES.includes(value);
}

export function normalizeLocale(value) {
	return isLocale(value) ? value : DEFAULT_LOCALE;
}

export function isRtl(locale) {
	return RTL_LOCALES.includes(locale);
}

export function dirOf(locale) {
	return isRtl(locale) ? "rtl" : "ltr";
}

export function isArEnOnlyPath(barePath) {
	return AR_EN_ONLY_PATHS.some((re) => re.test(barePath || "/"));
}

// Text in the visitor's language. `texts` holds { ar, en, fr, tr, ur, ms, ru };
// a missing translation falls back to English, then Arabic.
export function pick(locale, texts) {
	if (!texts) return "";
	const v = texts[locale];
	if (v !== undefined && v !== null) return v;
	return texts.en !== undefined ? texts.en : texts.ar;
}

// Template text with {0}, {1}… placeholders.
export function pickf(locale, texts, args) {
	const s = String(pick(locale, texts) ?? "");
	return s.replace(/\{(\d+)\}/g, (_, i) => (args[i] === undefined || args[i] === null ? "" : String(args[i])));
}

// Number / date formatting locale (Latin digits everywhere except Arabic, which keeps the site's current behaviour).
export function intlLocale(locale) {
	return (LOCALE_META[locale] || LOCALE_META.en).bcp47;
}

// Open Graph locale (ar_SA, en_US, fr_FR…).
export function ogLocale(locale) {
	return (LOCALE_META[locale] || LOCALE_META.en).og;
}

// Intl locale: keeps the exact Arabic / English variants a component already used, and the
// standard locale for the other languages.
export function intlFor(locale, arValue, enValue) {
	if (locale === "ar") return arValue;
	if (locale === "en") return enValue;
	return intlLocale(locale);
}
