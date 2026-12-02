import { pick as mzPick } from "@/i18n/locales";
import Image from "next/image";
import { MapPin, Bus, Landmark, Plane, Package, Building2 } from "lucide-react";
import { experiencePath } from "@/lib/experiences";
import { getFacts } from "@/components/facts/factsData";
import SiteSearch from "./SiteSearch";
import HeroVideo from "./HeroVideo";
import { MOT_LICENSE } from "./TrustBar";
import s from "./home.module.css";

/**
 * Homepage hero: the H1 says what people search for, the search box and the category chips
 * lead straight to booking. Server-rendered; the background video only loads on wide screens.
 */
export default function HomeHero({ lang = "ar" }) {
	const isAr = lang === "ar";
	const l = (p) => `/${lang}${p}`;
	const facts = getFacts(lang);
	const beneficiaries = facts.numbers?.[0]?.[0];
	const chips = [
		{ label: mzPick(lang, { ar: "جولات مكة المكرمة", en: "Makkah tours", fr: "Visites à La Mecque", tr: "Mekke turları", ur: "مکہ مکرمہ کے دورے", ms: "Lawatan Makkah", ru: "Экскурсии по Мекке" }), href: l("/all-trips?city_id=1"), Icon: MapPin },
		{ label: mzPick(lang, { ar: "جولات المدينة المنورة", en: "Madinah tours", fr: "Visites à Médine", tr: "Medine turları", ur: "مدینہ منورہ کے دورے", ms: "Lawatan Madinah", ru: "Экскурсии по Медине" }), href: l("/all-trips?city_id=2"), Icon: Building2 },
		{ label: mzPick(lang, { ar: "جولة معالم مكة بالحافلة", en: "Makkah sightseeing Bus tour", fr: "Circuit en bus touristique de La Mecque", tr: "Mekke şehir turu otobüsü", ur: "مکہ سیاحتی بس ٹور", ms: "Lawatan bas bersiar-siar Makkah", ru: "Обзорный автобусный тур по Мекке" }), href: experiencePath(96, lang), Icon: Bus },
		{ label: mzPick(lang, { ar: "جولة المسجد الحرام", en: "Grand Mosque tour", fr: "Visite de la Grande Mosquée", tr: "Mescid-i Haram turu", ur: "مسجد الحرام کا دورہ", ms: "Lawatan Masjidil Haram", ru: "Экскурсия по Заповедной мечети" }), href: experiencePath(88, lang), Icon: Landmark },
		{ label: mzPick(lang, { ar: "باقات العمرة", en: "Umrah packages", fr: "Forfaits Omra", tr: "Umre paketleri", ur: "عمرہ پیکجز", ms: "Pakej Umrah", ru: "Пакеты умры" }), href: l("/umrah-packages"), Icon: Package },
		{ label: mzPick(lang, { ar: "النقل والاستقبال", en: "Transfers", fr: "Transferts", tr: "Transferler", ur: "ٹرانسفر", ms: "Pemindahan", ru: "Трансферы" }), href: l("/transportation"), Icon: Plane },
	];

	return (
		<section className={s.hero} aria-labelledby="home-title">
			<Image
				src="/new-home/home-hero-poster.webp"
				alt=""
				fill
				priority
				fetchPriority="high"
				sizes="100vw"
				style={{ objectFit: "cover" }}
			/>
			<HeroVideo src="/new-home/home-page.webm" />
			<div className={s.heroShade} aria-hidden="true" />
			<div className={s.heroInner}>
				<h1 id="home-title" className={s.heroTitle}>
					{mzPick(lang, { ar: "جولات إثرائية في مكة المكرمة والمدينة المنورة", en: "Enrichment tours in Makkah and Madinah", fr: "Visites enrichissantes à La Mecque et à Médine", tr: "Mekke ve Medine'de zenginleştirici turlar", ur: "مکہ مکرمہ اور مدینہ منورہ میں معلوماتی دورے", ms: "Lawatan pengayaan di Makkah dan Madinah", ru: "Познавательные экскурсии в Мекке и Медине" })}
				</h1>
				<p className={s.heroLead}>
					{mzPick(lang, { ar: "اكتشف قصص المسجد الحرام وغار حراء والمشاعر المقدسة والمسجد النبوي، بإرشاد معتمد وبثماني لغات. احجز تجربتك في دقائق.", en: "Discover the stories of the Grand Mosque, the Cave of Hira, the holy sites and the Prophet's Mosque with licensed guidance in eight languages. Book in minutes.", fr: "Découvrez les récits de la Grande Mosquée, de la grotte de Hira, des lieux saints et de la Mosquée du Prophète avec un guidage agréé en huit langues. Réservez en quelques minutes.", tr: "Mescid-i Haram'ın, Hira Mağarası'nın, kutsal mekânların ve Mescid-i Nebevî'nin hikâyelerini sekiz dilde lisanslı rehberlikle keşfedin. Dakikalar içinde rezervasyon yapın.", ur: "مسجد الحرام، غارِ حرا، مقدس مقامات اور مسجد نبوی کی کہانیاں آٹھ زبانوں میں لائسنس یافتہ رہنمائی کے ساتھ جانیں۔ چند منٹ میں بُک کریں۔", ms: "Terokai kisah Masjidil Haram, Gua Hira, tempat-tempat suci dan Masjid Nabawi dengan panduan berlesen dalam lapan bahasa. Tempah dalam beberapa minit.", ru: "Истории Заповедной мечети, пещеры Хира, священных мест и Мечети Пророка с лицензированным сопровождением на восьми языках. Бронирование за несколько минут." })}
				</p>
				<div className={s.heroSearch}>
					<SiteSearch lang={lang} variant="hero" />
				</div>
				<ul className={s.chips} aria-label={mzPick(lang, { ar: "تصفّح حسب النوع", en: "Browse by type", fr: "Parcourir par type", tr: "Türe göre göz atın", ur: "قسم کے لحاظ سے دیکھیں", ms: "Lihat mengikut jenis", ru: "По типу" })}>
					{chips.map(({ label, href, Icon }) => (
						<li key={href}>
							<a href={href} className={s.chip}>
								<Icon aria-hidden="true" />
								{label}
							</a>
						</li>
					))}
				</ul>
				<p className={s.heroTrust}>
					{mzPick(lang, { ar: `مرخّصة من وزارة السياحة (${MOT_LICENSE})`, en: `Licensed by the Ministry of Tourism (${MOT_LICENSE})`, fr: `Agréé par le ministère du Tourisme (${MOT_LICENSE})`, tr: `Turizm Bakanlığı lisanslı (${MOT_LICENSE})`, ur: `وزارتِ سیاحت سے لائسنس یافتہ (${MOT_LICENSE})`, ms: `Dilesenkan oleh Kementerian Pelancongan (${MOT_LICENSE})`, ru: `Лицензия Министерства туризма (${MOT_LICENSE})` })}
					{beneficiaries ? (
						<>
							{" · "}
							<bdi dir="ltr">{beneficiaries}</bdi> {mzPick(lang, { ar: "مستفيد", en: "guests", fr: "visiteurs", tr: "misafir", ur: "مہمان", ms: "tetamu", ru: "гостей" })}
						</>
					) : null}
				</p>
			</div>
		</section>
	);
}
