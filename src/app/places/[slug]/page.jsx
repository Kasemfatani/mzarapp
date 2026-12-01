import { notFound } from "next/navigation";
import Image from "next/image";
import { Clock, Sun, Timer, Ticket, ShieldCheck, MapPin, Headphones } from "lucide-react";
import { experiencePath, realRating } from "@/lib/experiences";
import { CITY_NAMES, LOCALE_NAMES, PLACE_LOCALES, RTL_LOCALES, paragraphs, placePath, t } from "@/lib/places";
import { getArticlesAbout, getPackages, getPlace, getPlaces, placeLang } from "@/components/places/data";
import s from "@/components/places/places.module.css";

export const revalidate = 1800;
const SITE = "https://www.mzarapp.com";

function siteLang(lang) {
	// Booking pages and articles exist in ar/en only.
	return lang === "ar" || lang === "ur" ? "ar" : "en";
}

function plainDescription(place) {
	const p = paragraphs(place?.short_description || place?.description)[0] || "";
	return p.length > 160 ? `${p.slice(0, 157).replace(/\s+\S*$/, "")}…` : p;
}

export async function generateMetadata({ params }) {
	const lang = placeLang();
	const place = await getPlace(params.slug, lang);
	if (!place) return {};
	const city = CITY_NAMES[place.city_id]?.[lang] || "";
	const title = `${place.name}${city ? ` – ${city}` : ""} | ${lang === "ar" ? "مزار" : "Mzar"}`;
	const description = plainDescription(place);
	const languages = Object.fromEntries(
		(place.languages || []).filter((l) => PLACE_LOCALES.includes(l)).map((l) => [l, `${SITE}${placePath(place.slug, l)}`]),
	);
	if (languages.ar) languages["x-default"] = languages.ar;
	const canonical = `${SITE}${placePath(place.slug, lang)}`;
	return {
		title,
		description,
		alternates: { canonical, languages },
		openGraph: {
			title,
			description,
			url: canonical,
			type: "article",
			images: place.images?.[0] ? [{ url: place.images[0] }] : [],
		},
	};
}

export default async function PlacePage({ params }) {
	const lang = placeLang();
	const [place, places] = await Promise.all([getPlace(params.slug, lang), getPlaces(lang)]);
	if (!place) notFound();

	const rtl = RTL_LOCALES.includes(lang);
	const sl = siteLang(lang);
	const city = CITY_NAMES[place.city_id]?.[lang] || "";
	const body = paragraphs(place.description);
	const [packages, articles] = await Promise.all([getPackages(sl), getArticlesAbout(place.name, lang)]);
	const byId = new Map(packages.map((p) => [Number(p.id), p]));
	const experiences = (place.experiences || []).map((e) => byId.get(Number(e.id))).filter(Boolean);
	const nearby = (Array.isArray(places) ? places : [])
		.filter((p) => p.city_id === place.city_id && p.slug && p.slug !== place.slug && p.image)
		.slice(0, 8);
	const mapUrl =
		place.lat && place.lng ? `https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}` : place.google_map || null;
	const url = `${SITE}${placePath(place.slug, lang)}`;
	const others = (place.languages || []).filter((l) => l !== lang && PLACE_LOCALES.includes(l));

	const jsonLd = [
		{
			"@context": "https://schema.org",
			"@type": "TouristAttraction",
			"@id": `${SITE}/places/${place.slug}#place`,
			name: place.name,
			description: plainDescription(place),
			url,
			inLanguage: lang,
			...(place.images?.length ? { image: place.images.slice(0, 4) } : {}),
			...(place.lat && place.lng ? { geo: { "@type": "GeoCoordinates", latitude: place.lat, longitude: place.lng } } : {}),
			...(city ? { containedInPlace: { "@type": "City", name: city } } : {}),
		},
		{
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [
				{ "@type": "ListItem", position: 1, name: t("home", lang), item: `${SITE}/${sl}` },
				{ "@type": "ListItem", position: 2, name: t("placesShort", lang), item: `${SITE}/${lang}/places` },
				{ "@type": "ListItem", position: 3, name: place.name, item: url },
			],
		},
	];

	return (
		<article className={s.page} lang={lang} dir={rtl ? "rtl" : "ltr"}>
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
			<div className={s.container}>
				<nav className={s.crumbs} aria-label="Breadcrumb">
					<a href={`/${sl}`}>{t("home", lang)}</a>
					<span aria-hidden="true">/</span>
					<a href={`/${lang}/places`}>{t("placesShort", lang)}</a>
					<span aria-hidden="true">/</span>
					<span aria-current="page">{place.name}</span>
				</nav>
				<header className={s.head}>
					{city ? (
						<p className={s.city}>
							<MapPin aria-hidden="true" /> {city}
						</p>
					) : null}
					<h1 className={s.title}>{place.name}</h1>
					{place.short_description ? <p className={s.lead}>{place.short_description}</p> : null}
				</header>

				{place.images?.[0] ? (
					<div className={s.hero}>
						<Image
							src={place.images[0]}
							alt={place.name}
							fill
							priority
							sizes="(min-width: 1180px) 1140px, 100vw"
							style={{ objectFit: "cover" }}
						/>
					</div>
				) : null}

				<div className={s.layout}>
					<div className={s.main}>
						{body.length ? (
							<section aria-labelledby="story">
								<h2 id="story" className={s.h2}>
									{t("story", lang)}
								</h2>
								<div className={s.body}>
									{body.map((p, i) => (
										<p key={i}>{p}</p>
									))}
								</div>
								<p className={s.note}>
									<Headphones aria-hidden="true" /> {t("guidance", lang)}
								</p>
							</section>
						) : null}

						{place.images?.length > 1 ? (
							<ul className={s.gallery}>
								{place.images.slice(1, 7).map((src, i) => (
									<li key={src}>
										<Image src={src} alt={`${place.name} ${i + 2}`} fill sizes="(min-width: 900px) 240px, 50vw" style={{ objectFit: "cover" }} />
									</li>
								))}
							</ul>
						) : null}

						{experiences.length ? (
							<section aria-labelledby="exp" className={s.section}>
								<h2 id="exp" className={s.h2}>
									{t("experiences", lang)}
								</h2>
								<ul className={s.cards}>
									{experiences.map((e) => {
										const r = realRating(e.rating, e.rating_count);
										return (
											<li key={e.id}>
												<a className={s.card} href={experiencePath(e.id, sl)} data-cta="place" data-position="place-experience">
													<div className={s.cardImg}>
														{e.image ? <Image src={e.image} alt="" fill sizes="(min-width: 900px) 360px, 100vw" style={{ objectFit: "cover" }} /> : null}
													</div>
													<div className={s.cardBody}>
														<h3>{e.name}</h3>
														<p>
															{e.duration ? `${e.duration}` : ""}
															{r ? ` · ★ ${r.rating} (${r.count})` : ""}
														</p>
														<span className={s.cardCta}>{t("book", lang)}</span>
													</div>
												</a>
											</li>
										);
									})}
								</ul>
							</section>
						) : null}

						{articles.length ? (
							<section aria-labelledby="art" className={s.section}>
								<h2 id="art" className={s.h2}>
									{t("articles", lang)}
								</h2>
								<ul className={s.links}>
									{articles.map((a) => (
										<li key={a.slug}>
											<a href={`/${lang}/blog/${encodeURIComponent(a.slug)}`}>{a.title}</a>
										</li>
									))}
								</ul>
							</section>
						) : null}
					</div>

					<aside className={s.side}>
						<div className={s.box}>
							<h2 className={s.boxTitle}>{t("visiting", lang)}</h2>
							<ul className={s.facts}>
								{place.best_time_visit ? (
									<li>
										<Sun aria-hidden="true" />
										<span>
											<strong>{t("bestTime", lang)}:</strong> {place.best_time_visit}
										</span>
									</li>
								) : null}
								{place.open_at && place.close_at ? (
									<li>
										<Clock aria-hidden="true" />
										<span>
											<strong>{t("hours", lang)}:</strong> <bdi dir="ltr">{String(place.open_at).slice(0, 5)}–{String(place.close_at).slice(0, 5)}</bdi>
										</span>
									</li>
								) : null}
								{place.stay_duration ? (
									<li>
										<Timer aria-hidden="true" />
										<span>
											<strong>{t("stay", lang)}:</strong> {place.stay_duration}
										</span>
									</li>
								) : null}
								{place.has_ticket ? (
									<li>
										<Ticket aria-hidden="true" />
										<span>{t("ticket", lang)}</span>
									</li>
								) : null}
								{place.need_permission ? (
									<li>
										<ShieldCheck aria-hidden="true" />
										<span>{t("permit", lang)}</span>
									</li>
								) : null}
							</ul>
							{mapUrl ? (
								<a className={s.mapBtn} href={mapUrl} target="_blank" rel="noopener noreferrer">
									<MapPin aria-hidden="true" /> {t("map", lang)}
								</a>
							) : null}
						</div>
						{others.length ? (
							<div className={s.box}>
								<h2 className={s.boxTitle}>{t("readIn", lang)}</h2>
								<ul className={s.langs}>
									{others.map((l) => (
										<li key={l}>
											<a href={placePath(place.slug, l)} hrefLang={l} lang={l}>
												{LOCALE_NAMES[l]}
											</a>
										</li>
									))}
								</ul>
							</div>
						) : null}
					</aside>
				</div>

				{nearby.length ? (
					<section aria-labelledby="near" className={s.section}>
						<h2 id="near" className={s.h2}>
							{t("nearby", lang)} {city}
						</h2>
						<ul className={s.grid}>
							{nearby.map((p) => (
								<li key={p.slug}>
									<a className={s.tile} href={placePath(p.slug, lang)}>
										<div className={s.tileImg}>
											<Image src={p.image} alt="" fill sizes="(min-width: 900px) 270px, 50vw" style={{ objectFit: "cover" }} />
										</div>
										<span>{p.name}</span>
									</a>
								</li>
							))}
						</ul>
					</section>
				) : null}
			</div>
		</article>
	);
}
