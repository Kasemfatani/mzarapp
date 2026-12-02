"use client";

import { useCallback, useEffect, useState } from "react";
import { haramTripCopy } from "@/components/trip-detail/haram/haramTripContent";
import { getHaramSchedule } from "@/components/trip-detail/haram/haramTripSchedule";
import HaramTripBookingSection from "@/components/trip-detail/haram/HaramTripBookingSection";
import styles from "@/components/trip-detail/haram/HaramTripDetail.module.css";

/** The Grand Mosque booking form (live schedule) inside the unified experience page. */
export default function HaramBookingPanel({ lang = "ar", bookingData, initialSchedule, countryCode = "SA" }) {
	const copy = haramTripCopy[lang === "ar" ? "ar" : "en"];
	const [schedule, setSchedule] = useState(initialSchedule || null);
	const refresh = useCallback(() => setSchedule(getHaramSchedule(bookingData, new Date())), [bookingData]);
	useEffect(() => {
		refresh();
		const timer = window.setInterval(refresh, 30_000);
		window.addEventListener("focus", refresh);
		return () => {
			window.clearInterval(timer);
			window.removeEventListener("focus", refresh);
		};
	}, [refresh]);
	return (
		<div className={styles.page} style={{ padding: 0, background: "transparent" }}>
			<HaramTripBookingSection copy={copy} lang={lang} bookingData={bookingData} schedule={schedule} onScheduleChange={setSchedule} countryCode={countryCode} />
		</div>
	);
}
