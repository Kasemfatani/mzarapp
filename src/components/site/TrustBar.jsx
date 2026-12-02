import { BadgeCheck, CreditCard, RotateCcw, FileText } from "lucide-react";
import s from "./site.module.css";

export const MOT_LICENSE = "73104705";
export const CR_NUMBER = "4031282010";

/** Licence, payment and policies, shown next to booking on experience pages. */
export default function TrustBar({ lang = "ar" }) {
	const isAr = lang === "ar";
	const l = (p) => `/${lang}${p}`;
	return (
		<aside className={s.trust} aria-label={isAr ? "الثقة والسياسات" : "Trust and policies"}>
			<div className={s.trustRow}>
				<BadgeCheck aria-hidden="true" />
				<span>
					{isAr
						? `مرخّصة من وزارة السياحة، رقم الترخيص ${MOT_LICENSE}`
						: `Licensed by the Ministry of Tourism, licence no. ${MOT_LICENSE}`}
				</span>
			</div>
			<div className={s.trustRow}>
				<CreditCard aria-hidden="true" />
				<span>{isAr ? "دفع آمن عبر مدى وبطاقات Visa وMastercard" : "Secure payment with mada, Visa and Mastercard"}</span>
			</div>
			<div className={s.trustRow}>
				<RotateCcw aria-hidden="true" />
				<span>
					{isAr ? "اطّلع على " : "Read the "}
					<a href={l("/cancellation-policy")}>{isAr ? "سياسة الإلغاء والاسترجاع" : "cancellation and refund policy"}</a>
					{isAr ? " قبل الحجز" : " before booking"}
				</span>
			</div>
			<div className={s.trustRow}>
				<FileText aria-hidden="true" />
				<span>
					<a href={l("/terms-and-conditions")}>{isAr ? "الشروط والأحكام" : "Terms and conditions"}</a>
					{" · "}
					<a href={l("/privacy-policy")}>{isAr ? "سياسة الخصوصية" : "Privacy policy"}</a>
				</span>
			</div>
		</aside>
	);
}
