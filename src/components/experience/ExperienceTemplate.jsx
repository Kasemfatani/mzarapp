import { pick as mzPick, dirOf as mzDir, intlFor as mzIntl } from "@/i18n/locales";
import Image from "next/image";
import { Clock, CalendarClock, Users, Languages, MapPin, Check, X, Star, ShieldCheck, MessageCircle, Building2 } from "lucide-react";
import { experiencePath, realRating, perPersonPrice, isVehicleRoute } from "@/lib/experiences";
import { placePath } from "@/lib/places";
import { getPlaces } from "@/components/places/data";
import ExperienceReviews from "@/components/site/ExperienceReviews";
import TrustBar from "@/components/site/TrustBar";
import ExperienceTracker from "./ExperienceTracker";
import { COPY, KIND, cleanLine, cleanParagraphs, meetingFor } from "./copy";
import { localizeDuration } from "@/lib/text";
import ExperienceEndorsement from "./ExperienceEndorsement";
import s from "./experience.module.css";

const SAR_PER_USD = 3.75;

function bookingHref(data, lang) {
	if (Number(data.id) === 88) return `${experiencePath(88, lang)}#booking`;
	if (Number(data.id) === 87) return `${experiencePath(87, lang)}#booking`;
	if (Number(data.id) === 122) return `${experiencePath(122, lang)}#booking`;
	if (experiencePath(data.id) && isVehicleRoute(data.id)) return `${experiencePath(data.id, lang)}#booking`;
	if (Number(data.type) === 3) return `/${lang}/book-tour/${data.id}`;
	return `/${lang}/book-path/${data.id}`;
}

function money(value, isSaudi, lang) {
	const v = Number(value);
	if (!Number.isFinite(v) || v <= 0) return null;
	const amount = isSaudi ? v : v / SAR_PER_USD;
	return new Intl.NumberFormat(mzIntl(lang, "ar-SA-u-nu-latn", "en"), { maximumFractionDigits: 0 }).format(Math.round(amount));
}

function startTime(t, lang) {
	if (!t) return null;
	const [h, m] = String(t).split(":").map(Number);
	if (!Number.isFinite(h)) return null;
	const d = new Date(Date.UTC(2026, 0, 1, h, m || 0));
	return new Intl.DateTimeFormat(mzIntl(lang, "ar-SA-u-nu-latn", "en"), { hour: "numeric", minute: "2-digit", timeZone: "UTC" }).format(d);
}

const list = (a) => (Array.isArray(a) ? a.filter((x) => x && (x.title || x.name)) : []);

/**
 * Unified experience page (all three kinds: private trips, Two Holy Mosques tours, bus tour).
 * Order follows what the leading experience marketplaces show before people book: gallery,
 * title with real rating and key facts, a sticky booking card, why book, details, itinerary,
 * places, inclusions, meeting point, practical info, cancellation, reviews, FAQ, related, trust.
 * Server-rendered; the booking button leads to the experience's existing booking flow.
 */
export default async function ExperienceTemplate({ data, lang = "ar", isSaudi = true, seo, related = [], canonical, booking = null, meetingText = null, groupMax = null }) {
	const isAr = lang === "ar";
	const c = COPY[(lang)];
	const kind = KIND[Number(data.type)] || "private";
	const name = seo?.name || data.name;
	const rating = realRating(data.rating, data.rating_count);
	// Vehicle routes show the per-person price for 4 people (349 → 88); the vehicle is still the unit sold.
	const vehicleRoute = isVehicleRoute(data.id);
	const price = money(perPersonPrice(data), isSaudi, lang);
	const oldPrice = Number(data.old_price) > Number(data.start_price) * 1.01 ? money(perPersonPrice({ ...data, start_price: data.old_price }), isSaudi, lang) : null;
	const currency = c.currency[isSaudi ? "SAR" : "USD"];
	const href = booking ? "#booking" : bookingHref(data, lang);
	const available = Number(data.is_available) === 1;

	const headers = list(data.headers);
	const highlights = list(data.highlights);
	const freeCancel = [...headers, ...highlights].some((h) => /إلغاء مجاني|free cancell/i.test(`${h.title} ${h.description || ""}`)) ||
		(seo?.faq || []).some(([q, a]) => /إلغاء مجاني|free cancell/i.test(`${q} ${a}`));
	const tentatives = list(data.tentatives);
	const locations = list(data.locations);
	const consists = list(data.consists);
	const unconsists = list(data.unconsists);
	const overview = [...(seo?.intro || []), ...cleanParagraphs(data.description)];
	const faq = (seo?.faq || []).map(([q, a]) => [cleanLine(q), cleanLine(a)]);

	// Landmark pages for the stations (when the places API knows them).
	const places = (await getPlaces(lang)) || [];
	const placeSlug = new Map((Array.isArray(places) ? places : []).map((p) => [Number(p.id), p.slug]));

	const meet = meetingFor(data.id, data.type, lang);
	const images = [data.image, ...locations.map((l) => l.image)].filter(Boolean).slice(0, 5);
	const facts = [
		data.duration ? { Icon: Clock, label: c.facts.duration, value: localizeDuration(cleanLine(data.duration), lang) } : null,
		startTime(data.trip_start_from, lang) && kind === "private" ? { Icon: CalendarClock, label: c.facts.start, value: startTime(data.trip_start_from, lang) } : null,
		{
			Icon: Users,
			label: c.facts.group,
			value: kind === "private" ? c.facts.groupPrivate(data.min_people_count, data.max_people_count) : c.facts.groupShared(groupMax || data.max_people_count),
		},
		{ Icon: Languages, label: c.facts.languages, value: c.facts.languagesValue },
		{ Icon: MapPin, label: c.facts.meeting, value: meet.fact },
		data.city ? { Icon: Building2, label: c.facts.city, value: data.city } : null,
	].filter(Boolean);

	const wa = `https://wa.me/966580121025?text=${encodeURIComponent(c.whatsappText(name))}`;

	const BookingCard = ({ id }) => (
		<div className={s.bookCard} id={id}>
			{price ? (
				<p className={s.price}>
					<span className={s.from}>{c.from}</span>
					<strong>
						{price} {currency}
					</strong>
					<span className={s.per}>{c.perPerson}{vehicleRoute ? ` · ${mzPick(lang, { ar: "على أساس 4 أشخاص", en: "based on 4 people", fr: "sur la base de 4 personnes", tr: "4 kişi esas alınarak", ur: "4 افراد کی بنیاد پر", ms: "berdasarkan 4 orang", ru: "из расчёта на 4 человек" })}` : ""}</span>
					{oldPrice ? (
						<del className={s.old} aria-label={`${c.was} ${oldPrice} ${currency}`}>
							{oldPrice} {currency}
						</del>
					) : null}
				</p>
			) : null}
			{rating ? (
				<a className={s.cardRating} href="#reviews">
					<Star aria-hidden="true" /> {rating.rating.toFixed(1)} · {c.reviewsLink(rating.count)}
				</a>
			) : null}
			<ul className={s.points}>
				{freeCancel ? (
					<li>
						<Check aria-hidden="true" /> {mzPick(lang, { ar: "إلغاء مجاني حتى 24 ساعة قبل الموعد", en: "Free cancellation up to 24 hours before", fr: "Annulation gratuite jusqu'à 24 heures avant", tr: "24 saat öncesine kadar ücretsiz iptal", ur: "24 گھنٹے پہلے تک مفت منسوخی", ms: "Pembatalan percuma sehingga 24 jam sebelum", ru: "Бесплатная отмена за 24 часа" })}
					</li>
				) : null}
				{c.bookingPoints[kind].map((p) => (
					<li key={p}>
						<Check aria-hidden="true" /> {p}
					</li>
				))}
			</ul>
			{available ? (
				<a className={s.bookBtn} href={href} data-cta="experience" data-position="card" data-service-id={data.id}>
					{c.book}
				</a>
			) : (
				<span className={`${s.bookBtn} ${s.disabled}`} aria-disabled="true">
					{c.unavailable}
				</span>
			)}
			<a className={s.askBtn} href={wa} target="_blank" rel="noopener noreferrer" data-cta="experience" data-position="whatsapp">
				<MessageCircle aria-hidden="true" /> {c.ask}
			</a>
			<p className={s.secure}>
				<ShieldCheck aria-hidden="true" /> {c.secure}
			</p>
		</div>
	);

	return (
		<article className={s.page} lang={lang} dir={mzDir(lang)}>
			<ExperienceTracker id={data.id} type={data.type} city={data.city} name={name} price={Number(data.start_price) || 0} />
			<div className={s.container}>
				<nav className={s.crumbs} aria-label={mzPick(lang, { ar: "مسار التنقل", en: "Breadcrumb", fr: "Fil d'Ariane", tr: "Sayfa yolu", ur: "راستہ", ms: "Laluan", ru: "Навигация" })}>
					<a href={`/${lang}`}>{c.home}</a>
					<span aria-hidden="true">/</span>
					<a href={`/${lang}/all-trips`}>{c.experiences}</a>
					<span aria-hidden="true">/</span>
					<span aria-current="page">{name}</span>
				</nav>

				{/* Gallery */}
				{images.length ? (
					<div className={`${s.gallery} ${images.length >= 3 ? s.galleryGrid : ""}`}>
						{images.map((src, i) => (
							<div key={src + i} className={i === 0 ? s.galleryMain : s.galleryItem}>
								<Image
									src={src}
									alt={i === 0 ? name : cleanLine(locations[i - 1]?.name || name)}
									fill
									priority={i === 0}
									sizes={i === 0 ? "(min-width: 1000px) 640px, 100vw" : "(min-width: 1000px) 300px, 0px"}
									style={{ objectFit: "cover" }}
								/>
							</div>
						))}
					</div>
				) : null}

				<div className={s.layout}>
					<div className={s.top}>
						<header className={s.head}>
							<span className={s.badge}>{c.badge[kind]}</span>
							<h1 className={s.title}>{name}</h1>
							<p className={s.kindLine}>{c.kindLine[kind]}</p>
							{rating ? (
								<a className={s.rating} href="#reviews">
									<Star aria-hidden="true" />
									<strong>{rating.rating.toFixed(1)}</strong> · {c.reviewsLink(rating.count)}
								</a>
							) : null}
							{data.short_description ? <p className={s.lead}>{cleanLine(data.short_description)}</p> : null}
						</header>

						<ExperienceEndorsement id={data.id} lang={lang} />

						<ul className={s.facts}>
							{facts.map(({ Icon, label, value }) => (
								<li key={label}>
									<Icon aria-hidden="true" />
									<span>
										<small>{label}</small>
										<strong>{value}</strong>
									</span>
								</li>
							))}
						</ul>

					</div>

					{/* One booking block: beside the content on desktop, right after the key facts on phones. */}
					<aside className={s.side} aria-label={c.book}>
						<div className={s.sticky}>
							{booking || <BookingCard id="booking" />}
							<div className={s.trustWrap}>
								<TrustBar lang={lang} licence={[87, 88, 122].includes(Number(data.id)) ? "haramain" : "tourism"} />
							</div>
						</div>
					</aside>

					<div className={s.rest}>

						{highlights.length || headers.length ? (
							<section className={s.section} aria-labelledby="why">
								<h2 id="why" className={s.h2}>
									{c.why}
								</h2>
								<ul className={s.why}>
									{[...highlights, ...headers].slice(0, 8).map((h, i) => (
										<li key={i}>
											<Check aria-hidden="true" />
											<span>
												<strong>{cleanLine(h.title)}</strong>
												{h.description ? <small>{cleanLine(h.description)}</small> : null}
											</span>
										</li>
									))}
								</ul>
							</section>
						) : null}

						{overview.length ? (
							<section className={s.section} aria-labelledby="overview">
								<h2 id="overview" className={s.h2}>
									{c.overview}
								</h2>
								<div className={s.prose}>
									{overview.map((p, i) => (
										<p key={i}>{p}</p>
									))}
									{(seo?.sections || []).map((sec) => (
										<div key={sec.h}>
											<h3>{cleanLine(sec.h)}</h3>
											{sec.p ? <p>{cleanLine(sec.p)}</p> : null}
											{sec.list ? (
												<ul>
													{sec.list.map((li) => (
														<li key={li}>{cleanLine(li)}</li>
													))}
												</ul>
											) : null}
										</div>
									))}
								</div>
							</section>
						) : null}

						{tentatives.length ? (
							<section className={s.section} aria-labelledby="itinerary">
								<h2 id="itinerary" className={s.h2}>
									{c.itinerary}
								</h2>
								<ol className={s.timeline}>
									{tentatives.map((t, i) => (
										<li key={i}>
											<span className={s.step}>{i + 1}</span>
											<div>
												<h3>{cleanLine(t.title)}</h3>
												{t.description ? <p>{cleanLine(t.description)}</p> : null}
											</div>
										</li>
									))}
								</ol>
							</section>
						) : null}

						{locations.length ? (
							<section className={s.section} aria-labelledby="places">
								<h2 id="places" className={s.h2}>
									{c.places}
								</h2>
								<ul className={s.places}>
									{locations.map((l) => {
										const slug = placeSlug.get(Number(l.id));
										return (
											<li key={l.id || l.name} className={`${s.place} ${l.image ? "" : s.placeNoImg}`}>
												{l.image ? (
													<div className={s.placeImg}>
														<Image src={l.image} alt={cleanLine(l.name)} fill sizes="(min-width: 700px) 200px, 100vw" style={{ objectFit: "cover" }} loading="lazy" />
													</div>
												) : null}
												<div>
													<h3>{cleanLine(l.name)}</h3>
													{l.description ? <p>{cleanLine(l.description)}</p> : null}
													{slug ? (
														<a href={placePath(slug, lang)} className={s.placeLink}>
															{c.placeMore}
														</a>
													) : null}
												</div>
											</li>
										);
									})}
								</ul>
							</section>
						) : null}

						{consists.length || unconsists.length ? (
							<section className={s.section} aria-labelledby="included">
								<h2 id="included" className={s.h2}>
									{c.included}
								</h2>
								<div className={s.incl}>
									<ul>
										{consists.map((x, i) => (
											<li key={i}>
												<Check aria-hidden="true" className={s.yes} /> {cleanLine(x.title)}
											</li>
										))}
									</ul>
									{unconsists.length ? (
										<div>
											<h3 className={s.h3}>{c.notIncluded}</h3>
											<ul>
												{unconsists.map((x, i) => (
													<li key={i}>
														<X aria-hidden="true" className={s.no} /> {cleanLine(x.title)}
													</li>
												))}
											</ul>
										</div>
									) : null}
								</div>
							</section>
						) : null}

						<section className={s.section} aria-labelledby="meeting">
							<h2 id="meeting" className={s.h2}>
								{c.meetingTitle}
							</h2>
							{meet.points.length ? (
								<ul className={s.meetList}>
									{meet.points.map((pt) => (
										<li key={pt.name}>
											<MapPin aria-hidden="true" />
											<span>
												<strong>{pt.name}</strong>
												{pt.time ? <small>{pt.time}</small> : null}
											</span>
											<a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pt.map)}`} target="_blank" rel="noopener noreferrer" className={s.link}>
												{mzPick(lang, { ar: "الخريطة", en: "Map", fr: "Carte", tr: "Harita", ur: "نقشہ", ms: "Peta", ru: "Карта" })}
											</a>
										</li>
									))}
								</ul>
							) : null}
							<p className={s.text}>{meet.text}</p>
							{data.map_image ? (
								<figure className={s.map}>
									<Image src={data.map_image} alt={`${c.routeMap}: ${name}`} width={1200} height={700} sizes="(min-width: 1000px) 760px, 100vw" loading="lazy" style={{ width: "100%", height: "auto" }} />
									<figcaption>{c.routeMap}</figcaption>
								</figure>
							) : null}
						</section>

						<section className={s.section} aria-labelledby="important">
							<h2 id="important" className={s.h2}>
								{c.important}
							</h2>
							<ul className={s.bullets}>
								{c.importantList[kind].map((x) => (
									<li key={x}>{x}</li>
								))}
							</ul>
						</section>

						<section className={s.section} aria-labelledby="cancel">
							<h2 id="cancel" className={s.h2}>
								{c.cancellation}
							</h2>
							{freeCancel ? <p className={s.text}>{c.freeCancel}</p> : null}
							<a className={s.link} href={`/${lang}/cancellation-policy`}>
								{c.policyLink}
							</a>
						</section>

						<ExperienceReviews id={data.id} lang={lang} name={name} url={canonical} image={data.image} embedded />

						{faq.length ? (
							<section className={s.section} aria-labelledby="faq">
								<h2 id="faq" className={s.h2}>
									{c.faq}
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
						) : null}
					</div>
				</div>

				{related.length ? (
					<section className={s.section} aria-labelledby="related">
						<h2 id="related" className={s.h2}>
							{c.related}
						</h2>
						<ul className={s.related}>
							{related.slice(0, 3).map((r) => {
								const rr = realRating(r.rating, r.rating_count);
								const rp = money(perPersonPrice(r), isSaudi, lang);
								return (
									<li key={r.id}>
										<a href={experiencePath(r.id, lang)} className={s.relCard} data-related="experience">
											<div className={s.relImg}>
												{r.image ? <Image src={r.image} alt="" fill sizes="(min-width: 900px) 360px, 100vw" style={{ objectFit: "cover" }} loading="lazy" /> : null}
											</div>
											<div className={s.relBody}>
												<h3>{r.name}</h3>
												<p>
													{rp ? `${c.from} ${rp} ${currency}` : ""}
													{rr ? ` · ★ ${rr.rating.toFixed(1)}` : ""}
												</p>
											</div>
										</a>
									</li>
								);
							})}
						</ul>
					</section>
				) : null}
			</div>

			{/* Phones: price and book button always in reach */}
			<div className={s.mobileBar}>
				<div>
					{price ? (
						<strong>
							{price} {currency}
						</strong>
					) : null}
					<small>
						{c.from} · {c.perPerson}
					</small>
				</div>
				{available ? (
					<a className={s.bookBtn} href={href} data-cta="experience" data-position="mobile-bar" data-service-id={data.id}>
						{mzPick(lang, { ar: "احجز الآن", en: "Book now", fr: "Réserver", tr: "Rezervasyon yap", ur: "ابھی بُک کریں", ms: "Tempah sekarang", ru: "Забронировать" })}
					</a>
				) : (
					<span className={`${s.bookBtn} ${s.disabled}`}>{c.unavailable}</span>
				)}
			</div>
		</article>
	);
}
