// Some dashboard texts arrive HTML-escaped (e.g. "l&#39;intérieur"). Decode the common entities.
const ENTITIES = { "&#39;": "'", "&#039;": "'", "&apos;": "'", "&quot;": '"', "&#34;": '"', "&amp;": "&", "&nbsp;": " " };

export function decodeEntities(value) {
	if (typeof value !== "string" || !value.includes("&")) return value;
	return value.replace(/&(#0?39|apos|quot|#34|amp|nbsp);/g, (m) => ENTITIES[m] ?? m);
}

/** Decode entities in every string of a JSON value (arrays and objects included). */
export function decodeDeep(value) {
	if (typeof value === "string") return decodeEntities(value);
	if (Array.isArray(value)) return value.map(decodeDeep);
	if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, decodeDeep(v)]));
	return value;
}

const HOUR_UNITS = {
	fr: ["heure", "heures"],
	tr: ["saat", "saat"],
	ur: ["گھنٹہ", "گھنٹے"],
	ms: ["jam", "jam"],
	ru: ["час", "часа", "часов"],
};

// Backend durations come as "5Heures", "5 ساعات", "1.5 hours"…; rebuild the
// unit in the page language when the value is a plain number of hours.
export function localizeDuration(raw, lang) {
	if (!raw || typeof raw !== "string" || !HOUR_UNITS[lang]) return raw;
	const m = raw.trim().match(/^([\d.,٠-٩]+)\s*(?:h|hr|hrs|hours?|heures?|saat|jam|ساعة|ساعات|گھنٹے|گھنٹہ|час\S*)\.?$/i);
	if (!m) return raw;
	const n = Number(m[1].replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(",", "."));
	if (!Number.isFinite(n)) return raw;
	const u = HOUR_UNITS[lang];
	let unit = n > 1 ? u[1] : u[0];
	if (lang === "ru") {
		const i = Math.floor(n);
		unit = !Number.isInteger(n) ? u[1] : i % 10 === 1 && i % 100 !== 11 ? u[0] : [2, 3, 4].includes(i % 10) && ![12, 13, 14].includes(i % 100) ? u[1] : u[2];
	}
	const num = lang === "fr" || lang === "ru" ? String(n).replace(".", ",") : String(n);
	return `${num} ${unit}`;
}
