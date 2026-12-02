import { cookies, headers } from "next/headers";
import PageWrapper from "./PageWrapper";
import { API_BASE_URL_NEW } from "@/lib/apiConfig";
import { notFound } from "next/navigation";
import { cache } from "react";
import { getIsSaudiFromHeaders } from "@/lib/apiConfig";
import PartnerPromoSaver from "@/components/PartnerPromoSaver";
import { getServerLocale } from "@/lib/localeServer";
import WhatsAppBookingRedirect from "@/components/common/WhatsAppBookingRedirect";

export const revalidate = 300;

// Server fetch that accepts lang and a query string
const getData = cache(async (lang, qs) => {
	const url = `${API_BASE_URL_NEW}/landing/packages/list${qs ? `?${qs}` : ""}`;
	const res = await fetch(url, {
		headers: { lang },
	});

	if (!res.ok) return null;
	const json = await res.json();
	return json?.data || null;
});

function determineLang() {
	const resolvedLocale = getServerLocale();
	return resolvedLocale;
}

export function generateMetadata({ searchParams }) {
	const lang = determineLang();
	const isAr = lang === "ar";
	const city = String(searchParams?.city_id || "");
	const titles = {
		"": isAr ? ["جولات وتجارب إثرائية في مكة المكرمة والمدينة المنورة", "احجز جولات مزار المرخّصة في مكة المكرمة والمدينة المنورة: المسجد الحرام، غار حراء، المشاعر المقدسة، جولة الحافلة والمسجد النبوي، بإرشاد بثماني لغات."]
			: ["Tours and experiences in Makkah and Madinah", "Book Mzar's licensed tours in Makkah and Madinah: the Grand Mosque, the Cave of Hira, the holy sites, the Makkah sightseeing Bus tour and the Prophet's Mosque, with guidance in eight languages."],
		1: isAr ? ["جولات مكة المكرمة الإثرائية", "جولات مرخّصة في مكة المكرمة: المسجد الحرام، غار حراء، المشاعر المقدسة وجولة معالم مكة بالحافلة، بإرشاد بثماني لغات."]
			: ["Makkah tours", "Licensed tours in Makkah: the Grand Mosque, the Cave of Hira, the holy sites and the Makkah sightseeing Bus tour, with guidance in eight languages."],
		2: isAr ? ["جولات المدينة المنورة الإثرائية", "جولات مرخّصة في المدينة المنورة: المسجد النبوي، دروب الهجرة الأولى ومواقع غزوة أحد، بإرشاد بثماني لغات."]
			: ["Madinah tours", "Licensed tours in Madinah: the Prophet's Mosque, the first migration paths and the Uhud battle sites, with guidance in eight languages."],
	};
	const [title, description] = titles[city] || titles[""];
	const filtered = Object.keys(searchParams || {}).some((k) => !["city_id", "promo_code", "partner_id"].includes(k));
	return {
		title: `${title} | ${isAr ? "مزار" : "Mzar"}`,
		description,
		// Search and filter combinations are not separate pages for search engines.
		...(filtered ? { robots: { index: false, follow: true } } : {}),
	};
}

export default async function AllTrip({ searchParams }) {
	const lang = determineLang();

	// Build query string from searchParams (server-driven)
	const qs = new URLSearchParams();
	if (searchParams?.search_text)
		qs.set("search_text", searchParams.search_text);
	if (searchParams?.city_id) qs.set("city_id", searchParams.city_id);
	if (searchParams?.type) qs.set("type", searchParams.type);
	if (searchParams?.duration) qs.set("duration", searchParams.duration); // e.g., "1-2"
	if (searchParams?.seats) qs.set("seats", searchParams.seats);
	if (searchParams?.rating) qs.set("rating", searchParams.rating);
	if (searchParams?.start_price)
		qs.set("start_price", searchParams.start_price);

	let data = await getData(lang, qs.toString());
	// The API matches the search text literally ("غار حراء" finds nothing, "حراء" does):
	// retry word by word, longest first, so site searches still find the experience.
	const searchText = String(searchParams?.search_text || "").trim();
	if (Array.isArray(data) && data.length === 0 && /\s/.test(searchText)) {
		const STOP = new Set(["غار", "جبل", "جولة", "تجربة", "مسار", "في", "the", "of", "tour", "cave", "mount"]);
		const words = searchText.split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w.toLowerCase()));
		for (const w of words.sort((a, b) => b.length - a.length)) {
			const retry = new URLSearchParams(qs);
			retry.set("search_text", w);
			const found = await getData(lang, retry.toString());
			if (Array.isArray(found) && found.length) {
				data = found;
				break;
			}
		}
	}
	if (!data) notFound();

	const { isSaudi } = await getIsSaudiFromHeaders(headers());

	return (
		<div className={lang === "en" ? "ltr" : "rtl"}>
			{/* Save partner promo and attribution query params in localStorage. */}
			<PartnerPromoSaver
				promoCode={searchParams?.promo_code ?? null}
				partnerId={searchParams?.partner_id ?? null}
			/>
			{/* <WhatsAppBookingRedirect /> */}
			<PageWrapper lang={lang} data={data} isSaudi={isSaudi} />
		</div>
	);
}
