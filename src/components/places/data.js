import { headers } from "next/headers";
import { cache } from "react";
import { API_BASE_URL_NEW, BLOG_URL } from "@/lib/apiConfig";
import { getServerLocale } from "@/lib/localeServer";
import { PLACE_LOCALES } from "@/lib/places";

/** Language of a place page: an extra content language from the URL, otherwise ar/en. */
export function placeLang() {
	const h = headers().get("x-locale");
	return PLACE_LOCALES.includes(h) ? h : getServerLocale() === "ar" ? "ar" : "en";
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

export const getPlaces = cache((lang) => getJson(`${API_BASE_URL_NEW}/landing/places/list`, lang));

export const getPlace = cache((slug, lang) =>
	getJson(`${API_BASE_URL_NEW}/landing/places/show?slug=${encodeURIComponent(slug)}`, lang),
);

/** Experience cards (the site's packages list only exists in ar/en). */
export const getPackages = cache(async (lang) => {
	const data = await getJson(`${API_BASE_URL_NEW}/landing/packages/list`, lang === "ar" ? "ar" : "en", 600);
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
