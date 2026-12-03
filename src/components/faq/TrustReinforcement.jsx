import { pick as mzPick } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";
import { ShieldCheck, Award, Headphones } from "lucide-react";

export default function TrustReinforcement({ isAr }) {
	const __loc = useMzLocale();
	const trustPoints = [
		{
			icon: Headphones,
			title: mzPick(__loc, { ar: "دعم متواصل", en: "Ongoing Support", fr: "Un accompagnement continu", tr: "Sürekli destek", ur: "مسلسل معاونت", ms: "Sokongan Berterusan", ru: "Постоянная поддержка" }),
			description: mzPick(__loc, { ar: "فريق الدعم متاح على مدار الساعة لمساعدتك في كل ما تحتاجه.", en: "24/7 support to help you with whatever you need.", fr: "Une assistance 24 h/24, 7 j/7 pour tout ce dont vous avez besoin.", tr: "İhtiyacınız olan her konuda 7/24 destek.", ur: "آپ کی ہر ضرورت کے لیے 24/7 معاونت۔", ms: "Sokongan 24/7 untuk membantu apa sahaja keperluan anda.", ru: "Круглосуточная поддержка по любым вопросам." }),
		},
		{
			icon: Award,
			title: mzPick(__loc, { ar: "مرشدون معتمدون", en: "Certified Guides", fr: "Guides certifiés", tr: "Sertifikalı rehberler", ur: "مصدقہ گائیڈز", ms: "Pemandu Bertauliah", ru: "Сертифицированные гиды" }),
			description: mzPick(__loc, { ar: "نخبة من المرشدين المتخصصين وذوي الاعتماد الرسمي.", en: "A selected group of officially licensed professionals.", fr: "Une équipe choisie de professionnels officiellement agréés.", tr: "Resmî lisanslı profesyonellerden oluşan seçkin bir ekip.", ur: "سرکاری طور پر لائسنس یافتہ ماہرین کی منتخب ٹیم۔", ms: "Sekumpulan profesional terpilih yang berlesen secara rasmi.", ru: "Отобранные специалисты с официальной лицензией." }),
		},
		{
			icon: ShieldCheck,
			title: mzPick(__loc, { ar: "حجز آمن 100%", en: "100% Secure Booking", fr: "Réservation 100 % sécurisée", tr: "%100 güvenli rezervasyon", ur: "100٪ محفوظ بُکنگ", ms: "Tempahan 100% Selamat", ru: "100 % безопасное бронирование" }),
			description: mzPick(__loc, { ar: "جميع البيانات محمية وفق أعلى معايير الأمان والخصوصية.", en: "All data is protected with the highest security standards.", fr: "Toutes les données sont protégées selon les normes de sécurité les plus élevées.", tr: "Tüm veriler en yüksek güvenlik standartlarıyla korunur.", ur: "تمام ڈیٹا اعلیٰ ترین حفاظتی معیارات کے ساتھ محفوظ ہے۔", ms: "Semua data dilindungi dengan piawaian keselamatan tertinggi.", ru: "Все данные защищены по высшим стандартам безопасности." }),
		},
	];

	return (
		<section className="bg-[#f5f2ed] py-20 md:py-28">
			<div className="container mx-auto max-w-6xl px-6 lg:px-8">
				<div className="mb-12 text-center">
					<p className="text-2xl leading-relaxed text-[#4a5568]">
						{mzPick(__loc, { ar: "نحرص على أن تكون تجربتك مريحة وآمنة منذ لحظة الحجز وحتى نهاية الرحلة.", en: "We ensure your experience is safe and comfortable from booking until the end of your journey.", fr: "Nous veillons à ce que votre expérience soit sûre et confortable, de la réservation à la fin de votre voyage.", tr: "Rezervasyondan yolculuğunuzun sonuna kadar deneyiminizin güvenli ve konforlu olmasını sağlıyoruz.", ur: "ہم بُکنگ سے لے کر سفر کے اختتام تک آپ کے تجربے کو محفوظ اور آرام دہ بناتے ہیں۔", ms: "Kami memastikan pengalaman anda selamat dan selesa dari tempahan hingga akhir perjalanan.", ru: "Мы заботимся о вашей безопасности и комфорте — от бронирования до конца поездки." })}
					</p>
				</div>

				<div className="grid gap-8 md:grid-cols-3">
					{trustPoints.map((point, index) => {
						const Icon = point.icon;
						return (
							<div
								key={index}
								className="rounded-3xl bg-white p-10 text-center shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
							>
								<div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#0d5940]">
									<Icon
										className="h-10 w-10 text-[#c9a961]"
										strokeWidth={2.5}
									/>
								</div>
								<h3 className="mb-3 text-2xl text-[#0d5940]">{point.title}</h3>
								<p className="text-lg leading-relaxed text-[#718096]">
									{point.description}
								</p>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
