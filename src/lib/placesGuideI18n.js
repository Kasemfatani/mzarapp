// Landmarks guide: interface text in every language of the Mzar app.
// Category keys come from the backend (config/landmark_guide.php); labels live here so every language has them.

export const GUIDE_LOCALES = ["ar", "en", "ur", "tr", "ms", "fr", "ru"];

export const CATEGORY_LABELS = {
	mosque: { ar: "مساجد", en: "Mosques", ur: "مساجد", tr: "Camiler", ms: "Masjid", fr: "Mosquées", ru: "Мечети" },
	haram: { ar: "معالم المسجد الحرام", en: "Grand Mosque landmarks", ur: "مسجد الحرام کے مقامات", tr: "Mescid-i Haram'daki yerler", ms: "Tempat di Masjidil Haram", fr: "Lieux de la Grande Mosquée", ru: "Святыни Заповедной мечети" },
	holy_sites: { ar: "المشاعر المقدسة", en: "Holy sites", ur: "مشاعر مقدسہ", tr: "Kutsal mekânlar", ms: "Tempat suci haji", fr: "Lieux saints", ru: "Священные места" },
	sira: { ar: "معالم السيرة النبوية", en: "Prophetic biography sites", ur: "سیرت نبوی کے مقامات", tr: "Siyer mekânları", ms: "Tempat sirah Nabi", fr: "Lieux de la biographie du Prophète", ru: "Места жизнеописания Пророка" },
	mountain: { ar: "جبال", en: "Mountains", ur: "پہاڑ", tr: "Dağlar", ms: "Gunung", fr: "Montagnes", ru: "Горы" },
	well: { ar: "آبار وعيون", en: "Wells and springs", ur: "کنویں اور چشمے", tr: "Kuyular ve pınarlar", ms: "Telaga dan mata air", fr: "Puits et sources", ru: "Колодцы и источники" },
	museum: { ar: "متاحف ومعارض", en: "Museums and exhibitions", ur: "عجائب گھر اور نمائشیں", tr: "Müzeler ve sergiler", ms: "Muzium dan pameran", fr: "Musées et expositions", ru: "Музеи и выставки" },
	palace: { ar: "قصور ومبانٍ تاريخية", en: "Palaces and historic buildings", ur: "محلات اور تاریخی عمارتیں", tr: "Saraylar ve tarihi yapılar", ms: "Istana dan bangunan bersejarah", fr: "Palais et bâtiments historiques", ru: "Дворцы и исторические здания" },
	cemetery: { ar: "مقابر تاريخية", en: "Historic cemeteries", ur: "تاریخی قبرستان", tr: "Tarihi mezarlıklar", ms: "Perkuburan bersejarah", fr: "Cimetières historiques", ru: "Исторические кладбища" },
	district: { ar: "أحياء ومسارات تاريخية", en: "Historic districts and trails", ur: "تاریخی محلے اور راستے", tr: "Tarihi semtler ve yollar", ms: "Kawasan dan laluan bersejarah", fr: "Quartiers et parcours historiques", ru: "Исторические кварталы и маршруты" },
	nature: { ar: "وجهات طبيعية", en: "Natural sites", ur: "قدرتی مقامات", tr: "Doğal alanlar", ms: "Tempat semula jadi", fr: "Sites naturels", ru: "Природные места" },
	hospitality: { ar: "ضيافة وتراث", en: "Heritage hospitality", ur: "روایتی مہمان نوازی", tr: "Geleneksel ağırlama", ms: "Hospitaliti warisan", fr: "Hospitalité traditionnelle", ru: "Традиционное гостеприимство" },
	historic_site: { ar: "مواقع تاريخية", en: "Historic sites", ur: "تاریخی مقامات", tr: "Tarihi yerler", ms: "Tapak bersejarah", fr: "Sites historiques", ru: "Исторические места" },
};

export const CITY_INFO = {
	1: {
		name: { ar: "مكة المكرمة", en: "Makkah", ur: "مکہ مکرمہ", tr: "Mekke", ms: "Makkah", fr: "La Mecque", ru: "Мекка" },
		desc: { ar: "مهد الرسالة ومنبع التاريخ الإسلامي.", en: "Cradle of the Message and wellspring of Islamic history.", ur: "رسالت کا گہوارہ اور اسلامی تاریخ کا سرچشمہ۔", tr: "Risaletin beşiği, İslam tarihinin kaynağı.", ms: "Tempat lahir risalah dan sumber sejarah Islam.", fr: "Berceau du Message et source de l'histoire de l'islam.", ru: "Колыбель Послания и исток исламской истории." },
	},
	2: {
		name: { ar: "المدينة المنورة", en: "Madinah", ur: "مدینہ منورہ", tr: "Medine", ms: "Madinah", fr: "Médine", ru: "Медина" },
		desc: { ar: "مدينة الرسول ﷺ ودار الهجرة.", en: "City of the Prophet ﷺ and home of the Hijrah.", ur: "رسول اللہ ﷺ کا شہر اور دارِ ہجرت۔", tr: "Peygamber ﷺ şehri ve hicret yurdu.", ms: "Kota Rasulullah ﷺ dan negeri hijrah.", fr: "Ville du Prophète ﷺ et terre de l'Hégire.", ru: "Город Пророка ﷺ и обитель хиджры." },
	},
	4: {
		name: { ar: "جدة", en: "Jeddah", ur: "جدہ", tr: "Cidde", ms: "Jeddah", fr: "Djeddah", ru: "Джидда" },
		desc: { ar: "بوابة الحرمين وذاكرة البحر الأحمر.", en: "Gateway to the Two Holy Mosques and memory of the Red Sea.", ur: "حرمین کا دروازہ اور بحیرہ احمر کی یادگار۔", tr: "İki Harem'in kapısı, Kızıldeniz'in hafızası.", ms: "Pintu masuk Dua Tanah Haram dan memori Laut Merah.", fr: "Porte des deux Lieux saints et mémoire de la mer Rouge.", ru: "Врата двух Святынь и память Красного моря." },
	},
	5: {
		name: { ar: "الطائف", en: "Taif", ur: "طائف", tr: "Taif", ms: "Taif", fr: "Taëf", ru: "Таиф" },
		desc: { ar: "مدينة التاريخ والطبيعة والثقافة.", en: "A city of history, nature and culture.", ur: "تاریخ، فطرت اور ثقافت کا شہر۔", tr: "Tarih, doğa ve kültür şehri.", ms: "Kota sejarah, alam dan budaya.", fr: "Ville d'histoire, de nature et de culture.", ru: "Город истории, природы и культуры." },
	},
};

const G = {
	guideTitle: { ar: "دليل المعالم التاريخية والإثرائية", en: "Heritage & Landmarks Guide", ur: "تاریخی و معلوماتی مقامات کی رہنمائی", tr: "Tarihi Mekânlar Rehberi", ms: "Panduan Warisan & Tempat Bersejarah", fr: "Guide du patrimoine et des lieux historiques", ru: "Путеводитель по историческим местам" },
	guideShort: { ar: "دليل المعالم", en: "Landmarks Guide", ur: "مقامات کی رہنمائی", tr: "Mekânlar Rehberi", ms: "Panduan Tempat", fr: "Guide des lieux", ru: "Путеводитель" },
	tagline: { ar: "لكل مكان حكاية", en: "Every place has a story", ur: "ہر مقام کی ایک کہانی ہے", tr: "Her mekânın bir hikâyesi var", ms: "Setiap tempat ada kisahnya", fr: "Chaque lieu a son histoire", ru: "У каждого места своя история" },
	heroText: {
		ar: "اكتشف تاريخ الأماكن، وتعرّف على قصصها ومعالمها، وانطلق في رحلة معرفية عبر مكة المكرمة والمدينة المنورة وجدة والطائف.",
		en: "Discover the history, stories and cultural heritage of Makkah, Madinah, Jeddah and Taif through Mzar.",
		ur: "مکہ مکرمہ، مدینہ منورہ، جدہ اور طائف کے مقامات کی تاریخ اور ان کی کہانیاں مزار کے ساتھ دریافت کریں۔",
		tr: "Mekke, Medine, Cidde ve Taif'in tarihini, hikâyelerini ve kültürel mirasını Mzar ile keşfedin.",
		ms: "Terokai sejarah, kisah dan warisan budaya Makkah, Madinah, Jeddah dan Taif bersama Mzar.",
		fr: "Découvrez l'histoire, les récits et le patrimoine de La Mecque, Médine, Djeddah et Taëf avec Mzar.",
		ru: "Откройте историю, рассказы и наследие Мекки, Медины, Джидды и Таифа вместе с Mzar.",
	},
	searchPh: { ar: "ابحث عن معلم أو مسجد أو موقع تاريخي…", en: "Search for a landmark, mosque or historic site…", ur: "کسی مقام، مسجد یا تاریخی جگہ کو تلاش کریں…", tr: "Bir mekân, cami veya tarihi yer arayın…", ms: "Cari tempat, masjid atau tapak bersejarah…", fr: "Rechercher un lieu, une mosquée ou un site historique…", ru: "Найдите место, мечеть или исторический объект…" },
	search: { ar: "بحث", en: "Search", ur: "تلاش", tr: "Ara", ms: "Cari", fr: "Rechercher", ru: "Найти" },
	statPlaces: { ar: "معلمًا موثقًا", en: "documented landmarks", ur: "دستاویزی مقامات", tr: "belgelenmiş mekân", ms: "tempat didokumenkan", fr: "lieux documentés", ru: "описанных мест" },
	statCities: { ar: "مدن", en: "cities", ur: "شہر", tr: "şehir", ms: "bandar", fr: "villes", ru: "города" },
	statCats: { ar: "تصنيفات", en: "categories", ur: "زمرے", tr: "kategori", ms: "kategori", fr: "catégories", ru: "категорий" },
	statAudio: { ar: "بإرشاد صوتي في التطبيق", en: "with an audio guide in the app", ur: "ایپ میں آڈیو گائیڈ کے ساتھ", tr: "uygulamada sesli rehberli", ms: "dengan panduan audio dalam aplikasi", fr: "avec guide audio dans l'application", ru: "с аудиогидом в приложении" },
	byCity: { ar: "استكشف حسب المدينة", en: "Explore by city", ur: "شہر کے لحاظ سے دیکھیں", tr: "Şehre göre keşfedin", ms: "Terokai mengikut bandar", fr: "Explorer par ville", ru: "По городам" },
	landmarksN: { ar: "عدد المعالم: {n}", en: "Landmarks: {n}", ur: "مقامات: {n}", tr: "Mekân: {n}", ms: "Tempat: {n}", fr: "Lieux : {n}", ru: "Мест: {n}" },
	exploreCity: { ar: "استكشف معالم المدينة", en: "Explore the city's landmarks", ur: "شہر کے مقامات دیکھیں", tr: "Şehrin mekânlarını keşfedin", ms: "Terokai tempat di bandar ini", fr: "Explorer les lieux de la ville", ru: "Смотреть места города" },
	mustSee: { ar: "معالم لا تفوّت زيارتها", en: "Must-explore landmarks", ur: "مقامات جو ضرور دیکھیں", tr: "Mutlaka görülmesi gerekenler", ms: "Tempat wajib dikunjungi", fr: "Lieux à ne pas manquer", ru: "Места, которые стоит увидеть" },
	exploreAll: { ar: "استكشف جميع المعالم", en: "Explore all landmarks", ur: "تمام مقامات دیکھیں", tr: "Tüm mekânları keşfedin", ms: "Terokai semua tempat", fr: "Explorer tous les lieux", ru: "Все места" },
	allCities: { ar: "جميع المدن", en: "All cities", ur: "تمام شہر", tr: "Tüm şehirler", ms: "Semua bandar", fr: "Toutes les villes", ru: "Все города" },
	allCats: { ar: "جميع التصنيفات", en: "All categories", ur: "تمام زمرے", tr: "Tüm kategoriler", ms: "Semua kategori", fr: "Toutes les catégories", ru: "Все категории" },
	city: { ar: "المدينة", en: "City", ur: "شہر", tr: "Şehir", ms: "Bandar", fr: "Ville", ru: "Город" },
	category: { ar: "التصنيف", en: "Category", ur: "زمرہ", tr: "Kategori", ms: "Kategori", fr: "Catégorie", ru: "Категория" },
	inExp: { ar: "ضمن تجارب مزار", en: "On Mzar experiences", ur: "مزار کے تجربات میں شامل", tr: "Mzar deneyimlerinde", ms: "Dalam pengalaman Mzar", fr: "Inclus dans les expériences Mzar", ru: "В экскурсиях Mzar" },
	withAudio: { ar: "بإرشاد صوتي", en: "With audio guide", ur: "آڈیو گائیڈ کے ساتھ", tr: "Sesli rehberli", ms: "Dengan panduan audio", fr: "Avec guide audio", ru: "С аудиогидом" },
	sort: { ar: "الترتيب", en: "Sort", ur: "ترتیب", tr: "Sırala", ms: "Susun", fr: "Trier", ru: "Сортировка" },
	sortRoute: { ar: "حسب مسارات مزار", en: "Along Mzar routes", ur: "مزار کے راستوں کے مطابق", tr: "Mzar rotalarına göre", ms: "Mengikut laluan Mzar", fr: "Selon les parcours Mzar", ru: "По маршрутам Mzar" },
	sortAlpha: { ar: "الاسم أبجديًا", en: "Name A–Z", ur: "نام کے لحاظ سے", tr: "Ada göre A–Z", ms: "Nama A–Z", fr: "Nom A–Z", ru: "По названию" },
	results: { ar: "النتائج: {n}", en: "Results: {n}", ur: "نتائج: {n}", tr: "Sonuç: {n}", ms: "Hasil: {n}", fr: "Résultats : {n}", ru: "Найдено: {n}" },
	clear: { ar: "مسح الفلاتر", en: "Clear filters", ur: "فلٹر صاف کریں", tr: "Filtreleri temizle", ms: "Kosongkan penapis", fr: "Effacer les filtres", ru: "Сбросить фильтры" },
	noResults: { ar: "لم نجد معلمًا يطابق بحثك.", en: "No landmark matches your search.", ur: "آپ کی تلاش سے کوئی مقام نہیں ملا۔", tr: "Aramanızla eşleşen mekân bulunamadı.", ms: "Tiada tempat sepadan dengan carian anda.", fr: "Aucun lieu ne correspond à votre recherche.", ru: "Ничего не найдено." },
	noResultsHint: { ar: "جرّب كلمة أقصر أو امسح الفلاتر.", en: "Try a shorter word or clear the filters.", ur: "مختصر لفظ آزمائیں یا فلٹر صاف کریں۔", tr: "Daha kısa bir kelime deneyin veya filtreleri temizleyin.", ms: "Cuba perkataan lebih pendek atau kosongkan penapis.", fr: "Essayez un mot plus court ou effacez les filtres.", ru: "Попробуйте более короткое слово или сбросьте фильтры." },
	loadMore: { ar: "عرض المزيد من المعالم", en: "Load more landmarks", ur: "مزید مقامات دیکھیں", tr: "Daha fazla mekân", ms: "Lihat lebih banyak tempat", fr: "Voir plus de lieux", ru: "Показать ещё" },
	discover: { ar: "اكتشف قصة المعلم", en: "Discover its story", ur: "اس کی کہانی جانیں", tr: "Hikâyesini keşfedin", ms: "Terokai kisahnya", fr: "Découvrir son histoire", ru: "Узнать историю" },
	audioApp: { ar: "إرشاد صوتي في التطبيق", en: "Audio guide in the app", ur: "ایپ میں آڈیو گائیڈ", tr: "Uygulamada sesli rehber", ms: "Panduan audio dalam aplikasi", fr: "Guide audio dans l'appli", ru: "Аудиогид в приложении" },
	expTitle: { ar: "لا تكتفِ بقراءة القصة، عش التجربة مع مزار", en: "Discover the story. Experience it with Mzar.", ur: "صرف کہانی نہ پڑھیں، مزار کے ساتھ تجربہ کریں", tr: "Hikâyeyi okuyun, Mzar ile yaşayın", ms: "Jangan sekadar membaca, alaminya bersama Mzar", fr: "Ne vous contentez pas de lire : vivez-le avec Mzar", ru: "Не просто читайте — побывайте с Mzar" },
	expIntro: {
		ar: "انطلق في جولات إثرائية تجمع بين تاريخ المكان وعمق المعرفة والتقنيات الحديثة، واكتشف المعالم ضمن تجارب مزار.",
		en: "Join enriching tours that combine the history of each place, deep knowledge and modern technology.",
		ur: "ایسی معلوماتی سیروں میں شامل ہوں جو تاریخ، علم اور جدید ٹیکنالوجی کو یکجا کرتی ہیں۔",
		tr: "Tarihi, derin bilgiyi ve modern teknolojiyi bir araya getiren turlara katılın.",
		ms: "Sertai lawatan yang menggabungkan sejarah, ilmu dan teknologi moden.",
		fr: "Participez à des visites qui allient histoire, savoir et technologies modernes.",
		ru: "Экскурсии, где история места сочетается с глубокими знаниями и современными технологиями.",
	},
	expView: { ar: "تفاصيل التجربة", en: "View experience", ur: "تفصیل دیکھیں", tr: "Deneyimi görün", ms: "Lihat pengalaman", fr: "Voir l'expérience", ru: "Подробнее" },
	expAll: { ar: "جميع تجارب مزار", en: "All Mzar experiences", ur: "مزار کے تمام تجربات", tr: "Tüm Mzar deneyimleri", ms: "Semua pengalaman Mzar", fr: "Toutes les expériences Mzar", ru: "Все экскурсии Mzar" },
	stopsN: { ar: "يشمل من الدليل: {n}", en: "Guide landmarks included: {n}", ur: "رہنمائی کے مقامات: {n}", tr: "Rehberdeki mekân: {n}", ms: "Tempat dalam panduan: {n}", fr: "Lieux du guide inclus : {n}", ru: "Мест из путеводителя: {n}" },
	alsoIn: { ar: "هذا الدليل متاح أيضًا بلغات:", en: "This guide is also available in:", ur: "یہ رہنمائی ان زبانوں میں بھی ہے:", tr: "Bu rehber şu dillerde de var:", ms: "Panduan ini juga tersedia dalam:", fr: "Ce guide existe aussi en :", ru: "Путеводитель также доступен на:" },
	listenTitle: { ar: "استمع إلى قصة هذا المعلم في تطبيق مزار", en: "Listen to this landmark's story in the Mzar app", ur: "اس مقام کی کہانی مزار ایپ میں سنیں", tr: "Bu mekânın hikâyesini Mzar uygulamasında dinleyin", ms: "Dengar kisah tempat ini dalam aplikasi Mzar", fr: "Écoutez l'histoire de ce lieu dans l'appli Mzar", ru: "Послушайте историю этого места в приложении Mzar" },
	listenText: {
		ar: "الإرشاد الصوتي متاح داخل التطبيق بثماني لغات، ويبدأ تلقائيًا عند وصولك إلى الموقع.",
		en: "The audio guide is available in the app in eight languages and starts automatically when you arrive.",
		ur: "آڈیو گائیڈ ایپ میں آٹھ زبانوں میں دستیاب ہے اور پہنچتے ہی خود بخود شروع ہوتا ہے۔",
		tr: "Sesli rehber uygulamada sekiz dilde mevcuttur ve vardığınızda kendiliğinden başlar.",
		ms: "Panduan audio tersedia dalam aplikasi dalam lapan bahasa dan bermula sendiri apabila anda tiba.",
		fr: "Le guide audio est disponible dans l'appli en huit langues et démarre à votre arrivée.",
		ru: "Аудиогид доступен в приложении на восьми языках и включается сам по прибытии.",
	},
	// FAQ
	q1: { ar: "ما هو دليل مزار للمعالم التاريخية والإثرائية؟", en: "What is the Mzar Heritage & Landmarks Guide?", ur: "مزار کی مقامات کی رہنمائی کیا ہے؟", tr: "Mzar Tarihi Mekânlar Rehberi nedir?", ms: "Apakah Panduan Warisan Mzar?", fr: "Qu'est-ce que le guide du patrimoine Mzar ?", ru: "Что такое путеводитель Mzar?" },
	a1: {
		ar: "دليل رقمي من مزار يعرّف بالمعالم التاريخية والإثرائية في {cities}، ويضم حاليًا {n} من المعالم، لكل منها صفحة تروي قصتها ومعلومات زيارتها والتجارب التي تشملها.",
		en: "A digital guide by Mzar to the historic and cultural landmarks of {cities}. It currently covers {n} landmarks, each with a page telling its story, visiting information and the experiences that include it.",
		ur: "مزار کی ڈیجیٹل رہنمائی جو {cities} کے تاریخی مقامات کا تعارف کراتی ہے۔ اس میں اس وقت {n} مقامات ہیں، ہر ایک کا الگ صفحہ ہے۔",
		tr: "Mzar'ın {cities} şehirlerindeki tarihi mekânları tanıtan dijital rehberi. Şu anda {n} mekân içerir; her birinin hikâyesini anlatan bir sayfası vardır.",
		ms: "Panduan digital Mzar tentang tempat bersejarah di {cities}. Kini merangkumi {n} tempat, setiap satu dengan halaman kisah dan maklumat lawatan.",
		fr: "Un guide numérique de Mzar consacré aux lieux historiques de {cities}. Il couvre actuellement {n} lieux, chacun avec une page qui raconte son histoire.",
		ru: "Цифровой путеводитель Mzar по историческим местам: {cities}. Сейчас в нём {n} мест, у каждого своя страница с историей.",
	},
	q2: { ar: "ما أبرز المعالم التاريخية في مكة المكرمة؟", en: "What are the main historic landmarks in Makkah?", ur: "مکہ مکرمہ کے اہم تاریخی مقامات کون سے ہیں؟", tr: "Mekke'nin başlıca tarihi mekânları nelerdir?", ms: "Apakah tempat bersejarah utama di Makkah?", fr: "Quels sont les principaux lieux historiques de La Mecque ?", ru: "Какие главные исторические места Мекки?" },
	q3: { ar: "ما أبرز معالم السيرة النبوية في المدينة المنورة؟", en: "Which Prophetic biography sites can I visit in Madinah?", ur: "مدینہ منورہ میں سیرت نبوی کے اہم مقامات کون سے ہیں؟", tr: "Medine'de hangi siyer mekânları ziyaret edilebilir?", ms: "Apakah tempat sirah Nabi di Madinah?", fr: "Quels lieux de la biographie du Prophète visiter à Médine ?", ru: "Какие места жизнеописания Пророка есть в Медине?" },
	aList: { ar: "من أبرزها في دليل مزار: {list}.", en: "Highlights in the Mzar guide include {list}.", ur: "مزار کی رہنمائی میں نمایاں مقامات: {list}۔", tr: "Mzar rehberindeki öne çıkanlar: {list}.", ms: "Antara yang utama dalam panduan Mzar: {list}.", fr: "Parmi les lieux du guide Mzar : {list}.", ru: "Среди мест путеводителя Mzar: {list}." },
	q4: { ar: "هل يمكن الاستماع إلى إرشاد صوتي عن المعالم؟", en: "Is there an audio guide for the landmarks?", ur: "کیا مقامات کے لیے آڈیو گائیڈ موجود ہے؟", tr: "Mekânlar için sesli rehber var mı?", ms: "Adakah terdapat panduan audio untuk tempat-tempat ini?", fr: "Existe-t-il un guide audio pour ces lieux ?", ru: "Есть ли аудиогид по этим местам?" },
	a4: {
		ar: "نعم، عبر تطبيق مزار: تتوفر قصص صوتية لـ{n} من المعالم بثماني لغات، ويبدأ الإرشاد تلقائيًا عند وصولك إلى الموقع.",
		en: "Yes, in the Mzar app: audio stories are available for {n} landmarks in eight languages, and the guide starts automatically when you arrive.",
		ur: "جی ہاں، مزار ایپ میں {n} مقامات کی آڈیو کہانیاں آٹھ زبانوں میں دستیاب ہیں۔",
		tr: "Evet, Mzar uygulamasında {n} mekân için sekiz dilde sesli hikâyeler bulunur.",
		ms: "Ya, dalam aplikasi Mzar: kisah audio tersedia untuk {n} tempat dalam lapan bahasa.",
		fr: "Oui, dans l'appli Mzar : des récits audio existent pour {n} lieux, en huit langues.",
		ru: "Да, в приложении Mzar: аудиорассказы о {n} местах на восьми языках.",
	},
	q5: { ar: "هل توفر مزار جولات لزيارة هذه المعالم؟", en: "Does Mzar offer tours to these landmarks?", ur: "کیا مزار ان مقامات کی سیر کراتا ہے؟", tr: "Mzar bu mekânlara turlar düzenliyor mu?", ms: "Adakah Mzar menawarkan lawatan ke tempat ini?", fr: "Mzar propose-t-il des visites de ces lieux ?", ru: "Есть ли у Mzar экскурсии по этим местам?" },
	a5: {
		ar: "نعم، تشمل تجارب مزار {n} من معالم الدليل، ومنها: {list}. ويمكن الحجز من صفحة كل تجربة.",
		en: "Yes. Mzar experiences include {n} of the guide's landmarks, for example {list}. You can book from each experience page.",
		ur: "جی ہاں، مزار کے تجربات میں رہنمائی کے {n} مقامات شامل ہیں، مثلاً {list}۔",
		tr: "Evet. Mzar deneyimleri rehberdeki {n} mekânı kapsar; örneğin {list}.",
		ms: "Ya. Pengalaman Mzar merangkumi {n} tempat dalam panduan, contohnya {list}.",
		fr: "Oui. Les expériences Mzar incluent {n} lieux du guide, par exemple {list}.",
		ru: "Да. Экскурсии Mzar включают {n} мест путеводителя, например {list}.",
	},
	q6: { ar: "بأي لغات يتوفر دليل المعالم؟", en: "In which languages is the guide available?", ur: "یہ رہنمائی کن زبانوں میں دستیاب ہے؟", tr: "Rehber hangi dillerde mevcut?", ms: "Dalam bahasa apakah panduan ini tersedia?", fr: "Dans quelles langues le guide est-il disponible ?", ru: "На каких языках доступен путеводитель?" },
	a6: { ar: "يتوفر الدليل بلغات: {list}.", en: "The guide is available in {list}.", ur: "رہنمائی ان زبانوں میں ہے: {list}۔", tr: "Rehber şu dillerde mevcut: {list}.", ms: "Panduan tersedia dalam {list}.", fr: "Le guide existe en {list}.", ru: "Путеводитель доступен на языках: {list}." },
};

export function g(key, lang, vars) {
	let out = G[key]?.[lang] || G[key]?.en || "";
	if (vars) for (const [k, v] of Object.entries(vars)) out = out.replaceAll(`{${k}}`, String(v));
	return out;
}

export function categoryLabel(key, lang) {
	return CATEGORY_LABELS[key]?.[lang] || CATEGORY_LABELS[key]?.en || key;
}

export function cityName(id, lang) {
	return CITY_INFO[id]?.name?.[lang] || CITY_INFO[id]?.name?.en || "";
}

export function listJoin(items, lang) {
	const sep = lang === "ar" || lang === "ur" ? "، " : ", ";
	return items.filter(Boolean).join(sep);
}
