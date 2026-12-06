"use client";

import { pick as mzPick, dirOf as mzDir } from "@/i18n/locales";
import { useState } from "react";
import { Hero } from "@/components/faq/Hero";
import { CategoryTabs } from "@/components/faq/CategoryTabs";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
// import { TrustReinforcement } from "@/components/faq/TrustReinforcement";
// import { SupportCTA } from "@/components/faq/SupportCTA";
// import { FinalCTA } from "@/components/faq/FinalCTA";
import LazyBottomSections from "@/components/faq/LazyBottomSections";



export default function FaqWrapper({ lang }) {
	const isAr = lang === "ar";

	const categories = [
		{ id: "all", label: mzPick(lang, { ar: "الكل", en: "All", fr: "Tout", tr: "Tümü", ur: "سب", ms: "Semua", ru: "Все" }) },
		{ id: "mzar", label: mzPick(lang, { ar: "عن مزار والتطبيق", en: "About Mzar & the App", fr: "À propos de Mzar et de l'application", tr: "Mzar ve uygulama hakkında", ur: "مزار اور ایپ کے بارے میں", ms: "Tentang Mzar & Aplikasi", ru: "О Mzar и приложении" }) },
		{
			id: "booking-payment",
			label: mzPick(lang, { ar: "الحجز والدفع", en: "Booking & Payment", fr: "Réservation et paiement", tr: "Rezervasyon ve ödeme", ur: "بکنگ اور ادائیگی", ms: "Tempahan & Pembayaran", ru: "Бронирование и оплата" }),
		},
		{ id: "tours", label: mzPick(lang, { ar: "الرحلات والجولات", en: "Tours & Trips", fr: "Visites et circuits", tr: "Turlar ve geziler", ur: "دورے اور سفر", ms: "Lawatan & Perjalanan", ru: "Экскурсии и поездки" }) },
		{
			id: "guides-services",
			label: mzPick(lang, { ar: "المرشدون والخدمة الميدانية", en: "Guides & Field Service", fr: "Guides et service sur le terrain", tr: "Rehberler ve saha hizmeti", ur: "گائیڈز اور فیلڈ سروس", ms: "Pemandu & Perkhidmatan Lapangan", ru: "Гиды и обслуживание на месте" }),
		},
		{
			id: "support",
			label: mzPick(lang, { ar: "الدعم والطوارئ", en: "Support & Emergencies", fr: "Assistance et urgences", tr: "Destek ve acil durumlar", ur: "معاونت اور ہنگامی حالات", ms: "Sokongan & Kecemasan", ru: "Поддержка и экстренные случаи" }),
		},
		// {
		// 	id: "cancellation",
		// 	label: isAr ? "الإلغاء والاسترجاع" : "Cancellation & Refund",
		// },
		// {
		// 	id: "meetup-transport",
		// 	label: isAr ? "نقاط التجمع والتنقل" : "Meetup & Transport",
		// },
	];

	const faqs = [
		// About Mzar
		{
			id: "1",
			category: "mzar",
			question: mzPick(lang, { ar: "ما هو تطبيق مزار؟", en: "What is Mzar app?", fr: "Qu'est-ce que l'application Mzar ?", tr: "Mzar uygulaması nedir?", ur: "مزار ایپ کیا ہے؟", ms: "Apakah aplikasi Mzar?", ru: "Что такое приложение Mzar?" }),
			answer: mzPick(lang, { ar: "تطبيق مزار هو منصة رقمية متخصصة في التجارب الإثرائية التاريخية والثقافية، تتيح للمستخدم استكشاف المعالم الدينية والتاريخية في مكة المكرمة والمدينة المنورة من خلال جولات ميدانية ذكية وتفاعلية.", en: "Mzar is a digital platform specializing in historical, cultural, and enrichment experiences. It enables users to explore religious and historical landmarks in Makkah and Madinah through smart, interactive guided tours.", fr: "Mzar est une plateforme numérique spécialisée dans les expériences historiques, culturelles et enrichissantes. Elle permet de découvrir les sites religieux et historiques de La Mecque et de Médine grâce à des visites guidées intelligentes et interactives.", tr: "Mzar, tarihî, kültürel ve zenginleştirici deneyimlerde uzmanlaşmış dijital bir platformdur. Kullanıcıların Mekke ve Medine'deki dinî ve tarihî mekânları akıllı, etkileşimli rehberli turlarla keşfetmesini sağlar.", ur: "مزار تاریخی، ثقافتی اور معلوماتی تجربات میں مہارت رکھنے والا ایک ڈیجیٹل پلیٹ فارم ہے۔ یہ صارفین کو اسمارٹ اور انٹرایکٹو گائیڈڈ دوروں کے ذریعے مکہ مکرمہ اور مدینہ منورہ کے دینی و تاریخی مقامات دیکھنے کا موقع دیتا ہے۔", ms: "Mzar ialah platform digital yang pakar dalam pengalaman sejarah, budaya dan pengayaan. Ia membolehkan pengguna meneroka tapak keagamaan dan sejarah di Makkah dan Madinah melalui lawatan berpandu pintar dan interaktif.", ru: "Mzar — цифровая платформа, специализирующаяся на исторических, культурных и познавательных программах. Она помогает знакомиться с религиозными и историческими местами Мекки и Медины благодаря умным интерактивным экскурсиям." }),
		},
		{
			id: "2",
			category: "mzar",
			question: mzPick(lang, { ar: "كيف يمكنني تحميل تطبيق مزار؟", en: "How can I download Mzar app?", fr: "Comment télécharger l'application Mzar ?", tr: "Mzar uygulamasını nasıl indirebilirim?", ur: "میں مزار ایپ کیسے ڈاؤن لوڈ کروں؟", ms: "Bagaimana saya boleh memuat turun aplikasi Mzar?", ru: "Как скачать приложение Mzar?" }),
			answer: mzPick(lang, { ar: "يمكنك تحميل التطبيق مباشرة من متجر App Store أو Google Play عبر البحث عن كلمة Mzar وتثبيته على جهازك أو من خلال الرابط التالي: https://onelink.to/yb2xky", en: "You can download the app directly from the App Store or Google Play by searching for Mzar, or via the following link: https://onelink.to/yb2xky", fr: "Vous pouvez télécharger l'application directement depuis l'App Store ou Google Play en recherchant Mzar, ou via ce lien : https://onelink.to/yb2xky", tr: "Uygulamayı App Store veya Google Play'de Mzar'ı aratarak ya da şu bağlantıdan doğrudan indirebilirsiniz: https://onelink.to/yb2xky", ur: "آپ App Store یا Google Play پر Mzar تلاش کر کے یا اس لنک کے ذریعے ایپ براہِ راست ڈاؤن لوڈ کر سکتے ہیں: https://onelink.to/yb2xky", ms: "Anda boleh memuat turun aplikasi terus dari App Store atau Google Play dengan mencari Mzar, atau melalui pautan ini: https://onelink.to/yb2xky", ru: "Скачайте приложение в App Store или Google Play, найдя Mzar, или по ссылке: https://onelink.to/yb2xky" }),
		},
		{
			id: "3",
			category: "mzar",
			question: mzPick(lang, { ar: "كيف أستفيد من التطبيق في تخطيط رحلتي؟", en: "How can I use the app to plan my trip?", fr: "Comment utiliser l'application pour planifier mon voyage ?", tr: "Seyahatimi planlamak için uygulamayı nasıl kullanabilirim?", ur: "میں اپنے سفر کی منصوبہ بندی کے لیے ایپ کیسے استعمال کروں؟", ms: "Bagaimana saya menggunakan aplikasi untuk merancang perjalanan?", ru: "Как спланировать поездку с помощью приложения?" }),
			answer: mzPick(lang, { ar: "بعد تثبيت التطبيق، يمكنك تصفح التجارب المتاحة واختيار التجربة التي تناسب وقتك واهتماماتك، ثم حجزها والدفع إلكترونياً بسهولة.", en: "After installing the app, you can browse available experiences, choose the one that fits your schedule and interests, then book and pay easily online.", fr: "Après avoir installé l'application, parcourez les expériences disponibles, choisissez celle qui correspond à votre emploi du temps et à vos centres d'intérêt, puis réservez et payez facilement en ligne.", tr: "Uygulamayı yükledikten sonra mevcut deneyimlere göz atabilir, programınıza ve ilgi alanlarınıza uygun olanı seçip kolayca çevrimiçi rezervasyon yapıp ödeme yapabilirsiniz.", ur: "ایپ انسٹال کرنے کے بعد آپ دستیاب تجربات دیکھ سکتے ہیں، اپنے شیڈول اور دلچسپی کے مطابق ایک منتخب کر سکتے ہیں، پھر آسانی سے آن لائن بُکنگ اور ادائیگی کر سکتے ہیں۔", ms: "Selepas memasang aplikasi, anda boleh melihat pengalaman yang tersedia, memilih yang sesuai dengan jadual dan minat anda, kemudian menempah dan membayar dengan mudah secara dalam talian.", ru: "Установив приложение, просмотрите доступные программы, выберите подходящую по времени и интересам, затем легко забронируйте и оплатите онлайн." }),
		},
		{
			id: "4",
			category: "mzar",
			question: mzPick(lang, { ar: "هل يقدم التطبيق معلومات عن المعالم التي تتم زيارتها؟", en: "Does the app provide information about the sites being visited?", fr: "L'application fournit-elle des informations sur les sites visités ?", tr: "Uygulama ziyaret edilen yerler hakkında bilgi veriyor mu?", ur: "کیا ایپ زیارت کیے جانے والے مقامات کے بارے میں معلومات دیتی ہے؟", ms: "Adakah aplikasi memberi maklumat tentang tempat yang dilawati?", ru: "Есть ли в приложении информация о посещаемых местах?" }),
			answer: mzPick(lang, { ar: "نعم، يقدم مزار محتوى معرفي شامل عن كل وجهة يتم زيارتها، يشمل التاريخ، الأهمية، والموقع الجغرافي، والعديد من القصص الموثوقة.", en: "Yes. Mzar offers comprehensive, reliable enrichment content for every destination, including history, significance, geographic location, and authenticated stories.", fr: "Oui. Mzar propose un contenu enrichissant, complet et fiable pour chaque destination : histoire, importance, situation géographique et récits authentifiés.", tr: "Evet. Mzar her mekân için tarih, önem, coğrafi konum ve doğrulanmış anlatılar dahil kapsamlı ve güvenilir zenginleştirici içerik sunar.", ur: "جی ہاں۔ مزار ہر مقام کے لیے جامع اور قابلِ اعتماد معلوماتی مواد فراہم کرتا ہے، جس میں تاریخ، اہمیت، جغرافیائی محلِ وقوع اور مستند واقعات شامل ہیں۔", ms: "Ya. Mzar menyediakan kandungan pengayaan yang menyeluruh dan dipercayai bagi setiap destinasi, termasuk sejarah, kepentingan, lokasi geografi dan kisah yang disahkan.", ru: "Да. Для каждого места Mzar предлагает полный и надёжный познавательный материал: история, значение, расположение и достоверные рассказы." }),
		},
		{
			id: "5",
			category: "mzar",
			question: mzPick(lang, { ar: "هل يوفر التطبيق وسائل نقل؟", en: "Does the app provide transportation?", fr: "L'application propose-t-elle le transport ?", tr: "Uygulama ulaşım sağlıyor mu?", ur: "کیا ایپ ٹرانسپورٹ فراہم کرتی ہے؟", ms: "Adakah aplikasi menyediakan pengangkutan?", ru: "Предоставляет ли приложение транспорт?" }),
			answer: mzPick(lang, { ar: "نعم، يمكنك اختيار وسيلة النقل المناسبة ضمن التجارب المتاحة، سواء كانت حافلات سياحية أو سيارات مريحة خاصة.", en: "Yes. You can select the suitable transportation option within the available experiences, whether tourist buses or comfortable private vehicles.", fr: "Oui. Vous pouvez choisir l'option de transport adaptée parmi les expériences disponibles, qu'il s'agisse de bus touristiques ou de véhicules privés confortables.", tr: "Evet. Mevcut deneyimler içinde turistik otobüsler veya konforlu özel araçlar gibi size uygun ulaşım seçeneğini belirleyebilirsiniz.", ur: "جی ہاں۔ آپ دستیاب تجربات میں سے مناسب ٹرانسپورٹ کا انتخاب کر سکتے ہیں، چاہے سیاحتی بسیں ہوں یا آرام دہ نجی گاڑیاں۔", ms: "Ya. Anda boleh memilih pilihan pengangkutan yang sesuai dalam pengalaman yang tersedia, sama ada bas pelancongan atau kenderaan persendirian yang selesa.", ru: "Да. В доступных программах можно выбрать подходящий транспорт — туристические автобусы или комфортные частные автомобили." }),
		},
		{
			id: "6",
			category: "mzar",
			question: mzPick(lang, { ar: "هل يقدم التطبيق إرشاداً صوتياً ونصياً؟", en: "Does the app offer audio and text guidance?", fr: "L'application propose-t-elle un guidage audio et texte ?", tr: "Uygulama sesli ve yazılı rehberlik sunuyor mu?", ur: "کیا ایپ آڈیو اور تحریری رہنمائی فراہم کرتی ہے؟", ms: "Adakah aplikasi menawarkan panduan audio dan teks?", ru: "Есть ли в приложении аудио- и текстовое сопровождение?" }),
			answer: mzPick(lang, { ar: "بكل تأكيد، يوفر مزار تجارب بإرشاد صوتي ونصي بـ8 لغات عالمية لسهولة فهم التجربة لجميع الزوار.", en: "Absolutely. Mzar provides audio and text guidance in 8 international languages, making the experience accessible to all visitors.", fr: "Absolument. Mzar propose un guidage audio et texte en 8 langues internationales, pour rendre l'expérience accessible à tous les visiteurs.", tr: "Kesinlikle. Mzar, deneyimi tüm ziyaretçiler için erişilebilir kılmak amacıyla 8 uluslararası dilde sesli ve yazılı rehberlik sunar.", ur: "بالکل۔ مزار 8 بین الاقوامی زبانوں میں آڈیو اور تحریری رہنمائی فراہم کرتا ہے، تاکہ تجربہ ہر زائر کے لیے آسان ہو۔", ms: "Sudah tentu. Mzar menyediakan panduan audio dan teks dalam 8 bahasa antarabangsa supaya pengalaman ini mudah diakses oleh semua pengunjung.", ru: "Конечно. Mzar предлагает аудио- и текстовое сопровождение на 8 международных языках, чтобы программа была доступна каждому." }),
		},
		// Booking & Payment
		{
			id: "7",
			category: "booking-payment",
			question: mzPick(lang, { ar: "كيف يمكنني حجز تجربة عبر مزار؟", en: "How can I book an experience through Mzar?", fr: "Comment réserver une expérience avec Mzar ?", tr: "Mzar üzerinden nasıl deneyim rezerve edebilirim?", ur: "میں مزار کے ذریعے تجربہ کیسے بُک کروں؟", ms: "Bagaimana saya menempah pengalaman melalui Mzar?", ru: "Как забронировать программу через Mzar?" }),
			answer: mzPick(lang, { ar: "اختر التجربة المناسبة من صفحة التجارب، حدّد التاريخ وعدد الأشخاص، ثم أكمل عملية الدفع بأمان عبر البوابة الإلكترونية. ستصلك رسالة تأكيد فورية على بريدك الإلكتروني ورقم جوالك.", en: "Select your desired experience from the Experiences page, choose the date and number of participants, then complete the payment securely through the online gateway. You will receive instant confirmation via email and SMS.", fr: "Choisissez l'expérience souhaitée sur la page Expériences, sélectionnez la date et le nombre de participants, puis réglez en toute sécurité via la passerelle de paiement en ligne. Vous recevrez une confirmation immédiate par e-mail et SMS.", tr: "Deneyimler sayfasından istediğiniz deneyimi seçin, tarihi ve katılımcı sayısını belirleyin, ardından ödemeyi çevrimiçi ödeme sistemiyle güvenle tamamlayın. E-posta ve SMS ile anında onay alırsınız.", ur: "تجربات کے صفحے سے اپنا پسندیدہ تجربہ منتخب کریں، تاریخ اور شرکاء کی تعداد چنیں، پھر آن لائن پیمنٹ گیٹ وے کے ذریعے محفوظ طریقے سے ادائیگی مکمل کریں۔ آپ کو ای میل اور SMS پر فوری تصدیق مل جائے گی۔", ms: "Pilih pengalaman yang dikehendaki di halaman Pengalaman, tetapkan tarikh dan bilangan peserta, kemudian lengkapkan pembayaran dengan selamat melalui gerbang pembayaran dalam talian. Anda akan menerima pengesahan segera melalui e-mel dan SMS.", ru: "Выберите программу на странице «Экскурсии», укажите дату и число участников и безопасно оплатите через онлайн-шлюз. Подтверждение сразу придёт по электронной почте и SMS." }),
		},
		{
			id: "8",
			category: "booking-payment",
			question: mzPick(lang, { ar: "هل الحجز فوري؟", en: "Is booking instant?", fr: "La réservation est-elle immédiate ?", tr: "Rezervasyon anında mı onaylanır?", ur: "کیا بُکنگ فوری ہوتی ہے؟", ms: "Adakah tempahan disahkan serta-merta?", ru: "Бронирование подтверждается сразу?" }),
			answer: mzPick(lang, { ar: "نعم، يتم تأكيد الحجز تلقائياً بمجرد إتمام عملية الدفع بنجاح.", en: "Yes. Your booking is confirmed automatically once payment is successfully completed.", fr: "Oui. Votre réservation est confirmée automatiquement dès que le paiement est effectué.", tr: "Evet. Ödeme başarıyla tamamlandığında rezervasyonunuz otomatik olarak onaylanır.", ur: "جی ہاں۔ ادائیگی کامیابی سے مکمل ہوتے ہی آپ کی بُکنگ خود بخود کنفرم ہو جاتی ہے۔", ms: "Ya. Tempahan anda disahkan secara automatik sebaik pembayaran berjaya.", ru: "Да. Бронирование подтверждается автоматически после успешной оплаты." }),
		},
		{
			id: "9",
			category: "booking-payment",
			question: mzPick(lang, { ar: "ماهي طرق الدفع المتوفرة؟", en: "What payment methods are available?", fr: "Quels moyens de paiement sont disponibles ?", tr: "Hangi ödeme yöntemleri mevcut?", ur: "ادائیگی کے کون سے طریقے دستیاب ہیں؟", ms: "Apakah kaedah pembayaran yang tersedia?", ru: "Какие способы оплаты доступны?" }),
			answer: mzPick(lang, { ar: "يدعم مزار جميع وسائل الدفع الإلكتروني المعتمدة، بما في ذلك بطاقات الائتمان، Apple Pay وغيرها.", en: "Mzar supports all approved electronic payment methods, including credit cards, Apple Pay, and others.", fr: "Mzar accepte tous les moyens de paiement électronique agréés, notamment les cartes bancaires, Apple Pay et d'autres.", tr: "Mzar, kredi kartları ve Apple Pay dahil tüm onaylı elektronik ödeme yöntemlerini destekler.", ur: "مزار تمام منظور شدہ الیکٹرانک ادائیگی کے طریقے قبول کرتا ہے، جن میں کریڈٹ کارڈ، Apple Pay اور دیگر شامل ہیں۔", ms: "Mzar menyokong semua kaedah pembayaran elektronik yang diluluskan, termasuk kad kredit, Apple Pay dan lain-lain.", ru: "Mzar принимает все одобренные электронные способы оплаты, включая банковские карты, Apple Pay и другие." }),
		},
		{
			id: "10",
			category: "booking-payment",
			question: mzPick(lang, { ar: "هل يمكنني الحجز لأكثر من شخص؟", en: "Can I book for more than one person?", fr: "Puis-je réserver pour plusieurs personnes ?", tr: "Birden fazla kişi için rezervasyon yapabilir miyim?", ur: "کیا میں ایک سے زیادہ افراد کے لیے بُکنگ کر سکتا ہوں؟", ms: "Bolehkah saya menempah untuk lebih daripada seorang?", ru: "Можно ли забронировать на несколько человек?" }),
			answer: mzPick(lang, { ar: "نعم، يمكنك حجز التجربة لك ولعائلتك أو أصدقائك من خلال نفس العملية، مع تحديد عدد الأشخاص قبل الدفع.", en: "Yes. You can book for yourself, family, or friends in one reservation by selecting the number of participants before payment.", fr: "Oui. Vous pouvez réserver pour vous, votre famille ou vos amis en une seule réservation en indiquant le nombre de participants avant le paiement.", tr: "Evet. Ödemeden önce katılımcı sayısını seçerek kendiniz, aileniz veya arkadaşlarınız için tek rezervasyon yapabilirsiniz.", ur: "جی ہاں۔ ادائیگی سے پہلے شرکاء کی تعداد منتخب کر کے آپ اپنے، اپنے خاندان یا دوستوں کے لیے ایک ہی بُکنگ میں جگہ محفوظ کر سکتے ہیں۔", ms: "Ya. Anda boleh menempah untuk diri sendiri, keluarga atau rakan dalam satu tempahan dengan memilih bilangan peserta sebelum pembayaran.", ru: "Да. Укажите число участников перед оплатой — и забронируйте для себя, семьи или друзей одним заказом." }),
		},
		{
			id: "11",
			category: "booking-payment",
			question: mzPick(lang, { ar: "هل يمكنني تعديل تفاصيل الحجز؟", en: "Can I modify my booking details?", fr: "Puis-je modifier les détails de ma réservation ?", tr: "Rezervasyon bilgilerimi değiştirebilir miyim?", ur: "کیا میں اپنی بُکنگ کی تفصیلات تبدیل کر سکتا ہوں؟", ms: "Bolehkah saya mengubah butiran tempahan?", ru: "Можно ли изменить данные бронирования?" }),
			answer: mzPick(lang, { ar: "يمكنك تعديل الموعد أو عدد المشاركين قبل موعد التجربة بمدة لا تقل عن ساعتين، عبر التواصل مع فريق الدعم.", en: "Yes. You can modify the date or number of participants at least 2 hours before the experience by contacting the support team.", fr: "Oui. Vous pouvez modifier la date ou le nombre de participants au moins 2 heures avant l'expérience en contactant l'équipe d'assistance.", tr: "Evet. Destek ekibiyle iletişime geçerek deneyimden en az 2 saat önce tarihi veya katılımcı sayısını değiştirebilirsiniz.", ur: "جی ہاں۔ تجربے سے کم از کم 2 گھنٹے پہلے سپورٹ ٹیم سے رابطہ کر کے آپ تاریخ یا شرکاء کی تعداد تبدیل کر سکتے ہیں۔", ms: "Ya. Anda boleh mengubah tarikh atau bilangan peserta sekurang-kurangnya 2 jam sebelum pengalaman dengan menghubungi pasukan sokongan.", ru: "Да. Дату или число участников можно изменить не позднее чем за 2 часа до начала, обратившись в службу поддержки." }),
		},
		{
			id: "12",
			category: "booking-payment",
			question: mzPick(lang, { ar: "هل يمكنني إلغاء الحجز؟", en: "Can I cancel my booking?", fr: "Puis-je annuler ma réservation ?", tr: "Rezervasyonumu iptal edebilir miyim?", ur: "کیا میں اپنی بُکنگ منسوخ کر سکتا ہوں؟", ms: "Bolehkah saya membatalkan tempahan?", ru: "Можно ли отменить бронирование?" }),
			answer: mzPick(lang, { ar: "نعم، يمكنك الإلغاء بسهولة عبر التطبيق قبل ساعتين من موعد التجربة دون رسوم.", en: "Yes. You can cancel easily through the app up to 2 hours before the experience with no fees.", fr: "Oui. Vous pouvez annuler facilement via l'application jusqu'à 2 heures avant l'expérience, sans frais.", tr: "Evet. Deneyimden 2 saat öncesine kadar uygulama üzerinden ücretsiz ve kolayca iptal edebilirsiniz.", ur: "جی ہاں۔ آپ تجربے سے 2 گھنٹے پہلے تک ایپ کے ذریعے بغیر کسی فیس کے آسانی سے منسوخ کر سکتے ہیں۔", ms: "Ya. Anda boleh membatalkan dengan mudah melalui aplikasi sehingga 2 jam sebelum pengalaman tanpa sebarang caj.", ru: "Да. Отменить можно бесплатно в приложении не позднее чем за 2 часа до начала." }),
		},
		{
			id: "13",
			category: "booking-payment",
			question: mzPick(lang, { ar: "متى يتم استرجاع المبلغ؟", en: "When will the refund be processed?", fr: "Quand le remboursement est-il effectué ?", tr: "İade ne zaman yapılır?", ur: "رقم کی واپسی کب ہوگی؟", ms: "Bilakah bayaran balik diproses?", ru: "Когда возвращаются деньги?" }),
			answer: mzPick(lang, { ar: "يتم استرجاع المبلغ خلال 3 إلى 14 يوم عمل حسب البنك أو وسيلة الدفع المستخدمة.", en: "Refunds are processed within 3 to 14 business days, depending on your bank or payment provider.", fr: "Les remboursements sont traités sous 3 à 14 jours ouvrés, selon votre banque ou votre prestataire de paiement.", tr: "İadeler, bankanıza veya ödeme sağlayıcınıza bağlı olarak 3 ile 14 iş günü içinde işleme alınır.", ur: "رقم کی واپسی آپ کے بینک یا ادائیگی فراہم کنندہ کے لحاظ سے 3 سے 14 کاروباری دنوں میں کی جاتی ہے۔", ms: "Bayaran balik diproses dalam tempoh 3 hingga 14 hari bekerja, bergantung pada bank atau penyedia pembayaran anda.", ru: "Возврат оформляется в течение 3–14 рабочих дней в зависимости от вашего банка или платёжной системы." }),
		},
		{
			id: "14",
			category: "booking-payment",
			question: mzPick(lang, { ar: "ما هي سياسة الإلغاء المتأخر؟", en: "What is the late cancellation policy?", fr: "Quelle est la politique d'annulation tardive ?", tr: "Geç iptal politikası nedir?", ur: "تاخیر سے منسوخی کی پالیسی کیا ہے؟", ms: "Apakah polisi pembatalan lewat?", ru: "Каковы условия поздней отмены?" }),
			answer: mzPick(lang, { ar: "إذا تم الإلغاء قبل أقل من ساعتين من موعد التجربة، يتم خصم 25% من قيمة الحجز، وبعد انطلاق التجربة لا يُسترد المبلغ.", en: "If cancellation occurs less than 2 hours before the experience, 25% of the booking amount will be deducted. After the experience has started, the amount is non-refundable.", fr: "En cas d'annulation moins de 2 heures avant l'expérience, 25 % du montant de la réservation sont retenus. Une fois l'expérience commencée, le montant n'est pas remboursable.", tr: "Deneyime 2 saatten az kala yapılan iptallerde rezervasyon tutarının %25'i kesilir. Deneyim başladıktan sonra tutar iade edilmez.", ur: "اگر منسوخی تجربے سے 2 گھنٹے سے کم وقت پہلے کی جائے تو بُکنگ کی رقم کا 25٪ کاٹا جائے گا۔ تجربہ شروع ہونے کے بعد رقم ناقابلِ واپسی ہے۔", ms: "Jika pembatalan dibuat kurang daripada 2 jam sebelum pengalaman, 25% daripada jumlah tempahan akan ditolak. Selepas pengalaman bermula, jumlah tersebut tidak dikembalikan.", ru: "При отмене менее чем за 2 часа до начала удерживается 25 % стоимости бронирования. После начала программы деньги не возвращаются." }),
		},
		// Experiences
		{
			id: "15",
			category: "tours",
			question: mzPick(lang, { ar: "هل التجارب مناسبة للعائلات؟", en: "Are the experiences suitable for families?", fr: "Les expériences conviennent-elles aux familles ?", tr: "Deneyimler aileler için uygun mu?", ur: "کیا یہ تجربات خاندانوں کے لیے موزوں ہیں؟", ms: "Adakah pengalaman ini sesuai untuk keluarga?", ru: "Подходят ли программы для семей?" }),
			answer: mzPick(lang, { ar: "نعم، جميع التجارب مُصمّمة لتناسب العائلات والفئات المختلفة من الزوار، وتشمل محطات آمنة ومريحة.", en: "Yes. All experiences are designed to suit families and different visitor groups, with safe and comfortable stops.", fr: "Oui. Toutes les expériences sont conçues pour les familles et les différents groupes de visiteurs, avec des haltes sûres et confortables.", tr: "Evet. Tüm deneyimler, güvenli ve konforlu duraklarla aileler ve farklı ziyaretçi grupları için tasarlanmıştır.", ur: "جی ہاں۔ تمام تجربات محفوظ اور آرام دہ پڑاؤ کے ساتھ خاندانوں اور مختلف زائرین کے لیے تیار کیے گئے ہیں۔", ms: "Ya. Semua pengalaman direka untuk keluarga dan pelbagai kumpulan pengunjung, dengan hentian yang selamat dan selesa.", ru: "Да. Все программы рассчитаны на семьи и разные группы гостей, с безопасными и удобными остановками." }),
		},
		{
			id: "16",
			category: "tours",
			question: mzPick(lang, { ar: "ما مدة التجارب المتوفرة؟", en: "What is the duration of the experiences?", fr: "Quelle est la durée des expériences ?", tr: "Deneyimler ne kadar sürer?", ur: "تجربات کا دورانیہ کتنا ہے؟", ms: "Berapa lamakah tempoh pengalaman?", ru: "Сколько длятся программы?" }),
			answer: mzPick(lang, { ar: "تتراوح المدة بين ساعة ونصف إلى أربع ساعات حسب نوع المسار وعدد الوجهات المشمولة في التجربة.", en: "Durations range from 1.5 to 4 hours, depending on the tour and number of destinations.", fr: "La durée varie de 1 h 30 à 4 heures selon la visite et le nombre de destinations.", tr: "Süre, tura ve durak sayısına göre 1,5 ile 4 saat arasında değişir.", ur: "دورانیہ دورے اور مقامات کی تعداد کے لحاظ سے ڈیڑھ سے 4 گھنٹے تک ہوتا ہے۔", ms: "Tempoh antara 1.5 hingga 4 jam, bergantung pada lawatan dan bilangan destinasi.", ru: "Продолжительность — от 1,5 до 4 часов в зависимости от экскурсии и числа остановок." }),
		},
		{
			id: "17",
			category: "tours",
			question: mzPick(lang, { ar: "من أين تنطلق التجارب؟", en: "Where do the experiences start?", fr: "Où commencent les expériences ?", tr: "Deneyimler nereden başlar?", ur: "تجربات کہاں سے شروع ہوتے ہیں؟", ms: "Di manakah pengalaman bermula?", ru: "Где начинаются программы?" }),
			answer: mzPick(lang, { ar: "تختلف نقطة الانطلاق بحسب نوع التجربة: في معظم الجولات، يصل السائق إليك مباشرة في موقعك أو فندقك المحدد عند الحجز لتبدأ رحلتك براحة تامة. أما بعض الجولات الخاصة مثل باص الجولات الإثرائية، فلها محطات تجمع محددة موضحة في تفاصيل الجولة.", en: "Departure points vary by experience: In most tours, the driver will pick you up directly from your location or hotel. Some special tours, such as Enrichment Tours Bus, have designated gathering points listed in the experience details.", fr: "Le point de départ dépend de l'expérience : pour la plupart des visites, le chauffeur vient vous chercher directement à votre adresse ou à votre hôtel. Certaines visites, comme le bus des visites enrichissantes, ont des points de rassemblement indiqués dans le détail de l'expérience.", tr: "Başlangıç noktaları deneyime göre değişir: Çoğu turda sürücü sizi doğrudan bulunduğunuz yerden veya otelinizden alır. Zenginleştirici Turlar Otobüsü gibi bazı özel turların deneyim ayrıntılarında belirtilen buluşma noktaları vardır.", ur: "روانگی کے مقامات تجربے کے لحاظ سے مختلف ہیں: زیادہ تر دوروں میں ڈرائیور آپ کو براہِ راست آپ کی جگہ یا ہوٹل سے لیتا ہے۔ کچھ خصوصی دوروں، جیسے معلوماتی دوروں کی بس، کے لیے جمع ہونے کے مقامات تجربے کی تفصیلات میں درج ہیں۔", ms: "Tempat permulaan berbeza mengikut pengalaman: Dalam kebanyakan lawatan, pemandu akan mengambil anda terus dari lokasi atau hotel anda. Sesetengah lawatan khas, seperti Bas Lawatan Pengayaan, mempunyai tempat berkumpul yang dinyatakan dalam butiran pengalaman.", ru: "Место отправления зависит от программы: на большинстве экскурсий водитель забирает вас прямо из отеля или с вашего адреса. У некоторых туров, например у познавательного автобуса, есть точки сбора, указанные в описании программы." }),
		},
		{
			id: "18",
			category: "tours",
			question: mzPick(lang, { ar: "هل يشمل الحجز خدمة النقل؟", en: "Does the booking include transportation?", fr: "La réservation comprend-elle le transport ?", tr: "Rezervasyona ulaşım dahil mi?", ur: "کیا بُکنگ میں ٹرانسپورٹ شامل ہے؟", ms: "Adakah tempahan termasuk pengangkutan?", ru: "Входит ли транспорт в бронирование?" }),
			answer: mzPick(lang, { ar: "نعم، في معظم التجارب، تشمل الخدمة وسائل نقل مريحة وآمنة من وإلى نقطة التجمع.", en: "Yes. Most experiences include comfortable and safe transportation to and from the meeting point.", fr: "Oui. La plupart des expériences incluent un transport confortable et sûr vers et depuis le point de rendez-vous.", tr: "Evet. Çoğu deneyim, buluşma noktasına gidiş-dönüş konforlu ve güvenli ulaşımı içerir.", ur: "جی ہاں۔ زیادہ تر تجربات میں ملاقات کے مقام تک آنے جانے کی آرام دہ اور محفوظ ٹرانسپورٹ شامل ہے۔", ms: "Ya. Kebanyakan pengalaman termasuk pengangkutan yang selesa dan selamat ke dan dari tempat pertemuan.", ru: "Да. Большинство программ включают комфортный и безопасный трансфер до места встречи и обратно." }),
		},
		{
			id: "19",
			category: "tours",
			question: mzPick(lang, { ar: "ماذا أفعل إذا تأخرت عن موعد الانطلاق؟", en: "What if I arrive late?", fr: "Et si j'arrive en retard ?", tr: "Geç kalırsam ne olur?", ur: "اگر میں دیر سے پہنچوں تو کیا ہوگا؟", ms: "Bagaimana jika saya lewat?", ru: "Что делать, если я опаздываю?" }),
			answer: mzPick(lang, { ar: "نوصي بالوصول قبل الموعد بـ15 دقيقة. في حال التأخير، يرجى التواصل فوراً مع فريق الدعم لمعرفة إمكانية الانضمام أو إعادة الجدولة.", en: "We recommend arriving 15 minutes early. If you are late, please contact support immediately to check availability for joining or rescheduling.", fr: "Nous vous conseillons d'arriver 15 minutes en avance. En cas de retard, contactez immédiatement l'assistance pour vérifier si vous pouvez encore rejoindre le groupe ou reporter.", tr: "15 dakika erken gelmenizi öneririz. Geç kalırsanız katılım veya yeniden planlama imkânını kontrol etmek için hemen destek ekibiyle iletişime geçin.", ur: "ہم 15 منٹ پہلے پہنچنے کا مشورہ دیتے ہیں۔ اگر آپ لیٹ ہوں تو شامل ہونے یا وقت تبدیل کرنے کی گنجائش جاننے کے لیے فوراً سپورٹ سے رابطہ کریں۔", ms: "Kami sarankan anda tiba 15 minit lebih awal. Jika lewat, sila hubungi sokongan segera untuk menyemak sama ada anda masih boleh menyertai atau menjadualkan semula.", ru: "Рекомендуем приходить за 15 минут. Если опаздываете, сразу свяжитесь с поддержкой, чтобы узнать, можно ли присоединиться или перенести программу." }),
		},
		{
			id: "20",
			category: "tours",
			question: mzPick(lang, { ar: "هل يتضمن الحجز برنامج التجربة؟", en: "Does the booking include an experience itinerary?", fr: "La réservation comprend-elle un programme de l'expérience ?", tr: "Rezervasyon bir deneyim programı içeriyor mu?", ur: "کیا بُکنگ میں تجربے کا پروگرام شامل ہے؟", ms: "Adakah tempahan termasuk jadual pengalaman?", ru: "Прилагается ли к бронированию программа поездки?" }),
			answer: mzPick(lang, { ar: "نعم، يحتوي كل حجز على برنامج تفصيلي للمحطات والمعالم المدرجة ضمن التجربة.", en: "Yes. Each booking includes a detailed itinerary outlining all stops and landmarks included in the experience.", fr: "Oui. Chaque réservation comprend un programme détaillé présentant toutes les haltes et tous les sites de l'expérience.", tr: "Evet. Her rezervasyon, deneyimdeki tüm durakları ve mekânları gösteren ayrıntılı bir program içerir.", ur: "جی ہاں۔ ہر بُکنگ کے ساتھ ایک تفصیلی پروگرام ہوتا ہے جس میں تجربے کے تمام پڑاؤ اور مقامات درج ہیں۔", ms: "Ya. Setiap tempahan disertakan jadual terperinci yang menyenaraikan semua hentian dan tapak dalam pengalaman.", ru: "Да. К каждому бронированию прилагается подробная программа со всеми остановками и достопримечательностями." }),
		},
		// Drivers & Guides
		{
			id: "21",
			category: "guides-services",
			question: mzPick(lang, { ar: "هل يوجد مرشدون معتمدون؟", en: "Are the guides certified?", fr: "Les guides sont-ils certifiés ?", tr: "Rehberler sertifikalı mı?", ur: "کیا گائیڈز مصدقہ ہیں؟", ms: "Adakah pemandu bertauliah?", ru: "Есть ли у гидов сертификаты?" }),
			answer: mzPick(lang, { ar: "نعم، جميع المرشدين في مزار مرخصون ومعتمدون من الجهات الرسمية، ويتلقون تدريباً متخصصاً لتقديم تجربة معرفية آمنة وثرية.", en: "Yes. All Mzar guides are officially licensed and certified, and receive specialized training to deliver a safe and enriching experience.", fr: "Oui. Tous les guides Mzar sont officiellement agréés et certifiés, et reçoivent une formation spécialisée pour offrir une expérience sûre et enrichissante.", tr: "Evet. Tüm Mzar rehberleri resmî lisanslı ve sertifikalıdır; güvenli ve zenginleştirici bir deneyim sunmak için özel eğitim alırlar.", ur: "جی ہاں۔ مزار کے تمام گائیڈز سرکاری طور پر لائسنس یافتہ اور مصدقہ ہیں، اور محفوظ و معلوماتی تجربہ فراہم کرنے کے لیے خصوصی تربیت حاصل کرتے ہیں۔", ms: "Ya. Semua pemandu Mzar berlesen dan bertauliah secara rasmi, serta menerima latihan khusus untuk memberikan pengalaman yang selamat dan memperkaya.", ru: "Да. Все гиды Mzar официально лицензированы и сертифицированы и проходят специальное обучение, чтобы экскурсия была безопасной и содержательной." }),
		},
		{
			id: "22",
			category: "guides-services",
			question: mzPick(lang, { ar: "هل يتحدث المرشدون اللغة الإنجليزية؟", en: "Do the guides speak English?", fr: "Les guides parlent-ils anglais ?", tr: "Rehberler İngilizce konuşuyor mu?", ur: "کیا گائیڈز انگریزی بولتے ہیں؟", ms: "Adakah pemandu boleh berbahasa Inggeris?", ru: "Говорят ли гиды по-английски?" }),
			answer: mzPick(lang, { ar: "نعم، يتحدث المرشدون أكثر من لغة، والتطبيق نفسه يدعم 8 لغات لتسهيل التواصل مع جميع الزوار.", en: "Yes. Guides speak multiple languages, and the app itself supports 8 languages.", fr: "Oui. Les guides parlent plusieurs langues, et l'application elle-même prend en charge 8 langues.", tr: "Evet. Rehberler birden fazla dil konuşur ve uygulamanın kendisi de 8 dili destekler.", ur: "جی ہاں۔ گائیڈز کئی زبانیں بولتے ہیں اور ایپ خود 8 زبانوں کو سپورٹ کرتی ہے۔", ms: "Ya. Pemandu bertutur dalam pelbagai bahasa, dan aplikasi itu sendiri menyokong 8 bahasa.", ru: "Да. Гиды говорят на нескольких языках, а само приложение поддерживает 8 языков." }),
		},
		{
			id: "23",
			category: "guides-services",
			question: mzPick(lang, { ar: "ماذا أفعل إذا تأخر المرشد؟", en: "What if the guide is late?", fr: "Et si le guide est en retard ?", tr: "Rehber gecikirse ne olur?", ur: "اگر گائیڈ لیٹ ہو جائے تو کیا ہوگا؟", ms: "Bagaimana jika pemandu lewat?", ru: "Что если гид опаздывает?" }),
			answer: mzPick(lang, { ar: "في حال تأخر المرشد عن الموعد المحدد، سيتم إشعارك فوراً عبر التطبيق أو الرسائل النصية، مع متابعة الدعم الفني للحالة حتى بدء الجولة.", en: "If the guide is delayed, you will be notified immediately via the app or SMS, and support will follow up until the tour begins.", fr: "En cas de retard du guide, vous êtes immédiatement prévenu par l'application ou par SMS, et l'assistance assure le suivi jusqu'au début de la visite.", tr: "Rehber gecikirse uygulama veya SMS ile hemen bilgilendirilirsiniz; destek ekibi tur başlayana kadar takip eder.", ur: "اگر گائیڈ کو تاخیر ہو تو آپ کو ایپ یا SMS کے ذریعے فوراً اطلاع دی جائے گی، اور سپورٹ ٹیم دورہ شروع ہونے تک رابطے میں رہے گی۔", ms: "Jika pemandu lewat, anda akan dimaklumkan segera melalui aplikasi atau SMS, dan pasukan sokongan akan memantau sehingga lawatan bermula.", ru: "Если гид задерживается, вы сразу получите уведомление в приложении или по SMS, а поддержка будет на связи до начала экскурсии." }),
		},
		{
			id: "24",
			category: "guides-services",
			question: mzPick(lang, { ar: "كيف يمكنني التواصل مع السائق من خلال التطبيق؟", en: "How can I communicate with the driver?", fr: "Comment communiquer avec le chauffeur ?", tr: "Sürücüyle nasıl iletişim kurabilirim?", ur: "میں ڈرائیور سے کیسے رابطہ کروں؟", ms: "Bagaimana saya berhubung dengan pemandu?", ru: "Как связаться с водителем?" }),
			answer: mzPick(lang, { ar: "التطبيق يوفر واجهة تواصل (Live Chat) سلسة مع السائق، حيث يمكنك التحدث معه بلغتك المفضلة.", en: "The app provides a seamless Live Chat feature, allowing you to communicate with the driver in your preferred language.", fr: "L'application propose une messagerie instantanée qui vous permet d'échanger avec le chauffeur dans la langue de votre choix.", tr: "Uygulama, sürücüyle tercih ettiğiniz dilde iletişim kurmanızı sağlayan kolay bir canlı sohbet özelliği sunar.", ur: "ایپ میں لائیو چیٹ کی سہولت ہے جس کے ذریعے آپ اپنی پسندیدہ زبان میں ڈرائیور سے بات کر سکتے ہیں۔", ms: "Aplikasi menyediakan ciri Sembang Langsung yang memudahkan anda berhubung dengan pemandu dalam bahasa pilihan anda.", ru: "В приложении есть удобный чат, позволяющий общаться с водителем на удобном вам языке." }),
		},
		// Support & Emergencies
		{
			id: "25",
			category: "support",
			question: mzPick(lang, { ar: "كيف يمكنني التواصل مع فريق الدعم؟", en: "How can I contact the support team?", fr: "Comment contacter l'équipe d'assistance ?", tr: "Destek ekibiyle nasıl iletişime geçebilirim?", ur: "میں سپورٹ ٹیم سے کیسے رابطہ کروں؟", ms: "Bagaimana saya menghubungi pasukan sokongan?", ru: "Как связаться со службой поддержки?" }),
			answer: mzPick(lang, { ar: "يمكنك التواصل معنا على مدار الساعة عبر:\nالبريد الإلكتروني: info@mzarapp.com\nأو عبر الواتساب: +966580121025", en: "Support is available 24/7 via:\nEmail: info@mzarapp.com\nWhatsApp: +966580121025", fr: "L'assistance est disponible 24 h/24, 7 j/7 :\nE-mail : info@mzarapp.com\nWhatsApp : +966580121025", tr: "Destek 7/24 şu kanallardan ulaşılabilir:\nE-posta: info@mzarapp.com\nWhatsApp: +966580121025", ur: "سپورٹ 24/7 دستیاب ہے:\nای میل: info@mzarapp.com\nواٹس ایپ: +966580121025", ms: "Sokongan tersedia 24/7 melalui:\nE-mel: info@mzarapp.com\nWhatsApp: +966580121025", ru: "Поддержка работает круглосуточно:\nЭл. почта: info@mzarapp.com\nWhatsApp: +966580121025" }),
		},
		{
			id: "26",
			category: "support",
			question: mzPick(lang, { ar: "ماذا أفعل في حالة الطوارئ أثناء الرحلة؟", en: "What should I do in case of an emergency during the trip?", fr: "Que faire en cas d'urgence pendant le trajet ?", tr: "Yolculuk sırasında acil bir durumda ne yapmalıyım?", ur: "سفر کے دوران ہنگامی صورت میں کیا کروں؟", ms: "Apa yang perlu saya lakukan jika berlaku kecemasan semasa perjalanan?", ru: "Что делать в экстренной ситуации во время поездки?" }),
			answer: mzPick(lang, { ar: "في حال حدوث أي طارئ، تواصل مباشرة مع السائق أو المنظم في الموقع، أو استخدم خيار “الطوارئ” في التطبيق ليتم توجيه الدعم المناسب فوراً.", en: "Contact the driver or on-site organizer immediately, or use the Emergency option in the app to receive instant assistance.", fr: "Contactez immédiatement le chauffeur ou l'organisateur sur place, ou utilisez l'option Urgence de l'application pour obtenir une aide immédiate.", tr: "Hemen sürücüyle veya sahadaki organizatörle iletişime geçin ya da anında yardım almak için uygulamadaki Acil Durum seçeneğini kullanın.", ur: "فوراً ڈرائیور یا موقع پر موجود منتظم سے رابطہ کریں، یا فوری مدد کے لیے ایپ میں ایمرجنسی کا آپشن استعمال کریں۔", ms: "Hubungi pemandu atau penganjur di lokasi dengan segera, atau gunakan pilihan Kecemasan dalam aplikasi untuk mendapatkan bantuan segera.", ru: "Немедленно свяжитесь с водителем или организатором на месте либо воспользуйтесь кнопкой «Экстренная помощь» в приложении." }),
		},
	];

	const [searchQuery, setSearchQuery] = useState("");
	const [activeCategory, setActiveCategory] = useState("all");

	return (
		<div className={mzDir(lang)}>
			<Hero
				searchQuery={searchQuery}
				onSearchChange={setSearchQuery}
				isAr={isAr}
			/>
			<CategoryTabs
				categories={categories}
				activeCategory={activeCategory}
				onCategoryChange={setActiveCategory}
				isAr={isAr}
			/>
			<FAQAccordion
				faqs={faqs}
				activeCategory={activeCategory}
				searchQuery={searchQuery}
				isAr={isAr}
			/>
			<LazyBottomSections isAr={isAr} />
			{/* <TrustReinforcement isAr={isAr} />
			<SupportCTA isAr={isAr} />
			<FinalCTA isAr={isAr} /> */}
		</div>
	);
}
