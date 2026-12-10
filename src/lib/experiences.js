// Readable URLs for Mzar experiences: /{lang}/experiences/{slug}.
// The old /{lang}/trip-detail/{id} URLs redirect here permanently (see middleware).
// An experience that is not listed keeps its /trip-detail/{id} URL until a slug is added.
//
// city: 1 = Makkah, 2 = Madinah (as in the packages API).

export const EXPERIENCES = [
	{ id: 96, slug: "makkah-sightseeing-bus-tour", city: 1 },
	{ id: 88, slug: "grand-mosque-guided-tour", city: 1 },
	{ id: 122, slug: "grand-mosque-tour-and-museum", city: 1 },
	{ id: 45, slug: "makkah-sacred-sites-private-tour", city: 1 },
	{ id: 49, slug: "beginning-of-revelation-jabal-al-nour", city: 1 },
	{ id: 47, slug: "wadi-dhi-tuwa-landmarks", city: 1 },
	{ id: 107, slug: "makkah-evening-route", city: 1 },
	{ id: 116, slug: "al-abidiyah-path", city: 1 },
	{ id: 87, slug: "prophets-mosque-guided-tour", city: 2 },
	{ id: 73, slug: "first-migration-paths-madinah", city: 2 },
	{ id: 74, slug: "uhud-battle-sites-tour", city: 2 },
];

const BY_ID = new Map(EXPERIENCES.map((e) => [String(e.id), e]));
const BY_SLUG = new Map(EXPERIENCES.map((e) => [e.slug, e]));

export function experienceSlug(id) {
	return BY_ID.get(String(id))?.slug || null;
}

export function experienceIdFromSlug(slug) {
	return BY_SLUG.get(String(slug || "").toLowerCase())?.id ?? null;
}

/** Path for an experience, with or without a language prefix. */
export function experiencePath(id, lang) {
	const slug = experienceSlug(id);
	const path = slug ? `/experiences/${slug}` : `/trip-detail/${id}`;
	return lang ? `/${lang}${path}` : path;
}

export const SITE_ORIGIN = "https://www.mzarapp.com";

export function experienceUrl(id, lang) {
	return `${SITE_ORIGIN}${experiencePath(id, lang)}`;
}

/**
 * The packages API returns a placeholder rating (4.6 from 56) when an experience has no
 * customer ratings yet. Show and mark up only real ratings.
 */
export function realRating(rating, count) {
	const r = Number(rating);
	const c = Number(count);
	if (!Number.isFinite(r) || !Number.isFinite(c) || c <= 0 || r <= 0) return null;
	if (r === 4.6 && c === 56) return null;
	return { rating: r, count: c };
}

/**
 * Card text for experiences whose short description is still empty in the dashboard.
 * Used only as a fallback: a description entered in the dashboard always wins.
 */
const CARD_TEXT = {
	122: {
		ar: "تجربة إثرائية داخل المسجد الحرام مع مرشد مرخّص، تشمل زيارة المتاحف الإثرائية المرافقة للجولة. السعر للشخص، والحد الأدنى للحجز 12 شخصًا.",
		en: "An enriching tour inside the Grand Mosque with a licensed guide, including the enrichment museums visited on the tour. Priced per person; minimum booking of 12 people.",
		fr: "Une visite enrichissante de la Grande Mosquée avec un guide agréé, incluant les musées de l'expérience. Prix par personne ; réservation minimale de 12 personnes.",
		tr: "Lisanslı bir rehberle Mescid-i Haram içinde zenginleştirici bir tur; turdaki müze ziyaretleri dahildir. Fiyat kişi başıdır; en az 12 kişilik rezervasyon.",
		ur: "لائسنس یافتہ گائیڈ کے ساتھ مسجد الحرام کے اندر معلوماتی دورہ، جس میں دورے کے عجائب گھروں کی زیارت شامل ہے۔ قیمت فی فرد؛ کم از کم 12 افراد کی بکنگ۔",
		ms: "Lawatan pengayaan di dalam Masjidil Haram bersama pemandu berlesen, termasuk lawatan ke muzium dalam program. Harga seorang; tempahan minimum 12 orang.",
		ru: "Познавательная экскурсия по Заповедной мечети с лицензированным гидом, включая музеи программы. Цена за человека; минимальное бронирование — 12 человек.",
	},
};

/** The card description: the API text, or the fallback above when the API text is empty. */
export function cardDescription(trip, lang) {
	const own = String(trip?.short_description || "").trim();
	if (own) return own;
	const t = CARD_TEXT[Number(trip?.id)];
	return t ? t[lang] || t.en : "";
}

/**
 * Display order: Makkah first (Grand Mosque tour, holy sites, bus, then the other routes, the
 * museum tour further down), then Madinah (Uhud, the first-Hijrah trails, then the Prophet's
 * Mosque). Experiences not listed keep the API order after these.
 */
export const DISPLAY_ORDER = {
	1: [88, 45, 96, 107, 116, 49, 47, 122],
	2: [74, 73, 87],
};

export function sortExperiences(list) {
	if (!Array.isArray(list)) return list;
	const order = [...DISPLAY_ORDER[1], ...DISPLAY_ORDER[2]];
	const rank = (t) => {
		const i = order.indexOf(Number(t?.id));
		return i === -1 ? order.length : i;
	};
	return list
		.map((t, i) => ({ t, i }))
		.sort((a, b) => rank(a.t) - rank(b.t) || a.i - b.i)
		.map(({ t }) => t);
}

/** Readable city pages of the experiences list. */
export const EXPERIENCE_CITIES = [
	{ id: 1, slug: "makkah" },
	{ id: 2, slug: "madinah" },
];

export function cityPath(cityId, lang) {
	const c = EXPERIENCE_CITIES.find((x) => x.id === Number(cityId));
	const path = c ? `/all-trips/${c.slug}` : "/all-trips";
	return lang ? `/${lang}${path}` : path;
}

/**
 * Private routes priced per vehicle (a car for up to 4 people is the starting price).
 * They are booked in the experience page; prices show per person for 4 people.
 */
export const VEHICLE_ROUTES = [47, 49, 107, 116, 73, 74];

export function isVehicleRoute(id) {
	return VEHICLE_ROUTES.includes(Number(id));
}

/**
 * The starting price to show per person, as a whole number (VAT included):
 * vehicle routes = the starting vehicle price ÷ 4, rounded up (349 → 88).
 * Other experiences already have a per-person price.
 */
export function perPersonPrice(trip) {
	// The API gives it (price_per_person); the rule below is the same, for older responses.
	const api = Number(trip?.price_per_person);
	if (api > 0) return Math.ceil(api);
	const start = Number(trip?.start_price ?? trip?.startPrice) || 0;
	if (start <= 0) return 0;
	if (isVehicleRoute(trip?.id)) return Math.ceil(start / 4);
	return start;
}

/** Where a card's "book" button goes: the experience page's own booking box when there is one. */
export function bookingLink(trip, lang) {
	const id = Number(trip?.id);
	if (experienceSlug(id)) return `${experiencePath(id, lang)}#booking`;
	if (Number(trip?.type) === 3) return `${lang ? `/${lang}` : ""}/book-tour/${id}`;
	return `${lang ? `/${lang}` : ""}/book-path/${id}`;
}
