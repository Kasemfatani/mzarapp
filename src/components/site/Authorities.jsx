import { pick as mzPick } from "@/i18n/locales";
import s from "./site.module.css";

// Government bodies Mzar works with (written approval to display their logos is on file).
export const AUTHORITIES = [
	{ src: "/partners/ministry-tourism.svg", ar: "وزارة السياحة", en: "Ministry of Tourism", fr: "Ministère du Tourisme", tr: "Turizm Bakanlığı", ur: "وزارتِ سیاحت", ms: "Kementerian Pelancongan", ru: "Министерство туризма" },
	{ src: "/partners/royal-commission-makkah.svg", ar: "الهيئة الملكية لمدينة مكة المكرمة والمشاعر المقدسة", en: "Royal Commission for Makkah City and Holy Sites", fr: "Commission royale pour la ville de La Mecque et les lieux saints", tr: "Mekke Şehri ve Kutsal Mekânlar Kraliyet Komisyonu", ur: "رائل کمیشن برائے مکہ مکرمہ شہر و مقدس مقامات", ms: "Suruhanjaya Diraja Bandar Makkah dan Tempat-tempat Suci", ru: "Королевская комиссия по городу Мекке и священным местам" },
	{ src: "/partners/al-haramain.svg", ar: "الهيئة العامة للعناية بشؤون المسجد الحرام والمسجد النبوي", en: "General Authority for the Care of the Two Holy Mosques", fr: "Autorité générale pour les affaires des deux Saintes Mosquées", tr: "Mescid-i Haram ve Mescid-i Nebevî İşleri Genel Kurumu", ur: "حرمین شریفین کے امور کی نگہداشت کی جنرل اتھارٹی", ms: "Pihak Berkuasa Am bagi Hal Ehwal Dua Masjid Suci", ru: "Главное управление по делам двух Священных мечетей" },
];

export default function Authorities({ lang = "ar" }) {
	const isAr = lang === "ar";
	return (
		<ul className={s.authorities} aria-label={mzPick(lang, { ar: "الجهات الداعمة", en: "Supporting authorities", fr: "Autorités partenaires", tr: "Destekleyen kurumlar", ur: "معاون ادارے", ms: "Pihak berkuasa yang menyokong", ru: "Поддерживающие ведомства" })} style={{ listStyle: "none", margin: 0, padding: 0 }}>
			{AUTHORITIES.map((a) => (
				<li key={a.src} className={s.authority}>
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img src={a.src} alt={isAr ? a.ar : a.en} width={190} height={84} loading="lazy" decoding="async" />
				</li>
			))}
		</ul>
	);
}
