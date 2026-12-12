"use client";

import { pick as mzPick } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { pushDataLayer } from "@/lib/analytics";
import s from "./editorial.module.css";

function useActiveId(ids) {
	const [active, setActive] = useState(ids[0] || "");
	useEffect(() => {
		if (!ids.length) return;
		let raf = 0;
		const update = () => {
			raf = 0;
			// The last heading above the reading line (35% of the viewport) wins.
			let current = ids[0];
			const line = window.innerHeight * 0.35;
			for (const id of ids) {
				const el = document.getElementById(id);
				if (el && el.getBoundingClientRect().top < line) current = id;
			}
			setActive(current);
		};
		const onScroll = () => {
			if (!raf) raf = requestAnimationFrame(update);
		};
		update();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => {
			window.removeEventListener("scroll", onScroll);
			if (raf) cancelAnimationFrame(raf);
		};
	}, [ids]);
	return active;
}

function TocList({ items, active, onPick }) {
	return (
		<ol className={s.tocList}>
			{items.map((it) => (
				<li key={it.id}>
					<a
						href={`#${it.id}`}
						aria-current={active === it.id ? "true" : undefined}
						onClick={() => onPick(it)}
					>
						{it.label}
					</a>
				</li>
			))}
		</ol>
	);
}

/** Desktop: sticky sidebar. Mobile: collapsible panel above the article body. */
export function Toc({ items, isAr, variant, ctaHref, ctaLabel = "", slug, serviceId }) {
	const __loc = useMzLocale();
	const ids = useRef(items.map((i) => i.id)).current;
	const active = useActiveId(ids);
	const details = useRef(null);
	const title = mzPick(__loc, { ar: "محتويات المقال", en: "In this article", fr: "Dans cet article", tr: "Bu makalede", ur: "اس مضمون میں", ms: "Dalam artikel ini", ru: "В статье" });

	const onPick = (it) => {
		pushDataLayer({ event: "article_toc_click", toc_target: it.id, toc_variant: variant });
		if (details.current) details.current.open = false;
	};

	if (!items.length) return null;

	if (variant === "mobile") {
		return (
			<details ref={details} className={s.mobileToc}>
				<summary>
					<span>{title}</span>
					<ChevronDown width={20} height={20} aria-hidden="true" />
				</summary>
				<nav aria-label={title}>
					<TocList items={items} active={active} onPick={onPick} />
				</nav>
			</details>
		);
	}

	return (
		<nav className={s.toc} aria-labelledby="mz-toc-title">
			<p id="mz-toc-title" className={s.tocTitle}>
				{title}
			</p>
			<TocList items={items} active={active} onPick={onPick} />
			{ctaHref ? (
				<a
					className={s.tocCta}
					href={ctaHref}
					data-cta="article"
					data-article-slug={slug || undefined}
					data-service-id={serviceId || undefined}
					data-position="toc"
				>
					{ctaLabel
						? mzPick(__loc, { ar: "احجز التجربة", en: "Book the experience", fr: "Réserver l'expérience", tr: "Deneyimi ayırtın", ur: "تجربہ بک کریں", ms: "Tempah pengalaman", ru: "Забронировать" })
						: mzPick(__loc, { ar: "استكشف تجارب مزار", en: "Explore Mzar experiences", fr: "Découvrir les expériences Mzar", tr: "Mzar deneyimlerini keşfedin", ur: "مزار کے تجربات دیکھیں", ms: "Terokai pengalaman Mzar", ru: "Смотреть программы Mzar" })}
					{ctaLabel ? <small className={s.tocCtaPrice}>{ctaLabel}</small> : null}
				</a>
			) : null}
		</nav>
	);
}
