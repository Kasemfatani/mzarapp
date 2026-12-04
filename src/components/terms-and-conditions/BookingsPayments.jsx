import { pick as mzPick } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";
import {
	Calendar,
	DollarSign,
	CheckSquare,
	CreditCard,
	Clock,
	Receipt,
	BellRing,
	ShieldCheck,
	Users,
	Landmark,
} from "lucide-react";

export default function BookingsPayments({ isAr }) {
	const __loc = useMzLocale();
	const paymentRules = [
		{
			icon: CheckSquare,
			title: mzPick(__loc, { ar: "تأكيد الحجز", en: "Booking Confirmation", fr: "Confirmation de réservation", tr: "Rezervasyon onayı", ur: "بُکنگ کی تصدیق", ms: "Pengesahan Tempahan", ru: "Подтверждение бронирования" }),
			description: mzPick(__loc, { ar: "يتم تأكيد الحجز تلقائياً فور إتمام عملية الدفع بنجاح", en: "Your booking is automatically confirmed once the payment is successfully completed", fr: "Votre réservation est confirmée automatiquement dès que le paiement est effectué", tr: "Ödeme başarıyla tamamlandığında rezervasyonunuz otomatik olarak onaylanır", ur: "ادائیگی کامیابی سے مکمل ہوتے ہی آپ کی بُکنگ خود بخود کنفرم ہو جاتی ہے", ms: "Tempahan anda disahkan secara automatik sebaik pembayaran berjaya", ru: "Бронирование подтверждается автоматически после успешной оплаты" }),
		},
		{
			icon: DollarSign,
			title: mzPick(__loc, { ar: "الأسعار والضرائب", en: "Prices and Taxes", fr: "Prix et taxes", tr: "Fiyatlar ve vergiler", ur: "قیمتیں اور ٹیکس", ms: "Harga dan Cukai", ru: "Цены и налоги" }),
			description: mzPick(__loc, { ar: "تتضمن جميع الأسعار ضريبة القيمة المضافة وأي رسوم إضافية إن وجدت", en: "All prices include Value Added Tax (VAT) and any additional fees, if applicable", fr: "Tous les prix incluent la taxe sur la valeur ajoutée (TVA) et les éventuels frais supplémentaires, le cas échéant", tr: "Tüm fiyatlara Katma Değer Vergisi (KDV) ve varsa ek ücretler dahildir", ur: "تمام قیمتوں میں ویلیو ایڈڈ ٹیکس (VAT) اور اگر لاگو ہوں تو اضافی فیس شامل ہیں", ms: "Semua harga termasuk Cukai Nilai Tambah (VAT) dan sebarang caj tambahan, jika berkenaan", ru: "Все цены включают НДС и дополнительные сборы, если они применимы" }),
		},
		{
			icon: Calendar,
			title: mzPick(__loc, { ar: "توفر التجارب", en: "Availability of Experiences", fr: "Disponibilité des expériences", tr: "Deneyimlerin müsaitliği", ur: "تجربات کی دستیابی", ms: "Ketersediaan Pengalaman", ru: "Наличие программ" }),
			description: mzPick(__loc, { ar: "تخضع الحجوزات لتوفر الرحلة، وقد تتغير المواعيد أو لا تكون متاحة أحياناً", en: "Bookings are subject to tour availability. Schedules may change, or certain experiences may occasionally be unavailable", fr: "Les réservations sont soumises à la disponibilité des visites. Les horaires peuvent changer, ou certaines expériences peuvent parfois être indisponibles", tr: "Rezervasyonlar tur müsaitliğine bağlıdır. Saatler değişebilir veya bazı deneyimler zaman zaman müsait olmayabilir", ur: "بُکنگ دورے کی دستیابی سے مشروط ہے۔ اوقات تبدیل ہو سکتے ہیں یا بعض تجربات کبھی کبھار دستیاب نہیں ہوتے", ms: "Tempahan tertakluk kepada ketersediaan lawatan. Jadual mungkin berubah atau sesetengah pengalaman kadangkala tidak tersedia", ru: "Бронирование зависит от наличия мест. Расписание может меняться, а некоторые программы иногда недоступны" }),
		},
		{
			icon: Users,
			title: mzPick(__loc, { ar: "الحد الأدنى ومهلة الحجز لتجربة المسجد الحرام مع المتاحف", en: "Minimum for the Grand Mosque tour with the museums", fr: "Minimum pour la visite de la Grande Mosquée avec les musées", tr: "Müzeli Mescid-i Haram turu için asgari sayı", ur: "عجائب گھروں کے ساتھ مسجد الحرام کے دورے کی کم از کم تعداد", ms: "Minimum untuk lawatan Masjidil Haram bersama muzium", ru: "Минимум для экскурсии по Заповедной мечети с музеями" }),
			description: mzPick(__loc, { ar: "السعر المعروض لهذه التجربة للشخص الواحد، والحد الأدنى للحجز الواحد 12 شخصًا، ويجب الحجز قبل الموعد بـ48 ساعة على الأقل.", en: "The price shown for this experience is per person, and the minimum per booking is 12 people, booked at least 48 hours in advance.", fr: "Le prix affiché pour cette expérience est par personne, et la réservation minimale est de 12 personnes, au moins 48 heures à l'avance.", tr: "Bu deneyimde gösterilen fiyat kişi başıdır ve bir rezervasyon en az 12 kişiden oluşur ve en az 48 saat önceden yapılmalıdır.", ur: "اس تجربے کی دکھائی گئی قیمت فی فرد ہے، اور ایک بکنگ کم از کم 12 افراد کی ہوتی ہے، اور یہ کم از کم 48 گھنٹے پہلے کرنی ضروری ہے۔", ms: "Harga yang dipaparkan untuk pengalaman ini adalah seorang, dan tempahan minimum ialah 12 orang, sekurang-kurangnya 48 jam lebih awal.", ru: "Цена этой программы указана за человека; минимальное бронирование — 12 человек, не позднее чем за 48 часов." }),
		},
		{
			icon: Landmark,
			title: mzPick(__loc, { ar: "الجولة الأسبوعية المشتركة والجولة الخاصة في الحرمين", en: "Haramain weekly shared and private tours", fr: "Visites hebdomadaires partagées et privées aux deux Saintes Mosquées", tr: "Harameyn haftalık ortak ve özel turları", ur: "حرمین کے ہفتہ وار مشترکہ اور نجی دورے", ms: "Lawatan berkongsi mingguan dan persendirian di Haramain", ru: "Еженедельные групповые и частные экскурсии по двум Святыням" }),
			description: mzPick(__loc, { ar: "تُؤكَّد الجولة المشتركة نهائيًا قبل موعدها بـ24 ساعة بتوقيت مكة المكرمة؛ وإن لم تُشغَّل يختار العميل بين استرداد كامل المبلغ أو الانتقال إلى موعد آخر. تُحجز الجولة الخاصة قبل موعدها بـ48 ساعة على الأقل، وسعرها للمجموعة كاملة.", en: "The shared tour is finally confirmed 24 hours before it starts (Makkah time); if it does not run, the customer chooses a full refund or another date. Private tours must be booked at least 48 hours ahead, and their price covers the whole group.", fr: "La visite partagée est confirmée définitivement 24 heures avant le départ (heure de La Mecque) ; si elle n'a pas lieu, le client choisit un remboursement intégral ou une autre date. Les visites privées se réservent au moins 48 heures à l'avance, et leur prix couvre tout le groupe.", tr: "Ortak tur, başlamadan 24 saat önce (Mekke saati) kesin olarak onaylanır; yapılmazsa müşteri tam iade veya başka bir tarih seçer. Özel turlar en az 48 saat önceden rezerve edilir ve fiyatı tüm grubu kapsar.", ur: "مشترکہ دورے کی حتمی تصدیق آغاز سے 24 گھنٹے پہلے (مکہ مکرمہ کا وقت) ہوتی ہے؛ اگر دورہ نہ ہو تو صارف پوری رقم کی واپسی یا دوسری تاریخ منتخب کرتا ہے۔ نجی دورہ کم از کم 48 گھنٹے پہلے بک ہوتا ہے، اور اس کی قیمت پورے گروپ کے لیے ہے۔", ms: "Lawatan berkongsi disahkan secara muktamad 24 jam sebelum bermula (waktu Makkah); jika tidak berjalan, pelanggan memilih bayaran balik penuh atau tarikh lain. Lawatan persendirian ditempah sekurang-kurangnya 48 jam lebih awal, dan harganya untuk seluruh kumpulan.", ru: "Групповая экскурсия окончательно подтверждается за 24 часа до начала (время Мекки); если она не состоится, клиент выбирает полный возврат или другую дату. Частные экскурсии бронируются минимум за 48 часов, цена — за всю группу." }),
		},
		{
			icon: Receipt,
			title: mzPick(__loc, { ar: "الفواتير", en: "Invoices", fr: "Factures", tr: "Faturalar", ur: "انوائسز", ms: "Invois", ru: "Счета" }),
			description: mzPick(__loc, { ar: "يتم إرسال فاتورة تفصيلية إلى بريدك الإلكتروني بعد إتمام عملية الدفع", en: "A detailed invoice will be sent to your email address after the payment is completed", fr: "Une facture détaillée est envoyée à votre adresse e-mail après le paiement", tr: "Ödeme tamamlandıktan sonra e-posta adresinize ayrıntılı bir fatura gönderilir", ur: "ادائیگی مکمل ہونے کے بعد تفصیلی انوائس آپ کے ای میل پر بھیجی جائے گی", ms: "Invois terperinci akan dihantar ke alamat e-mel anda selepas pembayaran selesai", ru: "После оплаты на вашу почту придёт подробный счёт" }),
		},
		{
			icon: Clock,
			title: mzPick(__loc, { ar: "وقت المعالجة", en: "Processing Time", fr: "Délai de traitement", tr: "İşlem süresi", ur: "پروسیسنگ کا وقت", ms: "Masa Pemprosesan", ru: "Срок обработки" }),
			description: mzPick(__loc, { ar: "تُعالَج عمليات الدفع فوراً، ويتم إرسال تأكيد الحجز إلى بريدك الإلكتروني", en: "Payments are processed instantly, and a booking confirmation will be sent to your email", fr: "Les paiements sont traités instantanément et une confirmation de réservation est envoyée à votre adresse e-mail", tr: "Ödemeler anında işlenir ve rezervasyon onayı e-postanıza gönderilir", ur: "ادائیگیاں فوری پروسیس ہوتی ہیں اور بُکنگ کی تصدیق آپ کے ای میل پر بھیجی جاتی ہے", ms: "Pembayaran diproses serta-merta dan pengesahan tempahan akan dihantar ke e-mel anda", ru: "Платежи обрабатываются мгновенно, подтверждение бронирования приходит на почту" }),
		},
		{
			icon: CreditCard,
			title: mzPick(__loc, { ar: "وسائل الدفع", en: "Payment Methods", fr: "Moyens de paiement", tr: "Ödeme yöntemleri", ur: "ادائیگی کے طریقے", ms: "Kaedah Pembayaran", ru: "Способы оплаты" }),
			description: mzPick(__loc, { ar: "يدعم مزار جميع وسائل الدفع الإلكتروني الآمنة والمعتمدة", en: "Mzar supports all secure and approved electronic payment methods", fr: "Mzar accepte tous les moyens de paiement électronique sécurisés et agréés", tr: "Mzar tüm güvenli ve onaylı elektronik ödeme yöntemlerini destekler", ur: "مزار تمام محفوظ اور منظور شدہ الیکٹرانک ادائیگی کے طریقے قبول کرتا ہے", ms: "Mzar menyokong semua kaedah pembayaran elektronik yang selamat dan diluluskan", ru: "Mzar принимает все безопасные и одобренные электронные способы оплаты" }),
		},
	];

	return (
		<section className="bg-white py-20 md:py-32">
			<div className="container mx-auto max-w-7xl px-6 lg:px-8">
				<div className="mb-16 text-center">
					<h2 className="mb-4 text-4xl text-[#0d5940] md:text-5xl">
						{mzPick(__loc, { ar: "الحجوزات والمدفوعات", en: "Bookings and Payments", fr: "Réservations et paiements", tr: "Rezervasyonlar ve ödemeler", ur: "بُکنگ اور ادائیگیاں", ms: "Tempahan dan Pembayaran", ru: "Бронирование и оплата" })}
					</h2>
					<p className="mx-auto max-w-2xl text-xl text-[#718096]">
						{mzPick(__loc, { ar: "قواعد واضحة لضمان عملية حجز سلسة وآمنة", en: "Clear guidelines to ensure a smooth and secure booking process", fr: "Des règles claires pour une réservation simple et sécurisée", tr: "Sorunsuz ve güvenli bir rezervasyon süreci için açık kurallar", ur: "آسان اور محفوظ بُکنگ کے لیے واضح رہنما اصول", ms: "Garis panduan jelas untuk proses tempahan yang lancar dan selamat", ru: "Понятные правила для простого и безопасного бронирования" })}
					</p>
				</div>

				<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
					{paymentRules.map((rule, index) => {
						const Icon = rule.icon;
						return (
							<div
								key={index}
								className="rounded-3xl bg-[#f5f2ed] p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
							>
								<div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#c9a961]">
									<Icon className="h-8 w-8 text-white" strokeWidth={2.5} />
								</div>
								<h3 className="mb-3 text-2xl text-[#0d5940]">{rule.title}</h3>
								<p className="text-lg leading-relaxed text-[#4a5568]">
									{rule.description}
								</p>
							</div>
						);
					})}
				</div>

				{/* Additional Info */}
				<div className="mt-16 grid gap-6 md:grid-cols-2">
					<div className="rounded-3xl bg-gradient-to-br from-[#e8f4f0] to-[#f5f2ed] p-8">
						<h3 className="mb-4 text-2xl text-[#0d5940]">
							💳 {mzPick(__loc, { ar: "الأمان المالي", en: "Financial Security", fr: "Sécurité financière", tr: "Finansal güvenlik", ur: "مالی تحفظ", ms: "Keselamatan Kewangan", ru: "Финансовая безопасность" })}
						</h3>
						<p className="text-lg leading-relaxed text-[#4a5568]">
							{mzPick(__loc, { ar: "تتم جميع المعاملات المالية عبر بوابات دفع معتمدة وآمنة. لا يحتفظ مزار بأي بيانات تخص بطاقتك الائتمانية على خوادمه.", en: "All financial transactions are processed through secure and approved payment gateways. We do not store any of your credit card details on our servers. ", fr: "Toutes les transactions financières passent par des passerelles de paiement sécurisées et agréées. Nous ne stockons aucune donnée de votre carte bancaire sur nos serveurs. ", tr: "Tüm finansal işlemler güvenli ve onaylı ödeme sistemleri üzerinden yapılır. Kredi kartı bilgilerinizi sunucularımızda saklamayız. ", ur: "تمام مالی لین دین محفوظ اور منظور شدہ پیمنٹ گیٹ ویز کے ذریعے ہوتا ہے۔ ہم آپ کے کریڈٹ کارڈ کی کوئی تفصیل اپنے سرورز پر محفوظ نہیں کرتے۔ ", ms: "Semua transaksi kewangan diproses melalui gerbang pembayaran yang selamat dan diluluskan. Kami tidak menyimpan sebarang butiran kad kredit anda di pelayan kami. ", ru: "Все платежи проходят через безопасные одобренные платёжные шлюзы. Мы не храним данные ваших карт на своих серверах. " })}
						</p>
					</div>
					<div className="rounded-3xl bg-gradient-to-br from-[#e8f4f0] to-[#f5f2ed] p-8">
						<h3 className="mb-4 text-2xl text-[#0d5940]">
							📧 {mzPick(__loc, { ar: "التواصل الفوري", en: "Instant Communication", fr: "Communication instantanée", tr: "Anında iletişim", ur: "فوری رابطہ", ms: "Komunikasi Segera", ru: "Мгновенная связь" })}
						</h3>
						<p className="text-lg leading-relaxed text-[#4a5568]">
							{mzPick(__loc, { ar: "ستصلك جميع التحديثات المتعلقة بحجزك فوراً عبر البريد الإلكتروني أو الرسائل النصية، بما في ذلك تأكيد الرحلة أو أي تعديل.", en: "All updates related to your booking will be sent to you immediately via email or text messages, including tour confirmation or any changes. ", fr: "Toutes les mises à jour concernant votre réservation vous sont envoyées immédiatement par e-mail ou SMS, y compris la confirmation de la visite ou tout changement. ", tr: "Tur onayı veya değişiklikler dahil rezervasyonunuzla ilgili tüm güncellemeler size anında e-posta veya SMS ile gönderilir. ", ur: "آپ کی بُکنگ سے متعلق تمام اپ ڈیٹس، بشمول دورے کی تصدیق یا کسی تبدیلی کے، فوراً ای میل یا ٹیکسٹ پیغام کے ذریعے بھیجی جاتی ہیں۔ ", ms: "Semua kemas kini berkaitan tempahan anda akan dihantar segera melalui e-mel atau mesej teks, termasuk pengesahan lawatan atau sebarang perubahan. ", ru: "Все обновления по бронированию, включая подтверждение экскурсии и любые изменения, сразу приходят по электронной почте или SMS. " })}
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
