import { pick as mzPick } from "@/i18n/locales";
import { getServerLocale } from "@/lib/localeServer";
import { map } from "zod";

export default function getMadinah(isAr) {
	const __loc = getServerLocale();
	return {
		id: 9,
		title: mzPick(__loc, { ar: "تجربة إثرائية داخل المسجد النبوي", en: "An Enriching Experience Inside Al-Masjid An-Nabawi ", fr: "Une expérience enrichissante à l'intérieur de la Mosquée du Prophète ", tr: "Mescid-i Nebevî İçinde Zenginleştirici Bir Deneyim ", ur: "مسجد نبوی کے اندر ایک معلوماتی تجربہ ", ms: "Pengalaman Pengayaan di Dalam Masjid Nabawi ", ru: "Познавательная программа внутри Мечети Пророка " }),
		description: mzPick(__loc, { ar: "جولة نأخذك فيها إلى حيث خطت أقدام النبي ﷺ وصحابته الكرام، لنتعرف على المعالم التاريخية في المسجد النبوي، ونشاهد المعالم النبوية التي ارتبطت بسيرة وحياة النبي ﷺ. ", en: "A guided tour that takes you to the very places where the Prophet Muhammad ﷺ and his noble Companions once walked. ", fr: "Une visite guidée qui vous mène sur les lieux mêmes où marchèrent le Prophète Muhammad ﷺ et ses nobles Compagnons. ", tr: "Sizi Hz. Muhammed ﷺ'in ve değerli sahabelerinin bir zamanlar yürüdüğü yerlere götüren rehberli bir tur. ", ur: "ایک گائیڈڈ دورہ جو آپ کو ان مقامات تک لے جاتا ہے جہاں نبی کریم محمد ﷺ اور آپ کے جلیل القدر صحابہ چلا کرتے تھے۔ ", ms: "Lawatan berpandu yang membawa anda ke tempat-tempat yang pernah dilalui Nabi Muhammad ﷺ dan para sahabat baginda yang mulia. ", ru: "Экскурсия с гидом по тем самым местам, где ходили Пророк Мухаммад ﷺ и его благородные сподвижники. " }),
		image: "/trip-detail/water-bottles.webp",
		capacity: 20,
		duration: mzPick(__loc, { ar: "90 دقيقة", en: "90 minutes", fr: "90 minutes", tr: "90 dakika", ur: "90 منٹ", ms: "90 minit", ru: "90 минут" }),
		rating: 4.9,
		reviewCount: 712,
		price: 99,
		availability: mzPick(__loc, { ar: "كل أربعاء", en: "Available on Wednesday", fr: "Disponible le mercredi", tr: "Çarşamba günleri mevcuttur", ur: "بدھ کو دستیاب", ms: "Tersedia pada hari Rabu", ru: "По средам" }),
		times: mzPick(__loc, { ar: "8:30 م", en: "8:30 PM", fr: "20 h 30", tr: "20:30", ur: "رات 8:30", ms: "8:30 malam", ru: "20:30" }),
		meetingPoint: mzPick(__loc, { ar: "معرض عمارة المسجد النبوي", en: "The Architecture of Al-Masjid An-Nabawi Exhibition", fr: "Exposition sur l'architecture de la Mosquée du Prophète", tr: "Mescid-i Nebevî Mimarisi Sergisi", ur: "مسجد نبوی کے فنِ تعمیر کی نمائش", ms: "Pameran Seni Bina Masjid Nabawi", ru: "Выставка архитектуры Мечети Пророка" }),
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
			desc: mzPick(__loc, { ar: "استكشف أعظم معالم الحرم النبوي في رحلة إيمانية تُضيء لك تاريخ المكان وقدسيّته خلال 90 دقيقة فقط. جولة إثرائية شاملة تجعلك ترى معالم المسجد النبوي التاريخية بعيون جديدة وبفهم أعمق، تفتح لك أبواب المعرفة وتعيد تشكيل فهمك لتاريخ هذا المكان المبارك، تم تصميمها لتمنحك تجربة فريدة لا تُنسى، في أقل من ساعتين، تعيش تجربة تجمع بين العمق والإثراء التاريخي للسيرة النبوية، فتتعرف على قصص لم تسمع بها من قبل كما وردت في الروايات الصحيحة، وتشاهد تاريخ بناء المسجد النبوي وأهم المعالم بروح جديدة تماماً.", en: "Explore the greatest landmarks of the Prophet’s Mosque in a spiritually enriching journey that illuminates the sacred history and significance of the place in just 90 minutes. This comprehensive, enriching tour allows you to view the historical landmarks of Al-Masjid An-Nabawi with fresh eyes and a deeper understanding. It opens doors to knowledge and reshapes your perception of this blessed site’s history, thoughtfully designed to offer a truly unforgettable experience in under two hours. You will engage with the depth and historical richness of the Prophetic Seerah, discovering authentic stories as narrated in reliable sources, and exploring the history of the construction of the Prophet’s Mosque and its most significant landmarks with a renewed perspective.", fr: "Découvrez les plus grands sites de la Mosquée du Prophète lors d'un voyage spirituel enrichissant de 90 minutes qui éclaire l'histoire sacrée et l'importance du lieu. Cette visite complète vous permet de voir les sites historiques de la Mosquée du Prophète avec un regard neuf et une compréhension plus profonde ; elle ouvre les portes du savoir et renouvelle votre perception de l'histoire de ce lieu béni, dans une expérience inoubliable de moins de deux heures. Vous plongerez dans la profondeur et la richesse historique de la Sîra prophétique, découvrirez des récits authentiques tels que rapportés par des sources fiables, et explorerez l'histoire de la construction de la Mosquée du Prophète et de ses principaux sites avec un regard renouvelé.", tr: "Mekânın kutsal tarihini ve önemini aydınlatan yalnızca 90 dakikalık manevi bir yolculukta Mescid-i Nebevî'nin en büyük mekânlarını keşfedin. Bu kapsamlı zenginleştirici tur, Mescid-i Nebevî'nin tarihî mekânlarını yeni bir gözle ve daha derin bir anlayışla görmenizi sağlar; bilgi kapılarını açar ve bu mübarek mekânın tarihine bakışınızı yenileyerek iki saatten kısa sürede unutulmaz bir deneyim sunar. Siyer-i Nebî'nin derinliği ve tarihî zenginliğiyle buluşacak, güvenilir kaynaklarda aktarıldığı şekliyle sahih hikâyeleri öğrenecek, Mescid-i Nebevî'nin ve en önemli mekânlarının inşa tarihini yenilenmiş bir bakışla keşfedeceksiniz.", ur: "صرف 90 منٹ کے ایک روحانی اور معلوماتی سفر میں مسجد نبوی کے عظیم ترین مقامات دیکھیں، جو اس جگہ کی مقدس تاریخ اور اہمیت کو روشن کرتا ہے۔ یہ جامع دورہ آپ کو مسجد نبوی کے تاریخی مقامات کو نئی نظر اور گہری سمجھ کے ساتھ دیکھنے کا موقع دیتا ہے، علم کے دروازے کھولتا ہے اور اس مبارک مقام کی تاریخ کے بارے میں آپ کے تصور کو نیا رخ دیتا ہے، دو گھنٹے سے کم وقت میں ایک ناقابلِ فراموش تجربہ۔ آپ سیرتِ نبوی کی گہرائی اور تاریخی وسعت سے روشناس ہوں گے، معتبر ذرائع میں بیان کردہ مستند واقعات جانیں گے، اور مسجد نبوی اور اس کے اہم ترین مقامات کی تعمیر کی تاریخ کو نئے زاویے سے دیکھیں گے۔", ms: "Terokai mercu tanda teragung Masjid Nabawi dalam perjalanan rohani yang memperkaya selama 90 minit sahaja, yang menerangi sejarah suci dan kepentingan tempat ini. Lawatan pengayaan menyeluruh ini membolehkan anda melihat mercu tanda sejarah Masjid Nabawi dengan pandangan baharu dan pemahaman lebih mendalam, membuka pintu ilmu dan membentuk semula persepsi anda tentang sejarah tempat yang diberkati ini dalam pengalaman yang tidak dapat dilupakan dalam masa kurang dua jam. Anda akan menghayati kedalaman dan kekayaan sejarah Sirah Nabawiyah, mengenali kisah sahih seperti yang diriwayatkan dalam sumber yang dipercayai, serta meneroka sejarah pembinaan Masjid Nabawi dan mercu tanda terpentingnya dengan perspektif baharu.", ru: "Откройте величайшие места Мечети Пророка за 90 минут духовного путешествия, раскрывающего священную историю и значение этого места. Эта насыщенная экскурсия позволит по-новому и глубже увидеть исторические места Мечети Пророка, откроет двери к знаниям и изменит ваше представление об истории благословенного места — незабываемый опыт меньше чем за два часа. Вы прикоснётесь к глубине и исторической насыщенности жизнеописания Пророка, узнаете достоверные истории из надёжных источников и по-новому увидите историю строительства Мечети Пророка и её главных мест." }),
			list: mzPick(__loc, { ar: [
						"معرفة ثرية في كل خطوة.",
						"تنظيم عالٍ وتجربة مريحة.",
						"رؤية جديدة لمعالم المسجد النبوي.",
						"تجربة تثري القلب والعقل، وتمنحك فهماً أعمق لمعاني الزيارة.",
						"تجربة تثري القلب والعقل، وتمنحك فهمًا أعمق لمعاني الحج والعمرة.",
						"هذه ليست مجرد جولة... إنها تجربة لاكتشاف أسرار المكان الذي تهفو إليه القلوب.",
				  ], en: [
						"Rich knowledge at every step.",
						"High-quality organization and a comfortable experience.",
						"A renewed vision of Al-Masjid An-Nabawi’s landmarks.",
						"An experience suitable for everyone, whether you are a pilgrim, Umrah performer, or visitor.",
						"A journey that enriches both heart and mind, offering deeper insight into the meaning of the visit.",
						"This is not just a tour... It is an experience to uncover the secrets of a place toward which hearts long.",
				  ], fr: [
						"Un savoir riche à chaque pas.",
						"Une organisation de qualité et une expérience confortable.",
						"Un regard renouvelé sur les sites de la Mosquée du Prophète.",
						"Une expérience adaptée à tous, que vous soyez pèlerin du Hajj, de l'Omra ou simple visiteur.",
						"Un voyage qui nourrit le cœur et l'esprit et approfondit le sens de la visite.",
						"Ce n'est pas qu'une visite… c'est une expérience pour découvrir les secrets d'un lieu vers lequel les cœurs aspirent.",
				  ], tr: [
						"Her adımda zengin bilgi.",
						"Yüksek kalitede organizasyon ve konforlu bir deneyim.",
						"Mescid-i Nebevî'nin mekânlarına yenilenmiş bir bakış.",
						"Hacı, umreci veya ziyaretçi olun, herkes için uygun bir deneyim.",
						"Kalbi ve zihni zenginleştiren, ziyaretin anlamını daha derinden kavratan bir yolculuk.",
						"Bu sadece bir tur değil... gönüllerin özlediği bir mekânın sırlarını keşfetme deneyimi.",
				  ], ur: [
						"ہر قدم پر بھرپور معلومات۔",
						"اعلیٰ معیار کا انتظام اور آرام دہ تجربہ۔",
						"مسجد نبوی کے مقامات پر ایک نیا زاویۂ نظر۔",
						"ہر ایک کے لیے موزوں تجربہ، چاہے آپ حاجی ہوں، معتمر ہوں یا زائر۔",
						"ایک ایسا سفر جو دل و دماغ دونوں کو منور کرتا ہے اور زیارت کے معنی کی گہری سمجھ دیتا ہے۔",
						"یہ صرف ایک دورہ نہیں... بلکہ اس جگہ کے راز جاننے کا تجربہ ہے جس کی طرف دل کھنچتے ہیں۔",
				  ], ms: [
						"Ilmu yang kaya di setiap langkah.",
						"Organisasi berkualiti tinggi dan pengalaman yang selesa.",
						"Pandangan baharu terhadap mercu tanda Masjid Nabawi.",
						"Pengalaman yang sesuai untuk semua, sama ada anda jemaah haji, umrah atau pengunjung.",
						"Perjalanan yang memperkaya hati dan minda, memberi pemahaman lebih mendalam tentang makna lawatan.",
						"Ini bukan sekadar lawatan... ia pengalaman menyingkap rahsia tempat yang dirindui hati.",
				  ], ru: [
						"Знания на каждом шагу.",
						"Качественная организация и комфорт.",
						"Новый взгляд на места Мечети Пророка.",
						"Подходит всем — паломникам хаджа и умры и просто гостям.",
						"Путешествие, обогащающее сердце и разум и раскрывающее смысл визита.",
						"Это не просто экскурсия… это возможность открыть тайны места, к которому стремятся сердца.",
				  ] }),
		},
		included: mzPick(__loc, { ar: [
					"مرشد سياحي معتمد مرافق طوال الجولة ",
					"سماعات لاسلكية للاستماع للمرشد والترجمة الفورية",
					"وصول حصري لعدد من المواقع داخل المسجد النبوي",
					"ضيافة سعودية (القهوة والتمر)",
			  ], en: [
					"A licensed professional tour guide accompanying you throughout the tour ",
					"Wireless headsets for clear listening and instant translation",
					"Exclusive access to selected locations inside Al-Masjid An-Nabawi",
					"Saudi hospitality (Arabic coffee and dates)",
			  ], fr: [
					"Un guide professionnel agréé vous accompagne tout au long de la visite ",
					"Des casques sans fil pour une écoute claire et une traduction instantanée",
					"Un accès exclusif à des lieux sélectionnés à l'intérieur de la Mosquée du Prophète",
					"L'hospitalité saoudienne (café arabe et dattes)",
			  ], tr: [
					"Tur boyunca size eşlik eden lisanslı profesyonel rehber ",
					"Net dinleme ve anında çeviri için kablosuz kulaklıklar",
					"Mescid-i Nebevî içinde seçili alanlara özel erişim",
					"Suudi misafirperverliği (Arap kahvesi ve hurma)",
			  ], ur: [
					"پورے دورے میں ساتھ رہنے والا لائسنس یافتہ پیشہ ور گائیڈ ",
					"واضح سننے اور فوری ترجمے کے لیے وائرلیس ہیڈسیٹس",
					"مسجد نبوی کے اندر منتخب مقامات تک خصوصی رسائی",
					"سعودی مہمان نوازی (عربی قہوہ اور کھجور)",
			  ], ms: [
					"Pemandu pelancong profesional berlesen menemani anda sepanjang lawatan ",
					"Set kepala tanpa wayar untuk pendengaran jelas dan terjemahan segera",
					"Akses eksklusif ke lokasi terpilih di dalam Masjid Nabawi",
					"Layanan mesra Saudi (kopi Arab dan kurma)",
			  ], ru: [
					"Лицензированный профессиональный гид на протяжении всей экскурсии ",
					"Беспроводные наушники для чёткого звука и мгновенного перевода",
					"Эксклюзивный доступ к избранным местам внутри Мечети Пророка",
					"Саудовское гостеприимство (арабский кофе и финики)",
			  ] }),
		notIncluded: mzPick(__loc, { ar: ["النقل بالمركبات", "المشتريات والهدايا الشخصية  ", "وجبات الطعام"], en: [
					"Transportation by vehicles",
					"Personal purchases or souvenirs",
					"Meals",
			  ], fr: [
					"Transport en véhicule",
					"Achats personnels ou souvenirs",
					"Repas",
			  ], tr: [
					"Araçla ulaşım",
					"Kişisel alışveriş veya hediyelik eşyalar",
					"Yemekler",
			  ], ur: [
					"گاڑیوں کے ذریعے آمد و رفت",
					"ذاتی خریداری یا تحائف",
					"کھانا",
			  ], ms: [
					"Pengangkutan dengan kenderaan",
					"Pembelian peribadi atau cenderamata",
					"Makanan",
			  ], ru: [
					"Транспорт",
					"Личные покупки или сувениры",
					"Питание",
			  ] }),
		timeline: [
			{
				time: mzPick(__loc, { ar: "8:30 م", en: "8:30 PM", fr: "20 h 30", tr: "20:30", ur: "رات 8:30", ms: "8:30 malam", ru: "20:30" }),
				title: mzPick(__loc, { ar: "التجمع والإنطلاق", en: "Gathering and Departure", fr: "Rassemblement et départ", tr: "Toplanma ve hareket", ur: "اجتماع اور روانگی", ms: "Berkumpul dan Bertolak", ru: "Сбор и начало" }),
				shortDesc: mzPick(__loc, { ar: "سيستقبلكم المرشد السياحي عند معرض عمارة المسجد النبوي.", en: "Your tour guide will welcome you at the Architecture of Al-Masjid An-Nabawi Exhibition.", fr: "Votre guide vous accueille à l'exposition sur l'architecture de la Mosquée du Prophète.", tr: "Rehberiniz sizi Mescid-i Nebevî Mimarisi Sergisi'nde karşılar.", ur: "آپ کا گائیڈ مسجد نبوی کے فنِ تعمیر کی نمائش پر آپ کا استقبال کرے گا۔", ms: "Pemandu anda akan menyambut anda di Pameran Seni Bina Masjid Nabawi.", ru: "Гид встретит вас у выставки архитектуры Мечети Пророка." }),
				fullDesc: mzPick(__loc, { ar: "سيتم التعارف وتوزيع السماعات اللاسلكية وشرح برنامج الجولة.", en: "Guests will be introduced to one another, wireless headsets will be distributed, and the tour program will be explained.", fr: "Les participants font connaissance, les casques sans fil sont distribués et le programme de la visite est présenté.", tr: "Misafirler birbirleriyle tanıştırılır, kablosuz kulaklıklar dağıtılır ve tur programı anlatılır.", ur: "شرکاء کا آپس میں تعارف کرایا جائے گا، وائرلیس ہیڈسیٹس دیے جائیں گے اور دورے کا پروگرام بتایا جائے گا۔", ms: "Para tetamu akan diperkenalkan, set kepala tanpa wayar diedarkan dan program lawatan diterangkan.", ru: "Гости знакомятся, получают беспроводные наушники, гид рассказывает программу." }),
			},
			{
				time: mzPick(__loc, { ar: "8:50 م", en: "8:50 PM", fr: "20 h 50", tr: "20:50", ur: "رات 8:50", ms: "8:50 malam", ru: "20:50" }),
				title: mzPick(__loc, { ar: "المحطة الأولى: معرض عمارة المسجد النبوي الشريف", en: "First Stop: Architecture of Al-Masjid An-Nabawi Exhibition", fr: "Première étape : l'exposition sur l'architecture de la Mosquée du Prophète", tr: "Birinci durak: Mescid-i Nebevî Mimarisi Sergisi", ur: "پہلا پڑاؤ: مسجد نبوی کے فنِ تعمیر کی نمائش", ms: "Hentian Pertama: Pameran Seni Bina Masjid Nabawi", ru: "Первая остановка: выставка архитектуры Мечети Пророка" }),
				shortDesc: mzPick(__loc, { ar: "معرض عمارة المسجد النبوي.", en: "The Architecture of the Prophet’s Mosque.", fr: "L'architecture de la Mosquée du Prophète.", tr: "Mescid-i Nebevî'nin mimarisi.", ur: "مسجد نبوی کا فنِ تعمیر۔", ms: "Seni bina Masjid Nabawi.", ru: "Архитектура Мечети Пророка." }),
				fullDesc: mzPick(__loc, { ar: "جولة نتعرف فيها على تاريخ عمارة المسجد النبوي الشريف في معرض عمارة المسجد النبوي، ثم نقف على مسجد الغمامة ومصليات النبي ﷺ.", en: "A guided visit through the exhibition to explore the architectural history of Al-Masjid An-Nabawi, followed by a stop at Masjid Al-Ghamamah and the prayer areas where the Prophet ﷺ prayed.", fr: "Une visite guidée de l'exposition pour découvrir l'histoire architecturale de la Mosquée du Prophète, suivie d'une halte à la mosquée al-Ghamama et aux lieux de prière où pria le Prophète ﷺ.", tr: "Mescid-i Nebevî'nin mimari tarihini keşfetmek için serginin rehberli gezisi; ardından Gamâme Mescidi'nde ve Peygamber ﷺ'in namaz kıldığı musallalarda bir mola.", ur: "نمائش کا گائیڈڈ دورہ تاکہ مسجد نبوی کی تعمیراتی تاریخ جانی جا سکے، پھر مسجدِ غمامہ اور ان مقامات پر رکنا جہاں نبی کریم ﷺ نے نماز ادا فرمائی۔", ms: "Lawatan berpandu ke pameran untuk meneroka sejarah seni bina Masjid Nabawi, diikuti persinggahan di Masjid al-Ghamamah dan tempat-tempat solat Nabi ﷺ.", ru: "Экскурсия по выставке об истории архитектуры Мечети Пророка, затем остановка у мечети аль-Гамама и мест, где молился Пророк ﷺ." }),
			},
			{
				time: mzPick(__loc, { ar: "9:10 م", en: "9:10 PM", fr: "21 h 10", tr: "21:10", ur: "رات 9:10", ms: "9:10 malam", ru: "21:10" }),
				title: mzPick(__loc, { ar: "المحطة الثانية: ساحات المسجد النبوي", en: "Second Stop: Courtyards of Al-Masjid An-Nabawi", fr: "Deuxième étape : les esplanades de la Mosquée du Prophète", tr: "İkinci durak: Mescid-i Nebevî avluları", ur: "دوسرا پڑاؤ: مسجد نبوی کے صحن", ms: "Hentian Kedua: Perkarangan Masjid Nabawi", ru: "Вторая остановка: дворы Мечети Пророка" }),
				shortDesc: mzPick(__loc, { ar: "أهم المعالم المعمارية في المسجد النبوي.", en: "Key architectural features of the Prophet’s Mosque.", fr: "Les principaux éléments architecturaux de la Mosquée du Prophète.", tr: "Mescid-i Nebevî'nin başlıca mimari özellikleri.", ur: "مسجد نبوی کی اہم تعمیراتی خصوصیات۔", ms: "Ciri-ciri seni bina utama Masjid Nabawi.", ru: "Главные архитектурные особенности Мечети Пророка." }),
				fullDesc: mzPick(__loc, { ar: "نقف في ساحات المسجد النبوي للتعرف على تاريخ عمارة ساحات ومظلات وقبب ومنارات المسجد النبوي الشريف.", en: "We stand in the courtyards of Al-Masjid An-Nabawi to learn about the history of their development, including the courtyards, canopies, domes, and minarets of the mosque.", fr: "Nous nous tenons sur les esplanades de la Mosquée du Prophète pour découvrir l'histoire de leur aménagement : esplanades, ombrelles, coupoles et minarets.", tr: "Mescid-i Nebevî'nin avlularında durarak avluların, şemsiyelerin, kubbelerin ve minarelerin gelişim tarihini öğreniyoruz.", ur: "ہم مسجد نبوی کے صحنوں میں کھڑے ہو کر ان کی ترقی کی تاریخ جانتے ہیں، جس میں صحن، چھتریاں، گنبد اور مینار شامل ہیں۔", ms: "Kami berdiri di perkarangan Masjid Nabawi untuk mengenali sejarah perkembangannya, termasuk perkarangan, payung, kubah dan menara masjid.", ru: "Во дворах Мечети Пророка узнаём историю их развития: дворы, зонты, купола и минареты." }),
			},
			{
				time: mzPick(__loc, { ar: "9:30 م", en: "9:30 PM", fr: "21 h 30", tr: "21:30", ur: "رات 9:30", ms: "9:30 malam", ru: "21:30" }),
				title: mzPick(__loc, { ar: "المحطة الثالثة: الحصوات", en: "Third Stop: Al-Hasawat", fr: "Troisième étape : les Hasawat", tr: "Üçüncü durak: Hasavât", ur: "تیسرا پڑاؤ: الحصوات", ms: "Hentian Ketiga: Al-Hasawat", ru: "Третья остановка: аль-Хасават" }),
				shortDesc: mzPick(__loc, { ar: "تاريخ العمارة الداخلية للمسجد النبوي الشريف.", en: "The history of the interior architecture of Al-Masjid An-Nabawi.", fr: "L'histoire de l'architecture intérieure de la Mosquée du Prophète.", tr: "Mescid-i Nebevî'nin iç mimarisinin tarihi.", ur: "مسجد نبوی کے اندرونی فنِ تعمیر کی تاریخ۔", ms: "Sejarah seni bina dalaman Masjid Nabawi.", ru: "История внутренней архитектуры Мечети Пророка." }),
				fullDesc: mzPick(__loc, { ar: "نجلس وإياكم في الحصوة ونتعرف على تاريخها وتاريخ أسطوانات المسجد النبوي الشريف والعديد من المعالم التاريخية داخل المسجد النبوي الشريف.", en: "We gather at Al-Haswah to learn about its history, the historical columns of the Prophet’s Mosque, and several significant interior landmarks within Al-Masjid An-Nabawi.", fr: "Nous nous rassemblons à la Haswa pour découvrir son histoire, les colonnes historiques de la Mosquée du Prophète et plusieurs sites intérieurs importants.", tr: "Hasve'de toplanarak tarihini, Mescid-i Nebevî'nin tarihî sütunlarını ve içerideki önemli mekânları öğreniyoruz.", ur: "ہم حصوہ پر جمع ہو کر اس کی تاریخ، مسجد نبوی کے تاریخی ستونوں اور مسجد کے اندر کئی اہم مقامات کے بارے میں جانتے ہیں۔", ms: "Kami berkumpul di al-Haswah untuk mengenali sejarahnya, tiang-tiang bersejarah Masjid Nabawi dan beberapa mercu tanda dalaman yang penting.", ru: "Собираемся у аль-Хасвы, чтобы узнать её историю, исторические колонны Мечети Пророка и важные места внутри мечети." }),
			},
			{
				time: mzPick(__loc, { ar: "9:50 م", en: "9:50 PM", fr: "21 h 50", tr: "21:50", ur: "رات 9:50", ms: "9:50 malam", ru: "21:50" }),
				title: mzPick(__loc, { ar: "المحطة الرابعة: باب السلام", en: "Fourth Stop: Bab As-Salam (Gate of Peace)", fr: "Quatrième étape : Bab al-Salam (porte de la Paix)", tr: "Dördüncü durak: Bâbüsselâm (Selam Kapısı)", ur: "چوتھا پڑاؤ: باب السلام", ms: "Hentian Keempat: Bab al-Salam (Pintu Salam)", ru: "Четвёртая остановка: Баб ас-Салам (Ворота мира)" }),
				shortDesc: mzPick(__loc, { ar: "السلام على النبي ﷺ ومعالم الواجهة الشريفة.", en: "Sending greetings upon the Prophet ﷺ and exploring the Noble Façade.", fr: "Saluer le Prophète ﷺ et découvrir la noble façade.", tr: "Peygamber ﷺ'e selam vermek ve Mukaddes Cepheyi keşfetmek.", ur: "نبی کریم ﷺ پر سلام پیش کرنا اور مواجہہ شریف دیکھنا۔", ms: "Memberi salam kepada Nabi ﷺ dan meneroka Muwajahah yang mulia.", ru: "Приветствие Пророка ﷺ и знакомство с благородным фасадом." }),
				fullDesc: mzPick(__loc, { ar: "ندخل وإياكم من باب السلام ونتعرف على خوخة أبي بكر الصديق رضي الله عنه ونقف لنشاهد تاريخ محاريب المسجد النبوي، ثم المرور بالروضة الشريفة ثم السلام على النبي ﷺ وصاحبيه، ثم الانتهاء بقصة بقيع الغرقد.", en: "We enter through Bab As-Salam, learn about the small doorway of Abu Bakr As-Siddiq (may Allah be pleased with him), observe the historical prayer niches of the mosque, pass through Ar-Rawdah Ash-Sharifah, and offer salutations to the Prophet ﷺ and his two Companions. The tour concludes with the story of Al-Baqiʿ Al-Gharqad.", fr: "Nous entrons par Bab al-Salam, découvrons la petite porte d'Abou Bakr al-Siddiq (qu'Allah l'agrée), observons les mihrabs historiques de la mosquée, traversons la noble Rawda et adressons nos salutations au Prophète ﷺ et à ses deux Compagnons. La visite se termine par l'histoire d'al-Baqi' al-Gharqad.", tr: "Bâbüsselâm'dan giriyor, Hz. Ebû Bekir es-Sıddîk'ın (r.a.) küçük kapısını (havhasını) öğreniyor, mescidin tarihî mihraplarını görüyor, Ravza-i Mutahhara'dan geçiyor ve Peygamber ﷺ ile iki arkadaşına selam veriyoruz. Tur, Bakî'u'l-Garkad'ın hikâyesiyle sona erer.", ur: "ہم باب السلام سے داخل ہوتے ہیں، حضرت ابوبکر صدیق رضی اللہ عنہ کی کھڑکی (خوخہ) کے بارے میں جانتے ہیں، مسجد کی تاریخی محرابیں دیکھتے ہیں، ریاض الجنہ سے گزرتے ہیں اور نبی کریم ﷺ اور آپ کے دونوں ساتھیوں پر سلام پیش کرتے ہیں۔ دورہ جنت البقیع کے قصے پر ختم ہوتا ہے۔", ms: "Kami masuk melalui Bab al-Salam, mengenali pintu kecil Abu Bakar al-Siddiq (radiallahu 'anhu), melihat mihrab-mihrab bersejarah masjid, melalui Raudhah yang mulia dan memberi salam kepada Nabi ﷺ serta dua sahabat baginda. Lawatan berakhir dengan kisah al-Baqi' al-Gharqad.", ru: "Входим через Баб ас-Салам, узнаём о малой двери Абу Бакра ас-Сиддика (да будет доволен им Аллах), видим исторические михрабы мечети, проходим через благородную Равду и приветствуем Пророка ﷺ и двух его сподвижников. Экскурсия завершается рассказом об аль-Баки' аль-Гаркад." }),
			},
			{
				time: mzPick(__loc, { ar: "10:10 م", en: "10:10 PM", fr: "22 h 10", tr: "22:10", ur: "رات 10:10", ms: "10:10 malam", ru: "22:10" }),
				title: mzPick(__loc, { ar: "الانتهاء من الجولة", en: "End of the Tour", fr: "Fin de la visite", tr: "Turun sonu", ur: "دورے کا اختتام", ms: "Tamat Lawatan", ru: "Завершение экскурсии" }),
				shortDesc: "",
				fullDesc: "",
			},
		],
		mapLocation: {
			lat: 24.467,
			lng: 39.611,
			label: mzPick(__loc, { ar: "المسجد الحرام", en: "Masjid al-Haram", fr: "La Grande Mosquée", tr: "Mescid-i Haram", ur: "مسجد الحرام", ms: "Masjidil Haram", ru: "Заповедная мечеть" }),
		},
		mapCenter: { lat: 24.467, lng: 39.611 },
		mapLink: "https://www.google.com/maps/search/?api=1&query=24.467,39.611",
	};
}
