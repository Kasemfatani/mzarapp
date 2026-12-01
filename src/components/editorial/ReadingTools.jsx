"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, Printer, AArrowDown, AArrowUp } from "lucide-react";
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
				aria-label={isAr ? "العودة إلى الأعلى" : "Back to top"}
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

/** Font size (A− / A+) and print. The scale is a CSS variable on the article root. */
export function ReadingControls({ isAr, rootId }) {
	const [scale, setScale] = useState(1);

	useEffect(() => {
		const v = readScale();
		setScale(v);
		document.getElementById(rootId)?.style.setProperty("--mz-scale", String(v));
	}, [rootId]);

	const apply = (dir) => {
		const i = SCALES.indexOf(scale);
		const next = SCALES[Math.min(SCALES.length - 1, Math.max(0, i + dir))];
		if (next === scale) return;
		setScale(next);
		document.getElementById(rootId)?.style.setProperty("--mz-scale", String(next));
		try {
			window.localStorage.setItem(KEY, String(next));
		} catch {}
		pushDataLayer({ event: "article_font_size", font_scale: next });
	};

	return (
		<div className={`${s.iconBtns} ${s.noPrint}`} role="group" aria-label={isAr ? "أدوات القراءة" : "Reading tools"}>
			<button
				type="button"
				className={s.iconBtn}
				onClick={() => apply(-1)}
				disabled={scale === SCALES[0]}
				aria-label={isAr ? "تصغير حجم الخط" : "Decrease text size"}
			>
				<AArrowDown aria-hidden="true" />
			</button>
			<button
				type="button"
				className={s.iconBtn}
				onClick={() => apply(1)}
				disabled={scale === SCALES[SCALES.length - 1]}
				aria-label={isAr ? "تكبير حجم الخط" : "Increase text size"}
			>
				<AArrowUp aria-hidden="true" />
			</button>
			<button
				type="button"
				className={s.iconBtn}
				onClick={() => {
					pushDataLayer({ event: "article_print" });
					window.print();
				}}
				aria-label={isAr ? "طباعة المقال" : "Print article"}
			>
				<Printer aria-hidden="true" />
			</button>
		</div>
	);
}
