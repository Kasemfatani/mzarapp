import { dirOf } from "@/i18n/locales";
import { API_BASE_URL_NEW } from "@/lib/apiConfig";
import { experiencePath, perPersonPrice, isVehicleRoute } from "@/lib/experiences";
import { localizeDuration } from "@/lib/text";
import ZiyaratBooking from "@/components/landing/ZiyaratBooking";
import { Star, Clock, MapPin, ShieldCheck, Check } from "lucide-react";
import s from "@/components/landing/landing.module.css";

const SITE = "https://www.mzarapp.com";

async function getJson(url, lang) {
	try {
		const res = await fetch(url, { headers: { lang }, next: { revalidate: 300 } });
		if (!res.ok) return null;
		return (await res.json())?.data ?? null;
	} catch {
		return null;
	}
}

async function loadTours(lang, list) {
	return Promise.all(
		list.map(async (t) => {
			const [detail, bookingData, reviews] = await Promise.all([
				getJson(`${API_BASE_URL_NEW}/landing/packages/show?package_id=${t.id}`, lang),
				t.bookHref ? null : getJson(`${API_BASE_URL_NEW}/landing/trip/booking-data?package_id=${t.id}`, lang),
				getJson(`${API_BASE_URL_NEW}/landing/packages/reviews?package_id=${t.id}&limit=1`, lang),
			]);
			if (!detail || String(detail.is_available) === "0") return null;
			return {
				...t,
				detail,
				bookingData,
				name: detail.name,
				image: detail.image,
				summary: detail.short_description || "",
				duration: detail.duration ? localizeDuration(detail.duration, lang) : "",
				places: (detail.locations || []).map((l) => l.name).filter(Boolean),
				// The holy-sites tour is priced per person (its own price); the others per car of 4.
				price: t.id === 45 && Number(bookingData?.price_per_person) > 0 ? Math.ceil(Number(bookingData.price_per_person)) : perPersonPrice(detail),
				rating: reviews?.count >= 3 && reviews?.average ? { avg: Number(reviews.average), count: Number(reviews.count) } : null,
			};
		}),
	).then((list) => list.filter(Boolean));
}

/** Metadata of a ziyarat landing page (one call per page: Makkah, Madinah). */
export function landingMetadata({ lang, content, path, locales }) {
	const c = content[lang];
	if (!c) return {};
	return {
		title: { absolute: c.metaTitle },
		description: c.metaDescription,
		alternates: {
			canonical: `${SITE}/${lang}${path}`,
			languages: { ...Object.fromEntries(locales.map((l) => [l, `${SITE}/${l}${path}`])), "x-default": `${SITE}/en${path}` },
		},
		openGraph: { title: c.metaTitle, description: c.metaDescription, url: `${SITE}/${lang}${path}`, type: "website" },
	};
}

/**
 * A commercial "ziyarat tour" landing page: the tours to choose from (prices, durations, places and
 * ratings from the API), a comparison, booking on the page, practical notes and questions.
 * Tours with `bookHref` keep their own booking page; the others open their booking box here.
 */
export default async function ZiyaratLanding({ lang, c, path, tours: list, heroIndex = 1 }) {
	const tours = await loadTours(lang, list);
	const sar = (v) => (lang === "ar" ? `${Math.round(v)} ريال` : `${Math.round(v)} SAR`);
	// Foreign visitors think in dollars: an approximate USD figure next to the SAR price (fixed rate 3.75).
	const usd = (v) => `≈ $${Math.ceil(v / 3.75)}`;
	// Family of 4: bus seats (per-person price × 4) against the cheapest whole private car.
	const busTour = tours.find((t) => t.kind === "bus");   // pages without a bus skip the family section
	const familyBus = busTour?.price > 0 ? busTour.price * 4 : 0;
	const cars = tours.filter((t) => isVehicleRoute(t.id)).map((t) => Number(t.detail?.start_price ?? t.detail?.startPrice) || t.price * 4).filter((v) => v > 0);
	const familyCar = cars.length ? Math.min(...cars) : 0;

	const jsonLd = [
		{
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [
				{ "@type": "ListItem", position: 1, name: c.crumbs[0], item: `${SITE}/${lang}` },
				{ "@type": "ListItem", position: 2, name: c.crumbs[1], item: `${SITE}/${lang}/all-trips` },
				{ "@type": "ListItem", position: 3, name: c.crumbs[2], item: `${SITE}/${lang}${path}` },
			],
		},
		{
			"@context": "https://schema.org",
			"@type": "ItemList",
			name: c.h1,
			itemListElement: tours.map((t, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}${experiencePath(t.id, lang)}`, name: t.name })),
		},
		{
			"@context": "https://schema.org",
			"@type": "FAQPage",
			mainEntity: c.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
		},
	];

	return (
		<main className={s.page} lang={lang} dir={dirOf(lang)}>
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

			<section className={s.hero}>
				{tours[heroIndex]?.image || tours[0]?.image ? <img className={s.heroImg} src={tours[heroIndex]?.image || tours[0]?.image} alt="" /> : null}
				<div className={s.heroShade} aria-hidden="true" />
				<div className={s.heroInner}>
					<nav className={s.crumbs} aria-label="Breadcrumb">
						<a href={`/${lang}`}>{c.crumbs[0]}</a> / <a href={`/${lang}/all-trips`}>{c.crumbs[1]}</a> / <span>{c.crumbs[2]}</span>
					</nav>
					<p className={s.eyebrow}>{c.eyebrow}</p>
					<h1>{c.h1}</h1>
					<p className={s.lead}>{c.lead}</p>
					<ul className={s.heroPoints}>
						{c.heroPoints.map((x) => (
							<li key={x}><Check aria-hidden="true" /> {x}</li>
						))}
					</ul>
					<div className={s.heroCtas}>
						<a className={s.btnPrimary} href="#choose">{c.ctaPrimary}</a>
						<a className={s.btnGhost} href="https://wa.me/966580121025" data-cta="landing-whatsapp">{c.ctaSecondary}</a>
					</div>
					<p className={s.licence}><ShieldCheck aria-hidden="true" /> {c.licence}</p>
				</div>
			</section>

			<section id="choose" className={s.section}>
				<h2>{c.chooseTitle}</h2>
				<p className={s.sub}>{c.chooseLead}</p>
				<div className={s.cards}>
					{tours.map((t) => (
						<article key={t.id} className={s.card}>
							{t.image ? <img className={s.cardImg} src={t.image} alt={t.name} loading="lazy" /> : null}
							<div className={s.cardBody}>
								<span className={t.kind === "private" ? s.tag : s.tagBus}>{c.kindLabel[t.kind]}</span>
								<h3>{t.name}</h3>
								{t.summary ? <p className={s.summary}>{t.summary}</p> : null}
								<ul className={s.meta}>
									{t.duration ? <li><Clock aria-hidden="true" /> {t.duration}</li> : null}
									{t.places.length ? <li><MapPin aria-hidden="true" /> {t.places.slice(0, 4).join(" · ")}{t.places.length > 4 ? " …" : ""}</li> : null}
									{t.rating ? <li><Star aria-hidden="true" className={s.star} /> {t.rating.avg.toFixed(1)} · {c.reviews(t.rating.count)}</li> : null}
								</ul>
								<div className={s.cardFoot}>
									{t.price > 0 ? (
										<p className={s.price}>
											<small>{c.from}</small> <strong><bdi dir="ltr">{sar(t.price)}</bdi></strong> {lang === "ar" ? null : <bdi dir="ltr" className={s.usd}>({usd(t.price)})</bdi>} <small>{c.perPerson}{isVehicleRoute(t.id) ? ` · ${c.basedOn4}` : ""}</small>
										</p>
									) : null}
									<div className={s.cardBtns}>
										<a className={s.btnPrimary} href={t.bookHref ? `/${lang}${t.bookHref}` : `#book-${t.id}`} data-cta="landing-card" data-service-id={t.id}>{c.bookHere}</a>
										<a className={s.btnLink} href={experiencePath(t.id, lang)}>{c.details}</a>
									</div>
								</div>
							</div>
						</article>
					))}
				</div>
			</section>

			{familyCar > 0 && familyBus > 0 && c.familyTitle ? (
				// The same family of 4 on each option: the reason to choose the private car is visible in numbers.
				<section className={s.section} aria-labelledby="family">
					<h2 id="family">{c.familyTitle}</h2>
					<ul className={s.family}>
						<li><strong>{c.familyPrivate(sar(familyCar))}</strong></li>
						<li>{c.familyBus(sar(familyBus))}</li>
					</ul>
					<p className={s.sub}>{c.familyNote}</p>
				</section>
			) : null}

			<section className={s.section}>
				<h2>{c.compareTitle}</h2>
				<div className={s.tableWrap}>
					<table className={s.table}>
						<thead><tr>{c.compareCols.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
						<tbody>
							{c.compareRows.map((r) => (
								<tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>
							))}
						</tbody>
					</table>
				</div>
			</section>

			<section id="book" className={s.sectionAlt}>
				<h2>{c.bookTitle}</h2>
				<p className={s.sub}>{c.bookLead}</p>
				<ZiyaratBooking lang={lang} c={{ bookTitle: c.bookTitle, kindLabel: c.kindLabel, busNote: c.busNote, busCta: c.busCta }} tours={tours.map(({ detail, bookingData, id, kind, name, bookHref }) => ({ detail, bookingData, id, kind, name, bookHref }))} />
			</section>

			<section className={s.section}>
				<h2>{c.practicalTitle}</h2>
				<dl className={s.practical}>
					{c.practical.map(([k, v]) => (
						<div key={k}><dt>{k}</dt><dd>{v}</dd></div>
					))}
				</dl>
			</section>

			<section className={s.section}>
				<h2>{c.faqTitle}</h2>
				<div className={s.faq}>
					{c.faq.map(([q, a]) => (
						<details key={q}><summary>{q}</summary><p>{a}</p></details>
					))}
				</div>
			</section>

			<section className={s.sectionCta}>
				<h2>{c.otherTitle}</h2>
				<a className={s.btnGhostDark} href={`/${lang}/all-trips`}>{c.otherCta}</a>
			</section>
		</main>
	);
}
