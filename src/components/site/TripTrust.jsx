import TrustBar from "./TrustBar";

/** "Book with confidence" block shown on every experience page (authority logos are in the footer). */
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
			<div style={{ maxWidth: 720 }}>
				<TrustBar lang={lang} />
			</div>
		</section>
	);
}
