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

const UNITS = {
	fr: { h: ["heure", "heures"], m: "minutes", join: " " },
	tr: { h: ["saat", "saat"], m: "dakika", join: " " },
	ur: { h: ["گھنٹہ", "گھنٹے"], m: "منٹ", join: " " },
	ms: { h: ["jam", "jam"], m: "minit", join: " " },
	ru: { h: ["час", "часа", "часов"], m: "минут", join: " " },
};
const HOUR_WORD = /(hours?|hrs?|h\b|heures?|saat|jam|ساعات|ساعة|ساعه|گھنٹے|گھنٹہ|час\S*)/i;
const MIN_WORD = /(minutes?|mins?|dakika|minit|دقائق|دقيقة|منٹ|мин\S*)/i;
const toNum = (x) => Number(String(x).replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(",", "."));

function ruHours(n, u) {
	if (!Number.isInteger(n)) return u[1];
	const i = n % 100;
	if (i % 10 === 1 && i !== 11) return u[0];
	if ([2, 3, 4].includes(i % 10) && ![12, 13, 14].includes(i)) return u[1];
	return u[2];
}

// Backend durations come as "5Heures", "5 ساعات", "ساعة و 30 دقيقة", "1 hour and 30 minutes"…
// Rebuild them in the page language; anything unrecognised is returned untouched.
export function localizeDuration(raw, lang) {
	const U = UNITS[lang];
	if (!raw || typeof raw !== "string" || !U) return raw;
	const text = raw.trim();
	const hm = text.match(new RegExp(`^(?:([\\d.,٠-٩]+)\\s*)?${HOUR_WORD.source}`, "i"));
	const mm = text.match(new RegExp(`([\\d٠-٩]+)\\s*${MIN_WORD.source}`, "i"));
	if (!hm && !mm) return raw;
	// Only accept strings made of the pieces we understand.
	const rest = text
		.replace(hm ? hm[0] : "", "")
		.replace(mm ? mm[0] : "", "")
		.replace(/\b(and|et|ve|dan|и)\b|و|اور|[\s.,]/gi, "");
	if (rest) return raw;
	let h = 0;
	if (hm) h = hm[1] ? toNum(hm[1]) : /ساعتان/.test(hm[0]) ? 2 : 1;
	const m = mm ? toNum(mm[1]) : 0;
	if (!Number.isFinite(h) || !Number.isFinite(m)) return raw;
	const parts = [];
	if (h) {
		const unit = lang === "ru" ? ruHours(h, U.h) : h > 1 ? U.h[1] : U.h[0];
		parts.push(`${lang === "fr" || lang === "ru" ? String(h).replace(".", ",") : h} ${unit}`);
	}
	if (m) parts.push(`${m} ${U.m}`);
	return parts.join(U.join);
}

/** Shortens a page title to `max` characters at a word boundary (search engines cut longer titles). */
export function clampTitle(title, max = 70) {
	const s = String(title || "").replace(/\s+/g, " ").trim().replace(/[.。]$/, "");
	if (s.length <= max) return s;
	// A bracketed addition goes first, whole (never cut a phrase in half).
	const bare = s.replace(/\s*[(（][^)）]*[)）]/g, "").trim();
	if (bare && bare.length <= max) return bare;
	const cut = bare.slice(0, max - 1);
	const at = cut.lastIndexOf(" ");
	return `${(at > max * 0.6 ? cut.slice(0, at) : cut).replace(/[\s,،:;|–-]+$/, "")}…`;
}
