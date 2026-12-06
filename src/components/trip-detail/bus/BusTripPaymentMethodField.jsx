import { pick as mzPick } from "@/i18n/locales";
import { BUS_CASH_FEE_SAR } from "./busTripPricing";
import styles from "./BusTripBookingCard.module.css";

export default function BusTripPaymentMethodField({
	lang = "en",
	value = "online",
	onChange,
	disabled = false,
}) {
	const isAr = lang === "ar";
	const methods = [
		{
			id: "online",
			label: mzPick(lang, { ar: "أونلاين", en: "Online", fr: "En ligne", tr: "Çevrimiçi", ur: "آن لائن", ms: "Dalam talian", ru: "Онлайн" }),
		detail: mzPick(lang, { ar: "دون رسوم إضافية", en: "No extra fee", fr: "Sans frais supplémentaires", tr: "Ek ücret yok", ur: "کوئی اضافی فیس نہیں", ms: "Tiada caj tambahan", ru: "Без доплат" }),
		},
		{
			id: "cash",
			label: mzPick(lang, { ar: "نقدًا", en: "Cash", fr: "Espèces", tr: "Nakit", ur: "نقد", ms: "Tunai", ru: "Наличные" }),
			detail: mzPick(lang, { ar: `+ ${BUS_CASH_FEE_SAR} ريال للحجز`, en: `+ SAR ${BUS_CASH_FEE_SAR} per booking`, fr: `+ ${BUS_CASH_FEE_SAR} SAR par réservation`, tr: `+ rezervasyon başına ${BUS_CASH_FEE_SAR} SAR`, ur: `+ فی بُکنگ ${BUS_CASH_FEE_SAR} ریال`, ms: `+ SAR ${BUS_CASH_FEE_SAR} setiap tempahan`, ru: `+ ${BUS_CASH_FEE_SAR} SAR за бронирование` }),
		},
	];

	return (
		<fieldset className={styles.paymentMethods} disabled={disabled}>
			<legend>{mzPick(lang, { ar: "طريقة الدفع *", en: "Payment method *", fr: "Mode de paiement *", tr: "Ödeme yöntemi *", ur: "ادائیگی کا طریقہ *", ms: "Kaedah pembayaran *", ru: "Способ оплаты *" })}</legend>
			<div className={styles.paymentChoices}>
				{methods.map((method) => {
					const selected = value === method.id;
					return (
						<label
							key={method.id}
							className={`${styles.paymentChoice} ${selected ? styles.selectedPaymentChoice : ""}`}
						>
							<input
								type="radio"
								name="bus-payment-method"
								value={method.id}
								checked={selected}
								onChange={() => onChange?.(method.id)}
							/>
							<span className={styles.paymentChoiceCopy}>
								<strong>{method.label}</strong>
								<small>{method.detail}</small>
							</span>
						</label>
					);
				})}
			</div>
		</fieldset>
	);
}
