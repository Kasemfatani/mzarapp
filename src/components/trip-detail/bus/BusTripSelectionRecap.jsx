import { pick as mzPick } from "@/i18n/locales";
import { formatBusDate } from "./busTripPricing";
import styles from "./BusTripBookingCard.module.css";

export default function BusTripSelectionRecap({
	lang = "en",
	date,
	departure,
	meetingPoint,
}) {
	const isAr = lang === "ar";
	const items = [
		departure,
		meetingPoint,
		formatBusDate(date, lang),
	].filter(Boolean);

	return (
		<div className={styles.selectionRecap} aria-label={mzPick(lang, { ar: "ملخص تفاصيل الجولة", en: "Tour selection summary", fr: "Récapitulatif de la visite choisie", tr: "Tur seçimi özeti", ur: "منتخب دورے کا خلاصہ", ms: "Ringkasan pilihan lawatan", ru: "Сводка по выбранной экскурсии" })}>
			{items.map((item, index) => (
				<span key={`${item}-${index}`}>{item}</span>
			))}
		</div>
	);
}
