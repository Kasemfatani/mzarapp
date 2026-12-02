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
		{ label: isAr ? "جولات مكة المكرمة" : "Makkah tours", href: l("/all-trips?city_id=1"), Icon: MapPin },
		{ label: isAr ? "جولات المدينة المنورة" : "Madinah tours", href: l("/all-trips?city_id=2"), Icon: Building2 },
		{ label: isAr ? "جولة معالم مكة بالحافلة" : "Makkah sightseeing Bus tour", href: experiencePath(96, lang), Icon: Bus },
		{ label: isAr ? "جولة المسجد الحرام" : "Grand Mosque tour", href: experiencePath(88, lang), Icon: Landmark },
		{ label: isAr ? "باقات العمرة" : "Umrah packages", href: l("/umrah-packages"), Icon: Package },
		{ label: isAr ? "النقل والاستقبال" : "Transfers", href: l("/transportation"), Icon: Plane },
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
					{isAr ? "جولات إثرائية في مكة المكرمة والمدينة المنورة" : "Enrichment tours in Makkah and Madinah"}
				</h1>
				<p className={s.heroLead}>
					{isAr
						? "اكتشف قصص المسجد الحرام وغار حراء والمشاعر المقدسة والمسجد النبوي، بإرشاد معتمد وبثماني لغات. احجز تجربتك في دقائق."
						: "Discover the stories of the Grand Mosque, the Cave of Hira, the holy sites and the Prophet's Mosque with licensed guidance in eight languages. Book in minutes."}
				</p>
				<div className={s.heroSearch}>
					<SiteSearch lang={lang} variant="hero" />
				</div>
				<ul className={s.chips} aria-label={isAr ? "تصفّح حسب النوع" : "Browse by type"}>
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
					{isAr ? `مرخّصة من وزارة السياحة (${MOT_LICENSE})` : `Licensed by the Ministry of Tourism (${MOT_LICENSE})`}
					{beneficiaries ? (
						<>
							{" · "}
							<bdi dir="ltr">{beneficiaries}</bdi> {isAr ? "مستفيد" : "guests"}
						</>
					) : null}
				</p>
			</div>
		</section>
	);
}
