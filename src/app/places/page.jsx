import Image from "next/image";
import { CITY_NAMES, PLACE_LOCALES, RTL_LOCALES, placePath, t } from "@/lib/places";
import { getPlaces, placeLang } from "@/components/places/data";
import s from "@/components/places/places.module.css";

export const revalidate = 1800;
const SITE = "https://www.mzarapp.com";

export async function generateMetadata() {
	const lang = placeLang();
	const title = `${t("places", lang)} | ${lang === "ar" ? "مزار" : "Mzar"}`;
	const description = t("placesIntro", lang);
	const languages = Object.fromEntries(PLACE_LOCALES.map((l) => [l, `${SITE}/${l}/places`]));
	languages["x-default"] = `${SITE}/ar/places`;
	return { title, description, alternates: { canonical: `${SITE}/${lang}/places`, languages } };
}

export default async function PlacesPage() {
	const lang = placeLang();
	const places = (await getPlaces(lang)) || [];
	const rtl = RTL_LOCALES.includes(lang);
	const sl = lang === "ar" || lang === "ur" ? "ar" : "en";
	// Makkah first, then Madinah, then the rest; places with a picture and experiences first.
	const order = [1, 2, 4, 5];
	const groups = order
		.map((c) => ({
			city: c,
			items: places
				.filter((p) => p.city_id === c && p.slug)
				.sort((a, b) => (b.experiences_count || 0) - (a.experiences_count || 0) || (b.image ? 1 : 0) - (a.image ? 1 : 0)),
		}))
		.filter((g) => g.items.length);

	return (
		<article className={s.page} lang={lang} dir={rtl ? "rtl" : "ltr"}>
			<div className={s.container}>
				<nav className={s.crumbs} aria-label="Breadcrumb">
					<a href={`/${sl}`}>{t("home", lang)}</a>
					<span aria-hidden="true">/</span>
					<span aria-current="page">{t("placesShort", lang)}</span>
				</nav>
				<header className={s.head}>
					<h1 className={s.title}>{t("places", lang)}</h1>
					<p className={s.lead}>{t("placesIntro", lang)}</p>
				</header>
				{groups.map((g) => (
					<section key={g.city} className={s.section} aria-labelledby={`city-${g.city}`}>
						<h2 id={`city-${g.city}`} className={s.h2}>
							{CITY_NAMES[g.city]?.[lang]}
						</h2>
						<ul className={s.grid}>
							{g.items.map((p) => (
								<li key={p.slug}>
									<a className={s.tile} href={placePath(p.slug, lang)}>
										<div className={s.tileImg}>
											{p.image ? (
												<Image src={p.image} alt="" fill sizes="(min-width: 900px) 270px, 50vw" style={{ objectFit: "cover" }} />
											) : null}
										</div>
										<span>{p.name}</span>
									</a>
								</li>
							))}
						</ul>
					</section>
				))}
			</div>
		</article>
	);
}
