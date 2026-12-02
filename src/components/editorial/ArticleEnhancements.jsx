"use client";

import { pick as mzPick } from "@/i18n/locales";
import { useEffect, useRef, useState } from "react";
import { pushDataLayer } from "@/lib/analytics";
import s from "./editorial.module.css";

/**
 * Client-side enhancements for the server-rendered article:
 *  - counts the view (same endpoint the old template used),
 *  - analytics: article_view, scroll depth 25/50/75/100, CTA, FAQ and related clicks,
 *  - image lightbox for images in the article body.
 * Everything here is progressive: the article reads fine without JavaScript.
 */
export function ArticleEnhancements({ rootId, bodyId, slug, lang, BLOG_URL, isAr }) {
	const dialog = useRef(null);
	const [img, setImg] = useState(null);

	// View counter + article_view
	useEffect(() => {
		pushDataLayer({ event: "article_view", article_slug: slug, article_lang: lang });
		if (!slug || !BLOG_URL) return;
		fetch(`${BLOG_URL.replace(/\/$/, "")}/api/blogs/${slug}/view`, {
			method: "POST",
			headers: { lang },
			keepalive: true,
		}).catch(() => {});
	}, [slug, lang, BLOG_URL]);

	// Scroll depth on the article body
	useEffect(() => {
		const body = document.getElementById(bodyId);
		if (!body) return;
		const sent = new Set();
		let raf = 0;
		const check = () => {
			raf = 0;
			const r = body.getBoundingClientRect();
			const read = (window.innerHeight - r.top) / Math.max(1, r.height);
			for (const d of [25, 50, 75, 100]) {
				if (read * 100 >= d && !sent.has(d)) {
					sent.add(d);
					pushDataLayer({ event: "article_scroll_depth", percent: d, article_slug: slug });
				}
			}
		};
		const onScroll = () => {
			if (!raf) raf = requestAnimationFrame(check);
		};
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => {
			window.removeEventListener("scroll", onScroll);
			if (raf) cancelAnimationFrame(raf);
		};
	}, [bodyId, slug]);

	// Delegated clicks: CTAs, related links, FAQ, lightbox
	useEffect(() => {
		const root = document.getElementById(rootId);
		if (!root) return;
		const onClick = (e) => {
			const target = e.target instanceof Element ? e.target : null;
			if (!target) return;
			const cta = target.closest("[data-cta]");
			if (cta) {
				pushDataLayer({
					event: "article_cta_click",
					cta_position: cta.getAttribute("data-position") || "",
					article_slug: slug,
				});
			}
			const rel = target.closest("[data-related]");
			if (rel) {
				pushDataLayer({
					event: "article_related_click",
					related_type: rel.getAttribute("data-related"),
					related_target: rel.getAttribute("href") || "",
				});
			}
			const zoom = target.closest(`#${bodyId} img[data-zoom]`);
			if (zoom && !zoom.closest("a")) {
				const fig = zoom.closest("figure");
				setImg({
					src: zoom.getAttribute("src"),
					alt: zoom.getAttribute("alt") || "",
					caption: fig?.querySelector("figcaption")?.textContent || "",
				});
				pushDataLayer({ event: "article_image_zoom" });
			}
		};
		const onToggle = (e) => {
			const d = e.target;
			if (d instanceof HTMLDetailsElement && d.open && d.dataset.faq !== undefined) {
				pushDataLayer({ event: "article_faq_open", faq_index: Number(d.dataset.faq) });
			}
		};
		root.addEventListener("click", onClick);
		root.addEventListener("toggle", onToggle, true);
		return () => {
			root.removeEventListener("click", onClick);
			root.removeEventListener("toggle", onToggle, true);
		};
	}, [rootId, bodyId, slug]);

	useEffect(() => {
		const d = dialog.current;
		if (!d) return;
		if (img && !d.open) d.showModal?.();
		if (!img && d.open) d.close();
	}, [img]);

	return (
		<dialog
			ref={dialog}
			className={s.lightbox}
			aria-label={mzPick(lang, { ar: "عرض الصورة", en: "Image viewer", fr: "Visionneuse d'images", tr: "Resim görüntüleyici", ur: "تصویر دیکھیں", ms: "Pemapar imej", ru: "Просмотр изображения" })}
			onClose={() => setImg(null)}
			onClick={(e) => {
				if (e.target === e.currentTarget || e.target.tagName === "IMG") setImg(null);
			}}
		>
			{img ? (
				<>
					<button type="button" className={s.lightboxClose} onClick={() => setImg(null)} aria-label={mzPick(lang, { ar: "إغلاق", en: "Close", fr: "Fermer", tr: "Kapat", ur: "بند کریں", ms: "Tutup", ru: "Закрыть" })}>
						×
					</button>
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img src={img.src} alt={img.alt} />
					{img.caption ? <p>{img.caption}</p> : null}
				</>
			) : null}
		</dialog>
	);
}
