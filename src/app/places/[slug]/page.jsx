import { notFound, redirect } from "next/navigation";
import { clampTitle } from "@/lib/text";
import { getApprovedMeta } from "@/lib/pageMeta";
import EditorialArticle from "@/components/editorial/EditorialArticle";
import PlaceExtras from "@/components/places/PlaceExtras";
import { categoryLabel, g } from "@/lib/placesGuideI18n";
import { BLOG_URL } from "@/lib/apiConfig";
import { CITY_NAMES, PLACE_LOCALES, RTL_LOCALES, paragraphs, placeExperienceIds, placePath, sentenceDescription, t } from "@/lib/places";
import { getArticlesAbout, getPackages, getPlace, getPlaces, isUntranslated, placeLang, placeLanguages } from "@/components/places/data";

// Landmark pages use the same editorial template as the articles (typography, layout,
// contents, reading tools, share, related experiences), with the landmark's content from the app.

export const revalidate = 1800;
const SITE = "https://www.mzarapp.com";

// The whole site now exists in every guide language.
function siteLang(lang) {
	return lang;
}

function esc(s) {
	return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function plainDescription(place, lang) {
	const d = sentenceDescription(place?.short_description, place?.description);
	if (d) return d;
	const city = CITY_NAMES[place?.city_id]?.[lang] || "";
	return t("descFallback", lang || "ar", { name: place?.name || "", city });
}

/** Search title that says what the page offers (its story, and how to visit when it has that), within 70 characters. */
function placeTitle(place, lang) {
	const brand = lang === "ar" || lang === "ur" ? "مزار" : "Mzar";
	const city = CITY_NAMES[place.city_id]?.[lang] || "";
	const hasVisit = Boolean(place.best_time_visit || (place.open_at && place.close_at) || place.stay_duration || place.lat || place.google_map);
	const sep = lang === "ar" || lang === "ur" ? "، " : ", ";
	const options = [
		hasVisit ? t("titleFull", lang, { name: `${place.name}${city ? `${sep}${city}` : ""}` }) : null,
		hasVisit ? t("titleFull", lang, { name: place.name }) : null,
		t("titleStory", lang, { name: place.name }),
		`${place.name}${city ? ` – ${city}` : ""}`,
	].filter(Boolean);
	for (const o of options) if (`${o} | ${brand}`.length <= 70) return `${o} | ${brand}`;
	return `${clampTitle(place.name, 70 - brand.length - 3)} | ${brand}`;
}

/** The landmark as article HTML: story, visiting information, gallery, guidance note. */
function placeHtml(place, lang) {
	const out = [];
	const story = paragraphs(place.description);
	if (story.length) {
		out.push(`<h2>${esc(t("story", lang))}</h2>`);
		story.forEach((p) => out.push(`<p>${esc(p)}</p>`));
	}
	const facts = [];
	if (place.best_time_visit) facts.push(`<li><strong>${esc(t("bestTime", lang))}:</strong> ${esc(place.best_time_visit)}</li>`);
	if (place.open_at && place.close_at)
		facts.push(`<li><strong>${esc(t("hours", lang))}:</strong> ${esc(String(place.open_at).slice(0, 5))}–${esc(String(place.close_at).slice(0, 5))}</li>`);
	if (place.stay_duration) facts.push(`<li><strong>${esc(t("stay", lang))}:</strong> ${esc(place.stay_duration)}</li>`);
	if (place.has_ticket) facts.push(`<li>${esc(t("ticket", lang))}</li>`);
	if (place.need_permission) facts.push(`<li>${esc(t("permit", lang))}</li>`);
	const mapUrl =
		place.lat && place.lng ? `https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}` : place.google_map || "";
	if (mapUrl) facts.push(`<li><a href="${esc(mapUrl)}" target="_blank" rel="noopener noreferrer">${esc(t("map", lang))}</a></li>`);
	if (facts.length) {
		out.push(`<h2>${esc(t("visiting", lang))}</h2>`);
		out.push(`<div data-kind="key-facts"><ul>${facts.join("")}</ul></div>`);
	}
	const gallery = (place.images || []).slice(1, 7);
	if (gallery.length >= 2) {
		out.push(
			`<figure data-kind="gallery">${gallery.map((src, i) => `<img src="${esc(src)}" alt="${esc(`${place.name} ${i + 2}`)}">`).join("")}</figure>`,
		);
	}
	if (story.length) out.push(`<aside data-kind="note"><p>${esc(t("guidance", lang))}</p></aside>`);
	return out.join("\n");
}

export async function generateMetadata({ params }) {
	const lang = placeLang();
	const place = await getPlace(params.slug, lang);
	if (!place) return {};
	// Not translated yet: the page itself forwards to /en (a streamed, client-side redirect
	// because of the root loading state), so keep this URL out of the index meanwhile.
	if (isUntranslated(place, lang)) {
		return { robots: { index: false, follow: true }, alternates: { canonical: `${SITE}${placePath(place.slug, "en")}` } };
	}
	// A title approved in the growth dashboard wins over the built-in one.
	const approved = await getApprovedMeta(placePath(place.slug, lang));
	const title = approved?.title || placeTitle(place, lang);
	const description = approved?.description || plainDescription(place, lang);
	const languages = Object.fromEntries(
		(await placeLanguages(place)).map((l) => [l, `${SITE}${placePath(place.slug, l)}`]),
	);
	if (languages.ar) languages["x-default"] = languages.ar;
	const canonical = `${SITE}${placePath(place.slug, lang)}`;
	return {
		title,
		description,
		alternates: { canonical, languages },
		openGraph: { title, description, url: canonical, type: "article", images: place.images?.[0] ? [{ url: place.images[0] }] : [] },
	};
}

// Questions answered only from the landmark's own data (location, timing, the routes that visit it).
function placeFaq(place, lang, city, trips) {
	const name = place.name;
	const out = [];
	if (city) out.push({ q: t("qWhere", lang, { name }), a: t("aWhere", lang, { name, city }) });
	if (place.best_time_visit) out.push({ q: t("qBest", lang, { name }), a: String(place.best_time_visit) });
	if (place.stay_duration) out.push({ q: t("qStay", lang, { name }), a: String(place.stay_duration) });
	if (trips.length) out.push({ q: t("qTour", lang, { name }), a: t("aTour", lang, { trips: trips.map((x) => x.name).join(lang === "ar" || lang === "ur" ? "، " : ", ") }) });
	return out;
}

// schema.org type that matches the landmark (TouristAttraction plus a more specific type when clear).
function schemaTypes(categories = []) {
	const c = categories[0];
	const specific = { mosque: "Mosque", museum: "Museum", cemetery: "Cemetery", mountain: "Mountain", palace: "LandmarksOrHistoricalBuildings", historic_site: "LandmarksOrHistoricalBuildings", district: "LandmarksOrHistoricalBuildings", well: "LandmarksOrHistoricalBuildings", haram: "PlaceOfWorship", nature: "Place" }[c];
	return specific ? ["TouristAttraction", specific] : "TouristAttraction";
}

export default async function PlacePage({ params }) {
	const lang = placeLang();
	const [place, places] = await Promise.all([getPlace(params.slug, lang), getPlaces(lang)]);
	if (!place) notFound();
	// Not translated into this language yet: send readers to the English page.
	if (isUntranslated(place, lang)) redirect(placePath(place.slug, "en"));

	const sl = siteLang(lang);
	const city = CITY_NAMES[place.city_id]?.[lang] || "";
	const [packages, articles] = await Promise.all([getPackages(sl), getArticlesAbout(place.name, lang)]);
	const byId = new Map(packages.map((p) => [Number(p.id), p]));
	const routes = (place.experiences || []).map((e) => byId.get(Number(e.id))).filter(Boolean);
	// No route visits it: tours inside the Holy Mosque for a landmark in it, else the city's experiences.
	const fallback = routes.length ? { mode: "routes", ids: [] } : placeExperienceIds(place);
	const trips = routes.length ? routes : fallback.ids.map((id) => byId.get(id)).filter(Boolean);
	const tripsMode = routes.length ? "routes" : trips.length ? fallback.mode : "none";
	// Nearby landmarks by straight-line distance (shown as such), same city.
	const km = (a, b) => {
		const R = 6371, d = (x) => (x * Math.PI) / 180;
		const h = Math.sin(d(b.lat - a.lat) / 2) ** 2 + Math.cos(d(a.lat)) * Math.cos(d(b.lat)) * Math.sin(d(b.lng - a.lng) / 2) ** 2;
		return 2 * R * Math.asin(Math.sqrt(h));
	};
	const nearby = (Array.isArray(places) ? places : [])
		.filter((p) => p.city_id === place.city_id && p.slug && p.slug !== place.slug && p.image)
		.map((p) => ({ p, d: place.lat && place.lng && p.lat && p.lng ? km(place, p) : null }))
		.sort((a, b) => (a.d ?? 1e9) - (b.d ?? 1e9))
		.slice(0, 6)
		.map(({ p, d }) => ({
			href: placePath(p.slug, lang),
			title: p.name,
			image: p.image,
			meta: [p.categories?.[0] ? categoryLabel(p.categories[0], lang) : city, d !== null ? `≈ ${d < 10 ? d.toFixed(1) : Math.round(d)} km` : ""].filter(Boolean).join(" · "),
		}));
	const html = placeHtml(place, lang);
	const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
	const canonical = `${SITE}${placePath(place.slug, lang)}`;

	// The template's "blog" shape.
	const blog = {
		slug: place.slug,
		title: place.name,
		h1: place.name,
		subtitle: place.short_description || "",
		category: [city, place.categories?.[0] ? categoryLabel(place.categories[0], lang) : ""].filter(Boolean).join(" · "),
		readTime: Math.max(1, Math.round(words / 200)),
		featuredImage: place.images?.[0] || null,
		caption: city ? `${place.name} — ${city}` : place.name,
		bodyHtml: html,
		faq: placeFaq(place, lang, city, routes),
		faqTitle: t("faqTitle", lang),
	};

	const relatedSections = [
		...(articles.length
			? [{
					title: t("articles", lang),
					items: articles.map((a) => ({
						href: `/${lang}/blog/${encodeURIComponent(a.slug)}`,
						title: a.title,
						image: a.featuredImage ? (String(a.featuredImage).startsWith("http") ? a.featuredImage : `${BLOG_URL}${a.featuredImage}`) : null,
					})),
				}]
			: []),
		...(nearby.length ? [{ title: `${t("nearby", lang)} ${city}`, items: nearby }] : []),
	];

	const jsonLd = [
		...(blog.faq.length
			? [{
					"@context": "https://schema.org",
					"@type": "FAQPage",
					inLanguage: lang,
					mainEntity: blog.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
				}]
			: []),
		{
			"@context": "https://schema.org",
			"@type": schemaTypes(place.categories),
			"@id": `${SITE}/places/${place.slug}#place`,
			name: place.name,
			description: plainDescription(place, lang),
			url: canonical,
			inLanguage: lang,
			...(place.images?.length ? { image: place.images.slice(0, 4) } : {}),
			...(place.lat && place.lng ? { geo: { "@type": "GeoCoordinates", latitude: place.lat, longitude: place.lng } } : {}),
			...(city ? { containedInPlace: { "@type": "City", name: city } } : {}),
			...(place.categories?.length ? { keywords: place.categories.map((c) => categoryLabel(c, lang)).join(", ") } : {}),
			isAccessibleForFree: place.has_ticket ? false : undefined,
		},
		{
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [
				{ "@type": "ListItem", position: 1, name: t("home", lang), item: `${SITE}/${sl}` },
				{ "@type": "ListItem", position: 2, name: g("guideShort", lang), item: `${SITE}/${lang}/places` },
				{ "@type": "ListItem", position: 3, name: place.name, item: canonical },
			],
		},
	];

	return (
		<>
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
			<EditorialArticle
				lang={lang}
				blog={blog}
				slug={place.slug}
				BLOG_URL={BLOG_URL}
				canonical={canonical}
				trips={trips}
				tripsInBody
				contentKind="landmark"
				afterBody={<PlaceExtras trips={trips} mode={tripsMode} cityId={place.city_id} slug={place.slug} lang={lang} siteLang={sl} hasAudio={!!place.has_audio} />}
				dir={RTL_LOCALES.includes(lang) ? "rtl" : "ltr"}
				homeHref={`/${sl}`}
				crumbParent={{ href: `/${lang}/places`, label: g("guideShort", lang), home: t("home", lang) }}
				relatedSections={relatedSections}
				countView={false}
			/>
		</>
	);
}
