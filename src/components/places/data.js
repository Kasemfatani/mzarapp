import { headers } from "next/headers";
import { cache } from "react";
import { API_BASE_URL_NEW, BLOG_URL } from "@/lib/apiConfig";
import { getServerLocale } from "@/lib/localeServer";
import { PLACE_LOCALES } from "@/lib/places";

/** Language of a place page: an extra content language from the URL, otherwise ar/en. */
export function placeLang() {
	const h = headers().get("x-locale");
	return PLACE_LOCALES.includes(h) ? h : getServerLocale();
}

async function getJson(url, lang, revalidate = 1800) {
	try {
		const res = await fetch(url, { headers: { lang }, next: { revalidate } });
		if (!res.ok) return null;
		const json = await res.json();
		return json?.status === false ? null : json?.data ?? null;
	} catch {
		return null;
	}
}

// Places not yet translated into a Latin-script language come back from the
// API in Arabic; show the English text in their place (Urdu reads Arabic script).
const ARABIC = /[\u0600-\u06FF]/;
const needsFallback = (lang) => !["ar", "en", "ur"].includes(lang);

function fillFromEnglish(item, en) {
	if (!item || !en) return item;
	const out = { ...item };
	for (const [k, v] of Object.entries(item)) {
		if (typeof v === "string" && ARABIC.test(v) && typeof en[k] === "string" && !ARABIC.test(en[k])) out[k] = en[k];
	}
	return out;
}

const fetchPlaces = cache((lang) => getJson(`${API_BASE_URL_NEW}/landing/places/list`, lang));
const fetchPlace = cache((slug, lang) =>
	getJson(`${API_BASE_URL_NEW}/landing/places/show?slug=${encodeURIComponent(slug)}`, lang),
);

export const getPlaces = cache(async (lang) => {
	const list = await fetchPlaces(lang);
	if (!Array.isArray(list) || !needsFallback(lang)) return list;
	if (!list.some((p) => p && ARABIC.test(p.name || ""))) return list;
	const en = await fetchPlaces("en");
	const bySlug = new Map((Array.isArray(en) ? en : []).map((p) => [p?.slug, p]));
	return list.map((p) => (p && ARABIC.test(p.name || "") ? fillFromEnglish(p, bySlug.get(p.slug)) : p));
});

export const getPlace = cache((slug, lang) => fetchPlace(slug, lang));

/** True when a Latin-script page language only has the Arabic text of this place. */
export function isUntranslated(place, lang) {
	return Boolean(place && needsFallback(lang) && ARABIC.test(place.name || ""));
}

/** Experience cards, in the page's language (the packages exist in all the site's languages). */
export const getPackages = cache(async (lang) => {
	const data = await getJson(`${API_BASE_URL_NEW}/landing/packages/list`, lang, 600);
	return Array.isArray(data) ? data : [];
});

/** Articles whose title mentions the place (ar/en only). */
export const getArticlesAbout = cache(async (name, lang) => {
	if (!name || !["ar", "en"].includes(lang)) return [];
	try {
		const res = await fetch(`${BLOG_URL}/api/blogs`, { headers: { lang }, next: { revalidate: 1800 } });
		if (!res.ok) return [];
		const json = await res.json();
		const list = Array.isArray(json) ? json : json?.data ?? [];
		// The distinctive word of the name: "غار ثور" -> "ثور", "Cave of Hira" -> "Hira".
		const GENERIC = /^(جبل|غار|مسجد|المسجد|متحف|معرض|سوق|بئر|the|mount|mountain|cave|of|mosque|museum|al)$/i;
		const core = name
			.replace(/\(.*?\)/g, " ")
			.split(/\s+/)
			.find((w) => w.length >= 3 && !GENERIC.test(w));
		if (!core) return [];
		return list.filter((b) => b?.title && b.title.includes(core)).slice(0, 4);
	} catch {
		return [];
	}
});

/** The place's languages minus Latin-script ones whose text is still only Arabic (they redirect). */
export async function placeLanguages(place) {
	const langs = (place?.languages || []).filter((l) => PLACE_LOCALES.includes(l));
	const checks = await Promise.all(
		langs.map(async (l) => {
			if (!needsFallback(l)) return l;
			const list = await fetchPlaces(l);
			const hit = Array.isArray(list) ? list.find((p) => p?.slug === place.slug) : null;
			return hit && !ARABIC.test(hit.name || "") ? l : null;
		}),
	);
	return checks.filter(Boolean);
}
