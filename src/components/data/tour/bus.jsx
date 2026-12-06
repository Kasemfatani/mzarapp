import { pick as mzPick, isRtl as mzIsRtl } from "@/i18n/locales";
import { getServerLocale } from "@/lib/localeServer";
export default function getBus(isAr) {
	const __loc = getServerLocale();
	return {
		id: 10,
		title: mzPick(__loc, { ar: "تجربة زيارة معالم مكة التاريخية في رحلة تشاركية ", en: "Shared Tour Experience to Visit Makkah Historical Landmarks", fr: "Visite partagée des sites historiques de La Mecque", tr: "Mekke'nin tarihî mekânlarına ortak tur deneyimi", ur: "مکہ کے تاریخی مقامات کا مشترکہ دورہ", ms: "Pengalaman Lawatan Berkongsi ke Tapak Bersejarah Makkah", ru: "Групповой тур по историческим местам Мекки" }),
		description: mzPick(__loc, { ar: "انضم إلى حافلة الجولات الإثرائية في رحلة إلى معالم مكة التاريخية، واستمع إلى القصص بلغتك وشاهدها تنبض بالحياة من خلال الواقع المعزز ودليلنا الصوتي الذكي. ", en: "Join the Makkah sightseeing Bus tour on a journey to Makkah's historical landmarks, listen to stories in your language, and see them come to life through augmented reality and our smart audio guide.", fr: "Montez à bord du bus touristique de La Mecque pour un voyage vers ses sites historiques, écoutez les récits dans votre langue et voyez-les prendre vie grâce à la réalité augmentée et à notre guide audio intelligent.", tr: "Mekke şehir turu otobüsüne katılarak Mekke'nin tarihî mekânlarına yolculuk edin, hikâyeleri kendi dilinizde dinleyin ve artırılmış gerçeklik ile akıllı sesli rehberimiz sayesinde canlandığını görün.", ur: "مکہ سیاحتی بس ٹور میں شامل ہو کر مکہ کے تاریخی مقامات کا سفر کریں، اپنی زبان میں کہانیاں سنیں اور آگمینٹڈ ریئلٹی اور ہمارے اسمارٹ آڈیو گائیڈ کے ذریعے انہیں زندہ ہوتا دیکھیں۔", ms: "Sertai lawatan bas bersiar-siar Makkah ke tapak bersejarahnya, dengar kisah dalam bahasa anda dan saksikan ia dihidupkan melalui realiti terimbuh dan panduan audio pintar kami.", ru: "Отправьтесь на обзорном автобусе к историческим местам Мекки, слушайте рассказы на своём языке и смотрите, как они оживают благодаря дополненной реальности и умному аудиогиду." }),
		image: "/trip-detail/water-bottles.webp",
		capacity: 45,
		duration: mzPick(__loc, { ar: "5 ساعات", en: "5 hours", fr: "5 heures", tr: "5 saat", ur: "5 گھنٹے", ms: "5 jam", ru: "5 часов" }),
		rating: 4.8,
		reviewCount: 812,
		price: 69,
		availability: mzPick(__loc, { ar: "متاحة يوميا", en: "Available daily", fr: "Disponible tous les jours", tr: "Her gün mevcut", ur: "روزانہ دستیاب", ms: "Tersedia setiap hari", ru: "Ежедневно" }),
		times: mzPick(__loc, { ar: "7:00 ص - 12:00 م , 4:00 م - 9:00 م", en: "7:00 AM - 12:00 PM , 4:00 PM - 9:00 PM", fr: "7 h - 12 h, 16 h - 21 h", tr: "07:00 - 12:00, 16:00 - 21:00", ur: "صبح 7:00 - دوپہر 12:00، شام 4:00 - رات 9:00", ms: "7:00 pagi - 12:00 tengah hari, 4:00 - 9:00 malam", ru: "7:00–12:00, 16:00–21:00" }),
		meetingPoint: mzPick(__loc, { ar: " 5 محطات", en: "5 Stations", fr: "5 étapes", tr: "5 durak", ur: "5 پڑاؤ", ms: "5 Hentian", ru: "5 остановок" }),
		highlights: [
			{
				icon: "shield",
				title: mzPick(__loc, { ar: "حجز إلكتروني فوري عبر تطبيق مزار", en: "Instant Electronic Booking via Mzar App", fr: "Réservation électronique instantanée via l'application Mzar", tr: "Mzar uygulamasıyla anında elektronik rezervasyon", ur: "مزار ایپ کے ذریعے فوری الیکٹرانک بُکنگ", ms: "Tempahan Elektronik Segera melalui Aplikasi Mzar", ru: "Мгновенное электронное бронирование в приложении Mzar" }),
				detail: mzIsRtl(__loc) ? "" : "",
			},
      {
				icon: "calendar",
				title: mzPick(__loc, { ar: "دليل صوتي ذكي بـ8 لغات", en: "Smart Audio Guide in 6 Languages", fr: "Guide audio intelligent en 6 langues", tr: "6 dilde akıllı sesli rehber", ur: "6 زبانوں میں اسمارٹ آڈیو گائیڈ", ms: "Panduan Audio Pintar dalam 6 Bahasa", ru: "Умный аудиогид на 6 языках" }),
				detail: mzIsRtl(__loc) ? "" : "",
			},
			{
				icon: "users",
				title: mzPick(__loc, { ar: "الفئة", en: "Category", fr: "Catégorie", tr: "Kategori", ur: "زمرہ", ms: "Kategori", ru: "Категория" }),
				detail: mzPick(__loc, { ar: "متاحة للجميع", en: "Available for everyone", fr: "Ouvert à tous", tr: "Herkese açık", ur: "سب کے لیے دستیاب", ms: "Terbuka untuk semua", ru: "Для всех" }),
			},
			{
				icon: "map-pin",
				title: mzPick(__loc, { ar: "تفاعل", en: "Interaction", fr: "Interaction", tr: "Etkileşim", ur: "تعامل", ms: "Interaksi", ru: "Интерактив" }),
				detail: mzPick(__loc, { ar: "شاشات مرئية، واقع معزز، تحقق ذكي من الوجهة", en: "Visible screens, augmented reality, smart destination verification", fr: "Écrans visibles, réalité augmentée, vérification intelligente des destinations", tr: "Görünür ekranlar, artırılmış gerçeklik, akıllı durak doğrulama", ur: "نمایاں اسکرینز، آگمینٹڈ ریئلٹی، مقامات کی اسمارٹ تصدیق", ms: "Skrin paparan, realiti terimbuh, pengesahan destinasi pintar", ru: "Экраны в салоне, дополненная реальность, умная отметка точек" }),
			},
			
			{
				icon: "globe",
				title: mzPick(__loc, { ar: "اللغات المتاحة", en: "Available Languages", fr: "Langues disponibles", tr: "Mevcut diller", ur: "دستیاب زبانیں", ms: "Bahasa Tersedia", ru: "Доступные языки" }),
				detail: mzPick(__loc, { ar: "العربية، الإنجليزية، الفرنسية، التركية، الأردية، المالاوية", en: "Arabic, English, French, Turkish, Urdu, Malay", fr: "Arabe, anglais, français, turc, ourdou, malais", tr: "Arapça, İngilizce, Fransızca, Türkçe, Urduca, Malayca", ur: "عربی، انگریزی، فرانسیسی، ترکی، اردو، مالے", ms: "Arab, Inggeris, Perancis, Turki, Urdu, Melayu", ru: "Арабский, английский, французский, турецкий, урду, малайский" }),
			},
			{
				icon: "shield",
				title: mzPick(__loc, { ar: "جولات معتمدة", en: "Certified Tours", fr: "Visites agréées", tr: "Lisanslı turlar", ur: "مصدقہ دورے", ms: "Lawatan Bertauliah", ru: "Лицензированные туры" }),
				detail: mzPick(__loc, { ar: "مرخصة من الهيئة الملكية لمدينة مكة المكرمة والمشاعر المقدسة", en: "Official permit from the Royal Commission for Makkah City and Holy Sites", fr: "Autorisation officielle de la Commission royale pour la ville de La Mecque et les lieux saints", tr: "Mekke Şehri ve Kutsal Mekânlar Kraliyet Komisyonu'ndan resmî izin", ur: "رائل کمیشن برائے مکہ مکرمہ شہر و مقدس مقامات سے سرکاری اجازت نامہ", ms: "Permit rasmi daripada Suruhanjaya Diraja Bandar Makkah dan Tempat-tempat Suci", ru: "Официальное разрешение Королевской комиссии по городу Мекке и священным местам" }),
			},
			
		],
		about: {
			desc: mzPick(__loc, { ar: "رحلة تجمع بين الراحة والمعرفة، تنقلك إلى قلب تاريخ بروح الحاضر. انطلق معنا في جولة تعريفية بأسعار اقتصادية لزيارة أبرز معالم مكة التاريخية والثقافية عبر رحلة ميدانية آمنة ومريحة. تجربة فريدة لأول مرة في مكة المكرمة تروي لك القصص بلغتك وتُعيد الحياة للأماكن بتقنيات الواقع المعزز والدليل الصوتي الذكي، تمزج بين الإيمان، والتراث، والتقنية. ", en: "A journey that combines comfort and knowledge, taking you to the heart of history with a contemporary spirit. Join us on an introductory tour at economical prices to visit the most prominent historical and cultural landmarks of Makkah through a safe and comfortable field trip. A unique experience for the first time in Makkah that tells you stories in your language and brings places to life with augmented reality technologies and a smart audio guide, blending faith, heritage, and technology.", fr: "Un voyage qui allie confort et savoir, et vous mène au cœur de l'histoire avec un esprit contemporain. Rejoignez-nous pour une visite de découverte à prix accessible des sites historiques et culturels les plus marquants de La Mecque, lors d'une sortie sûre et confortable. Une expérience inédite à La Mecque, qui vous raconte les récits dans votre langue et fait revivre les lieux grâce à la réalité augmentée et à un guide audio intelligent, entre foi, patrimoine et technologie.", tr: "Konforu ve bilgiyi birleştiren, sizi çağdaş bir ruhla tarihin kalbine götüren bir yolculuk. Mekke'nin en önemli tarihî ve kültürel mekânlarını güvenli ve konforlu bir saha gezisiyle, uygun fiyatlı tanıtım turumuzda keşfedin. Mekke'de ilk kez sunulan bu eşsiz deneyim, hikâyeleri kendi dilinizde anlatır ve artırılmış gerçeklik ile akıllı sesli rehber sayesinde mekânları canlandırarak imanı, mirası ve teknolojiyi buluşturur.", ur: "ایک ایسا سفر جو آرام اور علم کو یکجا کرتا ہے اور آپ کو جدید انداز میں تاریخ کے قلب تک لے جاتا ہے۔ مناسب قیمت پر ہمارے تعارفی دورے میں شامل ہوں اور محفوظ و آرام دہ سفر کے ذریعے مکہ کے نمایاں تاریخی و ثقافتی مقامات دیکھیں۔ مکہ میں پہلی بار ایک منفرد تجربہ جو آپ کی زبان میں کہانیاں سناتا ہے اور آگمینٹڈ ریئلٹی اور اسمارٹ آڈیو گائیڈ سے مقامات کو زندہ کرتا ہے، جس میں ایمان، ورثہ اور ٹیکنالوجی یکجا ہیں۔", ms: "Perjalanan yang menggabungkan keselesaan dan ilmu, membawa anda ke jantung sejarah dengan semangat kontemporari. Sertai lawatan pengenalan kami pada harga berpatutan untuk melawat mercu tanda sejarah dan budaya paling terkenal di Makkah melalui lawatan lapangan yang selamat dan selesa. Pengalaman unik buat pertama kali di Makkah yang menceritakan kisah dalam bahasa anda dan menghidupkan tempat dengan teknologi realiti terimbuh serta panduan audio pintar, menggabungkan iman, warisan dan teknologi.", ru: "Путешествие, сочетающее комфорт и знания, — к самому сердцу истории в современном формате. Присоединяйтесь к недорогой обзорной экскурсии по главным историческим и культурным местам Мекки в безопасной и удобной поездке. Уникальный опыт, впервые в Мекке: рассказы на вашем языке и места, оживающие благодаря дополненной реальности и умному аудиогиду, — вера, наследие и технологии вместе." }),
			list: mzPick(__loc, { ar: [
						"باصات حديثة مكيّفة ومريحة.",
						"محتوى موثّق تاريخياً.",
						"رحلة تشاركية تمنحك نظرة جديدة إلى تاريخ مكة ومعالمها الخالدة. ",
						
				  ], en: [
						"Modern, air-conditioned, and comfortable buses.",
						"Historically documented content.",
						"A participatory journey that gives you a new perspective on the history of Makkah and its immortal landmarks.",
						
				  ], fr: [
						"Des bus modernes, climatisés et confortables.",
						"Un contenu historiquement documenté.",
						"Un voyage partagé qui vous offre un nouveau regard sur l'histoire de La Mecque et ses sites immortels.",
						
				  ], tr: [
						"Modern, klimalı ve konforlu otobüsler.",
						"Tarihî olarak belgelenmiş içerik.",
						"Mekke'nin tarihine ve ölümsüz mekânlarına yeni bir bakış açısı kazandıran ortak bir yolculuk.",
						
				  ], ur: [
						"جدید، ایئر کنڈیشنڈ اور آرام دہ بسیں۔",
						"تاریخی طور پر مستند مواد۔",
						"ایک مشترکہ سفر جو آپ کو مکہ کی تاریخ اور اس کے لازوال مقامات پر نیا نقطۂ نظر دیتا ہے۔",
						
				  ], ms: [
						"Bas moden, berhawa dingin dan selesa.",
						"Kandungan yang didokumenkan secara sejarah.",
						"Perjalanan berkongsi yang memberi anda perspektif baharu tentang sejarah Makkah dan mercu tandanya yang abadi.",
						
				  ], ru: [
						"Современные комфортные автобусы с кондиционером.",
						"Исторически выверенный контент.",
						"Групповая поездка, открывающая по-новому историю Мекки и её вечные места.",
						
				  ] }),
		},
		included: mzPick(__loc, { ar: [
					"مرشد سياحي معتمد مرافق طوال الجولة ",
					"سماعات لاسلكية للاستماع للمرشد والترجمة الفورية",
					"وصول حصري لعدد من المواقع داخل المسجد الحرام",
					"ضيافة سعودية (القهوة والتمر)",
			  ], en: [
					"Certified tour guide accompanying you throughout the tour",
					"Wireless headphones for listening to the guide and simultaneous translation",
					"Exclusive access to a number of sites inside the Masjid al-Haram",
					"Saudi hospitality (coffee and dates)",
			  ], fr: [
					"Un guide touristique certifié vous accompagne tout au long de la visite",
					"Des écouteurs sans fil pour écouter le guide et la traduction simultanée",
					"Un accès exclusif à plusieurs lieux à l'intérieur de la Grande Mosquée",
					"L'hospitalité saoudienne (café et dattes)",
			  ], tr: [
					"Tur boyunca size eşlik eden sertifikalı tur rehberi",
					"Rehberi ve simultane çeviriyi dinlemek için kablosuz kulaklıklar",
					"Mescid-i Haram içindeki bazı alanlara özel erişim",
					"Suudi misafirperverliği (kahve ve hurma)",
			  ], ur: [
					"پورے دورے میں ساتھ رہنے والا مصدقہ ٹور گائیڈ",
					"گائیڈ اور فوری ترجمہ سننے کے لیے وائرلیس ہیڈفونز",
					"مسجد الحرام کے اندر متعدد مقامات تک خصوصی رسائی",
					"سعودی مہمان نوازی (قہوہ اور کھجور)",
			  ], ms: [
					"Pemandu pelancong bertauliah menemani anda sepanjang lawatan",
					"Fon kepala tanpa wayar untuk mendengar pemandu dan terjemahan serentak",
					"Akses eksklusif ke beberapa lokasi di dalam Masjidil Haram",
					"Layanan mesra Saudi (kopi dan kurma)",
			  ], ru: [
					"Сертифицированный гид на протяжении всей экскурсии",
					"Беспроводные наушники для гида и синхронного перевода",
					"Эксклюзивный доступ к ряду мест внутри Заповедной мечети",
					"Саудовское гостеприимство (кофе и финики)",
			  ] }),
		notIncluded: mzPick(__loc, { ar: ["النقل بالمركبات", "المشتريات والهدايا الشخصية  ", "وجبات الطعام"], en: ["Transportation by vehicles", "Personal purchases and gifts", "Meals"], fr: ["Transport en véhicule", "Achats personnels et cadeaux", "Repas"], tr: ["Araçla ulaşım", "Kişisel alışveriş ve hediyeler", "Yemekler"], ur: ["گاڑیوں کے ذریعے آمد و رفت", "ذاتی خریداری اور تحائف", "کھانا"], ms: ["Pengangkutan dengan kenderaan", "Pembelian peribadi dan hadiah", "Makanan"], ru: ["Транспорт", "Личные покупки и подарки", "Питание"] }),
		busStops: true,
    
		timelineImg: mzIsRtl(__loc) ? '/tour-bus/map-ar.webp' : '/tour-bus/map-en.webp',
    mapLocations: [
			{ lat: 21.4225, lng: 39.8262, name: mzPick(__loc, { ar: "المسجد الحرام", en: "Masjid al-Haram", fr: "La Grande Mosquée", tr: "Mescid-i Haram", ur: "مسجد الحرام", ms: "Masjidil Haram", ru: "Заповедная мечеть" }) }, // Masjid al-Haram
			{ lat: 21.3891, lng: 39.8579, name: mzPick(__loc, { ar: "برج الساعة", en: "Abraj Al Bait", fr: "Abraj Al Bait", tr: "Abraj Al Bait", ur: "ابراج البیت", ms: "Abraj Al Bait", ru: "Абрадж аль-Бейт" }) }, // Abraj Al Bait
			{ lat: 21.4267, lng: 39.8256, name: mzPick(__loc, { ar: "جبل النور", en: "Jabal al-Nour", fr: "Jabal al-Nour", tr: "Nur Dağı", ur: "جبلِ نور", ms: "Jabal Nur", ru: "Гора Ан-Нур" }) }, // Jabal al-Nour
			{ lat: 21.4187, lng: 39.8937, name: mzPick(__loc, { ar: "جبل ثور", en: "Jabal Thawr", fr: "Jabal Thawr", tr: "Sevr Dağı", ur: "جبلِ ثور", ms: "Gunung Thur", ru: "Гора Саур" }) }, // Jabal Thawr
			{ lat: 21.4225, lng: 39.8262, name: mzPick(__loc, { ar: "المسجد الحرام", en: "Masjid al-Haram", fr: "La Grande Mosquée", tr: "Mescid-i Haram", ur: "مسجد الحرام", ms: "Masjidil Haram", ru: "Заповедная мечеть" }) }, // Masjid al-Haram
			{ lat: 21.3891, lng: 39.8579, name: mzPick(__loc, { ar: "برج الساعة", en: "Abraj Al Bait", fr: "Abraj Al Bait", tr: "Abraj Al Bait", ur: "ابراج البیت", ms: "Abraj Al Bait", ru: "Абрадж аль-Бейт" }) }, // Abraj Al Bait
		],
		mapTitle : mzPick(__loc, { ar: "مواقع محطات الباصات", en: "Bus Station Locations", fr: "Emplacements des arrêts de bus", tr: "Otobüs durağı konumları", ur: "بس اسٹیشن کے مقامات", ms: "Lokasi Perhentian Bas", ru: "Остановки автобуса" }),
   
	};
}
