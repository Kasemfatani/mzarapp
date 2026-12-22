// Commercial landing page "Madinah Ziyarat Tour" (search intent: «مزارات المدينة المنورة», "Madinah ziyarat").
// 22 Dec 2026. Facts only from Mzar's own data: the private routes (Uhud, Hijrah trails) start from the
// visitor's residence, priced per vehicle; the Prophet's Mosque tour is a guided group tour with its own
// booking page. Prices, durations, places and ratings come from the API at render.

export const MADINAH_TOURS = [
	{ id: 74, kind: "private" },
	{ id: 73, kind: "private" },
	{ id: 87, kind: "guided", bookHref: "/experiences/prophets-mosque-guided-tour" },
];

export const MADINAH_LOCALES = ["ar", "en", "fr", "tr", "ur", "ms", "ru"];

export const madinahContent = {
	ar: {
		metaTitle: "مزارات المدينة المنورة: جولة خاصة من فندقك | مزار",
		metaDescription:
			"احجز جولة مزارات المدينة المنورة: جبل أحد ومقبرة شهداء أحد، ومسارات الهجرة وآبارها، وجولة المسجد النبوي. سيارة خاصة من مقر إقامتك في الوقت الذي تختاره، مع جهة مرخصة.",
		eyebrow: "مزارات المدينة المنورة",
		h1: "جولة مزارات المدينة المنورة",
		lead:
			"زُر مواقع السيرة النبوية في المدينة مع جهة سعودية مرخصة: سيارة خاصة لعائلتك تستقبلك من مقر إقامتك إلى جبل أحد أو مسارات الهجرة، وجولة إرشادية داخل المسجد النبوي.",
		heroPoints: ["الاستقبال من مقر إقامتك في الجولات الخاصة", "تختار اليوم والساعة", "إرشاد بـ8 لغات", "إلغاء مجاني حتى 24 ساعة قبل الجولة"],
		ctaPrimary: "اختر جولتك",
		ctaSecondary: "اسألنا عبر واتساب",
		licence: "مرخصة من وزارة السياحة · رقم الترخيص 73104705",

		chooseTitle: "أي جولة تناسبك في المدينة؟",
		chooseLead: "الأسعار شاملة الضريبة. أسعار الجولات الخاصة محسوبة لسيارة من 4 أشخاص، وتحجز السيارة كاملة لعائلتك أو مجموعتك.",
		from: "من",
		perPerson: "للفرد",
		basedOn4: "على أساس 4 أشخاص",
		hours: "المدة",
		places: "المواقع",
		reviews: (n) => `${n} تقييم`,
		bookHere: "احجز هذه الجولة",
		details: "التفاصيل كاملة",
		kindLabel: { private: "سيارة خاصة · لمجموعتك فقط", guided: "جولة إرشادية · داخل المسجد النبوي" },

		compareTitle: "الجولة الخاصة أم جولة المسجد النبوي؟",
		compareCols: ["", "جبل أحد ومسارات الهجرة", "جولة المسجد النبوي"],
		compareRows: [
			["من معك", "عائلتك أو مجموعتك فقط", "مجموعة حتى 25 زائراً"],
			["الانطلاق", "من مقر إقامتك في المدينة", "معرض عمارة المسجد النبوي"],
			["المواعيد", "تختار اليوم والساعة", "مواعيد محددة تُفتح تباعاً"],
			["السعر", "للسيارة، شامل الضريبة", "للفرد، شامل الضريبة"],
			["ما تراه", "مواقع خارج المسجد: أحد، الآبار، دروب الهجرة", "معالم المسجد النبوي وتاريخ عمارته"],
		],

		bookTitle: "احجز جولتك في المدينة",
		bookLead: "اختر الجولة ثم التاريخ والوقت وعدد الأشخاص. الدفع آمن هنا في مزار.",
		busNote: "جولة المسجد النبوي تُحجز من صفحتها، حيث تظهر المواعيد المتاحة.",
		busCta: "مواعيد جولة المسجد النبوي",

		practicalTitle: "قبل أن تذهب",
		practical: [
			["المواعيد", "جميع المواعيد بتوقيت مكة المكرمة. اختر وقتاً يناسب صلواتك في المسجد النبوي."],
			["الاستقبال", "جولتا أحد ومسارات الهجرة تستقبلانك من مقر إقامتك في المدينة وتعيدانك إليه."],
			["اللغات", "إرشاد صوتي ومكتوب بـ8 لغات."],
			["الدفع", "إلكترونياً بمدى أو فيزا أو ماستركارد، أو نقداً يوم الجولة في الجولات الخاصة (5 ريالات إضافية لكل حجز)."],
			["الإلغاء", "إلغاء مجاني حتى 24 ساعة قبل الجولة."],
			["اللباس", "يُنصح بلباس محتشم وحذاء مريح، فبعض المواقع تتطلب المشي."],
		],

		faqTitle: "أسئلة يطرحها الزوار",
		faq: [
			["ما هي مزارات المدينة المنورة؟", "هي الأماكن المرتبطة بسيرة النبي ﷺ في المدينة، مثل جبل أحد ومقبرة شهداء أحد، ومسجد قباء، والآبار ودروب الهجرة، ومعالم المسجد النبوي. تزورها في جولة مع إرشاد يشرح تاريخها."],
			["هل تستقبلوننا من الفندق؟", "نعم في الجولتين الخاصتين: جبل أحد ومسارات الهجرة تبدآن وتنتهيان عند مقر إقامتك في المدينة. أما جولة المسجد النبوي فتبدأ من معرض عمارة المسجد النبوي."],
			["كم سعر جولة مزارات المدينة؟", "الأسعار معروضة أعلى الصفحة لكل جولة، شاملة الضريبة. الجولات الخاصة سعرها للسيارة كاملة حتى 4 أشخاص، وجولة المسجد النبوي سعرها للفرد."],
			["كم تستغرق الجولة؟", "مدة كل جولة معروضة في بطاقتها أعلى الصفحة."],
			["هل الإرشاد بلغتي؟", "الإرشاد متاح بـ8 لغات، صوتياً ومكتوباً."],
			["هل مزار مرخصة؟", "نعم. مزار مرخصة من وزارة السياحة (رقم الترخيص 73104705)."],
		],

		otherTitle: "تجارب أخرى في مكة والمدينة",
		otherCta: "كل التجارب",
		crumbs: ["الرئيسية", "التجارب", "مزارات المدينة المنورة"],
	},
	en: {
		metaTitle: "Madinah Ziyarat Tour: Private Car from Your Hotel | Mzar",
		metaDescription:
			"Book a Madinah ziyarat tour: Mount Uhud and the Martyrs of Uhud, the Hijrah trails and their wells, and a guided tour of the Prophet's Mosque. Private car from where you stay, at the time you choose.",
		eyebrow: "Madinah ziyarat",
		h1: "Madinah Ziyarat Tour",
		lead:
			"Visit the places of the Prophet's ﷺ life in Madinah with a licensed Saudi operator: a private car for your family from where you stay to Mount Uhud or the Hijrah trails, and a guided tour inside the Prophet's Mosque.",
		heroPoints: ["Pickup from where you stay (private tours)", "You choose the day and time", "Guidance in 8 languages", "Free cancellation up to 24 hours before"],
		ctaPrimary: "Choose your tour",
		ctaSecondary: "Message us on WhatsApp",
		licence: "Licensed by the Saudi Ministry of Tourism · licence 73104705",

		chooseTitle: "Which Madinah tour suits you?",
		chooseLead: "Prices include VAT. Private tours are priced for a car of 4; you book the whole car for your family or group.",
		from: "From",
		perPerson: "per person",
		basedOn4: "based on 4",
		hours: "Duration",
		places: "Places",
		reviews: (n) => `${n} reviews`,
		bookHere: "Book this tour",
		details: "Full details",
		kindLabel: { private: "Private car · your group only", guided: "Guided tour · inside the Prophet's Mosque" },

		compareTitle: "Private tour or the Prophet's Mosque tour?",
		compareCols: ["", "Mount Uhud & Hijrah trails", "Prophet's Mosque tour"],
		compareRows: [
			["Who's with you", "Your family or group only", "A group of up to 25"],
			["Starts from", "Where you stay in Madinah", "The Prophet's Mosque Architecture Exhibition"],
			["Times", "You choose the day and hour", "Set dates, opened in turn"],
			["Price", "Per car, VAT included", "Per person, VAT included"],
			["What you see", "Sites outside the mosque: Uhud, the wells, the Hijrah route", "The mosque's landmarks and the history of its building"],
		],

		bookTitle: "Book your Madinah tour",
		bookLead: "Pick a tour, then the date, time and number of people. Payment is secure, here on Mzar.",
		busNote: "The Prophet's Mosque tour is booked on its own page, where open dates appear.",
		busCta: "Prophet's Mosque tour dates",

		practicalTitle: "Good to know",
		practical: [
			["Times", "All times are Makkah time. Pick a slot that fits your prayers at the Prophet's Mosque."],
			["Pickup", "The Uhud and Hijrah tours pick you up where you stay in Madinah and bring you back."],
			["Languages", "Audio and written guidance in 8 languages."],
			["Payment", "Online with mada, Visa or Mastercard, or cash on the day for private tours (+5 SAR per booking)."],
			["Cancellation", "Free cancellation up to 24 hours before the tour."],
			["Dress", "Modest clothing and comfortable shoes; some sites involve walking."],
		],

		faqTitle: "Questions visitors ask",
		faq: [
			["What are the ziyarat places in Madinah?", "They are the places tied to the Prophet's ﷺ life in Madinah, such as Mount Uhud and the Martyrs' cemetery, Quba Mosque, the wells and Hijrah trails, and the landmarks of the Prophet's Mosque, visited with guidance that tells their history."],
			["Do you pick us up from the hotel?", "Yes for the two private tours: Mount Uhud and the Hijrah trails start and end where you stay in Madinah. The Prophet's Mosque tour starts at the Prophet's Mosque Architecture Exhibition."],
			["How much is a Madinah ziyarat tour?", "Each tour's price is shown above, VAT included. Private tours are priced for the whole car of up to 4; the Prophet's Mosque tour is priced per person."],
			["How long does it take?", "Each tour's duration is on its card above."],
			["Is the guidance in my language?", "Guidance is available in 8 languages, audio and written."],
			["Is Mzar licensed?", "Yes. Mzar is licensed by the Saudi Ministry of Tourism (licence 73104705)."],
		],

		otherTitle: "More experiences in Makkah and Madinah",
		otherCta: "All experiences",
		crumbs: ["Home", "Experiences", "Madinah ziyarat"],
	},
	fr: {
		metaTitle: "Ziyara à Médine : visite privée depuis votre hôtel | Mzar",
		metaDescription:
			"Réservez votre ziyara à Médine : le mont Uhud et les martyrs d'Uhud, les chemins de l'Hégire et leurs puits, et une visite guidée de la Mosquée du Prophète. Voiture privée depuis votre hébergement.",
		eyebrow: "Ziyara à Médine",
		h1: "Ziyara à Médine : visite des lieux de la Sira",
		lead:
			"Visitez les lieux de la vie du Prophète ﷺ à Médine avec une agence saoudienne agréée : une voiture privée pour votre famille depuis votre hébergement vers le mont Uhud ou les chemins de l'Hégire, et une visite guidée dans la Mosquée du Prophète.",
		heroPoints: ["Prise en charge à votre hébergement (visites privées)", "Vous choisissez le jour et l'heure", "Guidage en 8 langues", "Annulation gratuite jusqu'à 24 h avant"],
		ctaPrimary: "Choisir ma visite",
		ctaSecondary: "Nous écrire sur WhatsApp",
		licence: "Agréée par le ministère saoudien du Tourisme · licence 73104705",

		chooseTitle: "Quelle visite de Médine vous convient ?",
		chooseLead: "Prix TVA incluse. Les visites privées sont calculées pour une voiture de 4 ; vous réservez la voiture entière.",
		from: "À partir de",
		perPerson: "par personne",
		basedOn4: "base 4 personnes",
		hours: "Durée",
		places: "Lieux",
		reviews: (n) => `${n} avis`,
		bookHere: "Réserver cette visite",
		details: "Tous les détails",
		kindLabel: { private: "Voiture privée · votre groupe seul", guided: "Visite guidée · dans la Mosquée du Prophète" },

		compareTitle: "Visite privée ou visite de la Mosquée du Prophète ?",
		compareCols: ["", "Mont Uhud et chemins de l'Hégire", "Visite de la Mosquée du Prophète"],
		compareRows: [
			["Avec qui", "Votre famille ou votre groupe seulement", "Un groupe de 25 personnes au plus"],
			["Départ", "Depuis votre hébergement à Médine", "L'exposition d'architecture de la Mosquée du Prophète"],
			["Horaires", "Vous choisissez le jour et l'heure", "Dates fixes, ouvertes au fur et à mesure"],
			["Prix", "Par voiture, TVA incluse", "Par personne, TVA incluse"],
			["Ce que vous voyez", "Des lieux hors de la mosquée : Uhud, les puits, la route de l'Hégire", "Les repères de la mosquée et l'histoire de sa construction"],
		],

		bookTitle: "Réserver votre visite à Médine",
		bookLead: "Choisissez une visite, puis la date, l'heure et le nombre de personnes. Le paiement est sécurisé, ici sur Mzar.",
		busNote: "La visite de la Mosquée du Prophète se réserve sur sa propre page, où apparaissent les dates ouvertes.",
		busCta: "Dates de la visite de la Mosquée",

		practicalTitle: "Bon à savoir",
		practical: [
			["Horaires", "Tous les horaires sont à l'heure de La Mecque. Choisissez un créneau compatible avec vos prières."],
			["Prise en charge", "Les visites d'Uhud et de l'Hégire vous prennent à votre hébergement à Médine et vous y ramènent."],
			["Langues", "Guidage audio et écrit en 8 langues."],
			["Paiement", "En ligne par mada, Visa ou Mastercard, ou en espèces le jour même pour les visites privées (+5 SAR par réservation)."],
			["Annulation", "Annulation gratuite jusqu'à 24 heures avant la visite."],
			["Tenue", "Tenue pudique et chaussures confortables conseillées ; certains sites demandent de marcher."],
		],

		faqTitle: "Questions fréquentes",
		faq: [
			["Quels sont les lieux de ziyara à Médine ?", "Ce sont les lieux liés à la vie du Prophète ﷺ à Médine, comme le mont Uhud et le cimetière des martyrs, la mosquée de Quba, les puits et les chemins de l'Hégire, et les repères de la Mosquée du Prophète."],
			["Venez-vous nous chercher à l'hôtel ?", "Oui pour les deux visites privées : Uhud et les chemins de l'Hégire commencent et se terminent à votre hébergement. La visite de la Mosquée du Prophète part de l'exposition d'architecture de la mosquée."],
			["Combien coûte une ziyara à Médine ?", "Le prix de chaque visite est indiqué plus haut, TVA incluse. Les visites privées sont au prix de la voiture entière jusqu'à 4 personnes ; la visite de la Mosquée est au prix par personne."],
			["Combien de temps dure la visite ?", "La durée de chaque visite figure sur sa carte, plus haut."],
			["La visite est-elle dans ma langue ?", "Le guidage est disponible en 8 langues, en audio et à l'écrit."],
			["Mzar est-elle agréée ?", "Oui. Mzar est agréée par le ministère saoudien du Tourisme (licence 73104705)."],
		],

		otherTitle: "Autres expériences à La Mecque et à Médine",
		otherCta: "Voir toutes les expériences",
		crumbs: ["Accueil", "Expériences", "Ziyara à Médine"],
	},
	tr: {
		metaTitle: "Medine Ziyaret Turu: Otelinizden Özel Araç | Mzar",
		metaDescription:
			"Medine ziyaret turunuzu ayırtın: Uhud Dağı ve Uhud şehitleri, Hicret yolları ve kuyuları, Mescid-i Nebevi rehberli turu. Kaldığınız yerden, seçtiğiniz saatte özel araç.",
		eyebrow: "Medine ziyaretleri",
		h1: "Medine Ziyaret Turu",
		lead:
			"Peygamberimizin ﷺ Medine'deki hayatıyla ilgili yerleri lisanslı bir Suudi şirketiyle gezin: kaldığınız yerden Uhud Dağı'na veya Hicret yollarına ailenize özel araç, ve Mescid-i Nebevi içinde rehberli tur.",
		heroPoints: ["Kaldığınız yerden alış (özel turlar)", "Günü ve saati siz seçersiniz", "8 dilde rehberlik", "24 saat öncesine kadar ücretsiz iptal"],
		ctaPrimary: "Turunuzu seçin",
		ctaSecondary: "WhatsApp'tan yazın",
		licence: "Suudi Turizm Bakanlığı lisanslı · lisans 73104705",

		chooseTitle: "Medine'de hangi tur size uygun?",
		chooseLead: "Fiyatlara KDV dahildir. Özel turlar 4 kişilik araç için hesaplanır; aracın tamamını ayırtırsınız.",
		from: "Başlangıç",
		perPerson: "kişi başı",
		basedOn4: "4 kişi baz alınarak",
		hours: "Süre",
		places: "Yerler",
		reviews: (n) => `${n} değerlendirme`,
		bookHere: "Bu turu ayırt",
		details: "Tüm ayrıntılar",
		kindLabel: { private: "Özel araç · yalnızca grubunuz", guided: "Rehberli tur · Mescid-i Nebevi içinde" },

		compareTitle: "Özel tur mu, Mescid-i Nebevi turu mu?",
		compareCols: ["", "Uhud Dağı ve Hicret yolları", "Mescid-i Nebevi turu"],
		compareRows: [
			["Kimlerle", "Yalnızca aileniz veya grubunuz", "En fazla 25 kişilik grup"],
			["Başlangıç", "Medine'de kaldığınız yer", "Mescid-i Nebevi Mimari Sergisi"],
			["Saatler", "Günü ve saati siz seçersiniz", "Sırayla açılan belirli tarihler"],
			["Fiyat", "Araç başı, KDV dahil", "Kişi başı, KDV dahil"],
			["Neler görürsünüz", "Mescit dışındaki yerler: Uhud, kuyular, Hicret yolu", "Mescidin önemli yerleri ve yapılış tarihi"],
		],

		bookTitle: "Medine turunuzu ayırtın",
		bookLead: "Bir tur, ardından tarih, saat ve kişi sayısını seçin. Ödeme güvenlidir, burada Mzar'da.",
		busNote: "Mescid-i Nebevi turu, açık tarihlerin göründüğü kendi sayfasından ayırtılır.",
		busCta: "Mescid-i Nebevi turu tarihleri",

		practicalTitle: "Gitmeden önce",
		practical: [
			["Saatler", "Tüm saatler Mekke saatidir. Mescid-i Nebevi'deki namazlarınıza uygun bir saat seçin."],
			["Alış", "Uhud ve Hicret turları sizi Medine'de kaldığınız yerden alır ve geri bırakır."],
			["Diller", "8 dilde sesli ve yazılı rehberlik."],
			["Ödeme", "mada, Visa veya Mastercard ile çevrimiçi, ya da özel turlarda tur günü nakit (rezervasyon başına +5 SAR)."],
			["İptal", "Turdan 24 saat öncesine kadar ücretsiz iptal."],
			["Kıyafet", "Kapalı kıyafet ve rahat ayakkabı önerilir; bazı yerlerde yürümek gerekir."],
		],

		faqTitle: "Ziyaretçilerin sordukları",
		faq: [
			["Medine'nin ziyaret yerleri nelerdir?", "Peygamberimizin ﷺ Medine'deki hayatıyla ilgili yerlerdir: Uhud Dağı ve şehitlik, Kuba Mescidi, kuyular ve Hicret yolları, Mescid-i Nebevi'nin önemli yerleri."],
			["Bizi otelden alıyor musunuz?", "İki özel turda evet: Uhud ve Hicret yolları turları kaldığınız yerde başlar ve biter. Mescid-i Nebevi turu, mescidin Mimari Sergisi'nden başlar."],
			["Medine ziyaret turu ne kadar?", "Her turun fiyatı yukarıda KDV dahil gösterilir. Özel turlar 4 kişiye kadar aracın tamamı için, Mescid-i Nebevi turu kişi başı fiyatlandırılır."],
			["Tur ne kadar sürer?", "Her turun süresi yukarıdaki kartında yazar."],
			["Rehberlik benim dilimde mi?", "Rehberlik 8 dilde, sesli ve yazılı olarak sunulur."],
			["Mzar lisanslı mı?", "Evet. Mzar, Suudi Turizm Bakanlığı tarafından lisanslıdır (lisans 73104705)."],
		],

		otherTitle: "Mekke ve Medine'de diğer deneyimler",
		otherCta: "Tüm deneyimler",
		crumbs: ["Ana sayfa", "Deneyimler", "Medine ziyaretleri"],
	},
	ur: {
		metaTitle: "مدینہ منورہ زیارات ٹور: ہوٹل سے پرائیویٹ کار | مزار",
		metaDescription:
			"مدینہ منورہ کی زیارات کا ٹور بُک کریں: جبلِ احد اور شہدائے احد، ہجرت کے راستے اور ان کے کنویں، اور مسجدِ نبوی کا رہنمائی والا دورہ۔ آپ کی رہائش سے، آپ کے وقت پر پرائیویٹ کار۔",
		eyebrow: "مدینہ منورہ کی زیارات",
		h1: "مدینہ منورہ زیارات ٹور",
		lead:
			"لائسنس یافتہ سعودی ادارے کے ساتھ مدینہ میں نبی ﷺ کی سیرت سے جڑی جگہوں کی زیارت کریں: آپ کی رہائش سے جبلِ احد یا ہجرت کے راستوں تک اپنے خاندان کے لیے پرائیویٹ کار، اور مسجدِ نبوی کے اندر رہنمائی والا دورہ۔",
		heroPoints: ["رہائش سے پک اپ (پرائیویٹ ٹور)", "دن اور وقت آپ چنیں", "8 زبانوں میں رہنمائی", "24 گھنٹے پہلے تک مفت منسوخی"],
		ctaPrimary: "اپنا ٹور چنیں",
		ctaSecondary: "واٹس ایپ پر پوچھیں",
		licence: "سعودی وزارتِ سیاحت سے لائسنس یافتہ · لائسنس 73104705",

		chooseTitle: "مدینہ میں کون سا ٹور آپ کے لیے بہتر ہے؟",
		chooseLead: "قیمتوں میں VAT شامل ہے۔ پرائیویٹ ٹور کی قیمت 4 افراد کی کار کے حساب سے ہے؛ آپ پوری کار بُک کرتے ہیں۔",
		from: "سے",
		perPerson: "فی کس",
		basedOn4: "4 افراد کی بنیاد پر",
		hours: "دورانیہ",
		places: "مقامات",
		reviews: (n) => `${n} جائزے`,
		bookHere: "یہ ٹور بُک کریں",
		details: "مکمل تفصیل",
		kindLabel: { private: "پرائیویٹ کار · صرف آپ کا گروپ", guided: "رہنمائی والا دورہ · مسجدِ نبوی کے اندر" },

		compareTitle: "پرائیویٹ ٹور یا مسجدِ نبوی کا دورہ؟",
		compareCols: ["", "جبلِ احد اور ہجرت کے راستے", "مسجدِ نبوی کا دورہ"],
		compareRows: [
			["آپ کے ساتھ کون", "صرف آپ کا خاندان یا گروپ", "زیادہ سے زیادہ 25 افراد کا گروپ"],
			["آغاز", "مدینہ میں آپ کی رہائش", "مسجدِ نبوی کی تعمیراتی نمائش"],
			["اوقات", "دن اور گھنٹہ آپ چنیں", "مقررہ تاریخیں، باری باری کھلتی ہیں"],
			["قیمت", "فی کار، VAT شامل", "فی کس، VAT شامل"],
			["آپ کیا دیکھیں گے", "مسجد سے باہر کی جگہیں: احد، کنویں، ہجرت کا راستہ", "مسجد کے نمایاں مقامات اور اس کی تعمیر کی تاریخ"],
		],

		bookTitle: "اپنا مدینہ ٹور بُک کریں",
		bookLead: "ٹور چنیں، پھر تاریخ، وقت اور افراد کی تعداد۔ ادائیگی یہیں مزار پر محفوظ ہے۔",
		busNote: "مسجدِ نبوی کا دورہ اس کے اپنے صفحے سے بُک ہوتا ہے، جہاں کھلی تاریخیں نظر آتی ہیں۔",
		busCta: "مسجدِ نبوی دورے کی تاریخیں",

		practicalTitle: "جانے سے پہلے",
		practical: [
			["اوقات", "تمام اوقات مکہ کے وقت کے مطابق ہیں۔ مسجدِ نبوی میں اپنی نمازوں کے مطابق وقت چنیں۔"],
			["پک اپ", "احد اور ہجرت کے ٹور آپ کو مدینہ میں آپ کی رہائش سے لیتے اور واپس چھوڑتے ہیں۔"],
			["زبانیں", "8 زبانوں میں آڈیو اور تحریری رہنمائی۔"],
			["ادائیگی", "مدی، ویزا یا ماسٹرکارڈ سے آن لائن، یا پرائیویٹ ٹور میں دورے کے دن نقد (ہر بکنگ پر 5 ریال اضافی)۔"],
			["منسوخی", "ٹور سے 24 گھنٹے پہلے تک مفت منسوخی۔"],
			["لباس", "باپردہ لباس اور آرام دہ جوتے پہنیں؛ کچھ جگہوں پر پیدل چلنا ہوتا ہے۔"],
		],

		faqTitle: "زائرین کے سوالات",
		faq: [
			["مدینہ منورہ کی زیارات کون سی ہیں؟", "یہ مدینہ میں نبی ﷺ کی حیاتِ مبارکہ سے جڑی جگہیں ہیں، جیسے جبلِ احد اور شہدائے احد کا قبرستان، مسجدِ قباء، کنویں اور ہجرت کے راستے، اور مسجدِ نبوی کے نمایاں مقامات۔"],
			["کیا آپ ہوٹل سے لیتے ہیں؟", "دونوں پرائیویٹ ٹور میں جی ہاں: احد اور ہجرت کے راستوں کے ٹور آپ کی رہائش سے شروع اور وہیں ختم ہوتے ہیں۔ مسجدِ نبوی کا دورہ مسجد کی تعمیراتی نمائش سے شروع ہوتا ہے۔"],
			["مدینہ زیارات ٹور کی قیمت کیا ہے؟", "ہر ٹور کی قیمت اوپر VAT سمیت دکھائی گئی ہے۔ پرائیویٹ ٹور 4 افراد تک پوری کار کی قیمت ہے، اور مسجدِ نبوی کا دورہ فی کس ہے۔"],
			["ٹور کتنی دیر کا ہے؟", "ہر ٹور کا دورانیہ اوپر اس کے کارڈ میں درج ہے۔"],
			["کیا رہنمائی میری زبان میں ہے؟", "رہنمائی 8 زبانوں میں، آڈیو اور تحریری دونوں صورتوں میں ہے۔"],
			["کیا مزار لائسنس یافتہ ہے؟", "جی ہاں۔ مزار سعودی وزارتِ سیاحت سے لائسنس یافتہ ہے (لائسنس 73104705)۔"],
		],

		otherTitle: "مکہ اور مدینہ میں مزید تجربات",
		otherCta: "تمام تجربات",
		crumbs: ["ہوم", "تجربات", "مدینہ منورہ کی زیارات"],
	},
	ms: {
		metaTitle: "Lawatan Ziarah Madinah: Kereta Persendirian dari Hotel | Mzar",
		metaDescription:
			"Tempah lawatan ziarah Madinah: Bukit Uhud dan para syuhada Uhud, laluan Hijrah dan telaga-telaganya, serta lawatan berpandu Masjid Nabawi. Kereta persendirian dari penginapan anda, pada waktu pilihan anda.",
		eyebrow: "Ziarah Madinah",
		h1: "Lawatan Ziarah Madinah",
		lead:
			"Lawati tempat-tempat sirah Nabi ﷺ di Madinah bersama syarikat Saudi berlesen: kereta persendirian untuk keluarga anda dari penginapan ke Bukit Uhud atau laluan Hijrah, dan lawatan berpandu di dalam Masjid Nabawi.",
		heroPoints: ["Dijemput dari penginapan (lawatan persendirian)", "Anda pilih hari dan masa", "Panduan dalam 8 bahasa", "Pembatalan percuma hingga 24 jam sebelum"],
		ctaPrimary: "Pilih lawatan anda",
		ctaSecondary: "Hubungi kami di WhatsApp",
		licence: "Berlesen Kementerian Pelancongan Saudi · lesen 73104705",

		chooseTitle: "Lawatan Madinah mana yang sesuai?",
		chooseLead: "Harga termasuk VAT. Lawatan persendirian dikira untuk kereta 4 orang; anda menempah seluruh kereta.",
		from: "Dari",
		perPerson: "seorang",
		basedOn4: "berdasarkan 4 orang",
		hours: "Tempoh",
		places: "Tempat",
		reviews: (n) => `${n} ulasan`,
		bookHere: "Tempah lawatan ini",
		details: "Butiran penuh",
		kindLabel: { private: "Kereta persendirian · kumpulan anda sahaja", guided: "Lawatan berpandu · di dalam Masjid Nabawi" },

		compareTitle: "Lawatan persendirian atau lawatan Masjid Nabawi?",
		compareCols: ["", "Bukit Uhud & laluan Hijrah", "Lawatan Masjid Nabawi"],
		compareRows: [
			["Bersama siapa", "Keluarga atau kumpulan anda sahaja", "Kumpulan sehingga 25 orang"],
			["Bermula dari", "Penginapan anda di Madinah", "Pameran Seni Bina Masjid Nabawi"],
			["Masa", "Anda pilih hari dan jam", "Tarikh tetap, dibuka secara berperingkat"],
			["Harga", "Sekereta, termasuk VAT", "Seorang, termasuk VAT"],
			["Apa yang dilihat", "Tempat di luar masjid: Uhud, telaga, laluan Hijrah", "Mercu tanda masjid dan sejarah pembinaannya"],
		],

		bookTitle: "Tempah lawatan Madinah anda",
		bookLead: "Pilih lawatan, kemudian tarikh, masa dan bilangan orang. Pembayaran selamat, di sini di Mzar.",
		busNote: "Lawatan Masjid Nabawi ditempah di halamannya sendiri, tempat tarikh yang dibuka dipaparkan.",
		busCta: "Tarikh lawatan Masjid Nabawi",

		practicalTitle: "Sebelum anda pergi",
		practical: [
			["Masa", "Semua masa mengikut waktu Makkah. Pilih masa yang sesuai dengan solat anda di Masjid Nabawi."],
			["Jemputan", "Lawatan Uhud dan Hijrah menjemput anda dari penginapan di Madinah dan menghantar semula."],
			["Bahasa", "Panduan audio dan bertulis dalam 8 bahasa."],
			["Pembayaran", "Dalam talian dengan mada, Visa atau Mastercard, atau tunai pada hari lawatan untuk lawatan persendirian (+5 SAR setiap tempahan)."],
			["Pembatalan", "Pembatalan percuma hingga 24 jam sebelum lawatan."],
			["Pakaian", "Pakaian sopan dan kasut selesa disyorkan; sesetengah tempat perlu berjalan kaki."],
		],

		faqTitle: "Soalan lazim",
		faq: [
			["Apakah tempat ziarah di Madinah?", "Ia tempat-tempat berkaitan sirah Nabi ﷺ di Madinah, seperti Bukit Uhud dan perkuburan syuhada, Masjid Quba, telaga dan laluan Hijrah, serta mercu tanda Masjid Nabawi."],
			["Adakah anda menjemput dari hotel?", "Ya untuk dua lawatan persendirian: Uhud dan laluan Hijrah bermula dan berakhir di penginapan anda. Lawatan Masjid Nabawi bermula di Pameran Seni Bina Masjid Nabawi."],
			["Berapa harga lawatan ziarah Madinah?", "Harga setiap lawatan dipaparkan di atas, termasuk VAT. Lawatan persendirian berharga untuk seluruh kereta hingga 4 orang; lawatan Masjid Nabawi berharga seorang."],
			["Berapa lama lawatan?", "Tempoh setiap lawatan tertera pada kadnya di atas."],
			["Adakah panduan dalam bahasa saya?", "Panduan tersedia dalam 8 bahasa, audio dan bertulis."],
			["Adakah Mzar berlesen?", "Ya. Mzar berlesen Kementerian Pelancongan Saudi (lesen 73104705)."],
		],

		otherTitle: "Pengalaman lain di Makkah dan Madinah",
		otherCta: "Semua pengalaman",
		crumbs: ["Utama", "Pengalaman", "Ziarah Madinah"],
	},
	ru: {
		metaTitle: "Зиярат в Медине: частный тур от вашего отеля | Mzar",
		metaDescription:
			"Забронируйте зиярат в Медине: гора Ухуд и шахиды Ухуда, пути хиджры и их колодцы, экскурсия по Мечети Пророка. Частная машина от места проживания в удобное время.",
		eyebrow: "Зиярат в Медине",
		h1: "Зиярат в Медине: тур по местам сиры",
		lead:
			"Посетите места, связанные с жизнью Пророка ﷺ в Медине, с лицензированным саудовским оператором: частная машина для вашей семьи от места проживания к горе Ухуд или по путям хиджры, и экскурсия с гидом по Мечети Пророка.",
		heroPoints: ["Трансфер от места проживания (частные туры)", "Вы выбираете день и время", "Гид на 8 языках", "Бесплатная отмена за 24 часа"],
		ctaPrimary: "Выбрать тур",
		ctaSecondary: "Написать в WhatsApp",
		licence: "Лицензия Министерства туризма Саудовской Аравии · № 73104705",

		chooseTitle: "Какой тур по Медине вам подходит?",
		chooseLead: "НДС включён. Частные туры рассчитаны на машину из 4 человек; вы бронируете всю машину.",
		from: "От",
		perPerson: "с человека",
		basedOn4: "при 4 участниках",
		hours: "Длительность",
		places: "Места",
		reviews: (n) => `Отзывов: ${n}`,
		bookHere: "Забронировать тур",
		details: "Подробнее",
		kindLabel: { private: "Частная машина · только ваша группа", guided: "Экскурсия с гидом · в Мечети Пророка" },

		compareTitle: "Частный тур или экскурсия по Мечети Пророка?",
		compareCols: ["", "Гора Ухуд и пути хиджры", "Экскурсия по Мечети Пророка"],
		compareRows: [
			["С кем вы", "Только ваша семья или группа", "Группа до 25 человек"],
			["Откуда", "От места проживания в Медине", "Выставка архитектуры Мечети Пророка"],
			["Время", "Вы выбираете день и час", "Определённые даты, открываются по очереди"],
			["Цена", "За машину, НДС включён", "С человека, НДС включён"],
			["Что вы увидите", "Места вне мечети: Ухуд, колодцы, путь хиджры", "Памятные места мечети и историю её строительства"],
		],

		bookTitle: "Забронировать тур по Медине",
		bookLead: "Выберите тур, затем дату, время и число участников. Оплата безопасна, здесь на Mzar.",
		busNote: "Экскурсия по Мечети Пророка бронируется на её странице, где видны открытые даты.",
		busCta: "Даты экскурсии по Мечети Пророка",

		practicalTitle: "Полезно знать",
		practical: [
			["Время", "Всё время указано по Мекке. Выберите время с учётом молитв в Мечети Пророка."],
			["Трансфер", "Туры на Ухуд и по путям хиджры забирают вас от места проживания в Медине и привозят обратно."],
			["Языки", "Аудио- и текстовый гид на 8 языках."],
			["Оплата", "Онлайн через mada, Visa или Mastercard, или наличными в день частного тура (+5 SAR за бронирование)."],
			["Отмена", "Бесплатная отмена не позднее чем за 24 часа."],
			["Одежда", "Рекомендуются скромная одежда и удобная обувь: в некоторых местах придётся ходить пешком."],
		],

		faqTitle: "Частые вопросы",
		faq: [
			["Какие места зиярата есть в Медине?", "Это места, связанные с жизнью Пророка ﷺ в Медине: гора Ухуд и кладбище шахидов, мечеть Куба, колодцы и пути хиджры, памятные места Мечети Пророка."],
			["Вы забираете из отеля?", "Да, в двух частных турах: Ухуд и пути хиджры начинаются и заканчиваются у места вашего проживания. Экскурсия по Мечети Пророка начинается у выставки архитектуры мечети."],
			["Сколько стоит зиярат в Медине?", "Цена каждого тура указана выше, НДС включён. Частные туры — за всю машину до 4 человек, экскурсия по Мечети Пророка — с человека."],
			["Сколько длится тур?", "Длительность каждого тура указана на его карточке выше."],
			["Есть ли гид на моём языке?", "Гид доступен на 8 языках, в аудио и текстовом виде."],
			["У Mzar есть лицензия?", "Да. Mzar лицензирована Министерством туризма Саудовской Аравии (лицензия № 73104705)."],
		],

		otherTitle: "Другие программы в Мекке и Медине",
		otherCta: "Все программы",
		crumbs: ["Главная", "Программы", "Зиярат в Медине"],
	},
};
