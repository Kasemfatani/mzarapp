import { pick as mzPick, isRtl as mzIsRtl } from "@/i18n/locales";
import { getServerLocale } from "@/lib/localeServer";
import { map } from "zod";

export default function getHaram(isAr) {
	const __loc = getServerLocale();
	return {
		id: 8,
		title: mzPick(__loc, { ar: "تجربة إثرائية داخل المسجد الحرام", en: "An Enrichment Experience Inside Al-Masjid Al-Haram", fr: "Une expérience enrichissante à l'intérieur de la Grande Mosquée", tr: "Mescid-i Haram İçinde Zenginleştirici Bir Deneyim", ur: "مسجد الحرام کے اندر ایک معلوماتی تجربہ", ms: "Pengalaman Pengayaan di Dalam Masjidil Haram", ru: "Познавательная программа внутри Заповедной мечети" }),
		description: mzPick(__loc, { ar: "جولة نقف فيها أمام للكعبة المشرفة للتعرف على تاريخ بنائها ونزور فيها أهم معالم المسجد الحرام التاريخية. ", en: "A guided tour where you stand before the holy Kaaba to explore the history of its construction and visit the most important historical landmarks of Al-Masjid Al-Haram. ", fr: "Une visite guidée où vous vous tenez devant la Sainte Kaaba pour découvrir l'histoire de sa construction et visiter les principaux sites historiques de la Grande Mosquée. ", tr: "Kâbe-i Muazzama'nın karşısında durarak inşa tarihini keşfettiğiniz ve Mescid-i Haram'ın en önemli tarihî mekânlarını ziyaret ettiğiniz rehberli bir tur. ", ur: "ایک گائیڈڈ دورہ جس میں آپ خانہ کعبہ کے سامنے کھڑے ہو کر اس کی تعمیر کی تاریخ جانتے ہیں اور مسجد الحرام کے اہم ترین تاریخی مقامات دیکھتے ہیں۔ ", ms: "Lawatan berpandu di mana anda berdiri di hadapan Kaabah untuk meneroka sejarah pembinaannya dan melawat mercu tanda sejarah terpenting di Masjidil Haram. ", ru: "Экскурсия с гидом: вы стоите перед Священной Каабой, узнаёте историю её строительства и посещаете главные исторические места Заповедной мечети. " }),
		image: "/trip-detail/water-bottles.webp",
		capacity: 20,
		duration: mzPick(__loc, { ar: "90 دقيقة", en: "90 minutes", fr: "90 minutes", tr: "90 dakika", ur: "90 منٹ", ms: "90 minit", ru: "90 минут" }),
		rating: 4.9,
		reviewCount: 712,
		price: 99,
		availability: mzPick(__loc, { ar: "كل أحد، ثلاثاء، وأربعاء", en: "Available on Sunday, Tuesday, and Wednesday", fr: "Disponible le dimanche, le mardi et le mercredi", tr: "Pazar, salı ve çarşamba günleri mevcuttur", ur: "اتوار، منگل اور بدھ کو دستیاب", ms: "Tersedia pada hari Ahad, Selasa dan Rabu", ru: "По воскресеньям, вторникам и средам" }),
		times: mzPick(__loc, { ar: "8:30 م", en: "8:30 PM", fr: "20 h 30", tr: "20:30", ur: "رات 8:30", ms: "8:30 malam", ru: "20:30" }),
		meetingPoint: mzPick(__loc, { ar: "بوابة الملك عبدالله", en: "King Abdullah Gate", fr: "Porte du Roi Abdallah", tr: "Kral Abdullah Kapısı", ur: "شاہ عبداللہ گیٹ", ms: "Pintu Raja Abdullah", ru: "Ворота короля Абдуллы" }),
		highlights: [
			{
				icon: "shield",
				title: mzPick(__loc, { ar: "مرشد سياحي", en: "Tour Guide", fr: "Guide", tr: "Tur rehberi", ur: "ٹور گائیڈ", ms: "Pemandu Pelancong", ru: "Гид" }),
				detail: mzPick(__loc, { ar: "مرشدون سياحيون معتمدون", en: "Licensed and certified tour guides", fr: "Des guides touristiques agréés et certifiés", tr: "Lisanslı ve sertifikalı tur rehberleri", ur: "لائسنس یافتہ اور مصدقہ ٹور گائیڈز", ms: "Pemandu pelancong berlesen dan bertauliah", ru: "Лицензированные и сертифицированные гиды" }),
			},
			{
				icon: "users",
				title: mzPick(__loc, { ar: "الفئة", en: "Category", fr: "Catégorie", tr: "Kategori", ur: "زمرہ", ms: "Kategori", ru: "Категория" }),
				detail: mzPick(__loc, { ar: "متاحة للرجال فقط", en: "Available for men only", fr: "Réservé aux hommes", tr: "Yalnızca erkekler için", ur: "صرف مردوں کے لیے", ms: "Untuk lelaki sahaja", ru: "Только для мужчин" }),
			},
			{
				icon: "map-pin",
				title: mzPick(__loc, { ar: "تفاعل", en: "Interaction", fr: "Interaction", tr: "Etkileşim", ur: "تعامل", ms: "Interaksi", ru: "Интерактив" }),
				detail: mzPick(__loc, { ar: "صور، خرائط، ترجمة فورية، واقع معزز", en: "Photos, maps, instant translation, augmented reality", fr: "Photos, cartes, traduction instantanée, réalité augmentée", tr: "Fotoğraflar, haritalar, anında çeviri, artırılmış gerçeklik", ur: "تصاویر، نقشے، فوری ترجمہ، آگمینٹڈ ریئلٹی", ms: "Foto, peta, terjemahan segera, realiti terimbuh", ru: "Фото, карты, мгновенный перевод, дополненная реальность" }),
			},

			{
				icon: "globe",
				title: mzPick(__loc, { ar: "اللغات المتاحة", en: "Available Languages", fr: "Langues disponibles", tr: "Mevcut diller", ur: "دستیاب زبانیں", ms: "Bahasa Tersedia", ru: "Доступные языки" }),
				detail: mzPick(__loc, { ar: "العربية، الإنجليزية، الفرنسية، التركية، الأردية، المالاوية", en: "Arabic, English, French, Turkish, Urdu, Malay", fr: "Arabe, anglais, français, turc, ourdou, malais", tr: "Arapça, İngilizce, Fransızca, Türkçe, Urduca, Malayca", ur: "عربی، انگریزی، فرانسیسی، ترکی، اردو، مالے", ms: "Arab, Inggeris, Perancis, Turki, Urdu, Melayu", ru: "Арабский, английский, французский, турецкий, урду, малайский" }),
			},
			{
				icon: "shield",
				title: mzPick(__loc, { ar: "جولات معتمدة", en: "Authorized Tours", fr: "Visites autorisées", tr: "İzinli turlar", ur: "منظور شدہ دورے", ms: "Lawatan Dibenarkan", ru: "Разрешённые туры" }),
				detail: mzPick(__loc, { ar: "تصريح رسمي من الهيئة العامة للعناية بشؤون الحرمين الشريفين", en: "Official permit issued by the General Authority for the Care of the Affairs of the Two Holy Mosques", fr: "Autorisation officielle délivrée par l'Autorité générale pour les affaires des deux Saintes Mosquées", tr: "Mescid-i Haram ve Mescid-i Nebevî İşleri Genel Kurumu tarafından verilen resmî izin", ur: "حرمین شریفین کے امور کی نگہداشت کی جنرل اتھارٹی کی جانب سے جاری کردہ سرکاری اجازت نامہ", ms: "Permit rasmi yang dikeluarkan oleh Pihak Berkuasa Am bagi Hal Ehwal Dua Masjid Suci", ru: "Официальное разрешение Главного управления по делам двух Священных мечетей" }),
			},
			{
				icon: "calendar",
				title: mzPick(__loc, { ar: "شهادة إتمام الزيارة وفلاتر تصوير", en: "Certificate of Completion & Photo Filters", fr: "Certificat de participation et filtres photo", tr: "Tamamlama sertifikası ve fotoğraf filtreleri", ur: "تکمیل کا سرٹیفکیٹ اور فوٹو فلٹرز", ms: "Sijil Penyertaan & Penapis Foto", ru: "Сертификат и фотофильтры" }),
				detail: mzPick(__loc, { ar: "توثيق التجربة وتخليد الذكرى", en: "To document the experience and preserve the memory", fr: "Pour immortaliser l'expérience et en garder le souvenir", tr: "Deneyimi belgelemek ve hatırasını saklamak için", ur: "تجربے کو محفوظ کرنے اور یاد قائم رکھنے کے لیے", ms: "Untuk mengabadikan pengalaman dan menyimpan kenangan", ru: "Чтобы сохранить впечатления и память о поездке" }),
			},
		],
		about: {
			desc: mzPick(__loc, { ar: "استكشف أعظم معالم الحرم في رحلة إيمانية تُضيء لك تاريخ المكان وقدسيّته خلال 90 دقيقة فقط. جولة إثرائية شاملة تجعلك ترى معالم المسجد الحرام التاريخية بعيون جديدة وبفهم أعمق، تفتح لك أبواب المعرفة وتعيد تشكيل فهمك لتاريخ هذا المكان المبارك، تم تصميمها لتمنحك تجربة فريدة لا تُنسى داخل الحرم المكي، في أقل من ساعتين، تعيش تجربة تجمع بين العمق والإثراء التاريخي، فتتعرف على قصص لم تسمع بها من قبل، وتشاهد تاريخ بناء الكعبة المشرفة وأهم معالم المسجد الحرام بروح جديدة تماماً.", en: "Explore the greatest landmarks of the Haram in a 90-minute spiritual journey that illuminates the history and sanctity of the place. A comprehensive enriching tour that allows you to see the historical landmarks of the Holy Mosque with new eyes and deeper understanding, opening doors of knowledge and reshaping your understanding of the history of this blessed place. It is designed to provide you with a unique and unforgettable experience inside the Masjid al-Haram, in less than two hours, where you live an experience that combines depth and historical enrichment, learning stories you have never heard before, and witnessing the history of the construction of the Kaaba and the most important landmarks of the Holy Mosque with a completely new spirit.", fr: "Découvrez les plus grands sites du Haram lors d'un voyage spirituel de 90 minutes qui éclaire l'histoire et la sacralité du lieu. Une visite enrichissante complète qui vous permet de voir les sites historiques de la Grande Mosquée avec un regard neuf et une compréhension plus profonde, ouvrant les portes du savoir et renouvelant votre vision de l'histoire de ce lieu béni. Elle est conçue pour vous offrir une expérience unique et inoubliable à l'intérieur de la Grande Mosquée en moins de deux heures : une expérience qui allie profondeur et enrichissement historique, des récits que vous n'avez jamais entendus, et l'histoire de la construction de la Kaaba et des principaux sites de la Grande Mosquée vécue avec un esprit entièrement nouveau.", tr: "Mekânın tarihini ve kutsallığını aydınlatan 90 dakikalık manevi bir yolculukta Harem'in en büyük mekânlarını keşfedin. Mescid-i Haram'ın tarihî mekânlarını yeni bir gözle ve daha derin bir anlayışla görmenizi sağlayan, bilgi kapılarını açan ve bu mübarek mekânın tarihine bakışınızı yenileyen kapsamlı bir zenginleştirici tur. İki saatten kısa bir sürede Mescid-i Haram içinde eşsiz ve unutulmaz bir deneyim sunmak için tasarlandı: derinlik ile tarihî zenginliği birleştiren, daha önce hiç duymadığınız hikâyeleri öğrendiğiniz, Kâbe'nin ve Mescid-i Haram'ın en önemli mekânlarının inşa tarihine bambaşka bir ruhla tanıklık ettiğiniz bir deneyim.", ur: "90 منٹ کے ایک روحانی سفر میں حرم کے عظیم ترین مقامات دیکھیں، جو اس جگہ کی تاریخ اور حرمت کو روشن کرتا ہے۔ ایک جامع معلوماتی دورہ جو آپ کو مسجد الحرام کے تاریخی مقامات کو نئی نظر اور گہری سمجھ کے ساتھ دیکھنے کا موقع دیتا ہے، علم کے دروازے کھولتا ہے اور اس مبارک مقام کی تاریخ کے بارے میں آپ کی سوچ کو نیا رخ دیتا ہے۔ یہ دو گھنٹے سے کم وقت میں مسجد الحرام کے اندر ایک منفرد اور ناقابلِ فراموش تجربہ فراہم کرنے کے لیے تیار کیا گیا ہے، جس میں گہرائی اور تاریخی معلومات یکجا ہیں: آپ وہ کہانیاں سنیں گے جو پہلے کبھی نہ سنی ہوں، اور خانہ کعبہ اور مسجد الحرام کے اہم ترین مقامات کی تعمیر کی تاریخ کو بالکل نئے انداز میں دیکھیں گے۔", ms: "Terokai mercu tanda teragung Tanah Haram dalam perjalanan rohani selama 90 minit yang menerangi sejarah dan kesucian tempat ini. Lawatan pengayaan menyeluruh yang membolehkan anda melihat mercu tanda sejarah Masjidil Haram dengan pandangan baharu dan pemahaman lebih mendalam, membuka pintu ilmu dan membentuk semula pemahaman anda tentang sejarah tempat yang diberkati ini. Ia direka untuk memberi anda pengalaman unik dan tidak dapat dilupakan di dalam Masjidil Haram dalam masa kurang dua jam: pengalaman yang menggabungkan kedalaman dan pengayaan sejarah, kisah yang belum pernah anda dengar, dan sejarah pembinaan Kaabah serta mercu tanda terpenting Masjidil Haram dengan semangat yang benar-benar baharu.", ru: "Откройте величайшие места Харама за 90 минут духовного путешествия, раскрывающего историю и святость этого места. Это насыщенная экскурсия, после которой вы по-новому и глубже увидите исторические места Заповедной мечети: она открывает двери к знаниям и меняет представление об истории этого благословенного места. Программа создана, чтобы меньше чем за два часа подарить вам уникальный и незабываемый опыт внутри Заповедной мечети: глубину и историческое знание, истории, которых вы прежде не слышали, и историю строительства Каабы и главных мест мечети в совершенно новом свете." }),
			list: mzPick(__loc, { ar: [
						"معرفة ثرية في كل خطوة.",
						"تنظيم عالٍ وتجربة مريحة.",
						"رؤية جديدة لمعالم الحرم المكي.",
						"تجربة تناسب الجميع سواءً كنت حاجاً، معتمراً، أو زائراً. ",
						"تجربة تثري القلب والعقل، وتمنحك فهمًا أعمق لمعاني الحج والعمرة.",
						"هذه ليست مجرد جولة... إنها تجربة لاكتشاف أسرار المكان الذي تهفو إليه القلوب.",
				  ], en: [
						"Rich knowledge at every step.",
						"High organization and a comfortable experience.",
						"A new perspective on the landmarks of the Haram.",
						"An experience suitable for everyone, whether you are a pilgrim, Umrah performer, or visitor.",
						"An experience that enriches the heart and mind, giving you a deeper understanding of the meanings of Hajj and Umrah.",
						"This is not just a tour... it is an experience to discover the secrets of the place your heart longs for.",
				  ], fr: [
						"Un savoir riche à chaque pas.",
						"Une organisation soignée et une expérience confortable.",
						"Un nouveau regard sur les sites du Haram.",
						"Une expérience adaptée à tous, que vous soyez pèlerin du Hajj, de l'Omra ou simple visiteur.",
						"Une expérience qui nourrit le cœur et l'esprit et vous offre une compréhension plus profonde du sens du Hajj et de l'Omra.",
						"Ce n'est pas qu'une visite… c'est une expérience pour découvrir les secrets du lieu auquel votre cœur aspire.",
				  ], tr: [
						"Her adımda zengin bilgi.",
						"Yüksek düzeyde organizasyon ve konforlu bir deneyim.",
						"Harem'in mekânlarına yeni bir bakış.",
						"Hacı, umreci veya ziyaretçi olun, herkes için uygun bir deneyim.",
						"Kalbi ve zihni zenginleştiren, Hac ve Umrenin anlamlarını daha derinden kavramanızı sağlayan bir deneyim.",
						"Bu sadece bir tur değil... kalbinizin özlediği mekânın sırlarını keşfetme deneyimi.",
				  ], ur: [
						"ہر قدم پر بھرپور معلومات۔",
						"بہترین انتظام اور آرام دہ تجربہ۔",
						"حرم کے مقامات پر ایک نیا زاویۂ نظر۔",
						"ہر ایک کے لیے موزوں تجربہ، چاہے آپ حاجی ہوں، معتمر ہوں یا زائر۔",
						"ایک ایسا تجربہ جو دل و دماغ کو منور کرتا ہے اور آپ کو حج و عمرہ کے معانی کی گہری سمجھ دیتا ہے۔",
						"یہ صرف ایک دورہ نہیں... بلکہ اس جگہ کے راز جاننے کا تجربہ ہے جس کی آپ کا دل تمنا کرتا ہے۔",
				  ], ms: [
						"Ilmu yang kaya di setiap langkah.",
						"Organisasi yang teratur dan pengalaman yang selesa.",
						"Perspektif baharu tentang mercu tanda Tanah Haram.",
						"Pengalaman yang sesuai untuk semua, sama ada anda jemaah haji, umrah atau pengunjung.",
						"Pengalaman yang memperkaya hati dan minda, memberi anda pemahaman lebih mendalam tentang makna haji dan umrah.",
						"Ini bukan sekadar lawatan... ia pengalaman menyingkap rahsia tempat yang dirindui hati anda.",
				  ], ru: [
						"Знания на каждом шагу.",
						"Чёткая организация и комфорт.",
						"Новый взгляд на места Харама.",
						"Подходит всем — паломникам хаджа и умры и просто гостям.",
						"Программа, которая обогащает сердце и разум и помогает глубже понять смысл хаджа и умры.",
						"Это не просто экскурсия… это возможность открыть тайны места, к которому стремится сердце.",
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
					"Saudi hospitality (Arabic coffee and dates)",
			  ], fr: [
					"Un guide touristique certifié vous accompagne tout au long de la visite",
					"Des écouteurs sans fil pour écouter le guide et la traduction simultanée",
					"Un accès exclusif à plusieurs lieux à l'intérieur de la Grande Mosquée",
					"L'hospitalité saoudienne (café arabe et dattes)",
			  ], tr: [
					"Tur boyunca size eşlik eden sertifikalı tur rehberi",
					"Rehberi ve simultane çeviriyi dinlemek için kablosuz kulaklıklar",
					"Mescid-i Haram içindeki bazı alanlara özel erişim",
					"Suudi misafirperverliği (Arap kahvesi ve hurma)",
			  ], ur: [
					"پورے دورے میں ساتھ رہنے والا مصدقہ ٹور گائیڈ",
					"گائیڈ اور فوری ترجمہ سننے کے لیے وائرلیس ہیڈفونز",
					"مسجد الحرام کے اندر متعدد مقامات تک خصوصی رسائی",
					"سعودی مہمان نوازی (عربی قہوہ اور کھجور)",
			  ], ms: [
					"Pemandu pelancong bertauliah menemani anda sepanjang lawatan",
					"Fon kepala tanpa wayar untuk mendengar pemandu dan terjemahan serentak",
					"Akses eksklusif ke beberapa lokasi di dalam Masjidil Haram",
					"Layanan mesra Saudi (kopi Arab dan kurma)",
			  ], ru: [
					"Сертифицированный гид на протяжении всей экскурсии",
					"Беспроводные наушники для гида и синхронного перевода",
					"Эксклюзивный доступ к ряду мест внутри Заповедной мечети",
					"Саудовское гостеприимство (арабский кофе и финики)",
			  ] }),
		notIncluded: mzPick(__loc, { ar: ["النقل بالمركبات", "المشتريات والهدايا الشخصية  ", "وجبات الطعام"], en: ["Transportation by vehicles", "Personal purchases or souvenirs", "Meals"], fr: ["Transport en véhicule", "Achats personnels ou souvenirs", "Repas"], tr: ["Araçla ulaşım", "Kişisel alışveriş veya hediyelik eşyalar", "Yemekler"], ur: ["گاڑیوں کے ذریعے آمد و رفت", "ذاتی خریداری یا تحائف", "کھانا"], ms: ["Pengangkutan dengan kenderaan", "Pembelian peribadi atau cenderamata", "Makanan"], ru: ["Транспорт", "Личные покупки или сувениры", "Питание"] }),
		timeline: [
			{
				time: mzPick(__loc, { ar: "8:50 م", en: "8:50 PM", fr: "20 h 50", tr: "20:50", ur: "رات 8:50", ms: "8:50 malam", ru: "20:50" }),
				title: mzPick(__loc, { ar: "المحطة الأولى : معرض أول بيت", en: "First Stop: The First House Exhibition", fr: "Première étape : l'exposition de la Première Maison", tr: "Birinci durak: İlk Ev Sergisi", ur: "پہلا پڑاؤ: البیت الاول نمائش", ms: "Hentian Pertama: Pameran Rumah Pertama", ru: "Первая остановка: выставка «Первый Дом»" }),
				shortDesc: mzPick(__loc, { ar: "معرض يحكي قصة بناء الكعبة المشرفة.", en: "An exhibition that tells the story of the construction of the Kaaba.", fr: "Une exposition qui raconte l'histoire de la construction de la Kaaba.", tr: "Kâbe'nin inşa hikâyesini anlatan bir sergi.", ur: "ایک نمائش جو خانہ کعبہ کی تعمیر کا قصہ بیان کرتی ہے۔", ms: "Pameran yang menceritakan kisah pembinaan Kaabah.", ru: "Выставка, рассказывающая историю строительства Каабы." }),
				fullDesc: mzPick(__loc, { ar: "نشاهد وإياكم عروضاً تفاعلية تحكي قصة بناء الكعبة وما يرتبط بها من قطع وأدوات نادرة. ", en: "We watch with you interactive presentations that tell the story of the construction of the Kaaba and the rare pieces and tools associated with it.", fr: "Nous regardons ensemble des présentations interactives qui racontent l'histoire de la construction de la Kaaba et les pièces et outils rares qui y sont liés.", tr: "Kâbe'nin inşa hikâyesini ve onunla ilgili nadir parçaları ve aletleri anlatan etkileşimli sunumları birlikte izliyoruz.", ur: "ہم آپ کے ساتھ وہ انٹرایکٹو پیشکشیں دیکھتے ہیں جو خانہ کعبہ کی تعمیر اور اس سے وابستہ نادر اشیاء اور آلات کی کہانی بیان کرتی ہیں۔", ms: "Kami menonton bersama anda persembahan interaktif yang menceritakan kisah pembinaan Kaabah serta barangan dan peralatan langka yang berkaitan dengannya.", ru: "Вместе смотрим интерактивные презентации об истории строительства Каабы и связанных с ней редких предметах и инструментах." }),
			},
			{
				time: mzPick(__loc, { ar: "9:10 م", en: "9:10 PM", fr: "21 h 10", tr: "21:10", ur: "رات 9:10", ms: "9:10 malam", ru: "21:10" }),
				title: mzPick(__loc, { ar: " المحطة الثانية : عمارة المسجد الحرام ", en: "Second Stop: Architecture of the Holy Mosque", fr: "Deuxième étape : l'architecture de la Grande Mosquée", tr: "İkinci durak: Mescid-i Haram'ın mimarisi", ur: "دوسرا پڑاؤ: مسجد الحرام کا فنِ تعمیر", ms: "Hentian Kedua: Seni Bina Masjidil Haram", ru: "Вторая остановка: архитектура Заповедной мечети" }),
				shortDesc: mzPick(__loc, { ar: "ساحات باب الملك فهد رحمه الله.", en: "The courtyards of King Fahd Gate, may Allah have mercy on him.", fr: "Les esplanades de la porte du Roi Fahd, qu'Allah lui fasse miséricorde.", tr: "Kral Fahd Kapısı avluları (Allah rahmet eylesin).", ur: "شاہ فہد گیٹ کے صحن، اللہ ان پر رحم فرمائے۔", ms: "Perkarangan Pintu Raja Fahd, semoga Allah merahmatinya.", ru: "Дворы ворот короля Фахда, да помилует его Аллах." }),
				fullDesc: mzPick(__loc, { ar: "نتعرف فيها على قصة عمارة المسجد الحرام وتاريخ بناء ومنارات وأبواب الحرم المكي الشريف.", en: "We learn about the story of the architecture of the Masjid al-Haram and the history of the construction of the minarets and gates of the Holy Mosque.", fr: "Nous découvrons l'histoire de l'architecture de la Grande Mosquée et l'histoire de la construction de ses minarets et de ses portes.", tr: "Mescid-i Haram'ın mimari hikâyesini, minarelerinin ve kapılarının inşa tarihini öğreniyoruz.", ur: "ہم مسجد الحرام کے فنِ تعمیر کی کہانی اور اس کے میناروں اور دروازوں کی تعمیر کی تاریخ جانتے ہیں۔", ms: "Kami mengenali kisah seni bina Masjidil Haram dan sejarah pembinaan menara serta pintu-pintunya.", ru: "Узнаём историю архитектуры Заповедной мечети, её минаретов и ворот." }),
			},
			{
				time: mzPick(__loc, { ar: "9:30 م", en: "9:30 PM", fr: "21 h 30", tr: "21:30", ur: "رات 9:30", ms: "9:30 malam", ru: "21:30" }),
				title: mzPick(__loc, { ar: "المحطة الثالثة : قصة بناء الكعبة المشرفة", en: "Third Stop: The Story of the Construction of the Kaaba", fr: "Troisième étape : l'histoire de la construction de la Kaaba", tr: "Üçüncü durak: Kâbe'nin inşa hikâyesi", ur: "تیسرا پڑاؤ: خانہ کعبہ کی تعمیر کا قصہ", ms: "Hentian Ketiga: Kisah Pembinaan Kaabah", ru: "Третья остановка: история строительства Каабы" }),
				shortDesc: mzPick(__loc, { ar: "الوقوف أمام الكعبة المشرفة.", en: "Standing before the Kaaba.", fr: "Face à la Kaaba.", tr: "Kâbe'nin karşısında.", ur: "خانہ کعبہ کے سامنے۔", ms: "Berdiri di hadapan Kaabah.", ru: "Перед Каабой." }),
				fullDesc: mzPick(__loc, { ar: "نتعرف فيها على قصة بناء الكعبة المشرفة منذ بناء الملائكة الأول حتى البناء الحالي الأخير للكعبة، ونستكشف الآيات البينات التي ارتبطت بالكعبة من الحجر الأسود والركن اليماني والحطيم ومقام إبراهيم عليه السلام.", en: "We learn about the story of the construction of the Kaaba from the first construction by the angels to the current last construction of the Kaaba, and we explore the clear verses associated with the Kaaba, including the Black Stone, the Yemeni Corner, Al-Hatim, and the Station of Ibrahim (peace be upon him).", fr: "Nous découvrons l'histoire de la construction de la Kaaba, de la première construction par les anges jusqu'à la construction actuelle, et nous explorons les signes manifestes liés à la Kaaba, dont la Pierre noire, l'angle yéménite, le Hatim et la Station d'Ibrahim (paix sur lui).", tr: "Meleklerin ilk inşasından bugünkü son inşasına kadar Kâbe'nin inşa hikâyesini öğreniyor; Hacerü'l-Esved, Rükn-i Yemânî, Hatîm ve Makâm-ı İbrâhîm (a.s.) dahil Kâbe ile ilgili apaçık ayetleri keşfediyoruz.", ur: "ہم فرشتوں کی پہلی تعمیر سے لے کر موجودہ آخری تعمیر تک خانہ کعبہ کی تعمیر کا قصہ جانتے ہیں، اور کعبہ سے وابستہ واضح نشانیاں دیکھتے ہیں، جن میں حجرِ اسود، رکنِ یمانی، حطیم اور مقامِ ابراہیم علیہ السلام شامل ہیں۔", ms: "Kami mengenali kisah pembinaan Kaabah dari binaan pertama oleh para malaikat hingga binaan terkini, dan meneroka tanda-tanda nyata yang berkaitan dengan Kaabah, termasuk Hajar Aswad, Rukun Yamani, Hijir Ismail dan Makam Ibrahim (alaihissalam).", ru: "Узнаём историю строительства Каабы — от первого возведения ангелами до нынешнего — и знакомимся с явными знамениями, связанными с ней: Чёрный камень, Йеменский угол, Хатым и Место Ибрахима (мир ему)." }),
			},
			{
				time: mzPick(__loc, { ar: "9:50 م", en: "9:50 PM", fr: "21 h 50", tr: "21:50", ur: "رات 9:50", ms: "9:50 malam", ru: "21:50" }),
				title: mzPick(__loc, { ar: "المحطة الرابعة: الصفا والمروة", en: "Fourth Stop: Safa and Marwah", fr: "Quatrième étape : Safa et Marwa", tr: "Dördüncü durak: Safa ve Merve", ur: "چوتھا پڑاؤ: صفا اور مروہ", ms: "Hentian Keempat: Safa dan Marwah", ru: "Четвёртая остановка: Сафа и Марва" }),
				shortDesc: mzPick(__loc, { ar: "الوقوف أمام المسعى وقصة الصفا والمروة", en: "Standing before the Sa’i and the story of Safa and Marwah", fr: "Face au Sa'y et à l'histoire de Safa et Marwa", tr: "Say alanında Safa ve Merve'nin hikâyesi", ur: "سعی کے مقام پر صفا اور مروہ کا قصہ", ms: "Di tempat Sa'ie dan kisah Safa dan Marwah", ru: "У места са'й: история Сафы и Марвы" }),
				fullDesc: mzPick(__loc, { ar: "نتعرف فيها على قصة زمزم وسعي هاجر أم إسماعيل عليهما السلام، وكل ما يرتبط بالصفا والمروة، والانتهاء بباب السلام الذي كان يدخل منه النبي ﷺ إلى الحرم.", en: "We learn about the story of Zamzam and the Sa’i of Hagar, the mother of Ishmael (peace be upon them), everything related to Safa and Marwah, ending at the Gate of Peace through which the Prophet ﷺ used to enter the sanctuary.", fr: "Nous découvrons l'histoire de Zamzam et du Sa'y de Hajar, la mère d'Ismaël (paix sur eux), et tout ce qui touche à Safa et Marwa, pour terminer à la porte de la Paix par laquelle le Prophète ﷺ entrait dans le sanctuaire.", tr: "Zemzem'in ve Hz. İsmail'in annesi Hz. Hacer'in sa'yinin hikâyesini (a.s.), Safa ve Merve ile ilgili her şeyi öğreniyor; Peygamber ﷺ'in Harem'e girdiği Bâbüsselâm'da turu tamamlıyoruz.", ur: "ہم زمزم اور حضرت اسماعیل کی والدہ حضرت ہاجرہ علیہما السلام کی سعی کا قصہ اور صفا و مروہ سے متعلق سب کچھ جانتے ہیں، اور اختتام باب السلام پر ہوتا ہے جس سے نبی کریم ﷺ حرم میں داخل ہوا کرتے تھے۔", ms: "Kami mengenali kisah Zamzam dan sa'ie Hajar, ibu Nabi Ismail (alaihimassalam), serta segala yang berkaitan dengan Safa dan Marwah, berakhir di Pintu Salam yang dilalui Nabi ﷺ ketika memasuki Tanah Haram.", ru: "Узнаём историю Замзама и бега Хаджар, матери Исмаила (мир им), и всё, что связано с Сафой и Марвой, и завершаем у Ворот мира, через которые Пророк ﷺ входил в Заповедную мечеть." }),
			},
			{
				time: mzPick(__loc, { ar: "10:10 م", en: "10:10 PM", fr: "22 h 10", tr: "22:10", ur: "رات 10:10", ms: "10:10 malam", ru: "22:10" }),
				title: mzPick(__loc, { ar: "الانتهاء من الجولة", en: "Tour Conclusion", fr: "Fin de la visite", tr: "Turun sonu", ur: "دورے کا اختتام", ms: "Penutup Lawatan", ru: "Завершение экскурсии" }),
				shortDesc: mzIsRtl(__loc) ? "" : "",
				fullDesc: mzIsRtl(__loc) ? "" : "",
			},
		],
		mapLocation: { lat: 21.4225, lng: 39.8262, label: mzPick(__loc, { ar: "المسجد الحرام", en: "Masjid al-Haram", fr: "La Grande Mosquée", tr: "Mescid-i Haram", ur: "مسجد الحرام", ms: "Masjidil Haram", ru: "Заповедная мечеть" }) }, 
    mapCenter: { lat: 21.4225, lng: 39.8262 },
    mapLink:"https://www.google.com/maps/search/?api=1&query=21.4225,39.8262",
	};
}
