import { pick as mzPick } from "@/i18n/locales";
import { getServerLocale } from "@/lib/localeServer";
import { map } from "zod";

export default function getFullMakkah(isAr) {
	const __loc = getServerLocale();
	return {
		id: 6,
		title: mzPick(__loc, { ar: "التجربة المتكاملة لاستكشاف مكة ", en: "The Complete Experience of Exploring Makkah", fr: "L'expérience complète de découverte de La Mecque", tr: "Mekke'yi Keşfetmenin Eksiksiz Deneyimi", ur: "مکہ مکرمہ کی مکمل سیر کا تجربہ", ms: "Pengalaman Lengkap Meneroka Makkah", ru: "Полная программа знакомства с Меккой" }),
		description: mzPick(__loc, { ar: "رحلة تاريخية تشمل زيارة جميع معالم مكة المكرمة التاريخية والإثرائية وجولة إثرائية داخل المسجد الحرام.", en: "A historical journey that covers all of Makkah’s historical and enrichment landmarks, in addition to a unique enrichment tour inside Al-Masjid Al-Haram.", fr: "Un voyage historique qui couvre tous les sites historiques et enrichissants de La Mecque, ainsi qu'une visite enrichissante unique à l'intérieur de la Grande Mosquée.", tr: "Mekke'nin tüm tarihî ve zenginleştirici mekânlarını kapsayan, ayrıca Mescid-i Haram içinde eşsiz bir zenginleştirici tur sunan tarihî bir yolculuk.", ur: "ایک تاریخی سفر جس میں مکہ مکرمہ کے تمام تاریخی اور معلوماتی مقامات کے ساتھ مسجد الحرام کے اندر ایک منفرد معلوماتی دورہ شامل ہے۔", ms: "Perjalanan sejarah yang merangkumi semua mercu tanda sejarah dan pengayaan di Makkah, di samping lawatan pengayaan unik di dalam Masjidil Haram.", ru: "Историческое путешествие по всем историческим и познавательным местам Мекки, а также уникальная экскурсия внутри Заповедной мечети." }),
		image: "/trip-detail/water-bottles.webp",
		capacity: 20,
		duration: mzPick(__loc, { ar: "90 دقيقة", en: "90 minutes", fr: "90 minutes", tr: "90 dakika", ur: "90 منٹ", ms: "90 minit", ru: "90 минут" }),
		rating: 4.9,
		reviewCount: 512,
		price: 399,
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
			desc: mzPick(__loc, { ar: "رحلة تجمع بين روح المكان وعمق التاريخ والحكاية في مهوى الأفئدة. ", en: "A journey that brings together the spirit of the place, the depth of history, and powerful storytelling, drawing believers from around the world.", fr: "Un voyage qui réunit l'esprit du lieu, la profondeur de l'histoire et la force des récits, et qui attire les croyants du monde entier.", tr: "Mekânın ruhunu, tarihin derinliğini ve güçlü anlatımı bir araya getiren, dünyanın dört bir yanından müminleri buluşturan bir yolculuk.", ur: "ایک ایسا سفر جو مقام کی روح، تاریخ کی گہرائی اور مؤثر کہانیوں کو یکجا کرتا ہے، اور دنیا بھر کے اہلِ ایمان کو اپنی طرف کھینچتا ہے۔", ms: "Perjalanan yang menghimpunkan jiwa tempat, kedalaman sejarah dan penceritaan yang berkesan, menarik orang beriman dari seluruh dunia.", ru: "Путешествие, объединяющее дух места, глубину истории и силу рассказа, — к нему стремятся верующие со всего мира." }),
			list: mzPick(__loc, { ar: [
						"نأخذكم في تجربة متكاملة على مدار يومين لزيارة جميع مسارات مكة المكرمة التاريخية والإثرائية، للتعرف على المعالم الدينية والتاريخية والثقافية، عبر مسارات مصممة بعناية فائقة (مسار المشاعر، مسار حراء، مسار طوى) تثري تجربتك وتغذي معرفتك.  ",
						"وجولة إثرائية فريدة داخل المسجد الحرام لاستكشاف أسرار المسجد الحرام كما لم تعرفها من قبل، نتعرف فيها على أقدس المعالم وأعظم القصص، وقصة بناء الكعبة المشرفة ونحن نقف أمام هيبتها وجلالها. ",
						"استمتع بالمميزات والخدمات الحصرية لتجعل رحلتك مزيج من الإيمان والمعرفة والراحة. ",
						"كل ذلك لتعيش تجربة إيمانية ومعرفية متكاملة مع مزار.",
						"رحلة واحدة تعيش فيها مكة بكل تفاصيلها. ",
					
				  ], en: [
						"We take you on a fully integrated two-day experience to explore all of Makkah’s historical and enrichment routes, discovering its religious, historical, and cultural landmarks through carefully designed itineraries (Masha’er Tour, Hira Tour, and Tuwa Tour) that enrich your experience and deepen your knowledge.",
						"This is complemented by a unique enrichment tour inside Al-Masjid Al-Haram, where you will uncover its secrets as you have never known them before. You will explore the most sacred landmarks and the greatest stories, including the story of the construction of the Sacred Kaaba, as you stand in awe of its majesty and reverence.",
						"Enjoy exclusive features and services designed to make your trip a harmonious blend of faith, knowledge, and comfort.",
						"All of this comes together to offer you a complete spiritual and educational experience with Mzar.",
						"One journey - through which you experience Makkah in all its depth and detail. ",
						
				  ], fr: [
						"Nous vous proposons une expérience complète sur deux jours pour découvrir tous les parcours historiques et enrichissants de La Mecque : ses sites religieux, historiques et culturels, à travers des itinéraires soigneusement conçus (circuit des Mashaer, circuit de Hira et circuit de Tuwa) qui enrichissent votre visite et approfondissent vos connaissances.",
						"Le tout est complété par une visite enrichissante unique à l'intérieur de la Grande Mosquée, où vous découvrirez ses secrets comme jamais auparavant. Vous explorerez ses sites les plus sacrés et ses plus grands récits, dont l'histoire de la construction de la Sainte Kaaba, saisi par sa majesté et sa solennité.",
						"Profitez de services et d'avantages exclusifs conçus pour faire de votre voyage un équilibre harmonieux entre foi, savoir et confort.",
						"Tout cela réuni pour vous offrir une expérience spirituelle et éducative complète avec Mzar.",
						"Un seul voyage, pour vivre La Mecque dans toute sa profondeur et dans tous ses détails. ",
						
				  ], tr: [
						"Mekke'nin tüm tarihî ve zenginleştirici rotalarını keşfetmeniz için iki günlük kapsamlı bir deneyim sunuyoruz: özenle hazırlanmış güzergâhlarla (Meşair turu, Hira turu ve Tuvâ turu) dinî, tarihî ve kültürel mekânlarını tanıyarak ziyaretinizi zenginleştirin ve bilginizi derinleştirin.",
						"Buna, Mescid-i Haram içinde daha önce hiç bilmediğiniz sırlarını keşfedeceğiniz eşsiz bir zenginleştirici tur eşlik eder. Kâbe-i Muazzama'nın inşa hikâyesi dahil en kutsal mekânları ve en büyük hikâyeleri, heybeti ve haşmeti karşısında hayranlıkla keşfedeceksiniz.",
						"Gezinizi iman, bilgi ve konforun uyumlu bir birleşimine dönüştürmek için tasarlanmış özel ayrıcalık ve hizmetlerden yararlanın.",
						"Tüm bunlar, Mzar ile size eksiksiz bir manevi ve eğitici deneyim sunmak için bir araya geliyor.",
						"Mekke'yi tüm derinliği ve ayrıntılarıyla yaşayacağınız tek bir yolculuk. ",
						
				  ], ur: [
						"ہم آپ کو دو دن کا ایک مکمل تجربہ پیش کرتے ہیں جس میں مکہ مکرمہ کے تمام تاریخی اور معلوماتی راستے شامل ہیں۔ احتیاط سے تیار کردہ پروگراموں (مشاعر کا دورہ، حرا کا دورہ اور طویٰ کا دورہ) کے ذریعے آپ اس کے دینی، تاریخی اور ثقافتی مقامات دیکھیں گے، جو آپ کے تجربے کو بھرپور اور معلومات کو گہرا بناتے ہیں۔",
						"اس کے ساتھ مسجد الحرام کے اندر ایک منفرد معلوماتی دورہ ہے، جہاں آپ اس کے وہ راز جانیں گے جو پہلے کبھی نہ جانے ہوں۔ آپ اس کے مقدس ترین مقامات اور عظیم ترین کہانیاں دیکھیں گے، جن میں خانہ کعبہ کی تعمیر کا قصہ بھی شامل ہے، اور اس کی عظمت و ہیبت سے متاثر ہوں گے۔",
						"ایسی خصوصی سہولیات اور خدمات سے فائدہ اٹھائیں جو آپ کے سفر کو ایمان، علم اور آرام کا حسین امتزاج بناتی ہیں۔",
						"یہ سب مل کر مزار کے ساتھ آپ کو ایک مکمل روحانی اور تعلیمی تجربہ فراہم کرتے ہیں۔",
						"ایک ہی سفر — جس میں آپ مکہ مکرمہ کو اس کی پوری گہرائی اور تفصیل کے ساتھ محسوس کریں گے۔ ",
						
				  ], ms: [
						"Kami membawa anda dalam pengalaman lengkap selama dua hari untuk meneroka semua laluan sejarah dan pengayaan di Makkah, mengenali tapak keagamaan, sejarah dan budayanya melalui jadual yang direka teliti (Lawatan Mashair, Lawatan Hira dan Lawatan Tuwa) yang memperkaya pengalaman dan menambah pengetahuan anda.",
						"Ini dilengkapi dengan lawatan pengayaan unik di dalam Masjidil Haram, di mana anda akan menyingkap rahsianya yang belum pernah anda ketahui. Anda akan meneroka mercu tanda paling suci dan kisah paling agung, termasuk kisah pembinaan Kaabah, sambil kagum dengan keagungan dan kehebatannya.",
						"Nikmati ciri dan perkhidmatan eksklusif yang direka untuk menjadikan perjalanan anda gabungan harmoni antara iman, ilmu dan keselesaan.",
						"Semua ini bergabung untuk menawarkan anda pengalaman kerohanian dan pendidikan yang lengkap bersama Mzar.",
						"Satu perjalanan — untuk menghayati Makkah dengan sepenuh kedalaman dan perinciannya. ",
						
				  ], ru: [
						"Мы приглашаем вас в двухдневную программу, охватывающую все исторические и познавательные маршруты Мекки: религиозные, исторические и культурные места по тщательно продуманным маршрутам (тур по Машаир, тур Хира и тур Тува), которые сделают поездку насыщенной и углубят ваши знания.",
						"Программу дополняет уникальная экскурсия внутри Заповедной мечети: вы откроете её тайны так, как никогда прежде, увидите самые священные места и узнаете величайшие истории, в том числе историю строительства Священной Каабы, ощутив её величие и благоговение.",
						"Эксклюзивные услуги и преимущества, чтобы ваша поездка гармонично сочетала веру, знания и комфорт.",
						"Всё это — для полноценного духовного и познавательного опыта с Mzar.",
						"Одно путешествие — чтобы прочувствовать Мекку во всей её глубине. ",
						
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
		
		mapLocation: { lat: 21.4225, lng: 39.8262, label: mzPick(__loc, { ar: "المسجد الحرام", en: "Masjid al-Haram", fr: "La Grande Mosquée", tr: "Mescid-i Haram", ur: "مسجد الحرام", ms: "Masjidil Haram", ru: "Заповедная мечеть" }) }, 
    mapCenter: { lat: 21.4225, lng: 39.8262 },
    mapLink:"https://www.google.com/maps/search/?api=1&query=21.4225,39.8262",
	};
}
