import { pick as mzPick } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";
import { Smartphone, MousePointer, XCircle, CheckCircle } from "lucide-react";

export default function HowToCancel({ isAr }) {
	const __loc = useMzLocale();
	const steps = [
		{
			number: "1",
			icon: Smartphone,
			title: mzPick(__loc, { ar: 'ادخل إلى "تجاربي"', en: 'Go to "My Experiences"', fr: "Allez dans « Mes expériences »", tr: "«Deneyimlerim»e gidin", ur: "«میرے تجربات» میں جائیں", ms: "Pergi ke «Pengalaman Saya»", ru: "Откройте «Мои программы»" }),
			description: mzPick(__loc, { ar: "افتح التطبيق وانتقل إلى قسم تجاربي.", en: "Open the app and navigate to the My Experiences section.", fr: "Ouvrez l'application et rendez-vous dans la section Mes expériences.", tr: "Uygulamayı açın ve Deneyimlerim bölümüne gidin.", ur: "ایپ کھولیں اور میرے تجربات کے سیکشن میں جائیں۔", ms: "Buka aplikasi dan pergi ke bahagian Pengalaman Saya.", ru: "Откройте приложение и перейдите в раздел «Мои программы»." }),
		},
		{
			number: "2",
			icon: MousePointer,
			title: mzPick(__loc, { ar: "اختر التجربة", en: "Select the experience", fr: "Sélectionnez l'expérience", tr: "Deneyimi seçin", ur: "تجربہ منتخب کریں", ms: "Pilih pengalaman", ru: "Выберите программу" }),
			description: mzPick(__loc, { ar: "حدد التجربة التي تريد إلغاءها من القائمة.", en: "Choose the experience you want to cancel from the list.", fr: "Choisissez dans la liste l'expérience que vous souhaitez annuler.", tr: "Listeden iptal etmek istediğiniz deneyimi seçin.", ur: "فہرست میں سے وہ تجربہ منتخب کریں جسے آپ منسوخ کرنا چاہتے ہیں۔", ms: "Pilih pengalaman yang ingin dibatalkan daripada senarai.", ru: "Выберите в списке программу, которую хотите отменить." }),
		},
		{
			number: "3",
			icon: XCircle,
			title: mzPick(__loc, { ar: "ألغي الحجز", en: "Cancel the booking", fr: "Annulez la réservation", tr: "Rezervasyonu iptal edin", ur: "بُکنگ منسوخ کریں", ms: "Batalkan tempahan", ru: "Отмените бронирование" }),
			description: mzPick(__loc, { ar: "انقر على زر إلغاء الحجز واتبع التعليمات البسيطة.", en: "Tap the Cancel Booking button and follow the simple instructions.", fr: "Touchez le bouton Annuler la réservation et suivez les instructions simples.", tr: "Rezervasyonu İptal Et düğmesine dokunun ve basit talimatları izleyin.", ur: "بُکنگ منسوخ کریں کے بٹن پر ٹیپ کریں اور آسان ہدایات پر عمل کریں۔", ms: "Ketik butang Batal Tempahan dan ikuti arahan mudah.", ru: "Нажмите «Отменить бронирование» и следуйте простым инструкциям." }),
		},
		{
			number: "4",
			icon: CheckCircle,
			title: mzPick(__loc, { ar: "تأكيد الإلغاء فوراً", en: "Immediate cancellation confirmation", fr: "Confirmation d'annulation immédiate", tr: "Anında iptal onayı", ur: "منسوخی کی فوری تصدیق", ms: "Pengesahan pembatalan segera", ru: "Мгновенное подтверждение отмены" }),
			description: mzPick(__loc, { ar: "ستصلك رسالة تأكيد الإلغاء فورية على الجوال والبريد الإلكتروني.", en: "You will receive an instant confirmation of the cancellation via app notification and email.", fr: "Vous recevez une confirmation immédiate de l'annulation par notification dans l'application et par e-mail.", tr: "Uygulama bildirimi ve e-posta ile iptal için anında onay alırsınız.", ur: "آپ کو ایپ نوٹیفکیشن اور ای میل کے ذریعے منسوخی کی فوری تصدیق ملے گی۔", ms: "Anda akan menerima pengesahan pembatalan segera melalui pemberitahuan aplikasi dan e-mel.", ru: "Подтверждение отмены сразу придёт в уведомлении приложения и по электронной почте." }),
		},
	];

	return (
		<section className="bg-white py-20 md:py-32">
			<div className="container mx-auto max-w-7xl px-6 lg:px-8">
				<div className="mb-16 text-center">
					<h2 className="mb-4 text-4xl text-[#0d5940] md:text-5xl">
						{mzPick(__loc, { ar: "كيفية الإلغاء", en: "How to Cancel", fr: "Comment annuler", tr: "Nasıl iptal edilir", ur: "منسوخ کرنے کا طریقہ", ms: "Cara Membatalkan", ru: "Как отменить" })}
					</h2>
					<p className="mx-auto max-w-2xl text-xl text-[#718096]">
						{mzPick(__loc, { ar: "عملية بسيطة وسريعة في 4 خطوات فقط", en: "Just 4 Easy Steps ", fr: "En seulement 4 étapes simples ", tr: "Sadece 4 kolay adımda ", ur: "صرف 4 آسان مراحل ", ms: "Hanya 4 Langkah Mudah ", ru: "Всего 4 простых шага " })}
					</p>
				</div>

				<div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4">
					{/* Connection Line (Desktop Only) */}
					<div
						className="absolute left-0 right-0 top-16 hidden h-1 bg-gradient-to-r from-[#0d5940] via-[#c9a961] to-[#0d5940] lg:block"
						style={{ top: "4rem" }}
					/>

					{steps.map((step, index) => {
						const Icon = step.icon;
						return (
							<div key={index} className="relative">
								<div className="rounded-3xl bg-[#f5f2ed] p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
									{/* Step Number */}
									<div className="relative z-10 mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0d5940] to-[#116149] text-3xl text-white shadow-lg">
										{step.number}
									</div>

									{/* Icon */}
									<div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-white shadow-md">
										<Icon
											className="h-7 w-7 text-[#c9a961]"
											strokeWidth={2.5}
										/>
									</div>

									{/* Title */}
									<h3 className="mb-3 text-2xl text-[#0d5940]">{step.title}</h3>

									{/* Description */}
									<p className="text-lg leading-relaxed text-[#4a5568]">
										{step.description}
									</p>
								</div>
							</div>
						);
					})}
				</div>

				{/* Additional Help */}
				<div className="mt-16 rounded-3xl bg-[#e8f4f0] p-10 text-center">
					<p className="text-xl text-[#0d5940]">
						💡{" "}
						{mzPick(__loc, { ar: "تسعى “مزار” لتقديم تجربة مرنة تحترم وقت زوارها واحتياجاتهم، لذلك نحرص على تطبيق سياسة إلغاء واضحة وعادلة توازن بين التنظيم وراحة العميل. ", en: "Mzar strives to offer flexible experiences that respect visitors’ time and needs, which is why we ensure a clear and fair cancellation policy that balances organization and customer convenience. ", fr: "Mzar s'efforce d'offrir des expériences flexibles qui respectent le temps et les besoins des visiteurs ; c'est pourquoi nous appliquons une politique d'annulation claire et équitable, qui concilie organisation et confort du client. ", tr: "Mzar, ziyaretçilerin zamanına ve ihtiyaçlarına saygı duyan esnek deneyimler sunmaya özen gösterir; bu nedenle düzen ile müşteri rahatlığını dengeleyen açık ve adil bir iptal politikası uygularız. ", ur: "مزار ایسے لچکدار تجربات پیش کرنے کی کوشش کرتا ہے جو زائرین کے وقت اور ضروریات کا احترام کریں، اسی لیے ہم واضح اور منصفانہ منسوخی کی پالیسی یقینی بناتے ہیں جو نظم اور صارف کی سہولت میں توازن رکھے۔ ", ms: "Mzar berusaha menawarkan pengalaman yang fleksibel dan menghormati masa serta keperluan pengunjung, sebab itu kami memastikan polisi pembatalan yang jelas dan adil yang mengimbangi organisasi dan keselesaan pelanggan. ", ru: "Mzar стремится предлагать гибкие программы, уважающие время и потребности гостей, поэтому наши правила отмены понятны и справедливы — они сочетают порядок и удобство клиента. " })}
					</p>
				</div>
			</div>
		</section>
	);
}
