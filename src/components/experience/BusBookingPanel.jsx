"use client";

import { busTripCopy } from "@/components/trip-detail/bus/busTripContent";
import BusTripBookingSection from "@/components/trip-detail/bus/BusTripBookingSection";
import styles from "@/components/trip-detail/bus/BusTripDetail.module.css";

/** The bus tour booking form inside the unified experience page. */
export default function BusBookingPanel({ lang = "ar", busData, isSaudi = true, countryCode = "SA" }) {
	const copy = busTripCopy[lang === "ar" ? "ar" : "en"];
	return (
		<div className={styles.page} style={{ padding: 0, background: "transparent" }}>
			<BusTripBookingSection copy={copy} lang={lang} busData={busData} isSaudi={isSaudi} countryCode={countryCode} selectedDeparture="evening" sidebar />
		</div>
	);
}
