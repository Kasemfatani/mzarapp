import Image from "next/image";
import { pick } from "@/i18n/locales";
import s from "./endorsement.module.css";

/**
 * Official endorsement band shown under the title of an experience: the licensing authority or
 * the initiative's owner, the transport partner, and (later) sponsors. Edit ENDORSEMENTS to add
 * a sponsor: it appears in the same band with its logo.
 */
const HARAMAIN_AUTHORITY = {
	logo: "/partners/al-haramain.svg",
	label: { ar: "مرخّصة من", en: "Licensed by", fr: "Agréée par", tr: "Lisans veren kurum", ur: "لائسنس یافتہ از", ms: "Dilesenkan oleh", ru: "Лицензия выдана" },
	name: {
		ar: "الهيئة العامة للعناية بشؤون المسجد الحرام والمسجد النبوي",
		en: "General Authority for the Care of the Affairs of the Grand Mosque and the Prophet's Mosque",
		fr: "Autorité générale pour les affaires de la Grande Mosquée et de la Mosquée du Prophète",
		tr: "Mescid-i Haram ve Mescid-i Nebevî İşleri Genel Kurumu",
		ur: "مسجد الحرام اور مسجد نبوی کے امور کی جنرل اتھارٹی",
		ms: "Pihak Berkuasa Am bagi Hal Ehwal Masjidil Haram dan Masjid Nabawi",
		ru: "Главное управление по делам Заповедной мечети и Мечети Пророка",
	},
};

const ROYAL_COMMISSION = {
	logo: "/partners/royal-commission-makkah.svg",
	label: { ar: "مبادرة من", en: "An initiative of", fr: "Une initiative de", tr: "Bir girişimi", ur: "ایک اقدام از", ms: "Inisiatif oleh", ru: "Инициатива" },
	name: {
		ar: "الهيئة الملكية لمدينة مكة المكرمة والمشاعر المقدسة",
		en: "Royal Commission for Makkah City and Holy Sites",
		fr: "Commission royale pour la ville de La Mecque et les lieux saints",
		tr: "Mekke Şehri ve Kutsal Mekânlar Kraliyet Komisyonu",
		ur: "رائل کمیشن برائے مکہ مکرمہ و مشاعرِ مقدسہ",
		ms: "Suruhanjaya Diraja bagi Bandar Makkah dan Tempat-tempat Suci",
		ru: "Королевская комиссия по городу Мекке и святым местам",
	},
};

const MAZAYA = {
	logo: "/trip-detail/96/carrier.svg",
	label: { ar: "الشريك الناقل", en: "Transport partner", fr: "Partenaire transport", tr: "Ulaşım ortağı", ur: "ٹرانسپورٹ پارٹنر", ms: "Rakan pengangkutan", ru: "Транспортный партнёр" },
	name: { ar: "مجموعة مزايا", en: "Mazaya Group", fr: "Groupe Mazaya", tr: "Mazaya Grubu", ur: "مزایا گروپ", ms: "Kumpulan Mazaya", ru: "Mazaya Group" },
};

export const ENDORSEMENTS = {
	87: { lead: HARAMAIN_AUTHORITY, partners: [], sponsors: [] },
	88: { lead: HARAMAIN_AUTHORITY, partners: [], sponsors: [] },
	122: { lead: HARAMAIN_AUTHORITY, partners: [], sponsors: [] },
	96: { lead: ROYAL_COMMISSION, partners: [MAZAYA], sponsors: [] },
};

const SPONSORS_LABEL = { ar: "الرعاة", en: "Sponsors", fr: "Sponsors", tr: "Sponsorlar", ur: "اسپانسرز", ms: "Penaja", ru: "Спонсоры" };

export function endorsementFor(id) {
	return ENDORSEMENTS[Number(id)] || null;
}

function Org({ org, lang, size }) {
	const name = pick(lang, org.name);
	return (
		<div className={size === "lead" ? s.lead : s.partner}>
			<span className={s.logo}>
				<Image src={org.logo} alt={name} width={size === "lead" ? 132 : 52} height={size === "lead" ? 66 : 52} />
			</span>
			<span className={s.text}>
				<small>{pick(lang, org.label)}</small>
				<strong>{name}</strong>
			</span>
		</div>
	);
}

export default function ExperienceEndorsement({ id, lang = "ar" }) {
	const e = endorsementFor(id);
	if (!e) return null;
	return (
		<section className={s.band} aria-label={pick(lang, e.lead.label)}>
			<Org org={e.lead} lang={lang} size="lead" />
			{e.partners.map((p) => (
				<Org key={p.logo} org={p} lang={lang} size="partner" />
			))}
			{e.sponsors.length ? (
				<div className={s.sponsors}>
					<small>{pick(lang, SPONSORS_LABEL)}</small>
					<div>
						{e.sponsors.map((sp) => (
							<Image key={sp.logo} src={sp.logo} alt={pick(lang, sp.name)} width={96} height={40} className={s.sponsorLogo} />
						))}
					</div>
				</div>
			) : null}
		</section>
	);
}
