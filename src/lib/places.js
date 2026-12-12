// Place (landmark) pages: /{lang}/places and /{lang}/places/{slug}.
// Content comes from the Mzar app's landmark content (backend /landing/places/*), which exists in
// more languages than the rest of the site, so place pages are also served in these extra languages.

// Every language of the Mzar app (backend config app.locales).
export const PLACE_LOCALES = ["ar", "en", "ur", "tr", "ms", "fr", "ru"];
export const EXTRA_PLACE_LOCALES = ["ur", "tr", "ms", "fr", "ru"];
export const RTL_LOCALES = ["ar", "ur"];

export const LOCALE_NAMES = {
	ar: "العربية",
	en: "English",
	ur: "اردو",
	tr: "Türkçe",
	ms: "Bahasa Melayu",
	fr: "Français",
	ru: "Русский",
};

export const CITY_NAMES = {
	1: { ar: "مكة المكرمة", en: "Makkah", ur: "مکہ مکرمہ", tr: "Mekke", ms: "Makkah", fr: "La Mecque", ru: "Мекка" },
	2: { ar: "المدينة المنورة", en: "Madinah", ur: "مدینہ منورہ", tr: "Medine", ms: "Madinah", fr: "Médine", ru: "Медина" },
	// IDs from the backend cities table (country_cities): 4 = Jeddah, 5 = Taif.
	4: { ar: "جدة", en: "Jeddah", ur: "جدہ", tr: "Cidde", ms: "Jeddah", fr: "Djeddah", ru: "Джидда" },
	5: { ar: "الطائف", en: "Taif", ur: "طائف", tr: "Taif", ms: "Taif", fr: "Taëf", ru: "Таиф" },
};

const T = {
	routesTitle: { ar: "زُر هذا المعلم مع مزار", en: "Visit this landmark with Mzar", ur: "یہ مقام مزار کے ساتھ دیکھیں", tr: "Bu yeri Mzar ile ziyaret edin", ms: "Lawati tempat ini bersama Mzar", fr: "Visitez ce lieu avec Mzar", ru: "Посетите это место с Mzar" },
	routesIntro: {
		ar: "هذا المعلم محطة في المسارات التالية. اختر المسار الذي يناسبك، واحجز مقعدك أو جولتك الخاصة.",
		en: "This landmark is a stop on the routes below. Choose the one that suits you and book your seat or private tour.",
		ur: "یہ مقام درج ذیل راستوں کا حصہ ہے۔ اپنے لیے موزوں راستہ منتخب کریں اور بکنگ کریں۔",
		tr: "Bu yer aşağıdaki rotaların bir durağıdır. Size uygun olanı seçip rezervasyon yapın.",
		ms: "Tempat ini ialah hentian dalam laluan di bawah. Pilih yang sesuai dan buat tempahan.",
		fr: "Ce lieu est une étape des parcours ci-dessous. Choisissez celui qui vous convient et réservez.",
		ru: "Это место входит в маршруты ниже. Выберите подходящий и забронируйте.",
	},
	routesNone: {
		ar: "تصفح تجارب مزار في مكة المكرمة والمدينة المنورة واختر المسار الذي يناسبك.",
		en: "Browse Mzar experiences in Makkah and Madinah and choose the route that suits you.",
		ur: "مکہ مکرمہ اور مدینہ منورہ میں مزار کے تجربات دیکھیں اور اپنا راستہ منتخب کریں۔",
		tr: "Mekke ve Medine'deki Mzar deneyimlerine göz atın ve rotanızı seçin.",
		ms: "Terokai pengalaman Mzar di Makkah dan Madinah dan pilih laluan anda.",
		fr: "Découvrez les expériences Mzar à La Mecque et à Médine et choisissez votre parcours.",
		ru: "Посмотрите экскурсии Mzar в Мекке и Медине и выберите маршрут.",
	},
	// Landmarks that no Mzar route visits: the city's experiences, said as such (never "this route stops here").
	routesCity: { ar: "تجارب مزار في {city}", en: "Mzar experiences in {city}", ur: "{city} میں مزار کے تجربات", tr: "{city}'de Mzar deneyimleri", ms: "Pengalaman Mzar di {city}", fr: "Expériences Mzar à {city}", ru: "Экскурсии Mzar: {city}" },
	routesCityIntro: {
		ar: "لا يمر أحد مسارات مزار بهذا المعلم مباشرة. هذه تجاربنا في {city}.",
		en: "No Mzar route stops at this landmark itself. These are our experiences in {city}.",
		ur: "مزار کا کوئی راستہ براہِ راست اس مقام سے نہیں گزرتا۔ یہ {city} میں ہمارے تجربات ہیں۔",
		tr: "Hiçbir Mzar rotası doğrudan bu yerde durmuyor. {city}'deki deneyimlerimiz bunlar.",
		ms: "Tiada laluan Mzar yang berhenti terus di tempat ini. Ini pengalaman kami di {city}.",
		fr: "Aucun parcours Mzar ne s'arrête à ce lieu même. Voici nos expériences à {city}.",
		ru: "Маршруты Mzar не останавливаются у этого места. Вот наши экскурсии: {city}.",
	},
	routesHaram: { ar: "جولات مزار داخل {mosque}", en: "Mzar tours inside {mosque}", ur: "{mosque} کے اندر مزار کے دورے", tr: "{mosque} içinde Mzar turları", ms: "Lawatan Mzar di dalam {mosque}", fr: "Visites Mzar dans {mosque}", ru: "Экскурсии Mzar в {mosque}" },
	routesHaramIntro: {
		ar: "يقع هذا المعلم داخل {mosque}. تعرّف عليه في جولة بإرشاد معتمد.",
		en: "This landmark is inside {mosque}. Learn about it on a tour with a licensed guide.",
		ur: "یہ مقام {mosque} کے اندر ہے۔ لائسنس یافتہ گائیڈ کے ساتھ دورے میں اسے جانیں۔",
		tr: "Bu yer {mosque} içindedir. Lisanslı rehberli bir turda tanıyın.",
		ms: "Tempat ini terletak di dalam {mosque}. Kenali ia dalam lawatan bersama pemandu berlesen.",
		fr: "Ce lieu se trouve dans {mosque}. Découvrez-le lors d'une visite avec un guide agréé.",
		ru: "Это место находится в {mosque}. Узнайте о нём на экскурсии с лицензированным гидом.",
	},
	grandMosque: { ar: "المسجد الحرام", en: "the Grand Mosque", ur: "مسجد الحرام", tr: "Mescid-i Haram", ms: "Masjidil Haram", fr: "la Grande Mosquée", ru: "Заповедной мечети" },
	prophetsMosque: { ar: "المسجد النبوي", en: "the Prophet's Mosque", ur: "مسجد نبوی", tr: "Mescid-i Nebevî", ms: "Masjid Nabawi", fr: "la Mosquée du Prophète", ru: "Мечети Пророка" },
	descFallback: { ar: "تعرّف على قصة {name} في {city} ومعلومات زيارته مع مزار.", en: "Discover the story of {name} in {city} and how to visit it, with Mzar.", ur: "{city} میں {name} کی کہانی اور زیارت کی معلومات مزار کے ساتھ جانیں۔", tr: "{city}'deki {name} hakkında hikâyeyi ve ziyaret bilgilerini Mzar ile keşfedin.", ms: "Kenali kisah {name} di {city} dan cara melawatnya bersama Mzar.", fr: "Découvrez l'histoire de {name} à {city} et comment le visiter, avec Mzar.", ru: "История места {name} ({city}) и как его посетить — с Mzar." },
	// Search titles: the page always has the story and, when given, how to visit.
	titleFull: { ar: "{name}: القصة ومعلومات الزيارة", en: "{name}: History & Visiting Guide", ur: "{name}: تاریخ اور زیارت کی معلومات", tr: "{name}: Tarihi ve Ziyaret Rehberi", ms: "{name}: Sejarah & Panduan Lawatan", fr: "{name} : histoire et infos de visite", ru: "{name}: история и как посетить" },
	titleStory: { ar: "{name}: قصة المكان", en: "{name}: History and Story", ur: "{name}: مقام کی کہانی", tr: "{name}: Tarihi ve Hikâyesi", ms: "{name}: Sejarah dan Kisah", fr: "{name} : histoire du lieu", ru: "{name}: история места" },
	allTrips: { ar: "تصفح كل التجارب", en: "Browse all experiences", ur: "تمام تجربات دیکھیں", tr: "Tüm deneyimler", ms: "Semua pengalaman", fr: "Toutes les expériences", ru: "Все экскурсии" },
	from: { ar: "يبدأ من", en: "From", ur: "شروع", tr: "Başlangıç", ms: "Dari", fr: "À partir de", ru: "От" },
	currency: { ar: "ريال", en: "SAR", ur: "ریال", tr: "SAR", ms: "SAR", fr: "SAR", ru: "SAR" },
	appTitle: { ar: "ما يرافقك في تطبيق مزار أثناء الزيارة", en: "What the Mzar app adds to your visit", ur: "زیارت کے دوران مزار ایپ آپ کو کیا دیتی ہے", tr: "Mzar uygulaması ziyaretinize neler katar", ms: "Apa yang aplikasi Mzar tambah pada lawatan anda", fr: "Ce que l'application Mzar ajoute à votre visite", ru: "Что приложение Mzar добавляет к поездке" },
	appIntro: {
		ar: "مع كل تجربة من تجارب مزار تحصل على مزايا التطبيق في المعالم التي تزورها:",
		en: "Every Mzar experience comes with these app features at the places you visit:",
		ur: "مزار کے ہر تجربے کے ساتھ آپ کو یہ سہولتیں ملتی ہیں:",
		tr: "Her Mzar deneyimiyle ziyaret ettiğiniz yerlerde şu özellikler sizinle:",
		ms: "Setiap pengalaman Mzar disertai ciri aplikasi ini di tempat yang anda lawati:",
		fr: "Chaque expérience Mzar s'accompagne de ces fonctions de l'application :",
		ru: "Каждая экскурсия Mzar включает эти возможности приложения:",
	},
	fAudio: { ar: "الإرشاد الصوتي الذكي", en: "Smart audio guide", ur: "اسمارٹ آڈیو گائیڈ", tr: "Akıllı sesli rehber", ms: "Panduan audio pintar", fr: "Guide audio intelligent", ru: "Умный аудиогид" },
	fAudioD: {
		ar: "قصص موثّقة عن كل معلم صوتًا ونصًا بثماني لغات.",
		en: "Verified stories of each landmark as audio and text in eight languages.",
		ur: "ہر مقام کی مستند کہانیاں، آٹھ زبانوں میں آڈیو اور متن۔",
		tr: "Her yerin doğrulanmış hikâyeleri, sekiz dilde sesli ve yazılı.",
		ms: "Kisah sahih setiap tempat dalam audio dan teks, lapan bahasa.",
		fr: "Des récits vérifiés de chaque lieu, en audio et en texte, en huit langues.",
		ru: "Проверенные истории каждого места — аудио и текст на восьми языках.",
	},
	fVerify: { ar: "التحقق من الوصول", en: "Arrival verification", ur: "پہنچنے کی تصدیق", tr: "Varış doğrulama", ms: "Pengesahan ketibaan", fr: "Vérification d'arrivée", ru: "Подтверждение прибытия" },
	fVerifyD: {
		ar: "عند وصولك إلى الموقع يبدأ المرشد الصوتي تلقائيًا ليؤكد أنك في المكان الصحيح.",
		en: "When you reach the site, the audio guide starts automatically to confirm you are in the right place.",
		ur: "مقام پر پہنچتے ہی آڈیو گائیڈ خود بخود شروع ہو کر تصدیق کرتا ہے۔",
		tr: "Yere vardığınızda sesli rehber otomatik başlar ve doğru yerde olduğunuzu doğrular.",
		ms: "Apabila tiba, panduan audio bermula sendiri untuk mengesahkan lokasi anda.",
		fr: "À votre arrivée, le guide audio démarre seul et confirme que vous êtes au bon endroit.",
		ru: "По прибытии аудиогид включается сам и подтверждает, что вы на месте.",
	},
	fAr: { ar: "تجربة الواقع المعزز", en: "Augmented reality", ur: "آگمینٹڈ ریئلٹی", tr: "Artırılmış gerçeklik", ms: "Realiti terimbuh", fr: "Réalité augmentée", ru: "Дополненная реальность" },
	fArD: {
		ar: "وجّه كاميرتك نحو المعلم لتكتشف قصته بتقنية الواقع المعزز.",
		en: "Point your camera at the landmark to discover its story in augmented reality.",
		ur: "کیمرہ مقام کی طرف کریں اور اس کی کہانی دیکھیں۔",
		tr: "Kameranızı yere doğrultun, hikâyesini artırılmış gerçeklikle keşfedin.",
		ms: "Halakan kamera ke tempat itu untuk menemui kisahnya.",
		fr: "Pointez votre caméra vers le lieu pour découvrir son histoire.",
		ru: "Наведите камеру на место, чтобы увидеть его историю.",
	},
	fFilters: { ar: "فلاتر التصوير", en: "Photo filters", ur: "فوٹو فلٹرز", tr: "Fotoğraf filtreleri", ms: "Penapis foto", fr: "Filtres photo", ru: "Фотофильтры" },
	fFiltersD: {
		ar: "التقط ذكرياتك بفلاتر مزار التي تحمل اسم المعلم وتاريخ الزيارة.",
		en: "Capture your memories with Mzar filters showing the landmark's name and visit date.",
		ur: "مقام کے نام اور تاریخ والے فلٹرز سے یادیں محفوظ کریں۔",
		tr: "Yerin adı ve ziyaret tarihini taşıyan filtrelerle anılarınızı yakalayın.",
		ms: "Abadikan kenangan dengan penapis bernama tempat dan tarikh lawatan.",
		fr: "Gardez vos souvenirs avec des filtres portant le nom du lieu et la date.",
		ru: "Фильтры с названием места и датой визита.",
	},
	fCert: { ar: "شهادة إتمام التجربة", en: "Completion certificate", ur: "تکمیل کا سرٹیفکیٹ", tr: "Tamamlama sertifikası", ms: "Sijil penyertaan", fr: "Certificat de visite", ru: "Сертификат о прохождении" },
	fCertD: {
		ar: "تحصل في ختام التجربة على شهادة إتمام تحفظ ذكرى رحلتك.",
		en: "At the end of the experience you receive a completion certificate to remember your journey.",
		ur: "تجربے کے اختتام پر آپ کو تکمیل کا سرٹیفکیٹ ملتا ہے۔",
		tr: "Deneyimin sonunda yolculuğunuzun hatırası olarak bir sertifika alırsınız.",
		ms: "Di akhir pengalaman anda menerima sijil sebagai kenangan.",
		fr: "À la fin, vous recevez un certificat en souvenir de votre parcours.",
		ru: "В конце вы получаете сертификат на память о поездке.",
	},
	appCta: { ar: "حمّل تطبيق مزار", en: "Get the Mzar app", ur: "مزار ایپ حاصل کریں", tr: "Mzar uygulamasını indirin", ms: "Muat turun aplikasi Mzar", fr: "Télécharger l'application Mzar", ru: "Скачать приложение Mzar" },
	faqTitle: { ar: "أسئلة شائعة", en: "Frequently asked questions", ur: "عام سوالات", tr: "Sık sorulan sorular", ms: "Soalan lazim", fr: "Questions fréquentes", ru: "Частые вопросы" },
	qWhere: { ar: "أين يقع {name}؟", en: "Where is {name}?", ur: "{name} کہاں ہے؟", tr: "{name} nerede?", ms: "Di manakah {name}?", fr: "Où se trouve {name} ?", ru: "Где находится {name}?" },
	aWhere: { ar: "يقع {name} في {city}.", en: "{name} is in {city}.", ur: "{name} {city} میں ہے۔", tr: "{name}, {city} şehrindedir.", ms: "{name} terletak di {city}.", fr: "{name} se trouve à {city}.", ru: "{name} находится в городе {city}." },
	qBest: { ar: "ما أفضل وقت لزيارة {name}؟", en: "When is the best time to visit {name}?", ur: "{name} کی زیارت کا بہترین وقت کیا ہے؟", tr: "{name} için en iyi ziyaret zamanı ne?", ms: "Bilakah masa terbaik melawat {name}?", fr: "Quel est le meilleur moment pour visiter {name} ?", ru: "Когда лучше посетить {name}?" },
	qStay: { ar: "كم تستغرق زيارة {name}؟", en: "How long does a visit to {name} take?", ur: "{name} کی زیارت میں کتنا وقت لگتا ہے؟", tr: "{name} ziyareti ne kadar sürer?", ms: "Berapa lama lawatan ke {name}?", fr: "Combien de temps dure la visite de {name} ?", ru: "Сколько времени занимает посещение {name}?" },
	qTour: { ar: "كيف أزور {name} مع مرشد؟", en: "How can I visit {name} with a guide?", ur: "میں {name} کی زیارت گائیڈ کے ساتھ کیسے کروں؟", tr: "{name} rehberle nasıl ziyaret edilir?", ms: "Bagaimana melawat {name} dengan pemandu?", fr: "Comment visiter {name} avec un guide ?", ru: "Как посетить {name} с гидом?" },
	aTour: {
		ar: "يمكنك زيارته ضمن تجارب مزار: {trips}. يرافقك الإرشاد الصوتي في التطبيق بثماني لغات.",
		en: "You can visit it on these Mzar experiences: {trips}. The app's audio guide accompanies you in eight languages.",
		ur: "آپ اسے مزار کے ان تجربات میں دیکھ سکتے ہیں: {trips}۔",
		tr: "Şu Mzar deneyimleriyle ziyaret edebilirsiniz: {trips}.",
		ms: "Anda boleh melawatnya melalui pengalaman Mzar: {trips}.",
		fr: "Vous pouvez le visiter avec ces expériences Mzar : {trips}.",
		ru: "Его можно посетить в экскурсиях Mzar: {trips}.",
	},
	places: { ar: "معالم مكة المكرمة والمدينة المنورة", en: "Landmarks of Makkah and Madinah", ur: "مکہ مکرمہ اور مدینہ منورہ کے مقامات", tr: "Mekke ve Medine'nin önemli yerleri", ms: "Tempat bersejarah Makkah dan Madinah", fr: "Les lieux de La Mecque et de Médine", ru: "Достопримечательности Мекки и Медины" },
	placesShort: { ar: "المعالم", en: "Landmarks", ur: "مقامات", tr: "Önemli yerler", ms: "Tempat bersejarah", fr: "Lieux", ru: "Достопримечательности" },
	placesIntro: {
		ar: "قصص المعالم التي يزورها ضيوف مزار، من المحتوى الإرشادي نفسه الذي يرافقهم في التطبيق.",
		en: "The stories of the places Mzar guests visit, from the same guidance content that accompanies them in the app.",
		ur: "اُن مقامات کی کہانیاں جن کی زیارت مزار کے مہمان کرتے ہیں، اسی رہنمائی مواد سے جو ایپ میں ان کے ساتھ ہوتا ہے۔",
		tr: "Mzar misafirlerinin ziyaret ettiği yerlerin hikâyeleri; uygulamada onlara eşlik eden rehberlik içeriğinden.",
		ms: "Kisah tempat yang dikunjungi tetamu Mzar, daripada kandungan panduan yang sama dalam aplikasi.",
		fr: "Les histoires des lieux que visitent les hôtes de Mzar, issues du même contenu de guidage que dans l'application.",
		ru: "Истории мест, которые посещают гости Mzar, из того же справочного контента, что и в приложении.",
	},
	home: { ar: "الرئيسية", en: "Home", ur: "ہوم", tr: "Ana sayfa", ms: "Laman utama", fr: "Accueil", ru: "Главная" },
	story: { ar: "قصة المكان", en: "The story of the place", ur: "مقام کی کہانی", tr: "Yerin hikâyesi", ms: "Kisah tempat ini", fr: "L'histoire du lieu", ru: "История места" },
	visiting: { ar: "معلومات الزيارة", en: "Visiting information", ur: "زیارت کی معلومات", tr: "Ziyaret bilgileri", ms: "Maklumat lawatan", fr: "Informations pratiques", ru: "Информация для посещения" },
	bestTime: { ar: "أفضل وقت للزيارة", en: "Best time to visit", ur: "زیارت کا بہترین وقت", tr: "En iyi ziyaret zamanı", ms: "Masa terbaik untuk melawat", fr: "Meilleur moment", ru: "Лучшее время" },
	hours: { ar: "أوقات الدخول", en: "Opening hours", ur: "اوقات", tr: "Ziyaret saatleri", ms: "Waktu dibuka", fr: "Horaires", ru: "Часы посещения" },
	stay: { ar: "مدة الزيارة المقترحة", en: "Suggested visit length", ur: "تجویز کردہ دورانیہ", tr: "Önerilen süre", ms: "Tempoh lawatan dicadangkan", fr: "Durée conseillée", ru: "Рекомендуемая продолжительность" },
	ticket: { ar: "يتطلب تذكرة دخول", en: "Entry ticket required", ur: "داخلہ ٹکٹ درکار", tr: "Giriş bileti gerekli", ms: "Tiket masuk diperlukan", fr: "Billet d'entrée requis", ru: "Нужен входной билет" },
	permit: { ar: "يتطلب تصريحًا", en: "Permit required", ur: "اجازت نامہ درکار", tr: "İzin gerekli", ms: "Permit diperlukan", fr: "Autorisation requise", ru: "Нужно разрешение" },
	map: { ar: "عرض الموقع على الخريطة", en: "Show on the map", ur: "نقشے پر دیکھیں", tr: "Haritada göster", ms: "Lihat di peta", fr: "Voir sur la carte", ru: "Показать на карте" },
	experiences: { ar: "تجارب مزار التي تزور هذا المكان", en: "Mzar experiences that visit this place", ur: "مزار کے تجربات جو اس مقام پر جاتے ہیں", tr: "Bu yeri ziyaret eden Mzar deneyimleri", ms: "Pengalaman Mzar yang melawat tempat ini", fr: "Les expériences Mzar qui passent par ce lieu", ru: "Экскурсии Mzar, включающие это место" },
	book: { ar: "عرض التجربة والحجز", en: "View and book", ur: "دیکھیں اور بک کریں", tr: "İncele ve rezervasyon yap", ms: "Lihat dan tempah", fr: "Voir et réserver", ru: "Подробнее и бронирование" },
	nearby: { ar: "معالم أخرى في", en: "More landmarks in", ur: "مزید مقامات:", tr: "Diğer yerler:", ms: "Tempat lain di", fr: "Autres lieux à", ru: "Другие места:" },
	articles: { ar: "مقالات عن هذا المكان", en: "Articles about this place", ur: "اس مقام پر مضامین", tr: "Bu yer hakkında yazılar", ms: "Artikel tentang tempat ini", fr: "Articles sur ce lieu", ru: "Статьи об этом месте" },
	readIn: { ar: "اقرأ بلغة أخرى", en: "Read in another language", ur: "دوسری زبان میں پڑھیں", tr: "Başka bir dilde oku", ms: "Baca dalam bahasa lain", fr: "Lire dans une autre langue", ru: "Читать на другом языке" },
	guidance: {
		ar: "يرافقك هذا المحتوى صوتًا ونصًا في تطبيق مزار بثماني لغات أثناء الجولة.",
		en: "This content accompanies you as audio and text in the Mzar app, in eight languages, during the tour.",
		ur: "یہ مواد دورے کے دوران مزار ایپ میں آٹھ زبانوں میں آڈیو اور متن کی صورت میں آپ کے ساتھ رہتا ہے۔",
		tr: "Bu içerik tur sırasında Mzar uygulamasında sekiz dilde sesli ve yazılı olarak size eşlik eder.",
		ms: "Kandungan ini menemani anda dalam bentuk audio dan teks dalam aplikasi Mzar, dalam lapan bahasa, semasa lawatan.",
		fr: "Ce contenu vous accompagne en audio et en texte dans l'application Mzar, en huit langues, pendant la visite.",
		ru: "Этот материал сопровождает вас во время тура в приложении Mzar — аудио и текст на восьми языках.",
	},
};

export function t(key, lang, vars) {
	let out = T[key]?.[lang] || T[key]?.en || "";
	if (vars) for (const [k, v] of Object.entries(vars)) out = out.replaceAll(`{${k}}`, v);
	return out;
}

export function placePath(slug, lang) {
	return `/${lang}/places/${slug}`;
}

/** Split the app's plain-text description into paragraphs; drop bare footnote markers like "(1)". */
export function paragraphs(text) {
	return String(text || "")
		.replace(/\r/g, "")
		.split(/\n\s*\n|\n/)
		.map((p) => p.replace(/\s*\(\d{1,2}\)(?=\s|$|[.،])/g, "").trim())
		.filter(Boolean);
}

/**
 * Experiences to show on a landmark page. The routes that visit it come first (from the app data).
 * Without any: tours inside the Holy Mosque for a landmark in it, else the city's experiences,
 * labelled as such. Jeddah and Taif get none.
 */
const HARAM_SLUGS = ["the-holy-kaaba", "the-black-stone", "hijr-ismail-peace-be-upon-him", "maqam-ibrahim", "zamzam-well", "al-safa-and-al-marwah"];
export function placeExperienceIds(place) {
	const cats = place?.categories || [];
	const inHaram = cats.includes("haram") || HARAM_SLUGS.includes(place?.slug);
	if (Number(place?.city_id) === 1) return inHaram ? { mode: "haram", ids: [88, 122] } : { mode: "city", ids: [96, 45] };
	if (Number(place?.city_id) === 2) return inHaram ? { mode: "haram", ids: [87] } : { mode: "city", ids: [87, 73, 74] };
	return { mode: "none", ids: [] };
}

/** Meta description of whole sentences (never cut before a quotation), about 110 to 160 characters. */
export function sentenceDescription(...texts) {
	const src = texts.map((x) => paragraphs(x).join(" ")).join(" ").replace(/…|\.\.\./g, ". ").replace(/\s+/g, " ").trim();
	const sentences = src.match(/[^.!?؟۔]+[.!?؟۔]+["»”)]*|[^.!?؟۔]+$/g) || [];
	let out = "";
	const seen = new Set();
	for (let s of sentences) {
		s = s.trim();
		if (!s || seen.has(s)) continue;
		seen.add(s);
		// A sentence that ends by introducing a quotation (": ") is useless without the quotation.
		if (/[:：]\s*$/.test(s)) break;
		if (out && (out + " " + s).length > 160) break;
		out = out ? `${out} ${s}` : s;
		if (out.length >= 110) break;
	}
	if (!out) return "";
	if (out.length > 160) {
		const cut = out.slice(0, 157);
		out = `${cut.slice(0, Math.max(cut.lastIndexOf(" "), 100)).replace(/[\s,،:;–-]+$/, "")}…`;
	}
	return out.replace(/\s+([.!?؟۔،,])/g, "$1");
}
