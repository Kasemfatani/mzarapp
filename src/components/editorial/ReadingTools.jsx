"use client";

import { pick as mzPick } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";
import { useEffect, useRef, useState } from "react";
import { ArrowUp, AArrowDown, AArrowUp, Moon, Sun, Type, RotateCcw } from "lucide-react";
import { pushDataLayer } from "@/lib/analytics";
import s from "./editorial.module.css";

const SCALES = [0.9, 1, 1.12, 1.25];
const KEY = "mzar:article-scale";

function readScale() {
	try {
		const v = Number(window.localStorage.getItem(KEY));
		return SCALES.includes(v) ? v : 1;
	} catch {
		return 1;
	}
}

/** Reading progress bar + back-to-top button (rendered once per article). */
export function ProgressAndTop({ isAr }) {
	const __loc = useMzLocale();
	const bar = useRef(null);
	const [showTop, setShowTop] = useState(false);

	useEffect(() => {
		let raf = 0;
		const update = () => {
			raf = 0;
			const doc = document.documentElement;
			const max = doc.scrollHeight - window.innerHeight;
			const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
			if (bar.current) bar.current.style.transform = `scaleX(${p})`;
			setShowTop(window.scrollY > 900);
		};
		const onScroll = () => {
			if (!raf) raf = requestAnimationFrame(update);
		};
		update();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);
		return () => {
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
			if (raf) cancelAnimationFrame(raf);
		};
	}, []);

	return (
		<>
			<div className={s.progress} aria-hidden="true">
				<span ref={bar} />
			</div>
			<button
				type="button"
				className={s.toTop}
				data-show={showTop ? "true" : "false"}
				aria-label={mzPick(__loc, { ar: "العودة إلى الأعلى", en: "Back to top", fr: "Haut de page", tr: "Başa dön", ur: "اوپر جائیں", ms: "Kembali ke atas", ru: "Наверх" })}
				tabIndex={showTop ? 0 : -1}
				onClick={() => {
					const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
					window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
					pushDataLayer({ event: "article_back_to_top" });
				}}
			>
				<ArrowUp width={20} height={20} aria-hidden="true" />
			</button>
		</>
	);
}

export const SCALE_KEY = KEY;
export const THEME_KEY = "mzar:reading-theme";
export const LH_KEY = "mzar:reading-lh";
const THEMES = ["light", "warm", "dark"];
const LHS = { tight: 1.75, normal: 1.95, loose: 2.2 };

function read(key, allowed, fallback) {
	try {
		const v = window.localStorage.getItem(key);
		return allowed.includes(v) ? v : fallback;
	} catch {
		return fallback;
	}
}
function save(key, value) {
	try {
		window.localStorage.setItem(key, String(value));
	} catch {}
}
function applyTheme(theme) {
	const html = document.documentElement;
	if (theme === "light") delete html.dataset.mzTheme;
	else html.dataset.mzTheme = theme;
}

/**
 * Runs while the page is parsed (before paint) so saved reading settings never flash.
 * Rendered as the first child of the article root.
 */
export function ReadingPrefsScript() {
	const code = `(function(){try{var ls=window.localStorage,a=document.currentScript&&document.currentScript.parentElement;var t=ls.getItem("${THEME_KEY}");if(t==="dark"||t==="warm")document.documentElement.setAttribute("data-mz-theme",t);var s=Number(ls.getItem("${KEY}"));if(a&&[${SCALES.join(",")}].indexOf(s)>-1)a.style.setProperty("--mz-scale",String(s));var l=ls.getItem("${LH_KEY}"),m=${JSON.stringify(LHS)};if(a&&m[l])a.style.setProperty("--mz-lh",String(m[l]));}catch(e){}})();`;
	return <script dangerouslySetInnerHTML={{ __html: code }} />;
}

/**
 * Reading settings, kept in this browser: text size (A− / A+), day / warm / night mode, line spacing.
 * A quick day/night toggle sits next to the settings button.
 */
export function ReadingControls({ isAr, rootId }) {
	const __loc = useMzLocale();
	const [scale, setScale] = useState(1);
	const [theme, setTheme] = useState("light");
	const [lh, setLh] = useState("normal");
	const [open, setOpen] = useState(false);
	const wrap = useRef(null);

	useEffect(() => {
		setScale(readScale());
		const th = read(THEME_KEY, THEMES, "light");
		setTheme(th);
		applyTheme(th);
		setLh(read(LH_KEY, Object.keys(LHS), "normal"));
		// The theme belongs to reading pages only: other pages stay as designed.
		return () => applyTheme("light");
	}, []);

	useEffect(() => {
		if (!open) return;
		const onDown = (e) => {
			if (wrap.current && !wrap.current.contains(e.target)) setOpen(false);
		};
		const onKey = (e) => e.key === "Escape" && setOpen(false);
		document.addEventListener("pointerdown", onDown);
		document.addEventListener("keydown", onKey);
		return () => {
			document.removeEventListener("pointerdown", onDown);
			document.removeEventListener("keydown", onKey);
		};
	}, [open]);

	const root = () => document.getElementById(rootId);
	const setSize = (next) => {
		setScale(next);
		root()?.style.setProperty("--mz-scale", String(next));
		save(KEY, next);
		pushDataLayer({ event: "article_font_size", font_scale: next });
	};
	const step = (dir) => {
		const i = SCALES.indexOf(scale);
		const next = SCALES[Math.min(SCALES.length - 1, Math.max(0, i + dir))];
		if (next !== scale) setSize(next);
	};
	const pickTheme = (next) => {
		setTheme(next);
		applyTheme(next);
		save(THEME_KEY, next);
		pushDataLayer({ event: "article_theme", reading_theme: next });
	};
	const pickLh = (next) => {
		setLh(next);
		root()?.style.setProperty("--mz-lh", String(LHS[next]));
		save(LH_KEY, next);
		pushDataLayer({ event: "article_line_height", line_height: next });
	};
	const reset = () => {
		setSize(1);
		pickLh("normal");
		pickTheme("light");
	};

	const L = mzPick(__loc, { ar: { tools: "إعدادات القراءة", size: "حجم الخط", smaller: "تصغير الخط", larger: "تكبير الخط", mode: "وضع القراءة", light: "نهاري", warm: "دافئ", dark: "ليلي", spacing: "تباعد الأسطر", tight: "متقارب", normal: "مريح", loose: "واسع", reset: "استعادة الإعدادات", night: "الوضع الليلي", day: "الوضع النهاري" }, en: { tools: "Reading settings", size: "Text size", smaller: "Smaller text", larger: "Larger text", mode: "Reading mode", light: "Day", warm: "Warm", dark: "Night", spacing: "Line spacing", tight: "Compact", normal: "Comfortable", loose: "Airy", reset: "Reset settings", night: "Night mode", day: "Day mode" }, fr: { tools: "Paramètres de lecture", size: "Taille du texte", smaller: "Texte plus petit", larger: "Texte plus grand", mode: "Mode de lecture", light: "Jour", warm: "Chaud", dark: "Nuit", spacing: "Interligne", tight: "Serré", normal: "Confortable", loose: "Aéré", reset: "Réinitialiser", night: "Mode nuit", day: "Mode jour" }, tr: { tools: "Okuma ayarları", size: "Yazı boyutu", smaller: "Daha küçük yazı", larger: "Daha büyük yazı", mode: "Okuma modu", light: "Gündüz", warm: "Sıcak", dark: "Gece", spacing: "Satır aralığı", tight: "Sıkı", normal: "Rahat", loose: "Geniş", reset: "Ayarları sıfırla", night: "Gece modu", day: "Gündüz modu" }, ur: { tools: "پڑھنے کی ترتیبات", size: "متن کا سائز", smaller: "چھوٹا متن", larger: "بڑا متن", mode: "پڑھنے کا موڈ", light: "دن", warm: "گرم", dark: "رات", spacing: "سطروں کا فاصلہ", tight: "کم", normal: "آرام دہ", loose: "کشادہ", reset: "ترتیبات ری سیٹ کریں", night: "نائٹ موڈ", day: "ڈے موڈ" }, ms: { tools: "Tetapan bacaan", size: "Saiz teks", smaller: "Teks lebih kecil", larger: "Teks lebih besar", mode: "Mod bacaan", light: "Siang", warm: "Hangat", dark: "Malam", spacing: "Jarak baris", tight: "Rapat", normal: "Selesa", loose: "Lapang", reset: "Set semula tetapan", night: "Mod malam", day: "Mod siang" }, ru: { tools: "Настройки чтения", size: "Размер текста", smaller: "Меньше", larger: "Больше", mode: "Режим чтения", light: "День", warm: "Тёплый", dark: "Ночь", spacing: "Межстрочный интервал", tight: "Плотный", normal: "Удобный", loose: "Свободный", reset: "Сбросить настройки", night: "Ночной режим", day: "Дневной режим" } });

	return (
		<div ref={wrap} className={`${s.readWrap} ${s.noPrint}`} role="group" aria-label={L.tools}>
			<button
				type="button"
				className={s.iconBtn}
				onClick={() => pickTheme(theme === "dark" ? "light" : "dark")}
				aria-pressed={theme === "dark"}
				aria-label={theme === "dark" ? L.day : L.night}
				title={theme === "dark" ? L.day : L.night}
			>
				{theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
			</button>
			<button
				type="button"
				className={s.iconBtn}
				onClick={() => setOpen((v) => !v)}
				aria-expanded={open}
				aria-controls="mz-reading-panel"
				aria-label={L.tools}
				title={L.tools}
			>
				<Type aria-hidden="true" />
			</button>
			{open ? (
				<div id="mz-reading-panel" className={s.readPanel} role="dialog" aria-label={L.tools}>
					<p className={s.readLabel}>{L.size}</p>
					<div className={s.readRow}>
						<button type="button" className={s.readBtn} onClick={() => step(-1)} disabled={scale === SCALES[0]} aria-label={L.smaller}>
							<AArrowDown aria-hidden="true" />
						</button>
						<output className={s.readValue} aria-live="polite">
							{Math.round(scale * 100)}%
						</output>
						<button type="button" className={s.readBtn} onClick={() => step(1)} disabled={scale === SCALES[SCALES.length - 1]} aria-label={L.larger}>
							<AArrowUp aria-hidden="true" />
						</button>
					</div>
					<p className={s.readLabel}>{L.mode}</p>
					<div className={s.readSeg} role="radiogroup" aria-label={L.mode}>
						{THEMES.map((th) => (
							<button key={th} type="button" role="radio" aria-checked={theme === th} className={s.readOpt} data-swatch={th} onClick={() => pickTheme(th)}>
								<span className={s.swatch} aria-hidden="true" />
								{L[th]}
							</button>
						))}
					</div>
					<p className={s.readLabel}>{L.spacing}</p>
					<div className={s.readSeg} role="radiogroup" aria-label={L.spacing}>
						{Object.keys(LHS).map((k) => (
							<button key={k} type="button" role="radio" aria-checked={lh === k} className={s.readOpt} onClick={() => pickLh(k)}>
								{L[k]}
							</button>
						))}
					</div>
					<button type="button" className={s.readReset} onClick={reset}>
						<RotateCcw aria-hidden="true" /> {L.reset}
					</button>
				</div>
			) : null}
		</div>
	);
}
