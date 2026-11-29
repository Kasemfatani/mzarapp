"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { captureTouch, captureCtaClick } from "@/lib/attribution";

// Records the visit source once per page load and listens for clicks on
// elements carrying data-cta (article booking buttons).
export default function AttributionCapture() {
	const pathname = usePathname();

	useEffect(() => {
		captureTouch();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	useEffect(() => {
		const onClick = (e) => {
			const el = e.target?.closest?.("[data-cta]");
			if (el) captureCtaClick(el);
		};
		document.addEventListener("click", onClick, { capture: true });
		return () => document.removeEventListener("click", onClick, { capture: true });
	}, [pathname]);

	return null;
}
