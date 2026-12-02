"use client";

import { useEffect } from "react";
import { trackContentView } from "@/lib/analytics";

/** Reading signal for articles and landmark pages (interest audiences, retargeting). */
export default function ContentTracker({ kind, title, category, slug }) {
	useEffect(() => {
		trackContentView({ kind, title, category, slug });
	}, [kind, title, category, slug]);
	return null;
}
