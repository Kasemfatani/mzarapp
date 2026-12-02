// Server-rendered descriptions and FAQs for the standard trip pages, so search
// engines and AI assistants can read them (the dashboard sections load only in
// the browser). Facts come from each trip's current page. Prices, ratings and
// dates are deliberately left out: they live in the dashboard and change.
// Writing rules: the brand is "مزار" in Arabic (no diacritics) and "Mzar" in English.

const PICKUP = {
	ar: "يصل السائق إلى موقعك في مكة أينما كنت، فلا حاجة إلى الذهاب إلى نقطة تجمّع.",
	en: "Your driver picks you up from your location, so there is no meeting point to find.",
	fr: "Votre chauffeur vient vous chercher là où vous êtes : pas de point de rendez-vous à trouver.",
	tr: "Sürücünüz sizi bulunduğunuz yerden alır; bulmanız gereken bir buluşma noktası yoktur.",
	ur: "ڈرائیور آپ کو آپ کی جگہ سے لیتا ہے، اس لیے کسی ملاقات کی جگہ تلاش کرنے کی ضرورت نہیں۔",
	ms: "Pemandu anda mengambil anda dari lokasi anda, jadi tiada tempat pertemuan yang perlu dicari.",
	ru: "Водитель заберёт вас с вашего адреса — искать место встречи не нужно.",
};
const pickupAr = PICKUP.ar;
const pickupEn = PICKUP.en;

const SMALL_GROUP = {
	ar: [
		"محتوى إثرائي بثماني لغات عالمية.",
		"قصص إثرائية معتمدة وروايات موثوقة.",
		"تحقق ذكي من الوصول إلى كل وجهة تلقائيًا.",
		"شهادة إتمام الزيارة وفلاتر تصوير لتوثيق التجربة.",
		"تأكيد فوري وإلغاء مجاني حتى 24 ساعة قبل الموعد.",
	],
	en: [
		"Enrichment content in eight international languages.",
		"Approved enrichment stories based on reliable accounts.",
		"Smart check-in confirms your arrival at each stop automatically.",
		"A visit completion certificate and photo filters to keep the memory.",
		"Instant confirmation and free cancellation up to 24 hours before the tour.",
	],
	fr: [
		"Un contenu enrichissant en huit langues internationales.",
		"Des récits enrichissants validés, fondés sur des sources fiables.",
		"Une vérification intelligente confirme automatiquement votre arrivée à chaque étape.",
		"Un certificat de visite et des filtres photo pour garder le souvenir.",
		"Confirmation instantanée et annulation gratuite jusqu'à 24 heures avant la visite.",
	],
	tr: [
		"Sekiz uluslararası dilde zenginleştirici içerik.",
		"Güvenilir rivayetlere dayanan onaylı zenginleştirici anlatılar.",
		"Akıllı doğrulama her durağa varışınızı otomatik olarak onaylar.",
		"Hatırayı saklamak için ziyaret tamamlama sertifikası ve fotoğraf filtreleri.",
		"Anında onay ve turdan 24 saat öncesine kadar ücretsiz iptal.",
	],
	ur: [
		"آٹھ بین الاقوامی زبانوں میں معلوماتی مواد۔",
		"مستند روایات پر مبنی منظور شدہ معلوماتی کہانیاں۔",
		"اسمارٹ تصدیق ہر پڑاؤ پر آپ کی آمد خود بخود درج کرتی ہے۔",
		"یاد محفوظ رکھنے کے لیے زیارت کی تکمیل کا سرٹیفکیٹ اور فوٹو فلٹرز۔",
		"فوری تصدیق اور دورے سے 24 گھنٹے پہلے تک مفت منسوخی۔",
	],
	ms: [
		"Kandungan pengayaan dalam lapan bahasa antarabangsa.",
		"Kisah pengayaan yang diluluskan berdasarkan riwayat yang dipercayai.",
		"Pengesahan pintar mengesahkan ketibaan anda di setiap hentian secara automatik.",
		"Sijil penyertaan lawatan dan penapis foto untuk menyimpan kenangan.",
		"Pengesahan segera dan pembatalan percuma sehingga 24 jam sebelum lawatan.",
	],
	ru: [
		"Познавательный контент на восьми международных языках.",
		"Выверенные рассказы на основе достоверных источников.",
		"Умная отметка автоматически подтверждает прибытие в каждую точку.",
		"Сертификат о посещении и фотофильтры на память.",
		"Мгновенное подтверждение и бесплатная отмена за 24 часа до экскурсии.",
	],
};
const smallGroupAr = SMALL_GROUP.ar;
const smallGroupEn = SMALL_GROUP.en;

const FAQ = {
	ar: (d, m) => [
		["كم مدة الرحلة وكم عدد المشاركين؟", `مدة الرحلة ${d}، والحد الأقصى ${m} أشخاص في المجموعة.`],
		["أين نقطة اللقاء؟", PICKUP.ar],
		["هل يمكنني إلغاء الحجز؟", "نعم، الإلغاء مجاني حتى 24 ساعة قبل الموعد، والتأكيد فوري عند الحجز."],
		["بأي لغات يتوفر المحتوى؟", "يتوفر المحتوى الإثرائي بثماني لغات عالمية عبر تطبيق مزار."],
		["ماذا أحصل عليه في نهاية الزيارة؟", "شهادة إتمام الزيارة، وفلاتر تصوير لتوثيق التجربة."],
	],
	en: (d, m) => [
		["How long is the tour and how many guests can join?", `The tour lasts ${d}, for up to ${m} guests.`],
		["Where is the meeting point?", PICKUP.en],
		["Can I cancel my booking?", "Yes. Cancellation is free up to 24 hours before the tour, and confirmation is instant."],
		["Which languages is the content available in?", "Enrichment content is available in eight international languages through the Mzar app."],
		["What do I receive at the end?", "A visit completion certificate and photo filters to document the experience."],
	],
	fr: (d, m) => [
		["Combien de temps dure la visite et combien de personnes peuvent participer ?", `La visite dure ${d}, pour ${m} personnes maximum.`],
		["Où se trouve le point de rendez-vous ?", PICKUP.fr],
		["Puis-je annuler ma réservation ?", "Oui. L'annulation est gratuite jusqu'à 24 heures avant la visite, et la confirmation est instantanée."],
		["En quelles langues le contenu est-il disponible ?", "Le contenu enrichissant est disponible en huit langues internationales dans l'application Mzar."],
		["Que vais-je recevoir à la fin ?", "Un certificat de visite et des filtres photo pour immortaliser l'expérience."],
	],
	tr: (d, m) => [
		["Tur ne kadar sürüyor ve kaç misafir katılabilir?", `Tur ${d} sürer, en fazla ${m} misafir katılabilir.`],
		["Buluşma noktası nerede?", PICKUP.tr],
		["Rezervasyonumu iptal edebilir miyim?", "Evet. Turdan 24 saat öncesine kadar iptal ücretsizdir ve onay anında verilir."],
		["İçerik hangi dillerde mevcut?", "Zenginleştirici içerik Mzar uygulamasında sekiz uluslararası dilde mevcuttur."],
		["Sonunda ne alacağım?", "Deneyimi belgelemek için ziyaret tamamlama sertifikası ve fotoğraf filtreleri."],
	],
	ur: (d, m) => [
		["دورہ کتنا لمبا ہے اور کتنے مہمان شامل ہو سکتے ہیں؟", `دورہ ${d} کا ہے، زیادہ سے زیادہ ${m} مہمانوں کے لیے۔`],
		["ملاقات کی جگہ کہاں ہے؟", PICKUP.ur],
		["کیا میں اپنی بُکنگ منسوخ کر سکتا ہوں؟", "جی ہاں۔ دورے سے 24 گھنٹے پہلے تک منسوخی مفت ہے، اور تصدیق فوری ہوتی ہے۔"],
		["مواد کن زبانوں میں دستیاب ہے؟", "معلوماتی مواد مزار ایپ میں آٹھ بین الاقوامی زبانوں میں دستیاب ہے۔"],
		["آخر میں مجھے کیا ملے گا؟", "تجربے کو محفوظ کرنے کے لیے زیارت کی تکمیل کا سرٹیفکیٹ اور فوٹو فلٹرز۔"],
	],
	ms: (d, m) => [
		["Berapa lama lawatan dan berapa ramai tetamu boleh menyertai?", `Lawatan mengambil masa ${d}, untuk sehingga ${m} tetamu.`],
		["Di manakah tempat pertemuan?", PICKUP.ms],
		["Bolehkah saya membatalkan tempahan?", "Ya. Pembatalan percuma sehingga 24 jam sebelum lawatan, dan pengesahan adalah segera."],
		["Dalam bahasa apakah kandungan tersedia?", "Kandungan pengayaan tersedia dalam lapan bahasa antarabangsa melalui aplikasi Mzar."],
		["Apakah yang saya terima di akhir lawatan?", "Sijil penyertaan lawatan dan penapis foto untuk mendokumenkan pengalaman."],
	],
	ru: (d, m) => [
		["Сколько длится экскурсия и сколько гостей может участвовать?", `Экскурсия длится ${d}, до ${m} гостей.`],
		["Где место встречи?", PICKUP.ru],
		["Можно ли отменить бронирование?", "Да. Бесплатная отмена — не позднее чем за 24 часа до экскурсии, подтверждение мгновенное."],
		["На каких языках доступен контент?", "Познавательный контент доступен в приложении Mzar на восьми международных языках."],
		["Что я получу в конце?", "Сертификат о посещении и фотофильтры на память."],
	],
};

function smallGroupFaq(lang, { duration, maxGuests }) {
	return (FAQ[lang] || FAQ.en)(duration, maxGuests);
}

export const tripSeoContent = {
	49: {
		ar: {
			name: "جولة بداية الوحي",
			intro: [
				"جولة تاريخية إثرائية نتتبّع فيها أثر رسول الله ﷺ في مهبط الوحي الأول بمكة، تجمع بين المعلومة والرواية الموثوقة في تجربة معرفية ووجدانية واحدة.",
				"تناسب المهتمين بالسيرة النبوية والتاريخ الإسلامي ومن يفضّل التجارب الهادئة ذات المحتوى العميق، في مجموعة صغيرة لا تتجاوز 7 أشخاص.",
			],
			sections: [
				{ h: "كيف تسير الجولة؟", p: `مدة الجولة 4 ساعات. ${pickupAr} وخلال الجولة يتحقق التطبيق من وصولك إلى كل وجهة تلقائيًا، لتتفرغ للاستماع والتأمل.` },
				{ h: "لماذا مع مزار؟", list: smallGroupAr },
			],
			faq: smallGroupFaq("ar", { duration: "4 ساعات", maxGuests: 7 }),
			stops: ["مهبط الوحي الأول"],
		},
		en: {
			name: "The Beginning of Revelation Tour",
			intro: [
				"A historical enrichment tour that follows the footsteps of the Messenger of Allah ﷺ to the site of the first revelation in Makkah, combining knowledge with reliable accounts.",
				"It suits visitors interested in the Prophet’s biography and Islamic history who prefer a calm, in-depth experience, in a small group of up to 7 guests.",
			],
			sections: [
				{ h: "How the tour runs", p: `The tour lasts 4 hours. ${pickupEn} During the visit, the app confirms your arrival at each stop automatically, so you can focus on listening.` },
				{ h: "Why with Mzar", list: smallGroupEn },
			],
			faq: smallGroupFaq("en", { duration: "4 hours", maxGuests: 7 }),
			stops: ["Site of the first revelation"],
		}, fr: {
			name: "Visite des débuts de la Révélation",
			intro: [
				"Une visite historique enrichissante sur les pas du Messager d'Allah ﷺ jusqu'au lieu de la première révélation à La Mecque, alliant savoir et récits fiables.",
				"Elle convient aux visiteurs intéressés par la Sîra et l'histoire islamique qui préfèrent une expérience calme et approfondie, en petit groupe de 7 personnes maximum.",
			],
			sections: [
				{ h: "Déroulement de la visite", p: `La visite dure 4 heures. ${PICKUP.fr} Pendant la visite, l'application confirme automatiquement votre arrivée à chaque étape, pour que vous puissiez vous consacrer à l'écoute.` },
				{ h: "Pourquoi avec Mzar", list: SMALL_GROUP.fr },
			],
			faq: smallGroupFaq("fr", { duration: "4 heures", maxGuests: 7 }),
			stops: ["Lieu de la première révélation"],
		}, tr: {
			name: "Vahyin Başlangıcı Turu",
			intro: [
				"Allah Resulü ﷺ'in izinden Mekke'de ilk vahyin indiği yere giden, bilgiyi güvenilir rivayetlerle birleştiren tarihî ve zenginleştirici bir tur.",
				"Siyer ve İslam tarihiyle ilgilenen, sakin ve derinlikli bir deneyimi tercih eden ziyaretçiler için, en fazla 7 kişilik küçük gruplarla uygundur.",
			],
			sections: [
				{ h: "Tur nasıl ilerliyor", p: `Tur 4 saat sürer. ${PICKUP.tr} Ziyaret sırasında uygulama her durağa varışınızı otomatik olarak onaylar; siz de dinlemeye odaklanırsınız.` },
				{ h: "Neden Mzar ile", list: SMALL_GROUP.tr },
			],
			faq: smallGroupFaq("tr", { duration: "4 saat", maxGuests: 7 }),
			stops: ["İlk vahyin indiği yer"],
		}, ur: {
			name: "آغازِ وحی کا دورہ",
			intro: [
				"ایک تاریخی معلوماتی دورہ جو رسول اللہ ﷺ کے نقشِ قدم پر مکہ میں پہلی وحی کے مقام تک لے جاتا ہے، علم اور مستند روایات کو یکجا کرتے ہوئے۔",
				"یہ ان زائرین کے لیے موزوں ہے جو سیرتِ نبوی اور اسلامی تاریخ میں دلچسپی رکھتے ہیں اور زیادہ سے زیادہ 7 مہمانوں کے چھوٹے گروپ میں پُرسکون اور گہرا تجربہ چاہتے ہیں۔",
			],
			sections: [
				{ h: "دورہ کیسے ہوتا ہے", p: `دورہ 4 گھنٹے کا ہے۔ ${PICKUP.ur} زیارت کے دوران ایپ ہر پڑاؤ پر آپ کی آمد خود بخود درج کرتی ہے، تاکہ آپ سننے پر توجہ دے سکیں۔` },
				{ h: "مزار کے ساتھ کیوں", list: SMALL_GROUP.ur },
			],
			faq: smallGroupFaq("ur", { duration: "4 گھنٹے", maxGuests: 7 }),
			stops: ["پہلی وحی کا مقام"],
		}, ms: {
			name: "Lawatan Permulaan Wahyu",
			intro: [
				"Lawatan pengayaan sejarah yang menjejaki langkah Rasulullah ﷺ ke tapak wahyu pertama di Makkah, menggabungkan ilmu dengan riwayat yang dipercayai.",
				"Ia sesuai untuk pengunjung yang meminati sirah Nabi dan sejarah Islam serta lebih suka pengalaman yang tenang dan mendalam, dalam kumpulan kecil sehingga 7 tetamu.",
			],
			sections: [
				{ h: "Bagaimana lawatan berjalan", p: `Lawatan mengambil masa 4 jam. ${PICKUP.ms} Semasa lawatan, aplikasi mengesahkan ketibaan anda di setiap hentian secara automatik supaya anda boleh fokus mendengar.` },
				{ h: "Mengapa bersama Mzar", list: SMALL_GROUP.ms },
			],
			faq: smallGroupFaq("ms", { duration: "4 jam", maxGuests: 7 }),
			stops: ["Tapak wahyu pertama"],
		}, ru: {
			name: "Тур «Начало Откровения»",
			intro: [
				"Познавательный исторический тур по стопам Посланника Аллаха ﷺ к месту первого откровения в Мекке — знания и достоверные рассказы.",
				"Подходит тем, кто интересуется жизнеописанием Пророка и историей ислама и предпочитает спокойный, глубокий формат, в небольшой группе до 7 человек.",
			],
			sections: [
				{ h: "Как проходит экскурсия", p: `Экскурсия длится 4 часа. ${PICKUP.ru} Во время поездки приложение автоматически отмечает ваше прибытие в каждую точку, и вы можете спокойно слушать.` },
				{ h: "Почему с Mzar", list: SMALL_GROUP.ru },
			],
			faq: smallGroupFaq("ru", { duration: "4 часа", maxGuests: 7 }),
			stops: ["Место первого откровения"],
		},
	},
	47: {
		ar: {
			name: "جولة مسار طوى: معالم وادي ذي طوى",
			intro: [
				"رحلة إيمانية تاريخية بين أبرز المعالم النبوية والتاريخية في وادي ذي طوى بمكة المكرمة، مع قصص إثرائية معتمدة تروي حكاية كل معلم.",
				"تناسب الزوار المهتمين بالمعالم النبوية والتاريخية الذين يريدون زيارة منظمة ومرنة، في مجموعة صغيرة لا تتجاوز 7 أشخاص.",
			],
			sections: [
				{ h: "كيف تسير الرحلة؟", p: `مدة الرحلة 4 ساعات. ${pickupAr} الحجز مرن، والتأكيد فوري، والإلغاء مجاني حتى 24 ساعة قبل الموعد.` },
				{ h: "لماذا مع مزار؟", list: smallGroupAr },
			],
			faq: smallGroupFaq("ar", { duration: "4 ساعات", maxGuests: 7 }),
			stops: ["وادي ذي طوى"],
		},
		en: {
			name: "Tuwa Path: Landmarks of Wadi Dhi Tuwa",
			intro: [
				"A spiritual and historical journey through significant Prophetic and historical sites in Wadi Dhi Tuwa, Makkah, with approved enrichment stories for each landmark.",
				"It suits visitors who want an organized, flexible way to visit these sites, in a small group of up to 7 guests.",
			],
			sections: [
				{ h: "How the tour runs", p: `The tour lasts 4 hours. ${pickupEn} Booking is flexible, confirmation is instant and cancellation is free up to 24 hours before the tour.` },
				{ h: "Why with Mzar", list: smallGroupEn },
			],
			faq: smallGroupFaq("en", { duration: "4 hours", maxGuests: 7 }),
			stops: ["Wadi Dhi Tuwa"],
		}, fr: {
			name: "Parcours de Tuwa : les sites du Wadi Dhi Tuwa",
			intro: [
				"Un voyage spirituel et historique à travers des sites prophétiques et historiques importants du Wadi Dhi Tuwa, à La Mecque, avec des récits enrichissants validés pour chaque site.",
				"Elle convient aux visiteurs qui souhaitent découvrir ces sites de façon organisée et flexible, en petit groupe de 7 personnes maximum.",
			],
			sections: [
				{ h: "Déroulement de la visite", p: `La visite dure 4 heures. ${PICKUP.fr} Réservation flexible, confirmation instantanée et annulation gratuite jusqu'à 24 heures avant la visite.` },
				{ h: "Pourquoi avec Mzar", list: SMALL_GROUP.fr },
			],
			faq: smallGroupFaq("fr", { duration: "4 heures", maxGuests: 7 }),
			stops: ["Wadi Dhi Tuwa"],
		}, tr: {
			name: "Tuvâ Rotası: Zî Tuvâ Vadisi'nin mekânları",
			intro: [
				"Mekke'deki Zî Tuvâ Vadisi'nde önemli nebevî ve tarihî mekânlarda, her mekân için onaylı zenginleştirici anlatılarla manevi ve tarihî bir yolculuk.",
				"Bu mekânları düzenli ve esnek bir şekilde ziyaret etmek isteyenler için, en fazla 7 kişilik küçük gruplarla uygundur.",
			],
			sections: [
				{ h: "Tur nasıl ilerliyor", p: `Tur 4 saat sürer. ${PICKUP.tr} Rezervasyon esnektir, onay anında verilir ve turdan 24 saat öncesine kadar iptal ücretsizdir.` },
				{ h: "Neden Mzar ile", list: SMALL_GROUP.tr },
			],
			faq: smallGroupFaq("tr", { duration: "4 saat", maxGuests: 7 }),
			stops: ["Zî Tuvâ Vadisi"],
		}, ur: {
			name: "طویٰ کا راستہ: وادیٔ ذی طویٰ کے مقامات",
			intro: [
				"مکہ میں وادیٔ ذی طویٰ کے اہم نبوی اور تاریخی مقامات کا روحانی و تاریخی سفر، ہر مقام کے لیے منظور شدہ معلوماتی کہانیوں کے ساتھ۔",
				"یہ ان زائرین کے لیے موزوں ہے جو ان مقامات کو منظم اور لچکدار انداز میں دیکھنا چاہتے ہیں، زیادہ سے زیادہ 7 مہمانوں کے چھوٹے گروپ میں۔",
			],
			sections: [
				{ h: "دورہ کیسے ہوتا ہے", p: `دورہ 4 گھنٹے کا ہے۔ ${PICKUP.ur} بُکنگ لچکدار، تصدیق فوری اور دورے سے 24 گھنٹے پہلے تک منسوخی مفت ہے۔` },
				{ h: "مزار کے ساتھ کیوں", list: SMALL_GROUP.ur },
			],
			faq: smallGroupFaq("ur", { duration: "4 گھنٹے", maxGuests: 7 }),
			stops: ["وادیٔ ذی طویٰ"],
		}, ms: {
			name: "Laluan Tuwa: Mercu Tanda Wadi Dhi Tuwa",
			intro: [
				"Perjalanan rohani dan sejarah melalui tapak kenabian dan sejarah yang penting di Wadi Dhi Tuwa, Makkah, dengan kisah pengayaan yang diluluskan bagi setiap mercu tanda.",
				"Ia sesuai untuk pengunjung yang mahukan cara teratur dan fleksibel melawat tapak-tapak ini, dalam kumpulan kecil sehingga 7 tetamu.",
			],
			sections: [
				{ h: "Bagaimana lawatan berjalan", p: `Lawatan mengambil masa 4 jam. ${PICKUP.ms} Tempahan fleksibel, pengesahan segera dan pembatalan percuma sehingga 24 jam sebelum lawatan.` },
				{ h: "Mengapa bersama Mzar", list: SMALL_GROUP.ms },
			],
			faq: smallGroupFaq("ms", { duration: "4 jam", maxGuests: 7 }),
			stops: ["Wadi Dhi Tuwa"],
		}, ru: {
			name: "Маршрут Тува: места долины Зу-Тува",
			intro: [
				"Духовное и историческое путешествие по важным пророческим и историческим местам долины Зу-Тува в Мекке с выверенными рассказами о каждом месте.",
				"Подходит тем, кто хочет посетить эти места организованно и гибко, в небольшой группе до 7 человек.",
			],
			sections: [
				{ h: "Как проходит экскурсия", p: `Экскурсия длится 4 часа. ${PICKUP.ru} Гибкое бронирование, мгновенное подтверждение и бесплатная отмена за 24 часа.` },
				{ h: "Почему с Mzar", list: SMALL_GROUP.ru },
			],
			faq: smallGroupFaq("ru", { duration: "4 часа", maxGuests: 7 }),
			stops: ["Долина Зу-Тува"],
		},
	},
	116: {
		ar: {
			name: "مسار العابدية",
			intro: [
				"رحلة إثرائية لمدة 4 ساعات تجمع بين جلال السيرة والنور المعرفي، تنطلق من جبل ثور وواجهة مكة الثقافية، وتمر بأبرز معالم عرفات ومنى، وتختتم باستراحة طعام مكية أصيلة في مطعم مجلس التراث.",
				"تناسب المجموعات الصغيرة حتى 7 أشخاص، ومن يريد مسارًا منظمًا بمحتوى موثوق وبعدة لغات.",
			],
			sections: [
				{ h: "ماذا ترى في المسار؟", list: ["جبل ثور وواجهة مكة الثقافية.", "جبل الرحمة في عرفات.", "عين زبيدة.", "مسجد الخيف في منى.", "جسر الجمرات.", "استراحة طعام مكية في مطعم مجلس التراث."] },
				{ h: "كيف تسير الرحلة؟", p: `مدة الرحلة 4 ساعات. ${pickupAr} الحجز مرن، والتأكيد فوري، والإلغاء مجاني حتى 24 ساعة قبل الموعد.` },
				{ h: "لماذا مع مزار؟", list: smallGroupAr },
			],
			faq: [
				...smallGroupFaq("ar", { duration: "4 ساعات", maxGuests: 7 }),
				["ما المعالم التي يمر بها المسار؟", "ينطلق من جبل ثور وواجهة مكة الثقافية، ويمر بجبل الرحمة وعين زبيدة ومسجد الخيف وجسر الجمرات، ويختتم باستراحة طعام في مطعم مجلس التراث."],
			],
			stops: ["جبل ثور", "واجهة مكة الثقافية", "جبل الرحمة", "عين زبيدة", "مسجد الخيف", "جسر الجمرات", "مطعم مجلس التراث"],
		},
		en: {
			name: "Al-Abidiyah Path",
			intro: [
				"A 4-hour enrichment journey that starts at Jabal Thawr and the cultural front of Makkah, passes the main landmarks of Arafat and Mina, and ends with an authentic Makkah meal break at the Heritage Council Restaurant.",
				"It suits small groups of up to 7 guests who want an organized route with reliable, multilingual content.",
			],
			sections: [
				{ h: "What you see", list: ["Jabal Thawr and the cultural front of Makkah.", "Jabal Al-Rahmah in Arafat.", "Ain Zubaydah.", "Al-Khayf Mosque in Mina.", "Jamarat Bridge.", "A Makkah meal break at the Heritage Council Restaurant."] },
				{ h: "How the tour runs", p: `The tour lasts 4 hours. ${pickupEn} Booking is flexible, confirmation is instant and cancellation is free up to 24 hours before the tour.` },
				{ h: "Why with Mzar", list: smallGroupEn },
			],
			faq: [
				...smallGroupFaq("en", { duration: "4 hours", maxGuests: 7 }),
				["Which landmarks does the route include?", "It starts at Jabal Thawr and the cultural front of Makkah, passes Jabal Al-Rahmah, Ain Zubaydah, Al-Khayf Mosque and Jamarat Bridge, and ends with a meal break at the Heritage Council Restaurant."],
			],
			stops: ["Jabal Thawr", "Cultural front of Makkah", "Jabal Al-Rahmah", "Ain Zubaydah", "Al-Khayf Mosque", "Jamarat Bridge", "Heritage Council Restaurant"],
		}, fr: {
			name: "Parcours d'Al-Abidiyah",
			intro: [
				"Un voyage enrichissant de 4 heures qui commence au Jabal Thawr et sur la façade culturelle de La Mecque, passe par les principaux sites d'Arafat et de Mina, et se termine par une pause repas mecquoise authentique au restaurant Heritage Council.",
				"Elle convient aux petits groupes de 7 personnes maximum qui souhaitent un itinéraire organisé avec un contenu fiable et multilingue.",
			],
			sections: [
				{ h: "Ce que vous verrez", list: ["Le Jabal Thawr et la façade culturelle de La Mecque.", "Le Jabal al-Rahma à Arafat.", "La source de Zubayda.", "La mosquée al-Khayf à Mina.", "Le pont des Jamarat.", "Une pause repas mecquoise au restaurant Heritage Council."] },
				{ h: "Déroulement de la visite", p: `La visite dure 4 heures. ${PICKUP.fr} Réservation flexible, confirmation instantanée et annulation gratuite jusqu'à 24 heures avant la visite.` },
				{ h: "Pourquoi avec Mzar", list: SMALL_GROUP.fr },
			],
			faq: [
				...smallGroupFaq("fr", { duration: "4 heures", maxGuests: 7 }),
				["Quels sites comprend l'itinéraire ?", "Il commence au Jabal Thawr et sur la façade culturelle de La Mecque, passe par le Jabal al-Rahma, la source de Zubayda, la mosquée al-Khayf et le pont des Jamarat, et se termine par une pause repas au restaurant Heritage Council."],
			],
			stops: ["Jabal Thawr", "Façade culturelle de La Mecque", "Jabal al-Rahma", "Source de Zubayda", "Mosquée al-Khayf", "Pont des Jamarat", "Restaurant Heritage Council"],
		}, tr: {
			name: "Abidiye Rotası",
			intro: [
				"Sevr Dağı ve Mekke'nin kültürel cephesinden başlayıp Arafat ve Mina'nın başlıca mekânlarından geçen ve Heritage Council Restoranı'nda özgün bir Mekke yemeği molasıyla sona eren 4 saatlik zenginleştirici yolculuk.",
				"Güvenilir ve çok dilli içerikle düzenli bir rota isteyen en fazla 7 kişilik küçük gruplar için uygundur.",
			],
			sections: [
				{ h: "Neler göreceksiniz", list: ["Sevr Dağı ve Mekke'nin kültürel cephesi.", "Arafat'taki Cebel-i Rahme.", "Zübeyde Çeşmesi.", "Mina'daki Hayf Mescidi.", "Cemerat Köprüsü.", "Heritage Council Restoranı'nda Mekke yemeği molası."] },
				{ h: "Tur nasıl ilerliyor", p: `Tur 4 saat sürer. ${PICKUP.tr} Rezervasyon esnektir, onay anında verilir ve turdan 24 saat öncesine kadar iptal ücretsizdir.` },
				{ h: "Neden Mzar ile", list: SMALL_GROUP.tr },
			],
			faq: [
				...smallGroupFaq("tr", { duration: "4 saat", maxGuests: 7 }),
				["Rota hangi mekânları kapsıyor?", "Sevr Dağı ve Mekke'nin kültürel cephesinden başlar; Cebel-i Rahme, Zübeyde Çeşmesi, Hayf Mescidi ve Cemerat Köprüsü'nden geçer ve Heritage Council Restoranı'nda yemek molasıyla sona erer."],
			],
			stops: ["Sevr Dağı", "Mekke'nin kültürel cephesi", "Cebel-i Rahme", "Zübeyde Çeşmesi", "Hayf Mescidi", "Cemerat Köprüsü", "Heritage Council Restoranı"],
		}, ur: {
			name: "العابدیہ کا راستہ",
			intro: [
				"4 گھنٹے کا معلوماتی سفر جو جبلِ ثور اور مکہ کے ثقافتی محاذ سے شروع ہو کر عرفات اور منیٰ کے اہم مقامات سے گزرتا ہے، اور ہیریٹیج کونسل ریسٹورنٹ میں مکی کھانے کے وقفے پر ختم ہوتا ہے۔",
				"یہ زیادہ سے زیادہ 7 مہمانوں کے چھوٹے گروپس کے لیے موزوں ہے جو قابلِ اعتماد اور کثیر لسانی مواد کے ساتھ منظم راستہ چاہتے ہیں۔",
			],
			sections: [
				{ h: "آپ کیا دیکھیں گے", list: ["جبلِ ثور اور مکہ کا ثقافتی محاذ۔", "عرفات میں جبلِ رحمت۔", "نہرِ زبیدہ۔", "منیٰ میں مسجدِ خیف۔", "جمرات پل۔", "ہیریٹیج کونسل ریسٹورنٹ میں مکی کھانے کا وقفہ۔"] },
				{ h: "دورہ کیسے ہوتا ہے", p: `دورہ 4 گھنٹے کا ہے۔ ${PICKUP.ur} بُکنگ لچکدار، تصدیق فوری اور دورے سے 24 گھنٹے پہلے تک منسوخی مفت ہے۔` },
				{ h: "مزار کے ساتھ کیوں", list: SMALL_GROUP.ur },
			],
			faq: [
				...smallGroupFaq("ur", { duration: "4 گھنٹے", maxGuests: 7 }),
				["اس راستے میں کون سے مقامات شامل ہیں؟", "یہ جبلِ ثور اور مکہ کے ثقافتی محاذ سے شروع ہو کر جبلِ رحمت، نہرِ زبیدہ، مسجدِ خیف اور جمرات پل سے گزرتا ہے، اور ہیریٹیج کونسل ریسٹورنٹ میں کھانے کے وقفے پر ختم ہوتا ہے۔"],
			],
			stops: ["جبلِ ثور", "مکہ کا ثقافتی محاذ", "جبلِ رحمت", "نہرِ زبیدہ", "مسجدِ خیف", "جمرات پل", "ہیریٹیج کونسل ریسٹورنٹ"],
		}, ms: {
			name: "Laluan Al-Abidiyah",
			intro: [
				"Perjalanan pengayaan selama 4 jam yang bermula di Gunung Thur dan hadapan budaya Makkah, melalui mercu tanda utama Arafah dan Mina, dan berakhir dengan rehat makan masakan Makkah asli di Restoran Heritage Council.",
				"Ia sesuai untuk kumpulan kecil sehingga 7 tetamu yang mahukan laluan teratur dengan kandungan yang dipercayai dan pelbagai bahasa.",
			],
			sections: [
				{ h: "Apa yang anda lihat", list: ["Gunung Thur dan hadapan budaya Makkah.", "Jabal Rahmah di Arafah.", "Ain Zubaidah.", "Masjid al-Khaif di Mina.", "Jambatan Jamrah.", "Rehat makan masakan Makkah di Restoran Heritage Council."] },
				{ h: "Bagaimana lawatan berjalan", p: `Lawatan mengambil masa 4 jam. ${PICKUP.ms} Tempahan fleksibel, pengesahan segera dan pembatalan percuma sehingga 24 jam sebelum lawatan.` },
				{ h: "Mengapa bersama Mzar", list: SMALL_GROUP.ms },
			],
			faq: [
				...smallGroupFaq("ms", { duration: "4 jam", maxGuests: 7 }),
				["Apakah mercu tanda dalam laluan ini?", "Ia bermula di Gunung Thur dan hadapan budaya Makkah, melalui Jabal Rahmah, Ain Zubaidah, Masjid al-Khaif dan Jambatan Jamrah, dan berakhir dengan rehat makan di Restoran Heritage Council."],
			],
			stops: ["Gunung Thur", "Hadapan budaya Makkah", "Jabal Rahmah", "Ain Zubaidah", "Masjid al-Khaif", "Jambatan Jamrah", "Restoran Heritage Council"],
		}, ru: {
			name: "Маршрут аль-Абидийя",
			intro: [
				"Четырёхчасовая познавательная поездка: от горы Саур и культурного фасада Мекки через главные места Арафата и Мины к обеду с традиционной мекканской кухней в ресторане Heritage Council.",
				"Подходит небольшим группам до 7 человек, которым нужен организованный маршрут с надёжным многоязычным контентом.",
			],
			sections: [
				{ h: "Что вы увидите", list: ["Гора Саур и культурный фасад Мекки.", "Гора Джабаль ар-Рахма на Арафате.", "Источник Зубайды.", "Мечеть аль-Хайф в Мине.", "Мост Джамарат.", "Обед с мекканской кухней в ресторане Heritage Council."] },
				{ h: "Как проходит экскурсия", p: `Экскурсия длится 4 часа. ${PICKUP.ru} Гибкое бронирование, мгновенное подтверждение и бесплатная отмена за 24 часа.` },
				{ h: "Почему с Mzar", list: SMALL_GROUP.ru },
			],
			faq: [
				...smallGroupFaq("ru", { duration: "4 часа", maxGuests: 7 }),
				["Какие места входят в маршрут?", "Начало — у горы Саур и культурного фасада Мекки, далее гора Джабаль ар-Рахма, источник Зубайды, мечеть аль-Хайф и мост Джамарат, завершение — обед в ресторане Heritage Council."],
			],
			stops: ["Гора Саур", "Культурный фасад Мекки", "Джабаль ар-Рахма", "Источник Зубайды", "Мечеть аль-Хайф", "Мост Джамарат", "Ресторан Heritage Council"],
		},
	},
	107: {
		ar: {
			name: "مسار مكة المسائي",
			intro: [
				"أمسية إثرائية في مكة المكرمة لمدة 4 ساعات تجمع بين المعرفة والمتعة: معالم مكة وقصورها التاريخية ومتاحفها، وإطلالات فريدة على المسجد الحرام، مع وقت للتسوق والاسترخاء.",
				"تناسب الأصدقاء والعائلات والمجموعات الصغيرة حتى 7 أشخاص.",
			],
			sections: [
				{ h: "ماذا ترى؟", list: ["معالم مكة المكرمة وقصورها التاريخية ومتاحفها.", "إطلالات فريدة على المسجد الحرام.", "وقت مخصص للتسوق والاسترخاء."] },
				{ h: "كيف تسير الرحلة؟", p: `رحلة مسائية مدتها 4 ساعات. ${pickupAr} الحجز مرن، والتأكيد فوري، والإلغاء مجاني حتى 24 ساعة قبل الموعد.` },
				{ h: "لماذا مع مزار؟", list: smallGroupAr },
			],
			faq: smallGroupFaq("ar", { duration: "4 ساعات مسائية", maxGuests: 7 }),
			stops: ["معالم مكة التاريخية", "القصور التاريخية", "المتاحف", "إطلالة على المسجد الحرام"],
		},
		en: {
			name: "Makkah Evening Route",
			intro: [
				"A 4-hour evening in Makkah that combines knowledge and enjoyment: historical landmarks, palaces and museums, unique views of the Grand Mosque, and time for shopping and relaxation.",
				"It suits friends, families and small groups of up to 7 guests.",
			],
			sections: [
				{ h: "What you see", list: ["Makkah’s historical landmarks, palaces and museums.", "Unique views of the Grand Mosque.", "Time set aside for shopping and relaxation."] },
				{ h: "How the tour runs", p: `An evening tour of 4 hours. ${pickupEn} Booking is flexible, confirmation is instant and cancellation is free up to 24 hours before the tour.` },
				{ h: "Why with Mzar", list: smallGroupEn },
			],
			faq: smallGroupFaq("en", { duration: "4 hours in the evening", maxGuests: 7 }),
			stops: ["Historical landmarks of Makkah", "Historical palaces", "Museums", "Views of the Grand Mosque"],
		}, fr: {
			name: "Parcours du soir à La Mecque",
			intro: [
				"Une soirée de 4 heures à La Mecque qui allie savoir et plaisir : sites historiques, palais et musées, vues uniques sur la Grande Mosquée, et du temps pour le shopping et la détente.",
				"Il convient aux amis, aux familles et aux petits groupes de 7 personnes maximum.",
			],
			sections: [
				{ h: "Ce que vous verrez", list: ["Les sites historiques, palais et musées de La Mecque.", "Des vues uniques sur la Grande Mosquée.", "Du temps réservé au shopping et à la détente."] },
				{ h: "Déroulement de la visite", p: `Une visite du soir de 4 heures. ${PICKUP.fr} Réservation flexible, confirmation instantanée et annulation gratuite jusqu'à 24 heures avant la visite.` },
				{ h: "Pourquoi avec Mzar", list: SMALL_GROUP.fr },
			],
			faq: smallGroupFaq("fr", { duration: "4 heures en soirée", maxGuests: 7 }),
			stops: ["Sites historiques de La Mecque", "Palais historiques", "Musées", "Vues sur la Grande Mosquée"],
		}, tr: {
			name: "Mekke Akşam Rotası",
			intro: [
				"Bilgiyi ve keyfi birleştiren 4 saatlik bir Mekke akşamı: tarihî mekânlar, saraylar ve müzeler, Mescid-i Haram'ın eşsiz manzaraları ve alışveriş ile dinlenmeye ayrılmış zaman.",
				"Arkadaşlar, aileler ve en fazla 7 kişilik küçük gruplar için uygundur.",
			],
			sections: [
				{ h: "Neler göreceksiniz", list: ["Mekke'nin tarihî mekânları, sarayları ve müzeleri.", "Mescid-i Haram'ın eşsiz manzaraları.", "Alışveriş ve dinlenmeye ayrılmış zaman."] },
				{ h: "Tur nasıl ilerliyor", p: `4 saatlik bir akşam turu. ${PICKUP.tr} Rezervasyon esnektir, onay anında verilir ve turdan 24 saat öncesine kadar iptal ücretsizdir.` },
				{ h: "Neden Mzar ile", list: SMALL_GROUP.tr },
			],
			faq: smallGroupFaq("tr", { duration: "Akşam 4 saat", maxGuests: 7 }),
			stops: ["Mekke'nin tarihî mekânları", "Tarihî saraylar", "Müzeler", "Mescid-i Haram manzaraları"],
		}, ur: {
			name: "مکہ کا شام کا راستہ",
			intro: [
				"مکہ میں 4 گھنٹے کی شام جو علم اور تفریح کو یکجا کرتی ہے: تاریخی مقامات، محلات اور عجائب گھر، مسجد الحرام کے منفرد نظارے، اور خریداری و آرام کے لیے وقت۔",
				"یہ دوستوں، خاندانوں اور زیادہ سے زیادہ 7 مہمانوں کے چھوٹے گروپس کے لیے موزوں ہے۔",
			],
			sections: [
				{ h: "آپ کیا دیکھیں گے", list: ["مکہ کے تاریخی مقامات، محلات اور عجائب گھر۔", "مسجد الحرام کے منفرد نظارے۔", "خریداری اور آرام کے لیے مخصوص وقت۔"] },
				{ h: "دورہ کیسے ہوتا ہے", p: `شام کا 4 گھنٹے کا دورہ۔ ${PICKUP.ur} بُکنگ لچکدار، تصدیق فوری اور دورے سے 24 گھنٹے پہلے تک منسوخی مفت ہے۔` },
				{ h: "مزار کے ساتھ کیوں", list: SMALL_GROUP.ur },
			],
			faq: smallGroupFaq("ur", { duration: "شام میں 4 گھنٹے", maxGuests: 7 }),
			stops: ["مکہ کے تاریخی مقامات", "تاریخی محلات", "عجائب گھر", "مسجد الحرام کے نظارے"],
		}, ms: {
			name: "Laluan Petang Makkah",
			intro: [
				"Petang selama 4 jam di Makkah yang menggabungkan ilmu dan keseronokan: mercu tanda sejarah, istana dan muzium, pemandangan unik Masjidil Haram, serta masa untuk membeli-belah dan berehat.",
				"Ia sesuai untuk rakan, keluarga dan kumpulan kecil sehingga 7 tetamu.",
			],
			sections: [
				{ h: "Apa yang anda lihat", list: ["Mercu tanda sejarah, istana dan muzium Makkah.", "Pemandangan unik Masjidil Haram.", "Masa diperuntukkan untuk membeli-belah dan berehat."] },
				{ h: "Bagaimana lawatan berjalan", p: `Lawatan petang selama 4 jam. ${PICKUP.ms} Tempahan fleksibel, pengesahan segera dan pembatalan percuma sehingga 24 jam sebelum lawatan.` },
				{ h: "Mengapa bersama Mzar", list: SMALL_GROUP.ms },
			],
			faq: smallGroupFaq("ms", { duration: "4 jam pada waktu petang", maxGuests: 7 }),
			stops: ["Mercu tanda sejarah Makkah", "Istana bersejarah", "Muzium", "Pemandangan Masjidil Haram"],
		}, ru: {
			name: "Вечерний маршрут по Мекке",
			intro: [
				"Четырёхчасовой вечер в Мекке, сочетающий знания и отдых: исторические места, дворцы и музеи, уникальные виды на Заповедную мечеть, время для покупок и отдыха.",
				"Подходит друзьям, семьям и небольшим группам до 7 человек.",
			],
			sections: [
				{ h: "Что вы увидите", list: ["Исторические места, дворцы и музеи Мекки.", "Уникальные виды на Заповедную мечеть.", "Время для покупок и отдыха."] },
				{ h: "Как проходит экскурсия", p: `Вечерняя экскурсия на 4 часа. ${PICKUP.ru} Гибкое бронирование, мгновенное подтверждение и бесплатная отмена за 24 часа.` },
				{ h: "Почему с Mzar", list: SMALL_GROUP.ru },
			],
			faq: smallGroupFaq("ru", { duration: "4 часа вечером", maxGuests: 7 }),
			stops: ["Исторические места Мекки", "Исторические дворцы", "Музеи", "Виды на Заповедную мечеть"],
		},
	},
	122: {
		ar: {
			name: "تجربة إثرائية داخل المسجد الحرام",
			intro: [
				"تجربة إثرائية داخل المسجد الحرام تشمل زيارة متحف سياحي، ضمن جولة معتمدة بتصريح رسمي وتنظيم موثوق.",
				"مدة التجربة ساعتان و15 دقيقة، والحد الأقصى 20 مشاركًا، وتناسب الأفراد والمجموعات الصغيرة.",
			],
			sections: [
				{ h: "ما الذي تشمله التجربة؟", list: ["جولة إثرائية داخل المسجد الحرام.", "زيارة متحف سياحي.", "توثيق الزيارة وشهادة إتمام الجولة.", "تأكيد فوري وإلغاء مجاني قبل 24 ساعة."] },
				{ h: "لماذا مع مزار؟", p: "جولات مزار معتمدة بتصريح رسمي وتنظيم موثوق، مع حجز سريع وتأكيد فوري، وشهادة تحفظ لك ذكرى الزيارة." },
			],
			faq: [
				["كم مدة التجربة؟", "ساعتان و15 دقيقة."],
				["كم الحد الأقصى للمشاركين؟", "20 مشاركًا."],
				["هل الجولة معتمدة؟", "نعم، الجولة معتمدة بتصريح رسمي وتنظيم موثوق."],
				["هل يمكنني الإلغاء؟", "نعم، الإلغاء مجاني قبل 24 ساعة من الموعد، والتأكيد فوري عند الحجز."],
				["ماذا أحصل عليه بعد الجولة؟", "توثيق الزيارة وشهادة إتمام الجولة."],
			],
			stops: ["المسجد الحرام", "المتحف السياحي"],
		},
		en: {
			name: "Enrichment Experience Inside the Grand Mosque",
			intro: [
				"An enrichment experience inside the Grand Mosque that includes a tourist museum, run as an approved tour with an official permit and reliable organization.",
				"It lasts 2 hours and 15 minutes for up to 20 guests, and suits individuals and small groups.",
			],
			sections: [
				{ h: "What is included", list: ["An enrichment tour inside the Grand Mosque.", "A visit to a tourist museum.", "Visit documentation and a tour completion certificate.", "Instant confirmation and free cancellation up to 24 hours before."] },
				{ h: "Why with Mzar", p: "Mzar tours are approved with an official permit and reliable organization, with quick booking, instant confirmation and a certificate to remember the visit." },
			],
			faq: [
				["How long is the experience?", "2 hours and 15 minutes."],
				["How many guests can join?", "Up to 20 guests."],
				["Is the tour approved?", "Yes. It is an approved tour with an official permit and reliable organization."],
				["Can I cancel?", "Yes. Cancellation is free up to 24 hours before the tour, and confirmation is instant."],
				["What do I receive after the tour?", "Visit documentation and a tour completion certificate."],
			],
			stops: ["Grand Mosque", "Tourist museum"],
		}, fr: {
			name: "Expérience enrichissante à l'intérieur de la Grande Mosquée",
			intro: [
				"Une expérience enrichissante à l'intérieur de la Grande Mosquée, incluant un musée touristique, organisée comme une visite agréée avec autorisation officielle et une organisation fiable.",
				"Elle dure 2 h 15 pour 20 personnes maximum et convient aux individus comme aux petits groupes.",
			],
			sections: [
				{ h: "Ce qui est inclus", list: ["Une visite enrichissante à l'intérieur de la Grande Mosquée.", "La visite d'un musée touristique.", "Le souvenir de la visite et un certificat de participation.", "Confirmation instantanée et annulation gratuite jusqu'à 24 heures avant."] },
				{ h: "Pourquoi avec Mzar", p: "Les visites Mzar sont agréées avec une autorisation officielle et une organisation fiable, avec une réservation rapide, une confirmation instantanée et un certificat en souvenir de la visite." },
			],
			faq: [
				["Combien de temps dure l'expérience ?", "2 h 15."],
				["Combien de personnes peuvent participer ?", "Jusqu'à 20 personnes."],
				["La visite est-elle agréée ?", "Oui. Il s'agit d'une visite agréée avec autorisation officielle et organisation fiable."],
				["Puis-je annuler ?", "Oui. L'annulation est gratuite jusqu'à 24 heures avant la visite, et la confirmation est instantanée."],
				["Que vais-je recevoir après la visite ?", "Le souvenir de la visite et un certificat de participation."],
			],
			stops: ["Grande Mosquée", "Musée touristique"],
		}, tr: {
			name: "Mescid-i Haram İçinde Zenginleştirici Deneyim",
			intro: [
				"Resmî izinli ve güvenilir organizasyonlu onaylı bir tur olarak yürütülen, bir turistik müze ziyaretini de içeren Mescid-i Haram içinde zenginleştirici bir deneyim.",
				"En fazla 20 misafir için 2 saat 15 dakika sürer ve bireyler ile küçük gruplar için uygundur.",
			],
			sections: [
				{ h: "Neler dahil", list: ["Mescid-i Haram içinde zenginleştirici bir tur.", "Bir turistik müze ziyareti.", "Ziyaret belgeleme ve tur tamamlama sertifikası.", "Anında onay ve 24 saat öncesine kadar ücretsiz iptal."] },
				{ h: "Neden Mzar ile", p: "Mzar turları resmî izinli ve güvenilir organizasyonla onaylıdır; hızlı rezervasyon, anında onay ve ziyaretin hatırası olarak bir sertifika sunar." },
			],
			faq: [
				["Deneyim ne kadar sürüyor?", "2 saat 15 dakika."],
				["Kaç misafir katılabilir?", "En fazla 20 misafir."],
				["Tur onaylı mı?", "Evet. Resmî izinli ve güvenilir organizasyonlu onaylı bir turdur."],
				["İptal edebilir miyim?", "Evet. Turdan 24 saat öncesine kadar iptal ücretsizdir ve onay anında verilir."],
				["Turdan sonra ne alacağım?", "Ziyaret belgeleme ve tur tamamlama sertifikası."],
			],
			stops: ["Mescid-i Haram", "Turistik müze"],
		}, ur: {
			name: "مسجد الحرام کے اندر معلوماتی تجربہ",
			intro: [
				"مسجد الحرام کے اندر ایک معلوماتی تجربہ جس میں ایک سیاحتی عجائب گھر بھی شامل ہے، سرکاری اجازت نامے اور قابلِ اعتماد انتظام کے ساتھ منظور شدہ دورے کی صورت میں۔",
				"یہ زیادہ سے زیادہ 20 مہمانوں کے لیے 2 گھنٹے 15 منٹ کا ہے، اور انفرادی زائرین اور چھوٹے گروپس کے لیے موزوں ہے۔",
			],
			sections: [
				{ h: "کیا شامل ہے", list: ["مسجد الحرام کے اندر ایک معلوماتی دورہ۔", "ایک سیاحتی عجائب گھر کی سیر۔", "زیارت کی دستاویز اور دورے کی تکمیل کا سرٹیفکیٹ۔", "فوری تصدیق اور 24 گھنٹے پہلے تک مفت منسوخی۔"] },
				{ h: "مزار کے ساتھ کیوں", p: "مزار کے دورے سرکاری اجازت نامے اور قابلِ اعتماد انتظام کے ساتھ منظور شدہ ہیں، فوری بُکنگ، فوری تصدیق اور زیارت کی یاد میں سرٹیفکیٹ کے ساتھ۔" },
			],
			faq: [
				["یہ تجربہ کتنا لمبا ہے؟", "2 گھنٹے 15 منٹ۔"],
				["کتنے مہمان شامل ہو سکتے ہیں؟", "زیادہ سے زیادہ 20 مہمان۔"],
				["کیا یہ دورہ منظور شدہ ہے؟", "جی ہاں۔ یہ سرکاری اجازت نامے اور قابلِ اعتماد انتظام کے ساتھ منظور شدہ دورہ ہے۔"],
				["کیا میں منسوخ کر سکتا ہوں؟", "جی ہاں۔ دورے سے 24 گھنٹے پہلے تک منسوخی مفت ہے، اور تصدیق فوری ہوتی ہے۔"],
				["دورے کے بعد مجھے کیا ملے گا؟", "زیارت کی دستاویز اور دورے کی تکمیل کا سرٹیفکیٹ۔"],
			],
			stops: ["مسجد الحرام", "سیاحتی عجائب گھر"],
		}, ms: {
			name: "Pengalaman Pengayaan di Dalam Masjidil Haram",
			intro: [
				"Pengalaman pengayaan di dalam Masjidil Haram yang merangkumi muzium pelancongan, dijalankan sebagai lawatan yang diluluskan dengan permit rasmi dan organisasi yang dipercayai.",
				"Ia mengambil masa 2 jam 15 minit untuk sehingga 20 tetamu, dan sesuai untuk individu serta kumpulan kecil.",
			],
			sections: [
				{ h: "Apa yang termasuk", list: ["Lawatan pengayaan di dalam Masjidil Haram.", "Lawatan ke muzium pelancongan.", "Dokumentasi lawatan dan sijil penyertaan lawatan.", "Pengesahan segera dan pembatalan percuma sehingga 24 jam sebelum."] },
				{ h: "Mengapa bersama Mzar", p: "Lawatan Mzar diluluskan dengan permit rasmi dan organisasi yang dipercayai, dengan tempahan pantas, pengesahan segera dan sijil sebagai kenangan lawatan." },
			],
			faq: [
				["Berapa lama pengalaman ini?", "2 jam 15 minit."],
				["Berapa ramai tetamu boleh menyertai?", "Sehingga 20 tetamu."],
				["Adakah lawatan ini diluluskan?", "Ya. Ia lawatan yang diluluskan dengan permit rasmi dan organisasi yang dipercayai."],
				["Bolehkah saya membatalkan?", "Ya. Pembatalan percuma sehingga 24 jam sebelum lawatan, dan pengesahan adalah segera."],
				["Apakah yang saya terima selepas lawatan?", "Dokumentasi lawatan dan sijil penyertaan lawatan."],
			],
			stops: ["Masjidil Haram", "Muzium pelancongan"],
		}, ru: {
			name: "Познавательная программа внутри Заповедной мечети",
			intro: [
				"Познавательная программа внутри Заповедной мечети с посещением музея — одобренный тур с официальным разрешением и надёжной организацией.",
				"Длительность — 2 часа 15 минут, до 20 гостей; подходит индивидуальным гостям и небольшим группам.",
			],
			sections: [
				{ h: "Что включено", list: ["Познавательная экскурсия внутри Заповедной мечети.", "Посещение музея.", "Фото на память и сертификат о прохождении экскурсии.", "Мгновенное подтверждение и бесплатная отмена за 24 часа."] },
				{ h: "Почему с Mzar", p: "Экскурсии Mzar одобрены, проводятся с официальным разрешением и надёжной организацией: быстрое бронирование, мгновенное подтверждение и сертификат на память." },
			],
			faq: [
				["Сколько длится программа?", "2 часа 15 минут."],
				["Сколько гостей может участвовать?", "До 20 гостей."],
				["Тур одобрен официально?", "Да. Это одобренный тур с официальным разрешением и надёжной организацией."],
				["Можно ли отменить?", "Да. Бесплатная отмена — не позднее чем за 24 часа, подтверждение мгновенное."],
				["Что я получу после экскурсии?", "Фото на память и сертификат о прохождении экскурсии."],
			],
			stops: ["Заповедная мечеть", "Музей"],
		},
	},
	87: {
		ar: {
			name: "جولة إثرائية داخل المسجد النبوي",
			intro: [
				"نتعرف خلال الجولة على أبرز معالم المسجد النبوي الشريف حيث عبق السيرة النبوية، ضمن جولة معتمدة بتصريح رسمي وتنظيم موثوق.",
				"مدة الجولة ساعة و30 دقيقة، والحد الأقصى 25 مشاركًا.",
			],
			sections: [
				{ h: "ما الذي تشمله الجولة؟", list: ["جولة إثرائية بأبرز معالم المسجد النبوي الشريف.", "توثيق الزيارة وشهادة إتمام الجولة.", "تأكيد فوري وإلغاء مجاني قبل 24 ساعة."] },
				{ h: "لماذا مع مزار؟", p: "جولات مزار معتمدة بتصريح رسمي وتنظيم موثوق، تربط المكان بالسيرة النبوية في تجربة منظمة." },
			],
			faq: [
				["كم مدة الجولة؟", "ساعة و30 دقيقة."],
				["كم الحد الأقصى للمشاركين؟", "25 مشاركًا."],
				["هل الجولة معتمدة؟", "نعم، الجولة معتمدة بتصريح رسمي وتنظيم موثوق."],
				["هل يمكنني الإلغاء؟", "نعم، الإلغاء مجاني قبل 24 ساعة من الموعد، والتأكيد فوري عند الحجز."],
				["ماذا أحصل عليه بعد الجولة؟", "توثيق الزيارة وشهادة إتمام الجولة."],
			],
			stops: ["المسجد النبوي الشريف"],
		},
		en: {
			name: "Enrichment Tour Inside the Prophet’s Mosque",
			intro: [
				"Discover the most prominent landmarks of the Prophet’s Mosque, where the Prophet’s biography comes alive, on an approved tour with an official permit and reliable organization.",
				"The tour lasts 1 hour and 30 minutes for up to 25 guests.",
			],
			sections: [
				{ h: "What is included", list: ["An enrichment tour of the Prophet’s Mosque’s main landmarks.", "Visit documentation and a tour completion certificate.", "Instant confirmation and free cancellation up to 24 hours before."] },
				{ h: "Why with Mzar", p: "Mzar tours are approved with an official permit and reliable organization, connecting the place with the Prophet’s biography in an organized visit." },
			],
			faq: [
				["How long is the tour?", "1 hour and 30 minutes."],
				["How many guests can join?", "Up to 25 guests."],
				["Is the tour approved?", "Yes. It is an approved tour with an official permit and reliable organization."],
				["Can I cancel?", "Yes. Cancellation is free up to 24 hours before the tour, and confirmation is instant."],
				["What do I receive after the tour?", "Visit documentation and a tour completion certificate."],
			],
			stops: ["Prophet’s Mosque"],
		}, fr: {
			name: "Visite enrichissante à l'intérieur de la Mosquée du Prophète",
			intro: [
				"Découvrez les sites les plus marquants de la Mosquée du Prophète, où la Sîra prend vie, lors d'une visite agréée avec autorisation officielle et organisation fiable.",
				"La visite dure 1 h 30 pour 25 personnes maximum.",
			],
			sections: [
				{ h: "Ce qui est inclus", list: ["Une visite enrichissante des principaux sites de la Mosquée du Prophète.", "Le souvenir de la visite et un certificat de participation.", "Confirmation instantanée et annulation gratuite jusqu'à 24 heures avant."] },
				{ h: "Pourquoi avec Mzar", p: "Les visites Mzar sont agréées avec une autorisation officielle et une organisation fiable, et relient le lieu à la Sîra lors d'une visite organisée." },
			],
			faq: [
				["Combien de temps dure la visite ?", "1 h 30."],
				["Combien de personnes peuvent participer ?", "Jusqu'à 25 personnes."],
				["La visite est-elle agréée ?", "Oui. Il s'agit d'une visite agréée avec autorisation officielle et organisation fiable."],
				["Puis-je annuler ?", "Oui. L'annulation est gratuite jusqu'à 24 heures avant la visite, et la confirmation est instantanée."],
				["Que vais-je recevoir après la visite ?", "Le souvenir de la visite et un certificat de participation."],
			],
			stops: ["Mosquée du Prophète"],
		}, tr: {
			name: "Mescid-i Nebevî İçinde Zenginleştirici Tur",
			intro: [
				"Siyer-i Nebî'nin hayat bulduğu Mescid-i Nebevî'nin en önemli mekânlarını resmî izinli ve güvenilir organizasyonlu onaylı bir turla keşfedin.",
				"Tur, en fazla 25 misafir için 1 saat 30 dakika sürer.",
			],
			sections: [
				{ h: "Neler dahil", list: ["Mescid-i Nebevî'nin başlıca mekânlarını kapsayan zenginleştirici bir tur.", "Ziyaret belgeleme ve tur tamamlama sertifikası.", "Anında onay ve 24 saat öncesine kadar ücretsiz iptal."] },
				{ h: "Neden Mzar ile", p: "Mzar turları resmî izinli ve güvenilir organizasyonla onaylıdır; düzenli bir ziyaretle mekânı Siyer-i Nebî ile buluşturur." },
			],
			faq: [
				["Tur ne kadar sürüyor?", "1 saat 30 dakika."],
				["Kaç misafir katılabilir?", "En fazla 25 misafir."],
				["Tur onaylı mı?", "Evet. Resmî izinli ve güvenilir organizasyonlu onaylı bir turdur."],
				["İptal edebilir miyim?", "Evet. Turdan 24 saat öncesine kadar iptal ücretsizdir ve onay anında verilir."],
				["Turdan sonra ne alacağım?", "Ziyaret belgeleme ve tur tamamlama sertifikası."],
			],
			stops: ["Mescid-i Nebevî"],
		}, ur: {
			name: "مسجد نبوی کے اندر معلوماتی دورہ",
			intro: [
				"مسجد نبوی کے نمایاں ترین مقامات دیکھیں، جہاں سیرتِ نبوی زندہ ہو جاتی ہے، سرکاری اجازت نامے اور قابلِ اعتماد انتظام کے ساتھ منظور شدہ دورے میں۔",
				"دورہ زیادہ سے زیادہ 25 مہمانوں کے لیے ڈیڑھ گھنٹے کا ہے۔",
			],
			sections: [
				{ h: "کیا شامل ہے", list: ["مسجد نبوی کے اہم مقامات کا معلوماتی دورہ۔", "زیارت کی دستاویز اور دورے کی تکمیل کا سرٹیفکیٹ۔", "فوری تصدیق اور 24 گھنٹے پہلے تک مفت منسوخی۔"] },
				{ h: "مزار کے ساتھ کیوں", p: "مزار کے دورے سرکاری اجازت نامے اور قابلِ اعتماد انتظام کے ساتھ منظور شدہ ہیں، جو منظم زیارت میں مقام کو سیرتِ نبوی سے جوڑتے ہیں۔" },
			],
			faq: [
				["دورہ کتنا لمبا ہے؟", "1 گھنٹہ 30 منٹ۔"],
				["کتنے مہمان شامل ہو سکتے ہیں؟", "زیادہ سے زیادہ 25 مہمان۔"],
				["کیا یہ دورہ منظور شدہ ہے؟", "جی ہاں۔ یہ سرکاری اجازت نامے اور قابلِ اعتماد انتظام کے ساتھ منظور شدہ دورہ ہے۔"],
				["کیا میں منسوخ کر سکتا ہوں؟", "جی ہاں۔ دورے سے 24 گھنٹے پہلے تک منسوخی مفت ہے، اور تصدیق فوری ہوتی ہے۔"],
				["دورے کے بعد مجھے کیا ملے گا؟", "زیارت کی دستاویز اور دورے کی تکمیل کا سرٹیفکیٹ۔"],
			],
			stops: ["مسجد نبوی"],
		}, ms: {
			name: "Lawatan Pengayaan di Dalam Masjid Nabawi",
			intro: [
				"Terokai mercu tanda paling terkenal di Masjid Nabawi, tempat sirah Nabi dihidupkan, dalam lawatan yang diluluskan dengan permit rasmi dan organisasi yang dipercayai.",
				"Lawatan mengambil masa 1 jam 30 minit untuk sehingga 25 tetamu.",
			],
			sections: [
				{ h: "Apa yang termasuk", list: ["Lawatan pengayaan ke mercu tanda utama Masjid Nabawi.", "Dokumentasi lawatan dan sijil penyertaan lawatan.", "Pengesahan segera dan pembatalan percuma sehingga 24 jam sebelum."] },
				{ h: "Mengapa bersama Mzar", p: "Lawatan Mzar diluluskan dengan permit rasmi dan organisasi yang dipercayai, menghubungkan tempat ini dengan sirah Nabi dalam lawatan yang teratur." },
			],
			faq: [
				["Berapa lama lawatan ini?", "1 jam 30 minit."],
				["Berapa ramai tetamu boleh menyertai?", "Sehingga 25 tetamu."],
				["Adakah lawatan ini diluluskan?", "Ya. Ia lawatan yang diluluskan dengan permit rasmi dan organisasi yang dipercayai."],
				["Bolehkah saya membatalkan?", "Ya. Pembatalan percuma sehingga 24 jam sebelum lawatan, dan pengesahan adalah segera."],
				["Apakah yang saya terima selepas lawatan?", "Dokumentasi lawatan dan sijil penyertaan lawatan."],
			],
			stops: ["Masjid Nabawi"],
		}, ru: {
			name: "Познавательная экскурсия внутри Мечети Пророка",
			intro: [
				"Откройте главные места Мечети Пророка, где оживает история жизни Пророка, на одобренной экскурсии с официальным разрешением и надёжной организацией.",
				"Экскурсия длится 1 час 30 минут, до 25 гостей.",
			],
			sections: [
				{ h: "Что включено", list: ["Познавательная экскурсия по главным местам Мечети Пророка.", "Фото на память и сертификат о прохождении экскурсии.", "Мгновенное подтверждение и бесплатная отмена за 24 часа."] },
				{ h: "Почему с Mzar", p: "Экскурсии Mzar одобрены, проводятся с официальным разрешением и связывают место с жизнеописанием Пророка в организованном формате." },
			],
			faq: [
				["Сколько длится экскурсия?", "1 час 30 минут."],
				["Сколько гостей может участвовать?", "До 25 гостей."],
				["Тур одобрен официально?", "Да. Это одобренный тур с официальным разрешением и надёжной организацией."],
				["Можно ли отменить?", "Да. Бесплатная отмена — не позднее чем за 24 часа, подтверждение мгновенное."],
				["Что я получу после экскурсии?", "Фото на память и сертификат о прохождении экскурсии."],
			],
			stops: ["Мечеть Пророка"],
		},
	},
	73: {
		ar: {
			name: "دروب الهجرة الأولى",
			intro: [
				"جولة تاريخية في المدينة المنورة إلى دار الهجرة الأولى حيث نزل رسول الله ﷺ، تتبع دروب الهجرة الأولى بقصص إثرائية معتمدة وروايات موثوقة.",
				"مدة الجولة ساعتان و5 دقائق، في مجموعة صغيرة لا تتجاوز 7 أشخاص.",
			],
			sections: [
				{ h: "كيف تسير الجولة؟", p: "يصل السائق إلى موقعك في المدينة المنورة أينما كنت. الحجز مرن، والتأكيد فوري، والإلغاء مجاني حتى 24 ساعة قبل الموعد." },
				{ h: "لماذا مع مزار؟", list: smallGroupAr },
			],
			faq: smallGroupFaq("ar", { duration: "ساعتان و5 دقائق", maxGuests: 7 }).map(([q, a]) =>
				q === "أين نقطة اللقاء؟" ? [q, "يصل السائق إلى موقعك في المدينة المنورة أينما كنت."] : [q, a],
			),
			stops: ["دار الهجرة الأولى"],
		},
		en: {
			name: "The First Migration Paths",
			intro: [
				"A historical tour in Al-Madinah Al-Munawwarah to the first home of the Hijrah, where the Messenger of Allah ﷺ arrived, following the first migration paths with approved enrichment stories and reliable accounts.",
				"The tour lasts 2 hours and 5 minutes, in a small group of up to 7 guests.",
			],
			sections: [
				{ h: "How the tour runs", p: "Your driver picks you up from your location in Madinah. Booking is flexible, confirmation is instant and cancellation is free up to 24 hours before the tour." },
				{ h: "Why with Mzar", list: smallGroupEn },
			],
			faq: smallGroupFaq("en", { duration: "2 hours and 5 minutes", maxGuests: 7 }).map(([q, a]) =>
				q === "Where is the meeting point?" ? [q, "Your driver picks you up from your location in Madinah."] : [q, a],
			),
			stops: ["First home of the Hijrah"],
		}, fr: {
			name: "Les chemins de la première Hégire",
			intro: [
				"Une visite historique à Médine jusqu'à la première demeure de l'Hégire, où arriva le Messager d'Allah ﷺ, sur les chemins de la première Hégire, avec des récits enrichissants validés et des sources fiables.",
				"La visite dure 2 h 05, en petit groupe de 7 personnes maximum.",
			],
			sections: [
				{ h: "Déroulement de la visite", p: "Votre chauffeur vient vous chercher à votre adresse à Médine. Réservation flexible, confirmation instantanée et annulation gratuite jusqu'à 24 heures avant la visite." },
				{ h: "Pourquoi avec Mzar", list: SMALL_GROUP.fr },
			],
			faq: smallGroupFaq("fr", { duration: "2 h 05", maxGuests: 7 }).map(([q, a]) =>
				q === "Où se trouve le point de rendez-vous ?" ? [q, "Votre chauffeur vient vous chercher à votre adresse à Médine."] : [q, a],
			),
			stops: ["Première demeure de l'Hégire"],
		}, tr: {
			name: "İlk Hicret Yolları",
			intro: [
				"Medine-i Münevvere'de, Allah Resulü ﷺ'in vardığı ilk hicret evine, ilk hicret yollarını izleyerek onaylı zenginleştirici anlatılar ve güvenilir rivayetlerle tarihî bir tur.",
				"Tur, en fazla 7 kişilik küçük bir grupla 2 saat 5 dakika sürer.",
			],
			sections: [
				{ h: "Tur nasıl ilerliyor", p: "Sürücünüz sizi Medine'deki bulunduğunuz yerden alır. Rezervasyon esnektir, onay anında verilir ve turdan 24 saat öncesine kadar iptal ücretsizdir." },
				{ h: "Neden Mzar ile", list: SMALL_GROUP.tr },
			],
			faq: smallGroupFaq("tr", { duration: "2 saat 5 dakika", maxGuests: 7 }).map(([q, a]) =>
				q === "Buluşma noktası nerede?" ? [q, "Sürücünüz sizi Medine'deki bulunduğunuz yerden alır."] : [q, a],
			),
			stops: ["İlk hicret evi"],
		}, ur: {
			name: "پہلی ہجرت کے راستے",
			intro: [
				"مدینہ منورہ میں ہجرت کے پہلے گھر تک ایک تاریخی دورہ، جہاں رسول اللہ ﷺ تشریف لائے، پہلی ہجرت کے راستوں پر منظور شدہ معلوماتی کہانیوں اور مستند روایات کے ساتھ۔",
				"دورہ 2 گھنٹے 5 منٹ کا ہے، زیادہ سے زیادہ 7 مہمانوں کے چھوٹے گروپ میں۔",
			],
			sections: [
				{ h: "دورہ کیسے ہوتا ہے", p: "آپ کا ڈرائیور آپ کو مدینہ میں آپ کی جگہ سے لیتا ہے۔ بُکنگ لچکدار، تصدیق فوری اور دورے سے 24 گھنٹے پہلے تک منسوخی مفت ہے۔" },
				{ h: "مزار کے ساتھ کیوں", list: SMALL_GROUP.ur },
			],
			faq: smallGroupFaq("ur", { duration: "2 گھنٹے 5 منٹ", maxGuests: 7 }).map(([q, a]) =>
				q === "ملاقات کی جگہ کہاں ہے؟" ? [q, "آپ کا ڈرائیور آپ کو مدینہ میں آپ کی جگہ سے لیتا ہے۔"] : [q, a],
			),
			stops: ["ہجرت کا پہلا گھر"],
		}, ms: {
			name: "Laluan Hijrah Pertama",
			intro: [
				"Lawatan sejarah di Al-Madinah Al-Munawwarah ke rumah pertama hijrah tempat Rasulullah ﷺ tiba, menjejaki laluan hijrah pertama dengan kisah pengayaan yang diluluskan dan riwayat yang dipercayai.",
				"Lawatan mengambil masa 2 jam 5 minit, dalam kumpulan kecil sehingga 7 tetamu.",
			],
			sections: [
				{ h: "Bagaimana lawatan berjalan", p: "Pemandu anda akan mengambil anda dari lokasi anda di Madinah. Tempahan fleksibel, pengesahan segera dan pembatalan percuma sehingga 24 jam sebelum lawatan." },
				{ h: "Mengapa bersama Mzar", list: SMALL_GROUP.ms },
			],
			faq: smallGroupFaq("ms", { duration: "2 jam 5 minit", maxGuests: 7 }).map(([q, a]) =>
				q === "Di manakah tempat pertemuan?" ? [q, "Pemandu anda akan mengambil anda dari lokasi anda di Madinah."] : [q, a],
			),
			stops: ["Rumah pertama hijrah"],
		}, ru: {
			name: "Пути первой хиджры",
			intro: [
				"Историческая экскурсия по Медине к первому дому хиджры, куда прибыл Посланник Аллаха ﷺ, — путями первой хиджры, с выверенными рассказами и достоверными источниками.",
				"Экскурсия длится 2 часа 5 минут, в небольшой группе до 7 человек.",
			],
			sections: [
				{ h: "Как проходит экскурсия", p: "Водитель заберёт вас с вашего адреса в Медине. Гибкое бронирование, мгновенное подтверждение и бесплатная отмена за 24 часа." },
				{ h: "Почему с Mzar", list: SMALL_GROUP.ru },
			],
			faq: smallGroupFaq("ru", { duration: "2 часа 5 минут", maxGuests: 7 }).map(([q, a]) =>
				q === "Где место встречи?" ? [q, "Водитель заберёт вас с вашего адреса в Медине."] : [q, a],
			),
			stops: ["Первый дом хиджры"],
		},
	},
	74: {
		ar: {
			name: "جولة موقع غزوة أحد",
			intro: [
				"جولة تاريخية إلى موقع غزوة أحد، إحدى أهم غزوات النبي ﷺ، وموقع استشهاد سيد الشهداء حمزة بن عبدالمطلب رضي الله عنه، بقصص إثرائية معتمدة وروايات موثوقة.",
				"مدة الجولة 3 ساعات، وتناسب العائلات ومجموعات الأصدقاء حتى 7 أشخاص.",
			],
			sections: [
				{ h: "كيف تسير الجولة؟", p: "يصل السائق إلى موقعك في المدينة المنورة أينما كنت. الحجز مرن، والتأكيد فوري، والإلغاء مجاني حتى 24 ساعة قبل الموعد." },
				{ h: "لماذا مع مزار؟", list: smallGroupAr },
			],
			faq: smallGroupFaq("ar", { duration: "3 ساعات", maxGuests: 7 }).map(([q, a]) =>
				q === "أين نقطة اللقاء؟" ? [q, "يصل السائق إلى موقعك في المدينة المنورة أينما كنت."] : [q, a],
			),
			stops: ["موقع غزوة أحد"],
		},
		en: {
			name: "Battle of Uhud Sites Tour",
			intro: [
				"A historical tour to the site of the Battle of Uhud, one of the most significant battles of the Prophet ﷺ and the place where the Master of Martyrs, Hamzah ibn Abd al-Muttalib, was martyred, with approved enrichment stories and reliable accounts.",
				"The tour lasts 3 hours and suits families and groups of friends of up to 7 guests.",
			],
			sections: [
				{ h: "How the tour runs", p: "Your driver picks you up from your location in Madinah. Booking is flexible, confirmation is instant and cancellation is free up to 24 hours before the tour." },
				{ h: "Why with Mzar", list: smallGroupEn },
			],
			faq: smallGroupFaq("en", { duration: "3 hours", maxGuests: 7 }).map(([q, a]) =>
				q === "Where is the meeting point?" ? [q, "Your driver picks you up from your location in Madinah."] : [q, a],
			),
			stops: ["Site of the Battle of Uhud"],
		}, fr: {
			name: "Visite des sites de la bataille d'Uhud",
			intro: [
				"Une visite historique sur le site de la bataille d'Uhud, l'une des batailles les plus importantes du Prophète ﷺ, où tomba en martyr le maître des martyrs, Hamza ibn 'Abd al-Muttalib, avec des récits enrichissants validés et des sources fiables.",
				"La visite dure 3 heures et convient aux familles et aux groupes d'amis de 7 personnes maximum.",
			],
			sections: [
				{ h: "Déroulement de la visite", p: "Votre chauffeur vient vous chercher à votre adresse à Médine. Réservation flexible, confirmation instantanée et annulation gratuite jusqu'à 24 heures avant la visite." },
				{ h: "Pourquoi avec Mzar", list: SMALL_GROUP.fr },
			],
			faq: smallGroupFaq("fr", { duration: "3 heures", maxGuests: 7 }).map(([q, a]) =>
				q === "Où se trouve le point de rendez-vous ?" ? [q, "Votre chauffeur vient vous chercher à votre adresse à Médine."] : [q, a],
			),
			stops: ["Site de la bataille d'Uhud"],
		}, tr: {
			name: "Uhud Savaşı Mekânları Turu",
			intro: [
				"Peygamber ﷺ'in en önemli savaşlarından biri olan ve Seyyidü'ş-Şühedâ Hz. Hamza bin Abdülmuttalib'in şehit düştüğü Uhud Savaşı mekânına onaylı zenginleştirici anlatılar ve güvenilir rivayetlerle tarihî bir tur.",
				"Tur 3 saat sürer ve en fazla 7 kişilik aileler ile arkadaş grupları için uygundur.",
			],
			sections: [
				{ h: "Tur nasıl ilerliyor", p: "Sürücünüz sizi Medine'deki bulunduğunuz yerden alır. Rezervasyon esnektir, onay anında verilir ve turdan 24 saat öncesine kadar iptal ücretsizdir." },
				{ h: "Neden Mzar ile", list: SMALL_GROUP.tr },
			],
			faq: smallGroupFaq("tr", { duration: "3 saat", maxGuests: 7 }).map(([q, a]) =>
				q === "Buluşma noktası nerede?" ? [q, "Sürücünüz sizi Medine'deki bulunduğunuz yerden alır."] : [q, a],
			),
			stops: ["Uhud Savaşı mekânı"],
		}, ur: {
			name: "غزوۂ اُحد کے مقامات کا دورہ",
			intro: [
				"غزوۂ اُحد کے مقام کا تاریخی دورہ، جو نبی کریم ﷺ کے اہم ترین غزوات میں سے ہے اور جہاں سید الشہداء حضرت حمزہ بن عبدالمطلب شہید ہوئے، منظور شدہ معلوماتی کہانیوں اور مستند روایات کے ساتھ۔",
				"دورہ 3 گھنٹے کا ہے اور زیادہ سے زیادہ 7 مہمانوں کے خاندانوں اور دوستوں کے گروپس کے لیے موزوں ہے۔",
			],
			sections: [
				{ h: "دورہ کیسے ہوتا ہے", p: "آپ کا ڈرائیور آپ کو مدینہ میں آپ کی جگہ سے لیتا ہے۔ بُکنگ لچکدار، تصدیق فوری اور دورے سے 24 گھنٹے پہلے تک منسوخی مفت ہے۔" },
				{ h: "مزار کے ساتھ کیوں", list: SMALL_GROUP.ur },
			],
			faq: smallGroupFaq("ur", { duration: "3 گھنٹے", maxGuests: 7 }).map(([q, a]) =>
				q === "ملاقات کی جگہ کہاں ہے؟" ? [q, "آپ کا ڈرائیور آپ کو مدینہ میں آپ کی جگہ سے لیتا ہے۔"] : [q, a],
			),
			stops: ["غزوۂ اُحد کا مقام"],
		}, ms: {
			name: "Lawatan Tapak Perang Uhud",
			intro: [
				"Lawatan sejarah ke tapak Perang Uhud, salah satu peperangan terpenting Nabi ﷺ dan tempat gugurnya Penghulu Para Syuhada, Hamzah ibn 'Abd al-Muttalib, dengan kisah pengayaan yang diluluskan dan riwayat yang dipercayai.",
				"Lawatan mengambil masa 3 jam dan sesuai untuk keluarga serta kumpulan rakan sehingga 7 tetamu.",
			],
			sections: [
				{ h: "Bagaimana lawatan berjalan", p: "Pemandu anda akan mengambil anda dari lokasi anda di Madinah. Tempahan fleksibel, pengesahan segera dan pembatalan percuma sehingga 24 jam sebelum lawatan." },
				{ h: "Mengapa bersama Mzar", list: SMALL_GROUP.ms },
			],
			faq: smallGroupFaq("ms", { duration: "3 jam", maxGuests: 7 }).map(([q, a]) =>
				q === "Di manakah tempat pertemuan?" ? [q, "Pemandu anda akan mengambil anda dari lokasi anda di Madinah."] : [q, a],
			),
			stops: ["Tapak Perang Uhud"],
		}, ru: {
			name: "Тур по местам битвы при Ухуде",
			intro: [
				"Историческая экскурсия на место битвы при Ухуде — одной из важнейших битв Пророка ﷺ, где пал Господин мучеников Хамза ибн Абд аль-Мутталиб, — с выверенными рассказами и достоверными источниками.",
				"Экскурсия длится 3 часа и подходит семьям и компаниям друзей до 7 человек.",
			],
			sections: [
				{ h: "Как проходит экскурсия", p: "Водитель заберёт вас с вашего адреса в Медине. Гибкое бронирование, мгновенное подтверждение и бесплатная отмена за 24 часа." },
				{ h: "Почему с Mzar", list: SMALL_GROUP.ru },
			],
			faq: smallGroupFaq("ru", { duration: "3 часа", maxGuests: 7 }).map(([q, a]) =>
				q === "Где место встречи?" ? [q, "Водитель заберёт вас с вашего адреса в Медине."] : [q, a],
			),
			stops: ["Место битвы при Ухуде"],
		},
	},
};

export function getTripSeoContent(id, lang) {
	const entry = tripSeoContent[String(id)];
	return entry ? entry[(lang)] : null;
}
