import { pick as mzPick } from "@/i18n/locales";
import { BUS_CASH_FEE_SAR, BUS_SAR_PER_USD, formatBusMoney, getBusTripQuote } from "./busTripPricing";
import styles from "./BusTripBookingCard.module.css";

export function BusTripPriceSummary({
	adultPrice = 0,
	quantity = 1,
	tax = 0,
	promoDiscountPercent = 0,
	paymentMethod = "online",
	lang = "en",
}) {
	const isAr = lang === "ar";
	const quote = getBusTripQuote({
		adultUnitPrice: adultPrice,
		adultCount: quantity,
		taxRate: tax,
		promoDiscountPercent,
		paymentMethod,
	});
	const price = (value) => formatBusMoney(value, lang);

	return (
		<section className={styles.priceSummary} aria-live="polite" aria-labelledby="bus-price-summary-title">
			<div className={styles.priceLines}>
				<div>
					<span>{quantity} × {price(quote.unitGrossSAR)}</span>
					<strong>{price(quote.subtotalSAR)}</strong>
				</div>
				{quote.discountSAR > 0 && (
					<div className={styles.discountLine}>
						<span>{mzPick(lang, { ar: "خصم كود الترويج", en: "Promo code discount", fr: "Réduction du code promo", tr: "Promosyon kodu indirimi", ur: "پرومو کوڈ رعایت", ms: "Diskaun kod promo", ru: "Скидка по промокоду" })}</span>
						<strong>− {price(quote.discountSAR)}</strong>
					</div>
				)}
				{paymentMethod === "cash" && (
					<div className={styles.cashFeeLine}>
						<span>{mzPick(lang, { ar: "رسوم الدفع النقدي", en: "Cash payment fee", fr: "Frais de paiement en espèces", tr: "Nakit ödeme ücreti", ur: "نقد ادائیگی کی فیس", ms: "Caj bayaran tunai", ru: "Сбор за оплату наличными" })}</span>
						<strong>+ {price(BUS_CASH_FEE_SAR)}</strong>
					</div>
				)}
			</div>
			<div className={styles.finalTotal}>
				<div>
					<strong id="bus-price-summary-title">{mzPick(lang, { ar: "الإجمالي النهائي", en: "Final total", fr: "Total final", tr: "Son toplam", ur: "حتمی کل", ms: "Jumlah akhir", ru: "Итого к оплате" })}</strong>
					<span>{mzPick(lang, { ar: "شامل الضريبة والرسوم", en: "Tax and fees included", fr: "Taxes et frais inclus", tr: "Vergi ve ücretler dahil", ur: "ٹیکس اور فیس شامل", ms: "Termasuk cukai dan caj", ru: "Налоги и сборы включены" })}</span>
				</div>
				<strong aria-live="polite">{price(quote.totalSAR)}</strong>
			</div>
			{!isAr && (
				<p className={styles.currencyNote}>
					{"USD equivalent at SAR " + BUS_SAR_PER_USD + " = $1. Charged in SAR: "}
					<strong>{quote.totalSAR.toFixed(2)} SAR</strong>
					{paymentMethod === "cash" ? ". Pay this SAR amount in cash." : "."}
				</p>
			)}
		</section>
	);
}
