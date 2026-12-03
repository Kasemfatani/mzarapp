import { pick as mzPick } from "@/i18n/locales";
import { getServerLocale } from "@/lib/localeServer";
import { Clock, CreditCard, Calendar, Ticket } from "lucide-react";

export function QuickSummary({ isAr }) {
	const __loc = getServerLocale();
	const summaryCards = [
		{
			icon: Clock,
			title: mzPick(__loc, { ar: "إلغاء مجاني", en: "Free Cancellation", fr: "Annulation gratuite", tr: "Ücretsiz iptal", ur: "مفت منسوخی", ms: "Pembatalan Percuma", ru: "Бесплатная отмена" }),
			description: mzPick(__loc, { ar: "يمكنك الإلغاء مجاناً حتى ساعتين قبل موعد التجربة.", en: "Up to 2 hours before the experience.", fr: "Jusqu'à 2 heures avant l'expérience.", tr: "Deneyimden 2 saat öncesine kadar.", ur: "تجربے سے 2 گھنٹے پہلے تک۔", ms: "Sehingga 2 jam sebelum pengalaman.", ru: "Не позднее чем за 2 часа до начала." }),
			bgColor: "bg-[#e8f4f0]",
			iconColor: "text-[#0d5940]",
		},
		{
			icon: CreditCard,
			title: mzPick(__loc, { ar: "استرجاع المبلغ", en: "Refund method", fr: "Mode de remboursement", tr: "İade yöntemi", ur: "رقم کی واپسی کا طریقہ", ms: "Kaedah bayaran balik", ru: "Способ возврата" }),
			description: mzPick(__loc, { ar: "يتم استرجاع المبلغ بنفس وسيلة الدفع.", en: "Original payment method.", fr: "Le moyen de paiement d'origine.", tr: "Orijinal ödeme yöntemi.", ur: "اصل ادائیگی کا طریقہ۔", ms: "Kaedah pembayaran asal.", ru: "Исходный способ оплаты." }),
			bgColor: "bg-[#e5d4a8]/30",
			iconColor: "text-[#c9a961]",
		},
		{
			icon: Calendar,
			title: mzPick(__loc, { ar: "وقت الاسترجاع", en: "Refund time", fr: "Délai de remboursement", tr: "İade süresi", ur: "رقم کی واپسی کا وقت", ms: "Tempoh bayaran balik", ru: "Срок возврата" }),
			description: mzPick(__loc, { ar: "خلال 3 - 14 يوم عمل.", en: "3 - 14 business days.", fr: "3 à 14 jours ouvrés.", tr: "3 - 14 iş günü.", ur: "3 سے 14 کاروباری دن۔", ms: "3 - 14 hari bekerja.", ru: "3–14 рабочих дней." }),
			bgColor: "bg-[#e8f4f0]",
			iconColor: "text-[#0d5940]",
		},
		{
			icon: Ticket,
			title: mzPick(__loc, { ar: "حسب نوع التجربة", en: "Policy variation", fr: "Variation de la politique", tr: "Politika farklılıkları", ur: "پالیسی میں فرق", ms: "Variasi polisi", ru: "Различия в правилах" }),
			description: mzPick(__loc, { ar: "تختلف السياسة حسب نوع الجولة (موضح في صفحة التجربة)", en: "Depends on the experience type.", fr: "Selon le type d'expérience.", tr: "Deneyim türüne bağlıdır.", ur: "تجربے کی قسم پر منحصر ہے۔", ms: "Bergantung pada jenis pengalaman.", ru: "Зависит от типа программы." }),
			bgColor: "bg-[#e5d4a8]/30",
			iconColor: "text-[#c9a961]",
		},
	];

	return (
		<section className="bg-white py-20 md:py-32">
			<div className="container mx-auto max-w-7xl px-6 lg:px-8">
				<div className="mb-16 text-center">
					<h2 className="mb-4 text-4xl text-[#0d5940] md:text-5xl">
						{mzPick(__loc, { ar: "ملخص سريع", en: "Quick Summary", fr: "Résumé rapide", tr: "Hızlı özet", ur: "مختصر خلاصہ", ms: "Ringkasan Pantas", ru: "Кратко" })}
					</h2>
					<p className="mx-auto max-w-2xl text-xl text-[#718096]">
						{mzPick(__loc, { ar: "أهم المعلومات التي تحتاجها عن سياسة الحجز والإلغاء ", en: "Key information you need about the booking and cancellation policy", fr: "Les informations essentielles sur la politique de réservation et d'annulation", tr: "Rezervasyon ve iptal politikası hakkında temel bilgiler", ur: "بُکنگ اور منسوخی کی پالیسی کے بارے میں اہم معلومات", ms: "Maklumat utama tentang polisi tempahan dan pembatalan", ru: "Главное о правилах бронирования и отмены" })}
					</p>
				</div>

				<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
					{summaryCards.map((card, index) => {
						const Icon = card.icon;
						return (
							<div
								key={index}
								className={`rounded-3xl ${card.bgColor} p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}
							>
								<div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-md">
									<Icon
										className={`h-8 w-8 ${card.iconColor}`}
										strokeWidth={2.5}
									/>
								</div>
								<h3 className="mb-3 text-2xl text-[#0d5940]">{card.title}</h3>
								<p className="text-lg leading-relaxed text-[#4a5568]">
									{card.description}
								</p>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
