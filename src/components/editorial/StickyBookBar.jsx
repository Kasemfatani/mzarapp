"use client";

import { pick as mzPick } from "@/i18n/locales";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import s from "./editorial.module.css";

const KEY = "mz_bookbar_closed";

/**
 * Phone-only bar at the bottom of an article: the linked experience, its price and a booking button.
 * Shows once the reader is a quarter into the article; hides near the end-of-article call to action
 * and for the rest of the visit once closed.
 */
export function StickyBookBar({ name, price, href, slug, serviceId, bodyId, lang }) {
	const [show, setShow] = useState(false);
	const [closed, setClosed] = useState(false);

	useEffect(() => {
		try {
			if (sessionStorage.getItem(KEY)) setClosed(true);
		} catch {}
	}, []);

	useEffect(() => {
		if (closed) return;
		const body = document.getElementById(bodyId);
		if (!body) return;
		let raf = 0;
		const check = () => {
			raf = 0;
			const r = body.getBoundingClientRect();
			const read = (window.innerHeight - r.top) / Math.max(1, r.height);
			// Visible from 25% of the text until the text ends (the final call to action takes over).
			setShow(read > 0.25 && r.bottom > window.innerHeight * 0.6);
		};
		const onScroll = () => {
			if (!raf) raf = requestAnimationFrame(check);
		};
		window.addEventListener("scroll", onScroll, { passive: true });
		check();
		return () => {
			window.removeEventListener("scroll", onScroll);
			if (raf) cancelAnimationFrame(raf);
		};
	}, [bodyId, closed]);

	if (closed) return null;

	return (
		<div className={`${s.bookBar} ${show ? s.bookBarOn : ""} ${s.noPrint}`} aria-hidden={!show}>
			<div className={s.bookBarText}>
				<strong>{name}</strong>
				{price ? <span>{price}</span> : null}
			</div>
			<a
				className={s.bookBarBtn}
				href={href}
				tabIndex={show ? 0 : -1}
				data-cta="article"
				data-article-slug={slug}
				data-service-id={serviceId}
				data-position="sticky-bar"
			>
				{mzPick(lang, { ar: "احجز", en: "Book", fr: "Réserver", tr: "Ayırt", ur: "بک کریں", ms: "Tempah", ru: "Бронь" })}
			</a>
			<button
				type="button"
				className={s.bookBarClose}
				tabIndex={show ? 0 : -1}
				aria-label={mzPick(lang, { ar: "إغلاق", en: "Close", fr: "Fermer", tr: "Kapat", ur: "بند کریں", ms: "Tutup", ru: "Закрыть" })}
				onClick={() => {
					setClosed(true);
					try {
						sessionStorage.setItem(KEY, "1");
					} catch {}
				}}
			>
				<X width={16} height={16} aria-hidden="true" />
			</button>
		</div>
	);
}
