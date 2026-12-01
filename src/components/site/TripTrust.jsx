import TrustBar from "./TrustBar";
import Authorities from "./Authorities";
import s from "./site.module.css";

/** "Book with confidence" block shown on every experience page. */
export default function TripTrust({ lang = "ar" }) {
	const isAr = lang === "ar";
	return (
		<section
			aria-labelledby="trip-trust-title"
			dir={isAr ? "rtl" : "ltr"}
			style={{ maxWidth: 1180, margin: "40px auto", padding: "0 20px" }}
		>
			<h2 id="trip-trust-title" style={{ margin: "0 0 14px", fontSize: 22, fontWeight: 700, color: "#142735" }}>
				{isAr ? "احجز بثقة" : "Book with confidence"}
			</h2>
			<div style={{ display: "grid", gap: 18, alignItems: "center" }} className={s.tripTrustGrid}>
				<TrustBar lang={lang} />
				<Authorities lang={lang} />
			</div>
		</section>
	);
}
