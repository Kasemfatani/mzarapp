import { pick as mzPick } from "@/i18n/locales";
import { BadgeCheck, CreditCard, RotateCcw, FileText } from "lucide-react";
import s from "./site.module.css";

export const MOT_LICENSE = "73104705";
export const CR_NUMBER = "4031282010";

/** Licence, payment and policies, shown next to booking on experience pages. */
export default function TrustBar({ lang = "ar", licence = "tourism" }) {
	const isAr = lang === "ar";
	const l = (p) => `/${lang}${p}`;
	return (
		<aside className={s.trust} aria-label={mzPick(lang, { ar: "الثقة والسياسات", en: "Trust and policies", fr: "Confiance et politiques", tr: "Güven ve politikalar", ur: "اعتماد اور پالیسیاں", ms: "Kepercayaan dan dasar", ru: "Доверие и правила" })}>
			<div className={s.trustRow}>
				<BadgeCheck aria-hidden="true" />
				<span>
					{licence === "haramain"
						? mzPick(lang, { ar: "مرخّصة من الهيئة العامة للعناية بشؤون المسجد الحرام والمسجد النبوي", en: "Licensed by the General Authority for the Care of the Affairs of the Grand Mosque and the Prophet's Mosque", fr: "Agréée par l'Autorité générale pour les affaires de la Grande Mosquée et de la Mosquée du Prophète", tr: "Mescid-i Haram ve Mescid-i Nebevî İşleri Genel Kurumu tarafından lisanslıdır", ur: "مسجد الحرام اور مسجد نبوی کے امور کی جنرل اتھارٹی سے لائسنس یافتہ", ms: "Dilesenkan oleh Pihak Berkuasa Am bagi Hal Ehwal Masjidil Haram dan Masjid Nabawi", ru: "Лицензия Главного управления по делам Заповедной мечети и Мечети Пророка" })
						: mzPick(lang, { ar: `مرخّصة من وزارة السياحة، رقم الترخيص ${MOT_LICENSE}`, en: `Licensed by the Ministry of Tourism, licence no. ${MOT_LICENSE}`, fr: `Agréé par le ministère du Tourisme, licence n° ${MOT_LICENSE}`, tr: `Turizm Bakanlığı lisanslı, lisans no. ${MOT_LICENSE}`, ur: `وزارتِ سیاحت سے لائسنس یافتہ، لائسنس نمبر ${MOT_LICENSE}`, ms: `Dilesenkan oleh Kementerian Pelancongan, lesen no. ${MOT_LICENSE}`, ru: `Лицензия Министерства туризма № ${MOT_LICENSE}` })}
				
				</span>
			</div>
			<div className={s.trustRow}>
				<CreditCard aria-hidden="true" />
				<span>{mzPick(lang, { ar: "دفع آمن عبر مدى وبطاقات Visa وMastercard", en: "Secure payment with mada, Visa and Mastercard", fr: "Paiement sécurisé par mada, Visa et Mastercard", tr: "mada, Visa ve Mastercard ile güvenli ödeme", ur: "مدیٰ، ویزا اور ماسٹر کارڈ سے محفوظ ادائیگی", ms: "Pembayaran selamat dengan mada, Visa dan Mastercard", ru: "Безопасная оплата картами mada, Visa и Mastercard" })}</span>
			</div>
			<div className={s.trustRow}>
				<RotateCcw aria-hidden="true" />
				<span>
					{mzPick(lang, { ar: "اطّلع على ", en: "Read the ", fr: "Lisez la ", tr: "Rezervasyondan önce ", ur: "بُکنگ سے پہلے ", ms: "Baca ", ru: "Перед бронированием прочитайте " })}
					<a href={l("/cancellation-policy")}>{mzPick(lang, { ar: "سياسة الإلغاء والاسترجاع", en: "cancellation and refund policy", fr: "politique d'annulation et de remboursement", tr: "iptal ve iade politikasını", ur: "منسوخی اور رقم کی واپسی کی پالیسی", ms: "polisi pembatalan dan bayaran balik", ru: "правила отмены и возврата" })}</a>
					{mzPick(lang, { ar: " قبل الحجز", en: " before booking", fr: " avant de réserver", tr: " okuyun", ur: " پڑھیں", ms: " sebelum menempah" })}
				</span>
			</div>
			<div className={s.trustRow}>
				<FileText aria-hidden="true" />
				<span>
					<a href={l("/terms-and-conditions")}>{mzPick(lang, { ar: "الشروط والأحكام", en: "Terms and conditions", fr: "Conditions générales", tr: "Şartlar ve koşullar", ur: "شرائط و ضوابط", ms: "Terma dan syarat", ru: "Условия использования" })}</a>
					{" · "}
					<a href={l("/privacy-policy")}>{mzPick(lang, { ar: "سياسة الخصوصية", en: "Privacy policy", fr: "Politique de confidentialité", tr: "Gizlilik politikası", ur: "رازداری کی پالیسی", ms: "Dasar privasi", ru: "Политика конфиденциальности" })}</a>
				</span>
			</div>
		</aside>
	);
}
