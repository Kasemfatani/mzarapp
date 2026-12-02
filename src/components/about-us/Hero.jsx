import { pick as mzPick } from "@/i18n/locales";
import { Check } from "lucide-react";
import Image from "next/image";

export function Hero({ lang }) {
	const isAr = lang === "ar";
	return (
		<section className="relative min-h-[85vh] overflow-hidden bg-gradient-to-bl from-[#0d5940] via-[#116149] to-[#f5f2ed]">
			{/* Subtle Islamic Geometric Pattern */}
			<div className="absolute inset-0 ">
				<Image
					src="/about-us/about-hero.webp"
					alt="Mecca Background"
					className="w-full h-full object-cover"
					fill
					priority
				/>
			</div>

			<div className="container relative mx-auto max-w-7xl px-6 py-20 md:py-32 lg:px-8">
				<div className="max-w-3xl">
					{/* Main Headline */}
					<h1 className="mb-6 text-6xl text-white md:text-7xl lg:text-8xl">
						{mzPick(lang, { ar: "من نحن", en: "About Us", fr: "À propos", tr: "Hakkımızda", ur: "ہمارے بارے میں", ms: "Tentang Kami", ru: "О нас" })}
					</h1>

					{/* Subheadline */}
					<h2 className="mb-6 text-3xl text-[#c9a961] md:text-4xl lg:text-5xl">
						{mzPick(lang, { ar: "مزار ــ منصة سعودية معتمدة لحجز التجارب التاريخية والثقافية والإثرائية ", en: "Mzar is a licensed Saudi platform for booking historical, cultural, and enrichment experiences", fr: "Mzar est une plateforme saoudienne agréée de réservation d'expériences historiques, culturelles et enrichissantes", tr: "Mzar, tarihî, kültürel ve zenginleştirici deneyimler için lisanslı bir Suudi rezervasyon platformudur", ur: "مزار تاریخی، ثقافتی اور معلوماتی تجربات کی بُکنگ کا لائسنس یافتہ سعودی پلیٹ فارم ہے", ms: "Mzar ialah platform Saudi berlesen untuk menempah pengalaman sejarah, budaya dan pengayaan", ru: "Mzar — лицензированная саудовская платформа для бронирования исторических, культурных и познавательных программ" })}
					</h2>

					{/* Supporting Text */}
					<p className="mb-10 max-w-2xl text-xl text-white/95 md:text-2xl">
						{mzPick(lang, { ar: "نقدّم لك تجربة منظمة، آمنة، وتاريخية في مكة المكرمة والمدينة المنورة. ", en: "We offer a well-organized, safe, and authentic historical experience in Makkah Al-Mukarramah & Al-Madinah Al-Munawwarah.", fr: "Nous proposons une expérience historique bien organisée, sûre et authentique à La Mecque et à Médine.", tr: "Mekke-i Mükerreme ve Medine-i Münevvere'de iyi organize edilmiş, güvenli ve özgün bir tarih deneyimi sunuyoruz.", ur: "ہم مکہ مکرمہ اور مدینہ منورہ میں منظم، محفوظ اور مستند تاریخی تجربہ پیش کرتے ہیں۔", ms: "Kami menawarkan pengalaman sejarah yang tersusun, selamat dan autentik di Makkah Al-Mukarramah dan Al-Madinah Al-Munawwarah.", ru: "Мы предлагаем хорошо организованные, безопасные и подлинные исторические программы в Мекке и Медине." })}
					</p>

					{/* Trust Chips */}
					<div className="flex flex-wrap gap-4">
						<div className="flex items-center gap-2.5 rounded-full bg-white/15 px-6 py-3.5 backdrop-blur-md">
							<Check className="h-5 w-5 text-[#c9a961]" strokeWidth={3} />
							<span className="text-lg text-white">
								{mzPick(lang, { ar: "مرخّصون رسميًا", en: "Officially Licensed", fr: "Officiellement agréé", tr: "Resmî lisanslı", ur: "سرکاری طور پر لائسنس یافتہ", ms: "Berlesen Secara Rasmi", ru: "Официальная лицензия" })}
							</span>
						</div>
						<div className="flex items-center gap-2.5 rounded-full bg-white/15 px-6 py-3.5 backdrop-blur-md">
							<Check className="h-5 w-5 text-[#c9a961]" strokeWidth={3} />
							<span className="text-lg text-white">
								{mzPick(lang, { ar: "مرشدون معتمدون", en: "Certified Guides", fr: "Guides certifiés", tr: "Sertifikalı rehberler", ur: "مصدقہ گائیڈز", ms: "Pemandu Bertauliah", ru: "Сертифицированные гиды" })}
							</span>
						</div>
						<div className="flex items-center gap-2.5 rounded-full bg-white/15 px-6 py-3.5 backdrop-blur-md">
							<Check className="h-5 w-5 text-[#c9a961]" strokeWidth={3} />
							<span className="text-lg text-white">
								{mzPick(lang, { ar: "دعم على مدار الساعة", en: "24/7 Support", fr: "Assistance 24 h/24, 7 j/7", tr: "7/24 destek", ur: "24/7 معاونت", ms: "Sokongan 24/7", ru: "Поддержка 24/7" })}
							</span>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
