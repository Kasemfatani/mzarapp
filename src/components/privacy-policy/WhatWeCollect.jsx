"use client";

import { pick as mzPick } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";
import {
	Mail,
	Smartphone,
	CreditCard,
	MapPin,
	User,
	Settings,
	BarChart3,
} from "lucide-react";

export function WhatWeCollect({ isAr }) {
	const __loc = useMzLocale();
	const dataItems = [
		{
			icon: User,
			title: mzPick(__loc, { ar: "الاسم ومعلومات التواصل", en: "Personal & Contact Information", fr: "Informations personnelles et de contact", tr: "Kişisel ve iletişim bilgileri", ur: "ذاتی اور رابطے کی معلومات", ms: "Maklumat Peribadi & Hubungan", ru: "Личные и контактные данные" }),
			description: mzPick(__loc, { ar: "لإنشاء حسابك، تأكيد الحجوزات، وإرسال التحديثات والعروض الهامة.", en: "Used to create your account, confirm bookings, and send notifications.", fr: "Utilisées pour créer votre compte, confirmer les réservations et envoyer des notifications.", tr: "Hesabınızı oluşturmak, rezervasyonları onaylamak ve bildirim göndermek için kullanılır.", ur: "آپ کا اکاؤنٹ بنانے، بُکنگ کی تصدیق اور اطلاعات بھیجنے کے لیے استعمال ہوتی ہیں۔", ms: "Digunakan untuk membuat akaun anda, mengesahkan tempahan dan menghantar pemberitahuan.", ru: "Используются для создания аккаунта, подтверждения бронирований и уведомлений." }),
		},
		{
			icon: CreditCard,
			title: mzPick(__loc, { ar: "معلومات الدفع", en: "Payment Information", fr: "Informations de paiement", tr: "Ödeme bilgileri", ur: "ادائیگی کی معلومات", ms: "Maklumat Pembayaran", ru: "Платёжные данные" }),
			description: mzPick(__loc, { ar: "تُعالج بياناتك عبر مزودين موثوقين لضمان إتمام الحجوزات بأعلى معايير الأمان.", en: "Processed securely via certified payment providers.", fr: "Traitées en toute sécurité par des prestataires de paiement certifiés.", tr: "Sertifikalı ödeme sağlayıcıları aracılığıyla güvenle işlenir.", ur: "مصدقہ پیمنٹ فراہم کنندگان کے ذریعے محفوظ طریقے سے پروسیس کی جاتی ہیں۔", ms: "Diproses dengan selamat melalui penyedia pembayaran bertauliah.", ru: "Обрабатываются безопасно через сертифицированных платёжных провайдеров." }),
		},
		{
			icon: MapPin,
			title: mzPick(__loc, { ar: "بيانات الموقع الجغرافي", en: "Location Data", fr: "Données de localisation", tr: "Konum verileri", ur: "مقام کا ڈیٹا", ms: "Data Lokasi", ru: "Данные о местоположении" }),
			description: mzPick(__loc, { ar: "لاقتراح وجهات قريبة، تحسين الملاحة، وتفعيل الدليل الصوتي تلقائياً عند المعالم.", en: "Used for smart features such as nearby tour suggestions, navigation, driver access, and automatic audio guide activation.", fr: "Utilisées pour les fonctions intelligentes : suggestions de visites à proximité, navigation, accès du chauffeur et déclenchement automatique du guide audio.", tr: "Yakındaki tur önerileri, navigasyon, sürücünün size ulaşması ve sesli rehberin otomatik başlatılması gibi akıllı özellikler için kullanılır.", ur: "اسمارٹ خصوصیات کے لیے استعمال ہوتا ہے جیسے قریبی دوروں کی تجاویز، نیویگیشن، ڈرائیور کی رسائی اور آڈیو گائیڈ کا خودکار آغاز۔", ms: "Digunakan untuk ciri pintar seperti cadangan lawatan berdekatan, navigasi, akses pemandu dan pengaktifan panduan audio secara automatik.", ru: "Используются для умных функций: подсказки экскурсий поблизости, навигация, подъезд водителя и автоматический запуск аудиогида." }),
		},
		{
			icon: Settings,
			title: mzPick(__loc, { ar: "البيانات التقنية", en: "Technical Data", fr: "Données techniques", tr: "Teknik veriler", ur: "تکنیکی ڈیٹا", ms: "Data Teknikal", ru: "Технические данные" }),
			description: mzPick(__loc, { ar: "نجمع معلومات مثل عنوان IP ونوع النظام لتحسين أداء الخدمات وحماية الحسابات.", en: "IP address, browser type, operating system, and browsing activity.", fr: "Adresse IP, type de navigateur, système d'exploitation et activité de navigation.", tr: "IP adresi, tarayıcı türü, işletim sistemi ve gezinme etkinliği.", ur: "آئی پی ایڈریس، براؤزر کی قسم، آپریٹنگ سسٹم اور براؤزنگ کی سرگرمی۔", ms: "Alamat IP, jenis pelayar, sistem pengendalian dan aktiviti melayari.", ru: "IP-адрес, тип браузера, операционная система и действия на сайте." }),
		},
		{
			icon: BarChart3,
			title: mzPick(__loc, { ar: "بيانات الاستخدام والتحليل", en: "Usage & Analytics", fr: "Utilisation et statistiques", tr: "Kullanım ve analiz", ur: "استعمال اور تجزیات", ms: "Penggunaan & Analitik", ru: "Использование и аналитика" }),
			description: mzPick(__loc, { ar: "لفهم تفضيلاتك وتطوير واجهة التطبيق بناءً على أنواع الجولات المفضلة وأوقات الحجز.", en: "To improve services and user experience.", fr: "Pour améliorer nos services et l'expérience utilisateur.", tr: "Hizmetleri ve kullanıcı deneyimini geliştirmek için.", ur: "خدمات اور صارف کے تجربے کو بہتر بنانے کے لیے۔", ms: "Untuk menambah baik perkhidmatan dan pengalaman pengguna.", ru: "Для улучшения сервиса и удобства пользователей." }),
		},
	];

	return (
		<section className="bg-white py-20 md:py-32">
			<div className="container mx-auto max-w-6xl px-6 lg:px-8">
				<div className="mb-16 text-center">
					<h2 className="mb-4 text-4xl text-[#0d5940] md:text-5xl">
						{mzPick(__loc, { ar: "ما هي البيانات التي نجمعها؟", en: "Data We Collect", fr: "Données que nous collectons", tr: "Topladığımız veriler", ur: "ہم کون سا ڈیٹا جمع کرتے ہیں", ms: "Data yang Kami Kumpul", ru: "Какие данные мы собираем" })}
					</h2>
					<p className="mx-auto max-w-2xl text-xl text-[#718096]">
						{mzPick(__loc, { ar: "نحن نجمع فقط البيانات الضرورية لتقديم خدماتنا بأفضل شكل ممكن ", en: "Only necessary data to provide our services effectively ", fr: "Uniquement les données nécessaires pour fournir efficacement nos services ", tr: "Yalnızca hizmetlerimizi etkin şekilde sunmak için gerekli veriler ", ur: "صرف وہ ڈیٹا جو ہماری خدمات کی مؤثر فراہمی کے لیے ضروری ہے ", ms: "Hanya data yang perlu untuk menyediakan perkhidmatan kami dengan berkesan ", ru: "Только данные, необходимые для работы наших сервисов " })}
					</p>
				</div>

				<div className="grid gap-8 md:grid-cols-2">
					{dataItems.map((item, index) => {
						const Icon = item.icon;
						return (
							<div
								key={index}
								className="group rounded-3xl border-2 border-[#e2e8f0] bg-white p-8 transition-all duration-300 hover:border-[#c9a961] hover:shadow-xl"
							>
								<div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e8f4f0] transition-colors group-hover:bg-[#c9a961]">
									<Icon
										className="h-8 w-8 text-[#0d5940] transition-colors group-hover:text-white"
										strokeWidth={2.5}
									/>
								</div>
								<h3 className="mb-3 text-2xl text-[#0d5940]">{item.title}</h3>
								<p className="text-lg leading-relaxed text-[#4a5568]">
									{item.description}
								</p>
							</div>
						);
					})}
				</div>

				{/* Trust Note */}
				<div className="mt-12 rounded-3xl bg-[#e8f4f0] p-8 text-center">
					<p className="text-xl text-[#0d5940]">
						🔒 <strong>{mzPick(__loc, { ar: "ملحوظة:", en: "Note:", fr: "Remarque :", tr: "Not:", ur: "نوٹ:", ms: "Nota:", ru: "Примечание:" })}</strong>{" "}
						{mzPick(__loc, { ar: "نحن لا نجمع أي بيانات غير ضرورية أو حساسة دون موافقتك الصريحة، وجميع المعلومات محفوظة وفق أعلى معايير الأمان والخصوصية. ", en: "We only collect data with your consent and keep it secure according to the highest privacy standards.", fr: "Nous ne collectons des données qu'avec votre consentement et les conservons en sécurité selon les normes de confidentialité les plus strictes.", tr: "Verileri yalnızca onayınızla toplar ve en yüksek gizlilik standartlarına göre güvenle saklarız.", ur: "ہم صرف آپ کی رضامندی سے ڈیٹا جمع کرتے ہیں اور اسے رازداری کے اعلیٰ ترین معیارات کے مطابق محفوظ رکھتے ہیں۔", ms: "Kami hanya mengumpul data dengan persetujuan anda dan menyimpannya dengan selamat mengikut piawaian privasi tertinggi.", ru: "Мы собираем данные только с вашего согласия и храним их по высшим стандартам конфиденциальности." })}
					</p>
				</div>
			</div>
		</section>
	);
}
