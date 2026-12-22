import Image from "next/image";
import { ziyaratContent } from "@/components/landing/ziyaratContent";
import { madinahContent } from "@/components/landing/madinahContent";
import { Headphones, MapPinCheck, ScanEye, Camera, Award, Clock } from "lucide-react";
import { experiencePath, perPersonPrice } from "@/lib/experiences";
import { CITY_NAMES, t } from "@/lib/places";
import { g } from "@/lib/placesGuideI18n";
import s from "./placeExtras.module.css";

const APP_LINK = "https://onelink.to/yb2xky";
const FEATURES = [
	["fAudio", "fAudioD", Headphones],
	["fVerify", "fVerifyD", MapPinCheck],
	["fAr", "fArD", ScanEye],
	["fFilters", "fFiltersD", Camera],
	["fCert", "fCertD", Award],
];

const priceText = (v) => {
	const n = Number(v);
	return Number.isFinite(n) && n > 0 ? Math.round(n) : null;
};

/** Landmark page block after the story: the routes that visit it, then what the Mzar app adds there. */
export default function PlaceExtras({ trips = [], mode = "routes", cityId, slug, lang, siteLang, hasAudio = false }) {
	const city = CITY_NAMES[cityId]?.[lang] || "";
	const landing =
		Number(cityId) === 1 && ziyaratContent[siteLang] ? { path: "makkah-ziyarat-tour", c: ziyaratContent[siteLang] }
		: Number(cityId) === 2 && madinahContent[siteLang] ? { path: "madinah-ziyarat-tour", c: madinahContent[siteLang] }
		: null;
	const mosque = t(Number(cityId) === 2 ? "prophetsMosque" : "grandMosque", lang);
	const title = mode === "haram" ? t("routesHaram", lang, { mosque }) : mode === "city" ? t("routesCity", lang, { city }) : t("routesTitle", lang);
	const intro =
		mode === "haram" ? t("routesHaramIntro", lang, { mosque })
		: mode === "city" ? t("routesCityIntro", lang, { city })
		: t(trips.length ? "routesIntro" : "routesNone", lang);
	return (
		<>
			<section id="related-experiences" className={s.block} aria-labelledby="place-routes-title">
				<h2 id="place-routes-title" className={s.title}>
					{title}
				</h2>
				<p className={s.intro}>{intro}</p>
				{trips.length ? (
					<ul className={s.routes}>
						{trips.map((trip) => {
							const price = priceText(perPersonPrice(trip)); // per person, as on the experience cards
							return (
								<li key={trip.id}>
									<a className={s.route} href={experiencePath(trip.id, siteLang)} data-cta="place-route" data-article-slug={slug} data-position="place-route" data-service-id={trip.id}>
										<span className={s.routeImg}>
											{trip.image ? <Image src={trip.image} alt="" fill sizes="(min-width: 700px) 160px, 100vw" style={{ objectFit: "cover" }} loading="lazy" /> : null}
										</span>
										<span className={s.routeBody}>
											<strong>{trip.name}</strong>
											<span className={s.routeMeta}>
												{trip.duration ? (
													<span>
														<Clock aria-hidden="true" /> {String(trip.duration).replace(/(\d)([ء-ي])/g, "$1 $2")}
													</span>
												) : null}
												{price ? (
													<span>
														{t("from", lang)} {price} {t("currency", lang)}
													</span>
												) : null}
											</span>
											<span className={s.routeCta}>{t("book", lang)}</span>
										</span>
									</a>
								</li>
							);
						})}
					</ul>
				) : null}
				{landing ? (
					// The city's ziyarat page: every tour there, compared and bookable on one page.
					<a className={s.allLink} href={`/${siteLang}/${landing.path}`} data-cta="place-landing" data-article-slug={slug}>
						{landing.c.h1}
					</a>
				) : (
					<a className={s.allLink} href={`/${siteLang}/all-trips`}>
						{t("allTrips", lang)}
					</a>
				)}
			</section>

			<section className={s.block} aria-labelledby="place-app-title">
				<h2 id="place-app-title" className={s.title}>
					{t("appTitle", lang)}
				</h2>
				{hasAudio ? (
					<div className={s.listen}>
						<Headphones aria-hidden="true" />
						<span>
							<strong>{g("listenTitle", lang)}</strong>
							<small>{g("listenText", lang)}</small>
						</span>
					</div>
				) : null}
				<p className={s.intro}>{t("appIntro", lang)}</p>
				<ul className={s.features}>
					{FEATURES.map(([title, desc, Icon]) => (
						<li key={title}>
							<Icon aria-hidden="true" />
							<span>
								<strong>{t(title, lang)}</strong>
								<small>{t(desc, lang)}</small>
							</span>
						</li>
					))}
				</ul>
				<a className={s.appBtn} href={APP_LINK} target="_blank" rel="noopener noreferrer" data-cta="download-app" data-position="place" data-event="landmark_app_download_click">
					{t("appCta", lang)}
				</a>
			</section>
		</>
	);
}
