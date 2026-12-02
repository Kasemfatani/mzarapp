import { dirOf as mzDir } from "@/i18n/locales";
import { getServerLocale } from "@/lib/localeServer";
import Image from "next/image";
import { PLACE_LOCALES, RTL_LOCALES, LOCALE_NAMES, placePath, t } from "@/lib/places";
import { CITY_INFO, cityName, g, listJoin } from "@/lib/placesGuideI18n";
import { experiencePath } from "@/lib/experiences";
import { getPlaces, getPackages, placeLang } from "@/components/places/data";
import GuideExplorer from "@/components/places/guide/GuideExplorer";
import LandmarkCard from "@/components/places/guide/LandmarkCard";
import s from "@/components/places/guide/guide.module.css";

export const revalidate = 1800;
const SITE = "https://www.mzarapp.com";
const FILTER_KEYS = ["q", "city", "cat", "exp", "audio", "sort"];
const MAX_FEATURED = 8;

export async function generateMetadata({ searchParams }) {
	const lang = placeLang();
	const brand = lang === "ar" || lang === "ur" ? "مزار" : "Mzar";
	const title = `${g("guideTitle", lang)} | ${brand}`;
	const description = `${g("tagline", lang)}. ${g("heroText", lang)}`;
	const languages = Object.fromEntries(PLACE_LOCALES.map((l) => [l, `${SITE}/${l}/places`]));
	languages["x-default"] = `${SITE}/ar/places`;
	// Filtered/searched views are the same page: never indexed, canonical to the guide.
	const filtered = FILTER_KEYS.some((k) => searchParams?.[k]);
	return {
		title,
		description,
		alternates: { canonical: `${SITE}/${lang}/places`, languages },
		robots: filtered ? { index: false, follow: true } : undefined,
		openGraph: { title, description, url: `${SITE}/${lang}/places`, type: "website", locale: lang },
	};
}

function pickFeatured(places) {
	const chosen = places.filter((p) => p.is_featured).sort((a, b) => (a.featured_order ?? 999) - (b.featured_order ?? 999));
	if (chosen.length) return chosen.slice(0, MAX_FEATURED);
	// Until must-see landmarks are chosen in the dashboard: those included in the most Mzar experiences.
	return [...places]
		.filter((p) => p.image && p.experience_ids?.length)
		.sort((a, b) => b.experience_ids.length - a.experience_ids.length || (a.route_rank ?? 999) - (b.route_rank ?? 999))
		.slice(0, MAX_FEATURED);
}

export default async function PlacesGuidePage({ searchParams }) {
	const __loc = getServerLocale();
	const lang = placeLang();
	const rtl = RTL_LOCALES.includes(lang);
	const sl = lang; // the site exists in every guide language
	const all = ((await getPlaces(lang)) || []).filter((p) => p && p.slug && p.name);
	const packages = await getPackages(sl);

	const initial = {
		q: String(searchParams?.q || "").slice(0, 80),
		city: /^\d+$/.test(String(searchParams?.city || "")) ? String(searchParams.city) : "",
		cat: /^[a-z_]+$/.test(String(searchParams?.cat || "")) ? String(searchParams.cat) : "",
		exp: searchParams?.exp === "1",
		audio: searchParams?.audio === "1",
		sort: searchParams?.sort === "az" ? "az" : "route",
	};

	// Cities in the order of the guide (Makkah, Madinah, then any other city with landmarks).
	const cityIds = [...new Set(all.map((p) => p.city_id))].sort((a, b) => (CITY_INFO[a] ? 0 : 1) - (CITY_INFO[b] ? 0 : 1) || a - b);
	const cities = cityIds.map((id) => {
		const items = all.filter((p) => p.city_id === id);
		return { id, count: items.length, image: items.find((p) => p.image)?.image };
	});
	const categoriesUsed = new Set(all.flatMap((p) => p.categories || []));
	const audioCount = all.filter((p) => p.has_audio).length;
	const featured = pickFeatured(all);
	const hero = all.find((p) => (p.categories || []).includes("haram") && p.image)?.image || featured[0]?.image || all.find((p) => p.image)?.image;

	// Experiences that visit guide landmarks, most landmarks first.
	const stops = new Map();
	all.forEach((p) => (p.experience_ids || []).forEach((id) => stops.set(id, (stops.get(id) || 0) + 1)));
	const experiences = packages
		.filter((pk) => stops.has(pk.id) && Number(pk.is_available ?? 1) === 1)
		.sort((a, b) => stops.get(b.id) - stops.get(a.id))
		.slice(0, 6);

	// FAQ from the guide's own data.
	const cityList = listJoin(cityIds.map((id) => cityName(id, lang)), lang);
	const topIn = (cityId, cat) =>
		all
			.filter((p) => p.city_id === cityId && (!cat || (p.categories || []).includes(cat)))
			.slice(0, 6)
			.map((p) => p.name);
	const inExpCount = all.filter((p) => p.experience_ids?.length).length;
	const faq = [
		[g("q1", lang), g("a1", lang, { cities: cityList, n: all.length })],
		topIn(1).length ? [g("q2", lang), g("aList", lang, { list: listJoin(topIn(1), lang) })] : null,
		topIn(2, "sira").length ? [g("q3", lang), g("aList", lang, { list: listJoin(topIn(2, "sira"), lang) })] : null,
		audioCount ? [g("q4", lang), g("a4", lang, { n: audioCount })] : null,
		experiences.length ? [g("q5", lang), g("a5", lang, { n: inExpCount, list: listJoin(experiences.slice(0, 3).map((e) => e.name), lang) })] : null,
		[g("q6", lang), g("a6", lang, { list: listJoin(PLACE_LOCALES.map((l) => LOCALE_NAMES[l]), lang) })],
	].filter(Boolean);

	const url = `${SITE}/${lang}/places`;
	const jsonLd = [
		{
			"@context": "https://schema.org",
			"@type": "CollectionPage",
			"@id": `${url}#page`,
			name: g("guideTitle", lang),
			description: g("heroText", lang),
			url,
			inLanguage: lang,
			isPartOf: { "@type": "WebSite", name: "Mzar", url: SITE },
			publisher: { "@type": "Organization", name: "Mzar", url: SITE },
			mainEntity: {
				"@type": "ItemList",
				numberOfItems: all.length,
				itemListElement: all.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}${placePath(p.slug, lang)}`, name: p.name })),
			},
		},
		{
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [
				{ "@type": "ListItem", position: 1, name: t("home", lang), item: `${SITE}/${sl}` },
				{ "@type": "ListItem", position: 2, name: g("guideShort", lang), item: url },
			],
		},
		{
			"@context": "https://schema.org",
			"@type": "FAQPage",
			inLanguage: lang,
			mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
		},
	];

	return (
		<article className={s.page} lang={lang} dir={mzDir(__loc)}>
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

			{/* Hero */}
			<header className={s.hero}>
				{hero ? <Image src={hero} alt="" fill priority sizes="100vw" className={s.heroImg} /> : null}
				<div className={s.heroShade} />
				<div className={s.container}>
					<nav className={s.crumbs} aria-label="Breadcrumb">
						<a href={`/${sl}`}>{t("home", lang)}</a>
						<span aria-hidden="true">/</span>
						<span aria-current="page">{g("guideShort", lang)}</span>
					</nav>
					<p className={s.tagline}>{g("tagline", lang)}</p>
					<h1 className={s.h1}>{g("guideTitle", lang)}</h1>
					<p className={s.heroText}>{g("heroText", lang)}</p>
					<form className={s.heroSearch} action={`/${lang}/places#explore`} method="get" role="search">
						<input type="search" name="q" placeholder={g("searchPh", lang)} aria-label={g("search", lang)} defaultValue={initial.q} />
						<button type="submit">{g("search", lang)}</button>
					</form>
				</div>
			</header>

			<div className={s.container}>
				{/* Real numbers from the guide's data */}
				<ul className={s.stats}>
					<li>
						<strong>{all.length}</strong> {g("statPlaces", lang)}
					</li>
					<li>
						<strong>{cities.length}</strong> {g("statCities", lang)}
					</li>
					{categoriesUsed.size ? (
						<li>
							<strong>{categoriesUsed.size}</strong> {g("statCats", lang)}
						</li>
					) : null}
					{audioCount ? (
						<li>
							<strong>{audioCount}</strong> {g("statAudio", lang)}
						</li>
					) : null}
				</ul>

				{/* Cities */}
				<section className={s.section} aria-labelledby="by-city">
					<h2 id="by-city" className={s.h2}>
						{g("byCity", lang)}
					</h2>
					<ul className={s.cities}>
						{cities.map((c) => (
							<li key={c.id}>
								<a className={s.cityCard} href={`/${lang}/places?city=${c.id}#explore`} data-city={c.id}>
									<span className={s.cityImg}>{c.image ? <Image src={c.image} alt="" fill sizes="(min-width: 900px) 25vw, 50vw" style={{ objectFit: "cover" }} loading="lazy" /> : null}</span>
									<span className={s.cityBody}>
										<span className={s.cityName}>{cityName(c.id, lang)}</span>
										{CITY_INFO[c.id]?.desc ? <span className={s.cityDesc}>{CITY_INFO[c.id].desc[lang] || CITY_INFO[c.id].desc.en}</span> : null}
										<span className={s.cityCount}>{g("landmarksN", lang, { n: c.count })}</span>
									</span>
								</a>
							</li>
						))}
					</ul>
				</section>

				{/* Must-see */}
				{featured.length ? (
					<section className={s.section} aria-labelledby="must-see">
						<h2 id="must-see" className={s.h2}>
							{g("mustSee", lang)}
						</h2>
						<ul className={`${s.grid} ${s.rail}`}>
							{featured.map((p, i) => (
								<LandmarkCard key={p.id} place={p} lang={lang} priority={i < 2} position="featured" />
							))}
						</ul>
					</section>
				) : null}

				{/* Explorer */}
				<section className={s.section} id="explore" aria-labelledby="explore-all">
					<h2 id="explore-all" className={s.h2}>
						{g("exploreAll", lang)}
					</h2>
					<GuideExplorer places={all} lang={lang} initial={initial} />
				</section>

				{/* Mzar experiences that visit these landmarks */}
				{experiences.length ? (
					<section className={`${s.section} ${s.expSection}`} aria-labelledby="experiences">
						<h2 id="experiences" className={s.h2}>
							{g("expTitle", lang)}
						</h2>
						<p className={s.sectionLead}>{g("expIntro", lang)}</p>
						<ul className={s.expGrid}>
							{experiences.map((e) => (
								<li key={e.id}>
									<a className={s.expCard} href={experiencePath(e.id, sl)} data-cta="landmarks-guide" data-service-id={e.id}>
										<span className={s.expImg}>{e.image ? <Image src={e.image} alt="" fill sizes="(min-width: 900px) 33vw, 100vw" style={{ objectFit: "cover" }} loading="lazy" /> : null}</span>
										<span className={s.expBody}>
											<span className={s.expName}>{e.name}</span>
											<span className={s.expMeta}>
												{g("stopsN", lang, { n: stops.get(e.id) })}
												{Number(e.start_price) > 0 ? ` · ${t("from", lang)} ${Math.round(Number(e.start_price))} ${t("currency", lang)}` : ""}
											</span>
											<span className={s.expCta}>{g("expView", lang)}</span>
										</span>
									</a>
								</li>
							))}
						</ul>
						<a className={s.allLink} href={`/${sl}/all-trips`}>
							{g("expAll", lang)}
						</a>
					</section>
				) : null}

				{/* FAQ */}
				<section className={s.section} aria-labelledby="faq">
					<h2 id="faq" className={s.h2}>
						{t("faqTitle", lang)}
					</h2>
					<div className={s.faq}>
						{faq.map(([q, a], i) => (
							<details key={q} open={i === 0}>
								<summary>
									<h3>{q}</h3>
								</summary>
								<p>{a}</p>
							</details>
						))}
					</div>
				</section>

				{/* Other languages (also hreflang in the head) */}
				<nav className={s.langs} aria-label={g("alsoIn", lang)}>
					<span>{g("alsoIn", lang)}</span>
					{PLACE_LOCALES.filter((l) => l !== lang).map((l) => (
						<a key={l} href={`/${l}/places`} hrefLang={l} lang={l}>
							{LOCALE_NAMES[l]}
						</a>
					))}
				</nav>

			</div>
		</article>
	);
}
