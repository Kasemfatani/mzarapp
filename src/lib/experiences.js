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
