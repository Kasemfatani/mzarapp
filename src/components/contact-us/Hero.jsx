import { pick as mzPick } from "@/i18n/locales";
import { getServerLocale } from "@/lib/localeServer";
import { Clock, Zap, Users } from "lucide-react";
import Image from "next/image";

export function Hero({ isAr }) {
	const __loc = getServerLocale();
	return (
		<section className="relative overflow-hidden  py-20 md:py-28">
			{/* Subtle Pattern Overlay */}
			<div className="absolute inset-0 ">
				<Image
					src="/contact-us/contact-hero.webp"
					alt="Mecca Background"
					className="w-full h-full object-cover"
					fill
					priority
				/>
				{/* <div className="h-full w-full" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} /> */}
			</div>

			<div className="container relative mx-auto max-w-5xl px-6 text-center lg:px-8">
				{/* Main Title */}
				<h1 className="mb-6 text-5xl text-white md:text-6xl lg:text-7xl">
					{mzPick(__loc, { ar: "تواصل معنا", en: "Contact Us", fr: "Nous contacter", tr: "Bize ulaşın", ur: "ہم سے رابطہ کریں", ms: "Hubungi Kami", ru: "Связаться с нами" })}
				</h1>

				{/* Subtitle */}
				<p className="mb-10 text-2xl leading-relaxed text-white/95 md:text-3xl">
					{mzPick(__loc, { ar: "نحن هنا لمساعدتك في أي وقت — قبل الحجز، أثناء الرحلة، أو بعدها.", en: "We are here to assist you anytime — before booking, during the trip, or after.", fr: "Nous sommes là pour vous aider à tout moment : avant la réservation, pendant le voyage ou après.", tr: "Rezervasyondan önce, gezi sırasında veya sonrasında, her zaman size yardım etmek için buradayız.", ur: "ہم ہر وقت آپ کی مدد کے لیے موجود ہیں — بُکنگ سے پہلے، سفر کے دوران یا بعد میں۔", ms: "Kami sedia membantu anda pada bila-bila masa — sebelum tempahan, semasa perjalanan atau selepasnya.", ru: "Мы готовы помочь в любое время — до бронирования, во время поездки и после неё." })}
				</p>

				{/* Trust Badges */}
				<div className="flex flex-wrap justify-center gap-4">
					<div className="flex items-center gap-2.5 rounded-full bg-white/15 px-6 py-3.5 backdrop-blur-md">
						<Clock className="h-5 w-5 text-[#c9a961]" strokeWidth={2.5} />
						<span className="text-lg text-white">
							{mzPick(__loc, { ar: "دعم على مدار الساعة", en: "24/7 Support", fr: "Assistance 24 h/24, 7 j/7", tr: "7/24 destek", ur: "24/7 معاونت", ms: "Sokongan 24/7", ru: "Поддержка 24/7" })}
						</span>
					</div>
					<div className="flex items-center gap-2.5 rounded-full bg-white/15 px-6 py-3.5 backdrop-blur-md">
						<Zap className="h-5 w-5 text-[#c9a961]" strokeWidth={2.5} />
						<span className="text-lg text-white">
							{mzPick(__loc, { ar: "استجابة سريعة", en: "Fast Response", fr: "Réponse rapide", tr: "Hızlı yanıt", ur: "فوری جواب", ms: "Respons Pantas", ru: "Быстрый ответ" })}
						</span>
					</div>
					<div className="flex items-center gap-2.5 rounded-full bg-white/15 px-6 py-3.5 backdrop-blur-md">
						<Users className="h-5 w-5 text-[#c9a961]" strokeWidth={2.5} />
						<span className="text-lg text-white">
							{mzPick(__loc, { ar: "فريق سعودي متخصص", en: "Specialized Saudi Team", fr: "Une équipe saoudienne spécialisée", tr: "Uzman Suudi ekip", ur: "ماہر سعودی ٹیم", ms: "Pasukan Saudi Pakar", ru: "Профессиональная саудовская команда" })}
						</span>
					</div>
				</div>
			</div>
		</section>
	);
}
