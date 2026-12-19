import { LOCALES as MZ_LOCALES } from "@/i18n/locales";
import { getApprovedMeta } from "@/lib/pageMeta";
import { clampTitle } from "@/lib/text";
import PathBookingPanel from "@/components/path-booking/PathBookingPanel";
import { isVehicleRoute } from "@/lib/experiences";
import { decodeDeep } from "@/lib/text";
import { pick as mzPick, dirOf as mzDir, ogLocale as mzOg } from "@/i18n/locales";
import { cookies, headers } from "next/headers";
import { notFound } from "next/navigation";
import { API_BASE_URL } from "@/lib/apiConfig";

import { HeroWithInfo } from "@/components/trip-detail/HeroWithInfo";
import { SummaryCard } from "@/components/trip-detail/SummaryCard";

import LazyTopSections from "@/components/trip-detail/LazyTopSections";

import LazyBottomSections from "@/components/trip-detail/LazyBottomSections";

import { API_BASE_URL_NEW } from "@/lib/apiConfig";

import { cache } from "react";
import { experienceUrl } from "@/lib/experiences";
import ExperienceReviews from "@/components/site/ExperienceReviews";
import ExperienceTemplate from "@/components/experience/ExperienceTemplate";
import HaramainBookingPanel from "@/components/haramain/HaramainBookingPanel";
import { getHaramainOffer } from "@/components/haramain/haramainApi";
import { haramainDescription, haramainFaq, haramainTitle } from "@/components/haramain/haramainSeo";
import BusBookingPanel from "@/components/experience/BusBookingPanel";
import PrivateFamilyUpsell from "@/components/experience/PrivateFamilyUpsell";
import { haramTripCopy } from "@/components/trip-detail/haram/haramTripContent";
import { busTripCopy } from "@/components/trip-detail/bus/busTripContent";
import { getFaqItems } from "@/components/trip-detail/tripDetailStructuredData";

import { getIsSaudiFromHeaders } from "@/lib/apiConfig";
import { getServerLocale } from "@/lib/localeServer";
import HaramPromoSaver from "@/components/common/HaramPromoSaver";
import WhatsAppBookingRedirect from "@/components/common/WhatsAppBookingRedirect";
import { getBusAdultGroup, getBusTripQuote } from "@/components/trip-detail/bus/busTripPricing";
import PrivateTourPage from "@/components/private-tour/PrivateTourPage";
import TripDetailJsonLd from "@/components/trip-detail/TripDetailJsonLd";
import TripSeoSection from "@/components/trip-detail/TripSeoSection";
import { getTripSeoContent } from "@/components/trip-detail/tripSeoContent";
import { formatHaramDate, formatHaramTime, getHaramSchedule } from "@/components/trip-detail/haram/haramTripSchedule";
import { getHaramOfferPrices } from "@/components/trip-detail/haram/haramTripPricing";

// 2. Wrap the fetch function with cache()
const getData = cache(async (id, lang) => {
	// Remove the redundant 'cache: "no-store"' unless you explicitly
	// need to revalidate on every request (which would prevent caching/deduplication).
	// If you need revalidation, use 'next: { revalidate: N }' instead of 'no-store'
	const res = await fetch(
		`${API_BASE_URL_NEW}/landing/packages/show?package_id=${id}`,
		{
			headers: { lang },
		}
	);

	if (!res.ok) return null;
	const json = await res.json();
	return decodeDeep(json?.data || null);
});

const getBusBookingData = cache(async (lang) => {
	try {
		const res = await fetch(
			`${API_BASE_URL_NEW}/landing/landing-bus-trip/booking-data?package_id=96`,
			{
				headers: { lang },
				signal: AbortSignal.timeout(8000),
				next: { revalidate: 300 },
			},
		);

		if (!res.ok) return null;
		const json = await res.json();
		return json?.status === true ? json?.data || null : null;
	} catch (error) {
		console.error("Failed to load bus trip booking data:", error);
		return null;
	}
});

const getHaramBookingData = cache(async (lang) => {
	try {
		const res = await fetch(
			`${API_BASE_URL_NEW}/landing/landing-guided-tour/booking-data?package_id=88`,
			{
				headers: { lang },
				signal: AbortSignal.timeout(8000),
				cache: "no-store",
			},
		);
		if (!res.ok) return null;
		const json = await res.json();
		return json?.status === true ? json?.data || null : null;
	} catch (error) {
		console.error("Failed to load Haram trip booking data:", error);
		return null;
	}
});

const getRouteBookingData = cache(async (id, lang) => {
	try {
		const res = await fetch(`${API_BASE_URL_NEW}/landing/trip/booking-data?package_id=${encodeURIComponent(id)}`, { headers: { lang }, next: { revalidate: 300 } });
		if (!res.ok) return null;
		const json = await res.json();
		return json?.data || null;
	} catch {
		return null;
	}
});

const getPrivateTourBookingData = cache(async (lang) => {
	try {
		const res = await fetch(
			`${API_BASE_URL_NEW}/landing/trip/booking-data?package_id=45`,
			{ headers: { lang }, cache: "no-store" },
		);
		if (!res.ok) return null;
		const json = await res.json();
		return json?.data || null;
	} catch (error) {
		console.error("Failed to load private tour booking data:", error);
		return null;
	}
});

// Helper to determine language (keep this logic centralized)
function determineLang() {
	return getServerLocale();
}

const SITE_ORIGIN = "https://www.mzarapp.com";
const TRIP_SHARE_ASSETS = {
	45: {
		image: "/private-tour/hero.jpg",
		width: 1200,
		height: 1200,
		alt: {
			ar: "معالم المشاعر المقدسة في مكة",
			en: "Sacred sites in Makkah", fr: "Lieux saints de La Mecque", tr: "Mekke'deki kutsal mekânlar", ur: "مکہ مکرمہ کے مقدس مقامات", ms: "Tempat suci di Makkah", ru: "Священные места Мекки",
		},
	},
	88: {
		image: "/trip-detail/88/haram.jpg",
		width: 600,
		height: 474,
		alt: {
			ar: "الكعبة المشرفة في المسجد الحرام",
			en: "The Holy Kaaba at Al-Masjid Al-Haram", fr: "La Sainte Kaaba à la Grande Mosquée", tr: "Mescid-i Haram'daki Kâbe-i Muazzama", ur: "مسجد الحرام میں خانہ کعبہ", ms: "Kaabah di Masjidil Haram", ru: "Священная Кааба в Заповедной мечети",
		},
	},
	96: {
		image: "/trip-detail/96/tour.jpg",
		width: 4898,
		height: 3265,
		alt: {
			ar: "حافلة مزار للجولات الإثرائية في مكة",
			en: "Makkah sightseeing Bus tour by Mzar", fr: "Circuit en bus touristique de La Mecque par Mzar", tr: "Mzar ile Mekke şehir turu otobüsü", ur: "مزار کا مکہ سیاحتی بس ٹور", ms: "Lawatan bas bersiar-siar Makkah oleh Mzar", ru: "Обзорный автобусный тур по Мекке от Mzar",
		},
	},
};

function getAbsoluteShareImageUrl(imagePath) {
	const fallback = new URL("/share.png", SITE_ORIGIN).toString();
	if (typeof imagePath !== "string" || !imagePath.trim()) return fallback;

	try {
		const imageUrl = new URL(imagePath.trim(), SITE_ORIGIN);
		if (imageUrl.protocol !== "https:" && imageUrl.protocol !== "http:") {
			return fallback;
		}
		if (imageUrl.protocol === "http:") imageUrl.protocol = "https:";
		return imageUrl.toString();
	} catch {
		return fallback;
	}
}

function getTripDetailUrl(lang, id) {
	// Readable /{lang}/experiences/{slug} when the experience has one.
	return experienceUrl(id, lang);
}

function getMetadataText(value) {
	return typeof value === "string" ? value.trim() : "";
}

function formatMetadataPrice(amountSAR, lang) {
	const amount = Number(amountSAR);
	if (!Number.isFinite(amount) || amount <= 0) return "";
	if (lang === "ar") {
		const amountText = new Intl.NumberFormat("ar-SA", { maximumFractionDigits: 0 }).format(amount);
		return `${amountText} ريالًا`;
	}
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD",
		minimumFractionDigits: 0,
		maximumFractionDigits: 0,
	}).format(amount / 3.75);
}

function getBusMetadataDescription(busData, lang) {
	const adultGroup = getBusAdultGroup(busData?.group_age_prices || []);
	const personPrice = getBusTripQuote({
		adultUnitPrice: adultGroup?.price,
		taxRate: busData?.tax,
	}).unitGrossSAR;
	const priceText = formatMetadataPrice(personPrice, lang);

	const pp = priceText;
	return mzPick(lang, {
		ar: `اكتشف معالم مكة في جولتين مسائيتين بإرشاد سياحي صوتي بلغتك. الانطلاق الساعة ٢:٣٠ عصرًا من فندق فيرمونت مكة أو ٣:٠٠ عصرًا من فندق أنجم مكة${pp ? `، ابتداءً من ${pp} للشخص` : ""}. الأطفال دون ١٢ سنة مجانًا، والدفع أونلاين أو نقدًا.`,
		en: `Discover Makkah on the Makkah sightseeing Bus tour with multilingual audio guidance. Depart at 2:30 PM from Fairmont Hotel or 3:00 PM from Anjum Hotel${pp ? `, from ${pp} per paying adult` : ""}. Children under 12 are free; pay online or in cash.`,
		fr: `Découvrez La Mecque à bord du bus touristique avec un guidage audio multilingue. Départ à 14 h 30 de l'hôtel Fairmont ou à 15 h de l'hôtel Anjum${pp ? `, à partir de ${pp} par adulte payant` : ""}. Gratuit pour les moins de 12 ans ; paiement en ligne ou en espèces.`,
		tr: `Çok dilli sesli rehberlikle Mekke şehir turu otobüsünde Mekke'yi keşfedin. Fairmont Otel'den 14:30'da veya Anjum Otel'den 15:00'te hareket${pp ? `; ücretli yetişkin başı ${pp}'dan başlayan fiyatlarla` : ""}. 12 yaş altı ücretsiz; çevrimiçi veya nakit ödeme.`,
		ur: `کثیر لسانی آڈیو رہنمائی کے ساتھ مکہ سیاحتی بس ٹور میں مکہ دیکھیں۔ روانگی 2:30 بجے فیئرمونٹ ہوٹل یا 3:00 بجے انجم ہوٹل سے${pp ? `، فی بالغ ${pp} سے شروع` : ""}۔ 12 سال سے کم عمر بچے مفت؛ آن لائن یا نقد ادائیگی۔`,
		ms: `Terokai Makkah dengan lawatan bas bersiar-siar dan panduan audio pelbagai bahasa. Bertolak 2:30 petang dari Hotel Fairmont atau 3:00 petang dari Hotel Anjum${pp ? `, dari ${pp} setiap dewasa` : ""}. Kanak-kanak bawah 12 tahun percuma; bayar dalam talian atau tunai.`,
		ru: `Обзорный автобусный тур по Мекке с многоязычным аудиогидом. Отправление в 14:30 от отеля Fairmont или в 15:00 от отеля Anjum${pp ? `, от ${pp} за взрослого` : ""}. Дети до 12 лет — бесплатно; оплата онлайн или наличными.`,
	});
}


function getHaramMetadataDescription(bookingData, lang, schedule) {
	const time = formatHaramTime(schedule?.time?.time || "20:30:00", lang, { longPeriod: true });
	const dateText = schedule ? formatHaramDate(schedule.date, lang) : "";
	const personPrice = getHaramOfferPrices({
		price: bookingData?.price,
		taxRate: bookingData?.tax,
	}).currentPrice;
	const priceText = formatMetadataPrice(personPrice, lang);

	const pp = priceText;
	return mzPick(lang, {
		ar: `اكتشف قصص الكعبة ومعالم المسجد الحرام مع مرشد معتمد. ${dateText ? `موعد الجولة القادمة ${dateText}، ` : ""}الساعة ${time} بتوقيت مكة المكرمة، لمدة 90 دقيقة${pp ? `. ${pp} للشخص شامل الضريبة` : ""}. احجز بثلاث بيانات فقط.`,
		en: `Discover the stories of the Kaaba and the Grand Mosque with a certified guide. ${dateText ? `Next tour: ${dateText} at ` : "Tours depart at "}${time} Saudi time (UTC+3), for 90 minutes${pp ? `. ${pp} per person, VAT included` : ""}. Book in three details.`,
		fr: `Découvrez les récits de la Kaaba et de la Grande Mosquée avec un guide certifié. ${dateText ? `Prochaine visite : ${dateText} à ` : "Départ à "}${time}, heure saoudienne (UTC+3), pour 90 minutes${pp ? `. ${pp} par personne, TVA incluse` : ""}. Réservez en trois informations.`,
		tr: `Sertifikalı bir rehberle Kâbe'nin ve Mescid-i Haram'ın hikâyelerini keşfedin. ${dateText ? `Sonraki tur: ${dateText}, ` : "Hareket saati "}${time} Suudi saati (UTC+3), 90 dakika${pp ? `. Kişi başı ${pp}, KDV dahil` : ""}. Üç bilgiyle rezervasyon yapın.`,
		ur: `مصدقہ گائیڈ کے ساتھ خانہ کعبہ اور مسجد الحرام کی کہانیاں جانیں۔ ${dateText ? `اگلا دورہ: ${dateText}، ` : ""}${time} سعودی وقت (UTC+3)، 90 منٹ${pp ? `۔ فی فرد ${pp}، VAT سمیت` : ""}۔ صرف تین معلومات سے بُک کریں۔`,
		ms: `Terokai kisah Kaabah dan Masjidil Haram bersama pemandu bertauliah. ${dateText ? `Lawatan seterusnya: ${dateText} pada ` : "Bertolak pada "}${time} waktu Saudi (UTC+3), selama 90 minit${pp ? `. ${pp} seorang, termasuk VAT` : ""}. Tempah dengan tiga butiran.`,
		ru: `Истории Каабы и Заповедной мечети с сертифицированным гидом. ${dateText ? `Ближайшая экскурсия: ${dateText} в ` : "Начало в "}${time} по саудовскому времени (UTC+3), 90 минут${pp ? `. ${pp} с человека, с НДС` : ""}. Бронирование — три поля.`,
	});
}


function getHaramMetadataTitle(bookingData, lang) {
	const currentPrice = getHaramOfferPrices({
		price: bookingData?.price,
		taxRate: bookingData?.tax,
	}).currentPrice;
	const priceText = formatMetadataPrice(currentPrice, lang);
	if (lang === "ar") {
		const titlePrice = priceText ? priceText.replace(/ ريالًا$/, " ريال") : "";
		return `جولة معالم المسجد الحرام${titlePrice ? ` | عرض ${titlePrice}` : ""} | مزار`;
	}
	return mzPick(lang, {
		en: `Grand Mosque Guided Tour${priceText ? ` | ${priceText} Special Offer` : ""} | Mzar`,
		fr: `Visite guidée de la Grande Mosquée${priceText ? ` | Offre ${priceText}` : ""} | Mzar`,
		tr: `Mescid-i Haram Rehberli Turu${priceText ? ` | ${priceText} özel teklif` : ""} | Mzar`,
		ur: `مسجد الحرام کا گائیڈڈ دورہ${priceText ? ` | خصوصی پیشکش ${priceText}` : ""} | مزار`,
		ms: `Lawatan Berpandu Masjidil Haram${priceText ? ` | Tawaran ${priceText}` : ""} | Mzar`,
		ru: `Экскурсия по Заповедной мечети${priceText ? ` | Спецпредложение ${priceText}` : ""} | Mzar`,
	});
}

function getPrivateTourMetadataDescription(data, bookingData, lang) {
	const minGuests = Math.max(1, Number(data?.min_people_count) || 4);
	const priceText = formatMetadataPrice(
		bookingData?.price_per_person ?? data?.price_with_ticket,
		lang,
	);
	const pp = priceText;
	return mzPick(lang, {
		ar: `جولة خاصة لمدة ٤ ساعات في مكة، مع الاستقبال من مقر الإقامة، وإرشاد صوتي ونصي بثماني لغات، وتذكرة معرض الوحي لكل مشارك${pp ? `. ابتداءً من ${pp} للفرد` : ""}. الحد الأدنى ${new Intl.NumberFormat("ar-SA").format(minGuests)} أشخاص.`,
		en: `Private 4-hour Makkah tour with accommodation pickup, audio and text guidance in eight languages, and a Revelation Exhibition ticket for every guest${pp ? `. From ${pp} per person` : ""}. Minimum ${minGuests} guests.`,
		fr: `Visite privée de 4 heures à La Mecque avec prise en charge à l'hébergement, guidage audio et texte en huit langues et billet pour l'exposition de la Révélation pour chaque participant${pp ? `. À partir de ${pp} par personne` : ""}. Minimum ${minGuests} personnes.`,
		tr: `Konaklama yerinden alınışlı, sekiz dilde sesli ve yazılı rehberlikli ve her misafire Vahiy Sergisi biletli 4 saatlik özel Mekke turu${pp ? `. Kişi başı ${pp}'dan başlayan fiyatlarla` : ""}. En az ${minGuests} misafir.`,
		ur: `مکہ میں 4 گھنٹے کا نجی دورہ، رہائش گاہ سے پک اپ، آٹھ زبانوں میں آڈیو اور تحریری رہنمائی، اور ہر مہمان کے لیے نمائشِ وحی کا ٹکٹ${pp ? `۔ فی فرد ${pp} سے شروع` : ""}۔ کم از کم ${minGuests} مہمان۔`,
		ms: `Lawatan persendirian 4 jam di Makkah dengan pengambilan dari penginapan, panduan audio dan teks dalam lapan bahasa, dan tiket Pameran Wahyu untuk setiap tetamu${pp ? `. Dari ${pp} seorang` : ""}. Minimum ${minGuests} tetamu.`,
		ru: `Частный четырёхчасовой тур по Мекке с трансфером от места проживания, аудио- и текстовым гидом на восьми языках и билетом на выставку Откровения для каждого гостя${pp ? `. От ${pp} с человека` : ""}. Минимум ${minGuests} гостя.`,
	});
}


// Short, price-free introduction; the live offer adds schedule and prices.
const HARAM_INTRO = {
	ar: "جولة معتمدة داخل المسجد الحرام مع مرشد مرخّص، تتعرف فيها على تاريخ الكعبة المشرفة وعمارة المسجد، وتنطلق من باب 114 لمدة ساعة ونصف.",
	en: "A licensed guided tour inside Al-Masjid Al-Haram on the history of the Kaaba and the mosque's architecture, starting at Gate 114 and lasting 90 minutes.",
	fr: "Visite guidée agréée à l'intérieur de la Grande Mosquée sur l'histoire de la Kaaba et l'architecture de la mosquée, au départ de la porte 114, durée 1 h 30.",
	tr: "Mescid-i Haram'da lisanslı rehberle Kâbe'nin tarihi ve caminin mimarisi üzerine 90 dakikalık tur, 114 No'lu Kapı'dan başlar.",
	ur: "مسجد الحرام کے اندر لائسنس یافتہ گائیڈ کے ساتھ دورہ، خانہ کعبہ کی تاریخ اور مسجد کے فنِ تعمیر پر، گیٹ 114 سے آغاز، دورانیہ 90 منٹ۔",
	ms: "Lawatan berpandu berlesen di dalam Masjidil Haram tentang sejarah Kaabah dan seni bina masjid, bermula di Pintu 114 selama 90 minit.",
	ru: "Лицензированная экскурсия с гидом по Заповедной мечети: история Каабы и архитектура мечети, старт у ворот № 114, 90 минут.",
};

export async function generateMetadata({ params }) {
	const id = String(params?.id || "");
	if (!id) return {};
	const lang = determineLang();
	const isArabic = lang === "ar";
	let data = null;
	let title;
	let description;

	if (id === "96") {
		const busData = await getBusBookingData(lang);
		title = mzPick(lang, { ar: "جولة معالم مكة بإرشاد سياحي صوتي بلغتك | مزار", en: "Makkah sightseeing Bus tour | Mzar", fr: "Circuit en bus touristique de La Mecque | Mzar", tr: "Mekke şehir turu otobüsü | Mzar", ur: "مکہ سیاحتی بس ٹور | مزار", ms: "Lawatan bas bersiar-siar Makkah | Mzar", ru: "Обзорный автобусный тур по Мекке | Mzar" });
		description = getBusMetadataDescription(busData, lang);
	} else if (id === "88") {
		const [bookingData, offer] = await Promise.all([getHaramBookingData(lang), getHaramainOffer(88, lang)]);
		const schedule = getHaramSchedule(bookingData, new Date());
		const baseName = getHaramMetadataTitle(bookingData, lang).split("|")[0].trim();
		title = offer ? haramainTitle(offer, lang, baseName) : getHaramMetadataTitle(bookingData, lang);
		description = offer ? haramainDescription(offer, lang, HARAM_INTRO[lang] || HARAM_INTRO.en) : getHaramMetadataDescription(bookingData, lang, schedule);
	} else {
		data = await getData(id, lang);
		if (!data) return {};
		if (id === "45") {
			const bookingData = await getPrivateTourBookingData(lang);
			title = mzPick(lang, { ar: "جولة خاصة في المشاعر المقدسة ومعرض الوحي | مزار", en: "Private Makkah Sacred Sites Tour & Revelation Exhibition | Mzar", fr: "Visite privée des lieux saints de La Mecque | Mzar", tr: "Özel Mekke kutsal mekânlar turu ve Vahiy Sergisi | Mzar", ur: "مکہ کے مقدس مقامات کا نجی دورہ اور نمائشِ وحی | مزار", ms: "Lawatan Persendirian Tempat Suci Makkah & Pameran Wahyu | Mzar", ru: "Частный тур по священным местам Мекки и выставка Откровения | Mzar" });
			description = getPrivateTourMetadataDescription(data, bookingData, lang);
		} else {
			title = clampTitle(getMetadataText(data.meta_title) || getMetadataText(data.name)) || (mzPick(lang, { ar: "تجارب مزار السياحية", en: "Mzar Experiences", fr: "Expériences Mzar", tr: "Mzar deneyimleri", ur: "مزار کے تجربات", ms: "Pengalaman Mzar", ru: "Программы Mzar" }));
			description = getMetadataText(data.meta_description) || getMetadataText(data.short_description) || (
				mzPick(lang, { ar: "اكتشف تجربة مزار واحجز جولتك في مكة المكرمة والمدينة المنورة.", en: "Discover a Mzar experience and book your tour in Makkah and Madinah.", fr: "Découvrez une expérience Mzar et réservez votre visite à La Mecque et à Médine.", tr: "Bir Mzar deneyimini keşfedin ve Mekke ile Medine'deki turunuzu rezerve edin.", ur: "مزار کا ایک تجربہ دیکھیں اور مکہ مکرمہ و مدینہ منورہ میں اپنا دورہ بُک کریں۔", ms: "Terokai pengalaman Mzar dan tempah lawatan anda di Makkah dan Madinah.", ru: "Выберите программу Mzar и забронируйте экскурсию в Мекке и Медине." })
			);
			if (id === "87") {
				const offer = await getHaramainOffer(87, lang);
				if (offer) description = haramainDescription(offer, lang, description);
			}
		}
	}

	const asset = TRIP_SHARE_ASSETS[id];
	const canonicalUrl = getTripDetailUrl(lang, id);
	// A title approved in the growth dashboard wins over the built-in one.
	const approved = await getApprovedMeta(new URL(canonicalUrl, "https://www.mzarapp.com").pathname);
	if (approved) {
		title = approved.title;
		if (approved.description) description = approved.description;
	}
	const imageUrl = getAbsoluteShareImageUrl(asset?.image || data?.image);
	const imageAlt = asset?.alt?.[lang] || getMetadataText(data?.name) || title;
	const arabicUrl = getTripDetailUrl("ar", id);

	return {
		title,
		description,
		alternates: {
			canonical: canonicalUrl,
			languages: {
				...Object.fromEntries(MZ_LOCALES.map((l) => [l, getTripDetailUrl(l, id)])),
				"x-default": arabicUrl,
			},
		},
		openGraph: {
			title,
			description,
			url: canonicalUrl,
			siteName: mzPick(lang, { ar: "تطبيق مزار", en: "MzarApp", fr: "MzarApp", tr: "MzarApp", ur: "MzarApp", ms: "MzarApp", ru: "MzarApp" }),
			locale: mzOg(lang),
			alternateLocale: MZ_LOCALES.filter((l) => l !== lang).map((l) => mzOg(l)),
			type: "website",
			images: [{
				url: imageUrl,
				alt: imageAlt,
				width: asset?.width,
				height: asset?.height,
			}],
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: [imageUrl],
		},
	};
}

export const revalidate = 300;

// const PATH_IMPORTS = {
// 	45: () => import("@/components/data/paths/mashair").then((m) => m.default),
// 	49: () =>
// 		import("@/components/data/history/revelation").then((m) => m.default),
// 	47: () => import("@/components/data/paths/tuwa").then((m) => m.default),
// 	73: () => import("@/components/data/paths/quba").then((m) => m.default),
// 	74: () => import("@/components/data/paths/uhud").then((m) => m.default),
// 	8: () => import("@/components/data/tour/haram").then((m) => m.default),
// 	9: () => import("@/components/data/tour/madinah").then((m) => m.default),
// 	10: () => import("@/components/data/tour/bus").then((m) => m.default),
// 	11: () => import("@/components/data/tour/show").then((m) => m.default),
// 	6: () => import("@/components/data/tour/fullMakkah").then((m) => m.default),
// 	7: () => import("@/components/data/tour/fullMadinnah").then((m) => m.default),
// 	// Add more: 12: () => import("@/components/data/paths/another").then(m => m.default),
// };

// FAQ pairs whose answers are plain text (some answers in the flow copies are templates).
function staticFaq(list) {
	return (Array.isArray(list) ? list : []).filter(([q, a]) => typeof q === "string" && typeof a === "string");
}

// Same kind first, then same city, for the "you may also like" row.
async function getRelatedExperiences(lang, data) {
	try {
		const res = await fetch(`${API_BASE_URL_NEW}/landing/packages/list`, { headers: { lang }, next: { revalidate: 600 } });
		if (!res.ok) return [];
		const json = await res.json();
		const all = Array.isArray(json?.data) ? decodeDeep(json.data) : [];
		return all
			.filter((p) => p && p.id !== data.id && Number(p.is_available) === 1)
			.sort((x, y) => (y.type === data.type) - (x.type === data.type) || (y.city_id === data.city_id) - (x.city_id === data.city_id))
			.slice(0, 3);
	} catch {
		return [];
	}
}

export default async function TourPage({ params }) {
	const { id } = params;
	if (!id) return notFound();

	const lang = determineLang();
	const isAr = lang === "ar";

	if (id === "88") {
		const [{ countryCode }, bookingData, haramainOffer] = await Promise.all([
			getIsSaudiFromHeaders(headers()),
			getHaramBookingData(lang),
			getHaramainOffer(88, lang),
		]);
		const initialSchedule = getHaramSchedule(bookingData, new Date());
		const haramBaseName = getHaramMetadataTitle(bookingData, lang).split("|")[0].trim();
		const tripTitle = haramainOffer ? haramainTitle(haramainOffer, lang, haramBaseName) : getHaramMetadataTitle(bookingData, lang);
		return (
			<>
				<TripDetailJsonLd
					id="88"
					lang={lang}
					url={getTripDetailUrl(lang, id)}
					name={tripTitle}
					description={haramainOffer ? haramainDescription(haramainOffer, lang, HARAM_INTRO[lang] || HARAM_INTRO.en) : getHaramMetadataDescription(bookingData, lang, initialSchedule)}
					imageUrl={getAbsoluteShareImageUrl(TRIP_SHARE_ASSETS["88"].image)}
					bookingData={bookingData}
					schedule={initialSchedule}
					haramainOffer={haramainOffer}
				/>
				<HaramPromoSaver />
				<ExperienceTemplate
					data={(await getData(id, lang)) || { id: 88, type: 2, name: tripTitle, is_available: 1 }}
					lang={lang}
					isSaudi={(countryCode || "SA") === "SA"}
					seo={{ name: haramBaseName, faq: getFaqItems({ id: "88", lang: lang, bookingData, schedule: initialSchedule, haramainOffer }) }}
					related={await getRelatedExperiences(lang, (await getData(id, lang)) || { id: 88, type: 2 })}
					canonical={getTripDetailUrl(lang, id)}
					groupMax={haramainOffer?.shared?.max_per_booking || 20}
					booking={<HaramainBookingPanel packageId={88} lang={lang} initialOffer={haramainOffer} countryCode={countryCode || "SA"} isSaudi={(countryCode || "SA") === "SA"} tourName={haramBaseName} />}
				/>
			</>
		);
	}

	if (id === "96") {
		const [{ isSaudi, countryCode }, busData] = await Promise.all([
			getIsSaudiFromHeaders(headers()),
			getBusBookingData(lang),
		]);
		const tripTitle = mzPick(lang, { ar: "جولة معالم مكة بإرشاد سياحي صوتي بلغتك | مزار", en: "Makkah sightseeing Bus tour | Mzar", fr: "Circuit en bus touristique de La Mecque | Mzar", tr: "Mekke şehir turu otobüsü | Mzar", ur: "مکہ سیاحتی بس ٹور | مزار", ms: "Lawatan bas bersiar-siar Makkah | Mzar", ru: "Обзорный автобусный тур по Мекке | Mzar" });

		return (
			<>
				<TripDetailJsonLd
					id="96"
					lang={lang}
					url={getTripDetailUrl(lang, id)}
					name={tripTitle}
					description={getBusMetadataDescription(busData, lang)}
					imageUrl={getAbsoluteShareImageUrl(TRIP_SHARE_ASSETS["96"].image)}
					busData={busData}
				/>
				<ExperienceTemplate
					data={(await getData(id, lang)) || { id: 96, type: 3, name: tripTitle, is_available: 1 }}
					lang={lang}
					isSaudi={isSaudi}
					seo={{ name: tripTitle.split("|")[0].trim(), faq: getFaqItems({ id: "96", lang: lang }) }}
					related={await getRelatedExperiences(lang, (await getData(id, lang)) || { id: 96, type: 3 })}
					canonical={getTripDetailUrl(lang, id)}
					booking={<><BusBookingPanel lang={lang} busData={busData} isSaudi={isSaudi} countryCode={countryCode || "SA"} /><PrivateFamilyUpsell lang={lang} /></>}
				/>
			</>
		);
	}

	// Call the cached function again—it will reuse the result from generateMetadata
	const data = await getData(id, lang);
	// console.log("Trip Detail Data:", data);
	if (!data) notFound();

	if (String(id) === "45") {
		const privateBookingData = await getPrivateTourBookingData(lang);
		const tripTitle = mzPick(lang, { ar: "جولة خاصة في المشاعر المقدسة ومعرض الوحي | مزار", en: "Private Makkah Sacred Sites Tour & Revelation Exhibition | Mzar", fr: "Visite privée des lieux saints de La Mecque et exposition de la Révélation | Mzar", tr: "Özel Mekke kutsal mekânlar turu ve Vahiy Sergisi | Mzar", ur: "مکہ کے مقدس مقامات کا نجی دورہ اور نمائشِ وحی | مزار", ms: "Lawatan Persendirian Tempat Suci Makkah & Pameran Wahyu | Mzar", ru: "Частный тур по священным местам Мекки и выставка Откровения | Mzar" });
		return (
			<>
				<TripDetailJsonLd
					id="45"
					lang={lang}
					url={getTripDetailUrl(lang, id)}
					name={tripTitle}
					description={getPrivateTourMetadataDescription(data, privateBookingData, lang)}
					imageUrl={getAbsoluteShareImageUrl(TRIP_SHARE_ASSETS["45"].image)}
					tripData={data}
					bookingData={privateBookingData}
				/>
				<ExperienceTemplate
					data={data}
					lang={lang}
					isSaudi={(await getIsSaudiFromHeaders(headers())).isSaudi}
					seo={{
						name: tripTitle.split("|")[0].trim(),
						faq: getFaqItems({ id: "45", lang: lang, bookingData: privateBookingData, tripData: data }),
					}}
					related={await getRelatedExperiences(lang, data)}
					canonical={getTripDetailUrl(lang, id)}
					booking={<PrivateTourPage lang={lang} trip={data} bookingData={privateBookingData} bookingOnly />}
				/>
			</>
		);
	}

	// const loader = PATH_IMPORTS[Number(id)];
	// if (!loader) return notFound();

	// const getData = await loader(); // dynamically load the function
	// const data = getData(isAr);
	// if (!data) return notFound();

	///////////////
	// if (id == 45 || id == 49 || id == 47 ||  id == 73 || id == 74 || id == 100) {
	// 	const res = await fetch(
	// 		`${API_BASE_URL}/landing/home/packages/details?package_id=${id}`,
	// 		{
	// 			headers: { lang },
	// 			next: { revalidate: 300 },
	// 		}
	// 	);

	// 	if (!res.ok) notFound();
	// 	const pathData = await res.json();
	// 	if (!pathData) notFound();

	// 	// Merge API data into local data
	// 	data.locations = pathData.locations;
	// 	data.mapLocations = pathData.locations;
	// }

	// reuseable geo helper
  const { isSaudi } = await getIsSaudiFromHeaders(headers());

	const baseSeoContent = getTripSeoContent(id, lang);
	// Prophet's Mosque and the Grand Mosque tour with the museum: Haramain booking (server prices/rules).
	const haramainId = ["87", "122"].includes(String(id)) ? Number(id) : null;
	const haramainOffer = haramainId ? await getHaramainOffer(haramainId, lang) : null;
	const seoContent = baseSeoContent && haramainOffer ? { ...baseSeoContent, faq: [...haramainFaq(haramainOffer, lang), ...baseSeoContent.faq] } : baseSeoContent;
	const nabawiCountry = haramainId ? (await getIsSaudiFromHeaders(headers())).countryCode || "SA" : "SA";
	// Private vehicle routes: booked in the page itself (like the holy-sites route).
	const vehicleBooking = isVehicleRoute(id) ? await getRouteBookingData(id, lang) : null;

	return (
		<div className={mzDir(lang)}>
			{baseSeoContent && (
				<TripDetailJsonLd
					id={String(id)}
					lang={lang}
					url={getTripDetailUrl(lang, id)}
					name={baseSeoContent.name}
					description={getMetadataText(data.meta_description) || getMetadataText(data.short_description) || baseSeoContent.intro[0]}
					imageUrl={data.image ? getAbsoluteShareImageUrl(data.image) : undefined}
					tripData={data}
					haramainOffer={haramainOffer}
				/>
			)}
			{data.id === 88 && <HaramPromoSaver />}
			{/* Unified experience template (all experiences without a custom booking page). */}
			<ExperienceTemplate
				data={data}
				lang={lang}
				isSaudi={isSaudi}
				seo={seoContent}
				related={await getRelatedExperiences(lang, data)}
				canonical={getTripDetailUrl(lang, id)}
				booking={haramainId ? <HaramainBookingPanel packageId={haramainId} lang={lang} initialOffer={haramainOffer} countryCode={nabawiCountry} isSaudi={nabawiCountry === "SA"} tourName={baseSeoContent?.name || ""} /> : vehicleBooking ? <PathBookingPanel lang={lang} trip={data} bookingData={vehicleBooking} /> : null}
			/>
		</div>
	);
}
