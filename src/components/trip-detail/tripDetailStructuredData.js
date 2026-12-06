import { pick as mzPick } from "@/i18n/locales";
import { busTripCopy, busTripDepartures, busTripStops } from "./bus/busTripContent";
import { getBusAdultGroup, getBusTripQuote } from "./bus/busTripPricing";
import { haramTripCopy } from "./haram/haramTripContent";
import { getHaramTripFaqItems } from "./haram/haramTripFaqData";
import { getHaramOfferPrices } from "./haram/haramTripPricing";
import { getPrivateTourFaqItems } from "../private-tour/privateTourFaqData";
import { content as privateTourContent } from "../private-tour/reference-content";
import { getTripSeoContent } from "./tripSeoContent";
import { haramainFaq, haramainOffers } from "../haramain/haramainSeo";

const SITE_ORIGIN = "https://www.mzarapp.com";
const ORGANIZATION_ID = `${SITE_ORIGIN}#organization`;
const WEBSITE_ID = `${SITE_ORIGIN}#website`;

function getItinerary(id, lang) {
	if (id === "88") {
		return haramTripCopy[lang].route.map(([, name, description]) => ({ name, description }));
	}
	if (id === "96") {
		return busTripStops.map((stop) => ({ name: stop[lang] }));
	}
	return privateTourContent[lang].route.map(([name, description], index, route) => ({
		name,
		description,
		itemType: index === 0 || index === route.length - 1 ? "Place" : "TouristAttraction",
	}));
}

// Static Grand Mosque answers that do not depend on prices/schedules (meeting point, cancellation,
// inclusions, licence). Booking, price and schedule answers come from the live Haramain offer.
const HARAM_STATIC_FAQ = [1, 3, 4, 5];

export function getFaqItems({ id, lang, bookingData, schedule, tripData, haramainOffer }) {
	if (id === "88" && haramainOffer) {
		const fixed = haramTripCopy[lang].faq.filter((_, i) => HARAM_STATIC_FAQ.includes(i)).map(([q, a]) => [q, typeof a === "function" ? "" : a]).filter(([, a]) => a);
		return [...haramainFaq(haramainOffer, lang), ...fixed];
	}
	if (id === "88") return getHaramTripFaqItems({ lang, bookingData, schedule });
	if (id === "96") {
		return busTripCopy[lang].faqs
			.filter(({ answer }) => !/^(view|عرض) .*(policy|سياسة)/i.test(answer.trim()))
			.map(({ question, answer }) => [question, answer]);
	}
	const minGuests = Number(tripData?.min_people_count) || 4;
	const maxGuests = Number(tripData?.max_people_count) || 7;
	const price = Number(bookingData?.price_per_person ?? tripData?.price_with_ticket) || 0;
	return getPrivateTourFaqItems({ lang, minGuests, maxGuests, price });
}

function getOffer({ id, lang, bookingData, busData, tripData, url, haramainOffer }) {
	if (id === "88" && haramainOffer) return haramainOffers(haramainOffer, lang, url);
	let priceSAR = 0;
	let description;
	let minGuests;
	let maxGuests;

	if (id === "88") {
		priceSAR = getHaramOfferPrices({
			price: bookingData?.price,
			taxRate: bookingData?.tax,
		}).currentPrice;
		description = mzPick(lang, { ar: "السعر للشخص شامل ضريبة القيمة المضافة. الدفع أونلاين دون رسوم إضافية، أو نقدًا مع رسوم ٥ ريالات مرة واحدة على الحجز.", en: "Per-person price includes VAT. Online payment has no additional fee; cash adds SAR 5 once per booking.", fr: "Le prix par personne inclut la TVA. Le paiement en ligne est sans frais supplémentaires ; le paiement en espèces ajoute 5 SAR une fois par réservation.", tr: "Kişi başı fiyata KDV dahildir. Çevrimiçi ödemede ek ücret yoktur; nakit ödemede rezervasyon başına bir kez 5 SAR eklenir.", ur: "فی فرد قیمت میں VAT شامل ہے۔ آن لائن ادائیگی پر کوئی اضافی فیس نہیں؛ نقد ادائیگی پر فی بُکنگ ایک بار 5 ریال اضافی ہیں۔", ms: "Harga seorang termasuk VAT. Pembayaran dalam talian tiada caj tambahan; tunai menambah SAR 5 sekali setiap tempahan.", ru: "Цена за человека включает НДС. Онлайн-оплата без доплат; при оплате наличными — разовый сбор 5 SAR за бронирование." });
		minGuests = Number(bookingData?.min_people_count);
		maxGuests = Number(bookingData?.max_people_count);
	} else if (id === "96") {
		const adultGroup = getBusAdultGroup(busData?.group_age_prices || []);
		priceSAR = getBusTripQuote({
			adultUnitPrice: adultGroup?.price,
			taxRate: busData?.tax,
		}).unitGrossSAR;
		description = mzPick(lang, { ar: "السعر للبالغ شامل ضريبة القيمة المضافة. الأطفال دون ١٢ سنة مجانًا. الدفع أونلاين دون رسوم إضافية، أو نقدًا مع رسوم ٥ ريالات مرة واحدة على الحجز.", en: "Price per paying adult includes VAT. Children under 12 are free. Online payment has no additional fee; cash adds SAR 5 once per booking.", fr: "Le prix par adulte payant inclut la TVA. Gratuit pour les enfants de moins de 12 ans. Le paiement en ligne est sans frais supplémentaires ; le paiement en espèces ajoute 5 SAR une fois par réservation.", tr: "Ücretli yetişkin başı fiyata KDV dahildir. 12 yaş altı çocuklar ücretsizdir. Çevrimiçi ödemede ek ücret yoktur; nakit ödemede rezervasyon başına bir kez 5 SAR eklenir.", ur: "فی ادائیگی کرنے والے بالغ قیمت میں VAT شامل ہے۔ 12 سال سے کم عمر بچے مفت ہیں۔ آن لائن ادائیگی پر کوئی اضافی فیس نہیں؛ نقد ادائیگی پر فی بُکنگ ایک بار 5 ریال اضافی ہیں۔", ms: "Harga setiap dewasa yang membayar termasuk VAT. Kanak-kanak bawah 12 tahun percuma. Pembayaran dalam talian tiada caj tambahan; tunai menambah SAR 5 sekali setiap tempahan.", ru: "Цена за взрослого включает НДС. Дети до 12 лет — бесплатно. Онлайн-оплата без доплат; при оплате наличными — разовый сбор 5 SAR за бронирование." });
	} else {
		priceSAR = Number(bookingData?.price_per_person ?? tripData?.price_with_ticket) || 0;
		minGuests = Number(tripData?.min_people_count) || 4;
		maxGuests = Number(tripData?.max_people_count) || 7;
		description = lang === "ar"
			? `السعر للفرد شامل الضريبة وتذكرة معرض الوحي. الحد الأدنى للحجز ${new Intl.NumberFormat("ar-SA").format(minGuests)} أشخاص، والدفع النقدي يضيف ٥ ريالات مرة واحدة على الحجز.`
			: `Price per guest includes VAT and a Revelation Exhibition ticket. Minimum ${minGuests} guests; cash adds SAR 5 once per booking.`;
	}

	if (!Number.isFinite(priceSAR) || priceSAR <= 0) return undefined;

	const offer = {
		"@type": "Offer",
		url: `${url}#booking`,
		price: Number(priceSAR.toFixed(2)),
		priceCurrency: "SAR",
		description,
		seller: { "@id": ORGANIZATION_ID },
		priceSpecification: {
			"@type": "UnitPriceSpecification",
			price: Number(priceSAR.toFixed(2)),
			priceCurrency: "SAR",
			unitText: mzPick(lang, { ar: "شخص", en: "person", fr: "personne", tr: "kişi", ur: "فرد", ms: "orang", ru: "чел." }),
			valueAddedTaxIncluded: true,
		},
	};

	if (Number.isFinite(minGuests) && minGuests > 0) {
		offer.eligibleQuantity = {
			"@type": "QuantitativeValue",
			minValue: minGuests,
			...(Number.isFinite(maxGuests) && maxGuests >= minGuests ? { maxValue: maxGuests } : {}),
			unitText: mzPick(lang, { ar: "شخص", en: "people", fr: "personnes", tr: "kişi", ur: "افراد", ms: "orang", ru: "чел." }),
		};
	}

	return offer;
}

function getBreadcrumbList({ id, lang, url }) {
	if (id === "45") return undefined;
	const labels = id === "88"
		? haramTripCopy[lang].breadcrumb
		: busTripCopy[lang].breadcrumb;
	const urls = [
		`${SITE_ORIGIN}/${lang}/`,
		`${SITE_ORIGIN}/${lang}/all-trips`,
		url,
	];

	return {
		"@type": "BreadcrumbList",
		"@id": `${url}#breadcrumb`,
		itemListElement: labels.map((name, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name,
			item: urls[index],
		})),
	};
}

function buildGenericTripStructuredData({ id, lang, url, description, imageUrl, content, haramainOffer }) {
	const offers = haramainOffer ? haramainOffers(haramainOffer, lang, url) : undefined;
	const faq = haramainOffer ? [...haramainFaq(haramainOffer, lang), ...content.faq] : content.faq;
	const tourId = `${url}#tour`;
	const webPageId = `${url}#webpage`;
	const home = mzPick(lang, { ar: "الرئيسية", en: "Home", fr: "Accueil", tr: "Ana sayfa", ur: "ہوم", ms: "Utama", ru: "Главная" });
	const trips = mzPick(lang, { ar: "التجارب", en: "Experiences", fr: "Expériences", tr: "Deneyimler", ur: "تجربات", ms: "Pengalaman", ru: "Программы" });
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "WebPage",
				"@id": webPageId,
				url,
				name: content.name,
				description,
				inLanguage: lang,
				isPartOf: { "@id": WEBSITE_ID },
				about: { "@id": tourId },
				...(imageUrl ? { primaryImageOfPage: { "@type": "ImageObject", url: imageUrl } } : {}),
			},
			{
				"@type": "TouristTrip",
				"@id": tourId,
				url,
				name: content.name,
				description: description || content.intro[0],
				inLanguage: lang,
				...(imageUrl ? { image: imageUrl } : {}),
				provider: { "@id": ORGANIZATION_ID },
				mainEntityOfPage: { "@id": webPageId },
				...(offers ? { offers } : {}),
				itinerary: {
					"@type": "ItemList",
					itemListElement: content.stops.map((stopName, index) => ({
						"@type": "ListItem",
						position: index + 1,
						name: stopName,
						item: { "@type": "TouristAttraction", name: stopName },
					})),
				},
			},
			{
				"@type": "FAQPage",
				"@id": `${url}#faq`,
				url: `${url}#faq`,
				inLanguage: lang,
				mainEntity: faq.map(([question, answer]) => ({
					"@type": "Question",
					name: question,
					acceptedAnswer: { "@type": "Answer", text: answer },
				})),
			},
			{
				"@type": "BreadcrumbList",
				"@id": `${url}#breadcrumb`,
				itemListElement: [
					[home, `${SITE_ORIGIN}/${lang}/`],
					[trips, `${SITE_ORIGIN}/${lang}/all-trips`],
					[content.name, url],
				].map(([name, item], index) => ({ "@type": "ListItem", position: index + 1, name, item })),
			},
		],
	};
}

export function buildTripDetailStructuredData(props) {
	const generic = !["45", "88", "96"].includes(String(props.id)) && getTripSeoContent(props.id, props.lang);
	if (generic) return buildGenericTripStructuredData({ ...props, content: generic });
	return buildSpecialTripStructuredData(props);
}

function buildSpecialTripStructuredData({
	id,
	lang,
	url,
	name,
	description,
	imageUrl,
	tripData,
	bookingData,
	busData,
	schedule,
	haramainOffer,
}) {
	const itinerary = getItinerary(id, lang);
	const tourId = `${url}#tour`;
	const webPageId = `${url}#webpage`;
	const faqItems = getFaqItems({ id, lang, bookingData, schedule, tripData, haramainOffer });
	const offer = getOffer({ id, lang, bookingData, busData, tripData, url, haramainOffer });
	const graph = [
		{
			"@type": "WebPage",
			"@id": webPageId,
			url,
			name,
			description,
			inLanguage: lang,
			isPartOf: { "@id": WEBSITE_ID },
			about: { "@id": tourId },
			primaryImageOfPage: { "@type": "ImageObject", url: imageUrl },
		},
		{
			"@type": "TouristTrip",
			"@id": tourId,
			url,
			name: id === "88"
				? (mzPick(lang, { ar: "جولة معالم المسجد الحرام", en: "Grand Mosque Guided Tour", fr: "Visite guidée de la Grande Mosquée", tr: "Mescid-i Haram rehberli turu", ur: "مسجد الحرام کا گائیڈڈ دورہ", ms: "Lawatan Berpandu Masjidil Haram", ru: "Экскурсия с гидом по Заповедной мечети" }))
				: id === "96"
					? (mzPick(lang, { ar: "جولة معالم مكة", en: "Makkah sightseeing Bus tour", fr: "Circuit en bus touristique de La Mecque", tr: "Mekke şehir turu otobüsü", ur: "مکہ سیاحتی بس ٹور", ms: "Lawatan bas bersiar-siar Makkah", ru: "Обзорный автобусный тур по Мекке" }))
					: (mzPick(lang, { ar: "جولة خاصة في المشاعر المقدسة ومعرض الوحي", en: "Private Makkah Sacred Sites Tour & Revelation Exhibition", fr: "Visite privée des lieux saints de La Mecque et exposition de la Révélation", tr: "Özel Mekke kutsal mekânlar turu ve Vahiy Sergisi", ur: "مکہ کے مقدس مقامات کا نجی دورہ اور نمائشِ وحی", ms: "Lawatan Persendirian Tempat Suci Makkah & Pameran Wahyu", ru: "Частный тур по священным местам Мекки и выставка Откровения" })),
			description,
			inLanguage: lang,
			image: imageUrl,
			provider: { "@id": ORGANIZATION_ID },
			mainEntityOfPage: { "@id": webPageId },
			touristType: id === "88"
				? (mzPick(lang, { ar: "زوار المسجد الحرام", en: "Visitors to Al-Masjid Al-Haram", fr: "Visiteurs de la Grande Mosquée", tr: "Mescid-i Haram ziyaretçileri", ur: "مسجد الحرام کے زائرین", ms: "Pengunjung Masjidil Haram", ru: "Гости Заповедной мечети" }))
				: id === "96"
					? (mzPick(lang, { ar: "السياحة الثقافية", en: "Cultural tourism", fr: "Tourisme culturel", tr: "Kültür turizmi", ur: "ثقافتی سیاحت", ms: "Pelancongan budaya", ru: "Культурный туризм" }))
					: (mzPick(lang, { ar: "مجموعات خاصة من ٤ أشخاص فأكثر", en: "Private groups of four or more", fr: "Groupes privés de quatre personnes ou plus", tr: "Dört veya daha fazla kişilik özel gruplar", ur: "چار یا زیادہ افراد کے نجی گروپس", ms: "Kumpulan persendirian empat orang atau lebih", ru: "Частные группы от четырёх человек" })),
			tripOrigin: id === "96"
				? busTripDepartures.map((departure) => ({
						"@type": "Place",
						name: departure.meetingPoint[lang],
						url: departure.mapUrl,
					}))
				: {
						"@type": "Place",
						name: id === "88"
							? (mzPick(lang, { ar: "باب رقم 114 بجوار توسعة الملك عبدالله، المسجد الحرام", en: "Gate 114, next to the King Abdullah expansion, Al-Masjid Al-Haram", fr: "Porte 114, à côté de l'extension du Roi Abdallah, Grande Mosquée", tr: "114 No'lu Kapı, Kral Abdullah genişletmesinin yanı, Mescid-i Haram", ur: "گیٹ نمبر 114، شاہ عبداللہ توسیع کے ساتھ، مسجد الحرام", ms: "Pintu 114, bersebelahan perluasan Raja Abdullah, Masjidil Haram", ru: "Ворота № 114 рядом с расширением короля Абдуллы, Заповедная мечеть" }))
							: (mzPick(lang, { ar: "مقر الإقامة المتفق عليه في مكة", en: "Agreed accommodation in Makkah", fr: "Hébergement convenu à La Mecque", tr: "Mekke'de kararlaştırılan konaklama", ur: "مکہ میں طے شدہ رہائش گاہ", ms: "Penginapan yang dipersetujui di Makkah", ru: "Согласованное место проживания в Мекке" })),
					},
			itinerary: {
				"@type": "ItemList",
				itemListElement: itinerary.map(({ name: stopName, description: stopDescription, itemType }, index) => ({
					"@type": "ListItem",
					position: index + 1,
					name: stopName,
					...(stopDescription ? { description: stopDescription } : {}),
					item: { "@type": itemType || "TouristAttraction", name: stopName },
				})),
			},
			...(offer ? { offers: offer } : {}),
		},
		{
			"@type": "FAQPage",
			"@id": `${url}#faq`,
			url: `${url}#faq`,
			inLanguage: lang,
			mainEntity: faqItems.map(([question, answer]) => ({
				"@type": "Question",
				name: question,
				acceptedAnswer: { "@type": "Answer", text: answer },
			})),
		},
	];

	const breadcrumb = getBreadcrumbList({ id, lang, url });
	if (breadcrumb) graph.push(breadcrumb);

	return { "@context": "https://schema.org", "@graph": graph };
}

export function serializeTripDetailStructuredData(value) {
	return JSON.stringify(value).replace(/</g, "\\u003c");
}
