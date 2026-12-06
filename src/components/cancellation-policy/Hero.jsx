import { pick as mzPick } from "@/i18n/locales";
import { getServerLocale } from "@/lib/localeServer";
import { Shield, Eye, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export function Hero({ isAr }) {
	const __loc = getServerLocale();
	const trustBadges = [
		{ icon: Eye, text: mzPick(__loc, { ar: "سياسة شفافة", en: "Transparent Policy", fr: "Une politique transparente", tr: "Şeffaf politika", ur: "شفاف پالیسی", ms: "Polisi Telus", ru: "Прозрачные правила" }) },
		{ icon: Shield, text: mzPick(__loc, { ar: "بدون رسوم مخفية", en: "No Hidden Fees", fr: "Aucuns frais cachés", tr: "Gizli ücret yok", ur: "کوئی پوشیدہ فیس نہیں", ms: "Tiada Yuran Tersembunyi", ru: "Без скрытых платежей" }) },
		{
			icon: CheckCircle2,
			text: mzPick(__loc, { ar: "استرجاع منظم وفق الشروط", en: "Organized Refund Process", fr: "Un remboursement organisé", tr: "Düzenli iade süreci", ur: "منظم واپسی کا عمل", ms: "Proses Bayaran Balik Teratur", ru: "Понятная процедура возврата" }),
		},
	];

	return (
		<section className="relative overflow-hidden bg-gradient-to-br from-[#0d5940] via-[#116149] to-[#0d5940] py-20 md:py-32">
			{/* Decorative Pattern */}
			<div className="absolute inset-0 ">
				<Image
					src="/cancellation/cancellation-hero.webp"
					alt="Cancellation Policy Background"
					className="w-full h-full object-cover"
					fill
					priority
				/>
				{/* <div
          className="h-full w-full"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '48px 48px',
          }}
        /> */}
			</div>

			<div className="container relative mx-auto max-w-6xl px-6 lg:px-8">
				{/* Title */}
				<div className="mb-8 text-center">
					<h1 className="mb-6 text-5xl text-white md:text-6xl lg:text-7xl">
						{mzPick(__loc, { ar: "سياسة الحجز والإلغاء ", en: "Booking & Cancellation Policy", fr: "Politique de réservation et d'annulation", tr: "Rezervasyon ve iptal politikası", ur: "بُکنگ اور منسوخی کی پالیسی", ms: "Polisi Tempahan & Pembatalan", ru: "Правила бронирования и отмены" })}
					</h1>
					<p className="mx-auto max-w-3xl text-2xl leading-relaxed text-white/95 md:text-3xl">
						{mzPick(__loc, { ar: "حجزك معنا آمن ــ إجراءات واضحة لضمان تجربة مريحة ", en: "Your booking is secure – clear procedures to ensure a smooth experience.", fr: "Votre réservation est sécurisée – des procédures claires pour une expérience sereine.", tr: "Rezervasyonunuz güvende – sorunsuz bir deneyim için açık prosedürler.", ur: "آپ کی بُکنگ محفوظ ہے – آسان تجربے کے لیے واضح طریقۂ کار۔", ms: "Tempahan anda selamat – prosedur yang jelas untuk pengalaman yang lancar.", ru: "Ваше бронирование под защитой — понятные правила для спокойной поездки." })}
					</p>
				</div>

				{/* Trust Badges */}
				<div className="mt-12 grid gap-6 md:grid-cols-3">
					{trustBadges.map((badge, index) => {
						const Icon = badge.icon;
						return (
							<div
								key={index}
								className="flex items-center gap-4 rounded-2xl bg-white/10 px-6 py-5 backdrop-blur-sm transition-all hover:bg-white/20"
							>
								<div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-[#c9a961]">
									<Icon className="h-6 w-6 text-white" strokeWidth={2.5} />
								</div>
								<span className="text-xl text-white">{badge.text}</span>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
