"use client";

import { useEffect, useState } from "react";
import PathBookingPanel from "@/components/path-booking/PathBookingPanel";
import PrivateTourPage from "@/components/private-tour/PrivateTourPage";
import s from "./landing.module.css";

/**
 * One booking area for the landing page: the visitor picks a tour, and that tour's own booking
 * box (the same one as on its experience page) opens here. Tours with `bookHref` (the bus, the Prophet's
 * Mosque tour) keep their own booking page.
 */
export default function ZiyaratBooking({ lang, tours, c }) {
	const bookable = tours.filter((t) => t.bookHref || t.bookingData);
	const [active, setActive] = useState(bookable.find((t) => !t.bookHref)?.id || bookable[0]?.id);

	// Card buttons elsewhere on the page select a tour here (#book-<id>).
	useEffect(() => {
		const pickFromHash = () => {
			const m = window.location.hash.match(/^#book-(\d+)$/);
			if (m && bookable.some((t) => String(t.id) === m[1])) {
				setActive(Number(m[1]));
				document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
			}
		};
		pickFromHash();
		window.addEventListener("hashchange", pickFromHash);
		return () => window.removeEventListener("hashchange", pickFromHash);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const tour = bookable.find((t) => t.id === active);
	if (!tour) return null;

	return (
		<div className={s.bookWrap}>
			<div className={s.tabs} role="tablist" aria-label={c.bookTitle}>
				{bookable.map((t) => (
					<button
						key={t.id}
						type="button"
						role="tab"
						aria-selected={t.id === active}
						className={t.id === active ? s.tabOn : s.tab}
						onClick={() => setActive(t.id)}
					>
						<span>{t.name}</span>
						<small>{c.kindLabel[t.kind]}</small>
					</button>
				))}
			</div>
			<div className={s.panel} role="tabpanel">
				{tour.bookHref ? (
					<div className={s.busBox}>
						<p>{c.busNote}</p>
						<a className={s.btnPrimary} href={`/${lang}${tour.bookHref}`} data-cta="landing-own-booking" data-service-id={tour.id}>
							{c.busCta}
						</a>
					</div>
				) : tour.id === 45 ? (
					<PrivateTourPage key={tour.id} lang={lang} trip={tour.detail} bookingData={tour.bookingData} bookingOnly />
				) : (
					<PathBookingPanel key={tour.id} lang={lang} trip={tour.detail} bookingData={tour.bookingData} />
				)}
			</div>
		</div>
	);
}
