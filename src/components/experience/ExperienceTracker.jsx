"use client";

import { useEffect } from "react";
import { trackViewItem } from "@/lib/analytics";

/** One view_item per experience page view (GA4, Google Ads, Snap and Meta via GTM; Meta + TikTok directly). */
export default function ExperienceTracker({ id, type, city, name, price }) {
	useEffect(() => {
		trackViewItem({ id, type, city, name, start_price: price });
	}, [id, type, city, name, price]);
	return null;
}
