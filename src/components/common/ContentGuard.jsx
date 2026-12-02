"use client";

import { useEffect } from "react";

const EDITABLE = "input, textarea, select, [contenteditable], [contenteditable=\"true\"]";
const BLOCKED_KEYS = new Set(["c", "x", "a", "s", "p", "u"]);

function editable(target) {
	return target instanceof Element && !!target.closest(EDITABLE);
}

/**
 * Stops copying of site content: text selection, copy/cut, right-click, image dragging,
 * the copy/save/print/view-source shortcuts and printing. Form fields keep working.
 * The text stays in the HTML, so search engines and AI answer engines can still read and cite it.
 */
export default function ContentGuard() {
	useEffect(() => {
		const block = (e) => {
			if (editable(e.target)) return;
			e.preventDefault();
		};
		const onCopy = (e) => {
			if (editable(e.target)) return;
			e.preventDefault();
			try {
				e.clipboardData?.setData("text/plain", `${location.origin}${location.pathname}`);
			} catch {}
		};
		const onKey = (e) => {
			if (!(e.ctrlKey || e.metaKey) || editable(e.target)) return;
			if (BLOCKED_KEYS.has(String(e.key).toLowerCase())) e.preventDefault();
		};
		document.addEventListener("copy", onCopy, true);
		document.addEventListener("cut", onCopy, true);
		document.addEventListener("contextmenu", block, true);
		document.addEventListener("dragstart", block, true);
		document.addEventListener("selectstart", block, true);
		document.addEventListener("keydown", onKey, true);
		return () => {
			document.removeEventListener("copy", onCopy, true);
			document.removeEventListener("cut", onCopy, true);
			document.removeEventListener("contextmenu", block, true);
			document.removeEventListener("dragstart", block, true);
			document.removeEventListener("selectstart", block, true);
			document.removeEventListener("keydown", onKey, true);
		};
	}, []);
	return null;
}
