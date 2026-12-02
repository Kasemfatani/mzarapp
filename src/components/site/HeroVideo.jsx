"use client";

import { useEffect, useRef } from "react";

/**
 * Background video for the homepage hero, layered over the still image (the LCP element);
 * the 18 MB video is attached only on wide screens with no data-saver / reduced-motion preference,
 * after the page has loaded, so phones never download it.
 */
export default function HeroVideo({ src }) {
	const ref = useRef(null);

	useEffect(() => {
		const v = ref.current;
		if (!v) return;
		const wide = window.matchMedia("(min-width: 1024px)").matches;
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const saveData = navigator.connection?.saveData;
		if (!wide || reduce || saveData) return;
		const start = () => {
			v.src = src;
			v.addEventListener("playing", () => (v.style.opacity = "1"), { once: true });
			v.play().catch(() => {});
		};
		if (document.readyState === "complete") {
			const t = setTimeout(start, 1200);
			return () => clearTimeout(t);
		}
		window.addEventListener("load", start, { once: true });
		return () => window.removeEventListener("load", start);
	}, [src]);

	return (
		<video
			ref={ref}
			muted
			loop
			playsInline
			preload="none"
			aria-hidden="true"
			tabIndex={-1}
			style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0, transition: "opacity .6s" }}
		/>
	);
}
