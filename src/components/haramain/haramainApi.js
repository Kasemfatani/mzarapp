import { API_BASE_URL_NEW, API_BETA_URL } from "@/lib/apiConfig";
import { intlFor } from "@/i18n/locales";

/**
 * Haramain tours API. Vercel previews use the beta backend (test database); production uses the
 * live backend. NEXT_PUBLIC_HARAMAIN_API_BASE overrides both.
 */
export const HARAMAIN_API = (
	process.env.NEXT_PUBLIC_HARAMAIN_API_BASE ||
	(process.env.NEXT_PUBLIC_VERCEL_ENV === "preview" ? API_BETA_URL : API_BASE_URL_NEW)
).replace(/\/+$/, "");

export const HARAMAIN_PACKAGES = { grandMosque: 88, prophetsMosque: 87 };

/** Server-side: the public offer (prices, sessions, availability). Cached for one minute. */
export async function getHaramainOffer(packageId, lang = "en") {
	try {
		const res = await fetch(`${HARAMAIN_API}/landing/haramain/${packageId}/offer`, {
			headers: { lang },
			next: { revalidate: 60 },
		});
		if (!res.ok) return null;
		const json = await res.json();
		return json?.status ? json.data : null;
	} catch {
		return null;
	}
}

export function formatSar(amount, lang = "en", { decimals } = {}) {
	const value = Number(amount) || 0;
	const digits = decimals ?? (Number.isInteger(value) ? 0 : 2);
	const n = new Intl.NumberFormat(intlFor(lang, "ar-SA-u-nu-latn", "en"), { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
	if (lang === "ar") return `${n} ريال`;
	if (lang === "ur") return `${n} ریال`;
	return `SAR ${n}`;
}

export function formatUsd(amountSar, lang = "en") {
	return new Intl.NumberFormat(intlFor(lang, "ar-SA-u-nu-latn", "en"), { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format((Number(amountSar) || 0) / 3.75);
}

export function formatTime(hm, lang = "en") {
	const [h, m] = String(hm || "").split(":").map(Number);
	if (!Number.isFinite(h)) return "";
	return new Intl.DateTimeFormat(intlFor(lang, "ar-SA-u-nu-latn", "en"), { hour: "numeric", minute: "2-digit", timeZone: "UTC" }).format(new Date(Date.UTC(2026, 0, 1, h, m || 0)));
}

export function formatDate(ymd, lang = "en", opts = { weekday: "long", day: "numeric", month: "long" }) {
	if (!ymd) return "";
	const [y, mo, d] = ymd.split("-").map(Number);
	return new Intl.DateTimeFormat(intlFor(lang, "ar-SA-u-ca-gregory-nu-latn", "en"), { ...opts, timeZone: "UTC" }).format(new Date(Date.UTC(y, mo - 1, d)));
}
