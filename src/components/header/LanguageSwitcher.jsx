"use client";

import { useEffect, useRef, useState } from "react";
import { Globe, ChevronDown } from "lucide-react";
import { LOCALES, LOCALE_META, isArEnOnlyPath } from "@/i18n/locales";

/**
 * Language menu for the header: the site's seven languages, each linking to the same page in that
 * language (articles and campaign pages exist in Arabic and English only, so only those two show there).
 * Plain links, so search engines also see every language version.
 */
export default function LanguageSwitcher({ locale, barePath, getSwitchPath, variant = "topbar" }) {
	const [open, setOpen] = useState(false);
	const ref = useRef(null);
	const langs = isArEnOnlyPath(barePath) ? ["ar", "en"] : LOCALES;

	useEffect(() => {
		if (!open) return;
		const close = (e) => {
			if (ref.current && !ref.current.contains(e.target)) setOpen(false);
		};
		const esc = (e) => e.key === "Escape" && setOpen(false);
		document.addEventListener("mousedown", close);
		document.addEventListener("keydown", esc);
		return () => {
			document.removeEventListener("mousedown", close);
			document.removeEventListener("keydown", esc);
		};
	}, [open]);

	// Article URLs differ per language; the article page links to its own translation.
	if (barePath.startsWith("/blog/")) return null;
	const current = LOCALE_META[locale] || LOCALE_META.en;
	const isTop = variant === "topbar";

	return (
		<div ref={ref} className={`mz-lang ${isTop ? "mz-lang--top" : "mz-lang--menu"}`}>
			<button
				type="button"
				className={isTop ? "mz-topbar__lang" : "mz-lang__btn"}
				aria-haspopup="listbox"
				aria-expanded={open}
				aria-label="Language / اللغة"
				onClick={() => setOpen((v) => !v)}
			>
				<Globe size={isTop ? 15 : 18} aria-hidden="true" />
				<span lang={locale}>{current.name}</span>
				<ChevronDown size={14} aria-hidden="true" />
			</button>
			{open && (
				<ul className="mz-lang__list" role="listbox" aria-label="Language">
					{langs.map((l) => (
						<li key={l} role="option" aria-selected={l === locale}>
							<a
								href={getSwitchPath(l)}
								hrefLang={l}
								lang={l}
								dir={LOCALE_META[l].dir}
								className={l === locale ? "is-current" : undefined}
								onClick={() => {
									try {
										document.cookie = `lang=${l}; path=/; max-age=31536000; samesite=lax`;
									} catch {}
								}}
							>
								{LOCALE_META[l].name}
							</a>
						</li>
					))}
				</ul>
			)}
		</div>
	);
}
