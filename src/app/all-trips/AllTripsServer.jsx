import { decodeDeep } from "@/lib/text";
import { ziyaratContent } from "@/components/landing/ziyaratContent";
import { madinahContent } from "@/components/landing/madinahContent";
import { pick as mzPick, dirOf as mzDir } from "@/i18n/locales";
import { cookies, headers } from "next/headers";
import PageWrapper from "./PageWrapper";
import { API_BASE_URL_NEW } from "@/lib/apiConfig";
import { notFound } from "next/navigation";
import { cache } from "react";
import { getIsSaudiFromHeaders } from "@/lib/apiConfig";
import PartnerPromoSaver from "@/components/PartnerPromoSaver";
import { getServerLocale } from "@/lib/localeServer";
import { sortExperiences } from "@/lib/experiences";
import WhatsAppBookingRedirect from "@/components/common/WhatsAppBookingRedirect";


// Server fetch that accepts lang and a query string
const getData = cache(async (lang, qs) => {
	const url = `${API_BASE_URL_NEW}/landing/packages/list${qs ? `?${qs}` : ""}`;
	const res = await fetch(url, {
		headers: { lang },
	});

	if (!res.ok) return null;
	const json = await res.json();
	return decodeDeep(json?.data || null);
});

function determineLang() {
	const resolvedLocale = getServerLocale();
	return resolvedLocale;
}

export function allTripsMetadata(searchParams) {
	const lang = determineLang();
	const isAr = lang === "ar";
	const city = String(searchParams?.city_id || "");
	const titles = {
		"": mzPick(lang, { ar: ["جولات وتجارب إثرائية في مكة المكرمة والمدينة المنورة", "احجز جولات مزار المرخّصة في مكة المكرمة والمدينة المنورة: المسجد الحرام، غار حراء، المشاعر المقدسة، جولة الحافلة والمسجد النبوي، بإرشاد بثماني لغات."], en: ["Tours and experiences in Makkah and Madinah", "Book Mzar's licensed tours in Makkah and Madinah: the Grand Mosque, the Cave of Hira, the holy sites, the Makkah sightseeing Bus tour and the Prophet's Mosque, with guidance in eight languages."], fr: ["Visites et expériences à La Mecque et à Médine", "Réservez les visites agréées de Mzar à La Mecque et à Médine : la Grande Mosquée, la grotte de Hira, les lieux saints, le circuit en bus touristique de La Mecque et la Mosquée du Prophète, avec un guidage en huit langues."], tr: ["Mekke ve Medine'de turlar ve deneyimler", "Mzar'ın Mekke ve Medine'deki lisanslı turlarını rezerve edin: Mescid-i Haram, Hira Mağarası, kutsal mekânlar, Mekke şehir turu otobüsü ve Mescid-i Nebevî; sekiz dilde rehberlikle."], ur: ["مکہ مکرمہ اور مدینہ منورہ میں دورے اور تجربات", "مکہ مکرمہ اور مدینہ منورہ میں مزار کے لائسنس یافتہ دورے بُک کریں: مسجد الحرام، غارِ حرا، مقدس مقامات، مکہ سیاحتی بس ٹور اور مسجد نبوی، آٹھ زبانوں میں رہنمائی کے ساتھ۔"], ms: ["Lawatan dan pengalaman di Makkah dan Madinah", "Tempah lawatan berlesen Mzar di Makkah dan Madinah: Masjidil Haram, Gua Hira, tempat-tempat suci, lawatan bas bersiar-siar Makkah dan Masjid Nabawi, dengan panduan dalam lapan bahasa."], ru: ["Экскурсии и впечатления в Мекке и Медине", "Бронируйте лицензированные экскурсии Mzar в Мекке и Медине: Заповедная мечеть, пещера Хира, священные места, обзорный автобусный тур по Мекке и Мечеть Пророка — с сопровождением на восьми языках."] }),
		1: mzPick(lang, { ar: ["جولات مكة المكرمة الإثرائية", "جولات مرخّصة في مكة المكرمة: المسجد الحرام، غار حراء، المشاعر المقدسة وجولة معالم مكة بالحافلة، بإرشاد بثماني لغات."], en: ["Makkah tours", "Licensed tours in Makkah: the Grand Mosque, the Cave of Hira, the holy sites and the Makkah sightseeing Bus tour, with guidance in eight languages."], fr: ["Visites à La Mecque", "Visites agréées à La Mecque : la Grande Mosquée, la grotte de Hira, les lieux saints et le circuit en bus touristique de La Mecque, avec un guidage en huit langues."], tr: ["Mekke turları", "Mekke'de lisanslı turlar: Mescid-i Haram, Hira Mağarası, kutsal mekânlar ve Mekke şehir turu otobüsü; sekiz dilde rehberlikle."], ur: ["مکہ مکرمہ کے دورے", "مکہ مکرمہ میں لائسنس یافتہ دورے: مسجد الحرام، غارِ حرا، مقدس مقامات اور مکہ سیاحتی بس ٹور، آٹھ زبانوں میں رہنمائی کے ساتھ۔"], ms: ["Lawatan Makkah", "Lawatan berlesen di Makkah: Masjidil Haram, Gua Hira, tempat-tempat suci dan lawatan bas bersiar-siar Makkah, dengan panduan dalam lapan bahasa."], ru: ["Экскурсии по Мекке", "Лицензированные экскурсии по Мекке: Заповедная мечеть, пещера Хира, священные места и обзорный автобусный тур — с сопровождением на восьми языках."] }),
		2: mzPick(lang, { ar: ["جولات المدينة المنورة الإثرائية", "جولات مرخّصة في المدينة المنورة: المسجد النبوي، دروب الهجرة الأولى ومواقع غزوة أحد، بإرشاد بثماني لغات."], en: ["Madinah tours", "Licensed tours in Madinah: the Prophet's Mosque, the first migration paths and the Uhud battle sites, with guidance in eight languages."], fr: ["Visites à Médine", "Visites agréées à Médine : la Mosquée du Prophète, les chemins de la première Hégire et les sites de la bataille d'Uhud, avec un guidage en huit langues."], tr: ["Medine turları", "Medine'de lisanslı turlar: Mescid-i Nebevî, ilk hicret yolları ve Uhud Savaşı mekânları; sekiz dilde rehberlikle."], ur: ["مدینہ منورہ کے دورے", "مدینہ منورہ میں لائسنس یافتہ دورے: مسجد نبوی، پہلی ہجرت کے راستے اور غزوۂ اُحد کے مقامات، آٹھ زبانوں میں رہنمائی کے ساتھ۔"], ms: ["Lawatan Madinah", "Lawatan berlesen di Madinah: Masjid Nabawi, laluan hijrah pertama dan tapak Perang Uhud, dengan panduan dalam lapan bahasa."], ru: ["Экскурсии по Медине", "Лицензированные экскурсии по Медине: Мечеть Пророка, пути первой хиджры и места битвы при Ухуде — с сопровождением на восьми языках."] }),
	};
	const [title, description] = titles[city] || titles[""];
	const filtered = Object.keys(searchParams || {}).some((k) => !["city_id", "promo_code", "partner_id"].includes(k));
	return {
		title: `${title} | ${mzPick(lang, { ar: "مزار", en: "Mzar" })}`,
		description,
		// Search and filter combinations are not separate pages for search engines.
		...(filtered ? { robots: { index: false, follow: true } } : {}),
	};
}

export default async function AllTripsServer({ searchParams, cityId = null }) {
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
	data = sortExperiences(data);

	const { isSaudi } = await getIsSaudiFromHeaders(headers());

	return (
		<div className={mzDir(lang)}>
			{/* Save partner promo and attribution query params in localStorage. */}
			<PartnerPromoSaver
				promoCode={searchParams?.promo_code ?? null}
				partnerId={searchParams?.partner_id ?? null}
			/>
			{/* <WhatsAppBookingRedirect /> */}
			{(() => {
				// City pages point to their ziyarat landing page (Makkah = 1, Madinah = 2), in its languages.
				const landing = Number(cityId) === 1 ? [ziyaratContent[lang], "makkah-ziyarat-tour"] : Number(cityId) === 2 ? [madinahContent[lang], "madinah-ziyarat-tour"] : [null];
				if (!landing[0]) return null;
				return (
					<p style={{ maxWidth: 1180, margin: "16px auto 0", padding: "0 20px", textAlign: "start" }}>
						<a href={`/${lang}/${landing[1]}`} style={{ color: "#2d6952", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: 3 }}>
							{landing[0].h1} {mzDir(lang) === "rtl" ? "←" : "→"}
						</a>{" "}
						<span style={{ color: "#5a6670" }}>{landing[0].heroPoints[0]}</span>
					</p>
				);
			})()}
			<PageWrapper lang={lang} data={data} isSaudi={isSaudi} cityId={cityId} />
		</div>
	);
}
