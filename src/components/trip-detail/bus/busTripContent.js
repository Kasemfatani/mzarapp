export const busTripStops = [
	{ ar: "جبل ثور", en: "Jabal Thawr", fr: "Jabal Thawr", tr: "Sevr Dağı", ur: "جبلِ ثور", ms: "Gunung Thur", ru: "Гора Саур" },
	{ ar: "عرفات", en: "Arafat", fr: "Arafat", tr: "Arafat", ur: "عرفات", ms: "Arafah", ru: "Арафат" },
	{ ar: "جبل الرحمة", en: "Jabal Al Rahmah", fr: "Jabal al-Rahma", tr: "Cebel-i Rahme", ur: "جبلِ رحمت", ms: "Jabal Rahmah", ru: "Джабаль ар-Рахма" },
	{ ar: "مسجد نمرة", en: "Namirah Mosque", fr: "Mosquée Namira", tr: "Nemire Mescidi", ur: "مسجدِ نمرہ", ms: "Masjid Namirah", ru: "Мечеть Намира" },
	{ ar: "خاصرة عين زبيدة", en: "Khasirat Ain Zubaydah", fr: "Khasirat Ain Zubayda", tr: "Zübeyde Çeşmesi (Hasıra)", ur: "خاصرہ عین زبیدہ", ms: "Khasirat Ain Zubaidah", ru: "Хасират Айн Зубайда" },
	{ ar: "مزدلفة", en: "Muzdalifah", fr: "Muzdalifa", tr: "Müzdelife", ur: "مزدلفہ", ms: "Muzdalifah", ru: "Муздалифа" },
	{ ar: "مسجد المشعر الحرام", en: "Al Mashar Al Haram Mosque", fr: "Mosquée al-Mash'ar al-Haram", tr: "Meş'ar-i Haram Mescidi", ur: "مسجدِ مشعرِ حرام", ms: "Masjid al-Masy'ar al-Haram", ru: "Мечеть аль-Маш'ар аль-Харам" },
	{ ar: "منى", en: "Mina", fr: "Mina", tr: "Mina", ur: "منیٰ", ms: "Mina", ru: "Мина" },
	{ ar: "جسر الجمرات", en: "Jamarat Bridge", fr: "Pont des Jamarat", tr: "Cemerat Köprüsü", ur: "جمرات پل", ms: "Jambatan Jamrah", ru: "Мост Джамарат" },
	{ ar: "حي حراء الثقافي", en: "Hira Cultural District", fr: "Quartier culturel de Hira", tr: "Hira Kültür Bölgesi", ur: "حرا ثقافتی ڈسٹرکٹ", ms: "Daerah Budaya Hira", ru: "Культурный квартал Хира" },
];

export const busTripDepartures = [
	{
		id: "fairmont",
		icon: "☾",
		ar: "الجولة المسائية (فندق فيرمونت مكة)",
		en: "Evening tour (Fairmont Hotel)", fr: "Visite du soir (hôtel Fairmont)", tr: "Akşam turu (Fairmont Otel)", ur: "شام کا دورہ (فیئرمونٹ ہوٹل)", ms: "Lawatan petang (Hotel Fairmont)", ru: "Вечерний тур (отель Fairmont)",
		meetingPoint: { ar: "فندق فيرمونت مكة", en: "Fairmont Hotel", fr: "Hôtel Fairmont", tr: "Fairmont Otel", ur: "فیئرمونٹ ہوٹل", ms: "Hotel Fairmont", ru: "Отель Fairmont" },
		meetingHours: { ar: "الجولة المسائية · ٢:٣٠ عصرًا", en: "Evening tour · 2:30 PM", fr: "Visite du soir · 14 h 30", tr: "Akşam turu · 14:30", ur: "شام کا دورہ · 2:30 بجے", ms: "Lawatan petang · 2:30 petang", ru: "Вечерний тур · 14:30" },
		mapUrl: "https://www.google.com/maps/search/?api=1&query=21.417885863054618,39.824727179945164",
		arTime: "٢:٣٠ عصرًا",
		enTime: "2:30 PM",
	},
	{
		id: "anjum",
		icon: "☾",
		ar: "الجولة المسائية (فندق أنجم مكة)",
		en: "Evening tour (Anjum Hotel)", fr: "Visite du soir (hôtel Anjum)", tr: "Akşam turu (Anjum Otel)", ur: "شام کا دورہ (انجم ہوٹل)", ms: "Lawatan petang (Hotel Anjum)", ru: "Вечерний тур (отель Anjum)",
		meetingPoint: { ar: "فندق أنجم مكة", en: "Anjum Hotel Makkah", fr: "Hôtel Anjum Makkah", tr: "Anjum Hotel Makkah", ur: "انجم ہوٹل مکہ", ms: "Hotel Anjum Makkah", ru: "Отель Anjum Makkah" },
		meetingHours: { ar: "الجولة المسائية · ٣:٠٠ عصرًا", en: "Evening tour · 3:00 PM", fr: "Visite du soir · 15 h", tr: "Akşam turu · 15:00", ur: "شام کا دورہ · 3:00 بجے", ms: "Lawatan petang · 3:00 petang", ru: "Вечерний тур · 15:00" },
		mapUrl: "https://www.google.com/maps/search/?api=1&query=21.42441532155061,39.81894701951807",
		arTime: "٣:٠٠ عصرًا",
		enTime: "3:00 PM",
	},
];

export const busTripCopy = {
	ar: {
		breadcrumb: ["الرئيسية", "التجارب", "الجولات الإثرائية في مكة"],
		badge: "مكة المكرمة · رحلة تشاركية",
		eyebrow: "الجولات الإثرائية مع مزار",
		title: "اكتشف معالم مكة… بلغتك",
		heroDescription: "إرشاد سياحي صوتي بلغتك، يروي لك حكاية كل معلم على الطريق.",
		languages: "العربية · الإنجليزية · الفرنسية · التركية · الملايو",
		book: "احجز جولتك",
		sponsorLabel: "هذه المبادرة برعاية",
		sponsorAlt: "الهيئة الملكية لمدينة مكة المكرمة والمشاعر المقدسة",
		carrierLabel: "الشريك الناقل",
		carrierAlt: "مجموعة مزايا",
		guidanceEyebrow: "لكل معلم حكاية… اسمعها بلغتك",
		guidanceTitle: "إرشاد سياحي صوتي بلغتك",
		guidanceDescription:
			"استمع إلى حكايات معالم مكة بإرشاد سياحي صوتي بلغتك، ضمن رحلة جماعية منظمة ونقل مريح.",
		itineraryEyebrow: "رحلتك، محطة بمحطة",
		itineraryTitle: "وجهات الجولة",
		itineraryDescription:
			"اختر نقطة التجمع للاطلاع على موعد الانطلاق ومسار الجولة.",
		meetingEyebrow: "بداية رحلتك من هنا",
		meetingTitle: "نقاط التجمع والانطلاق",
		meetingDescription: "اختر نقطة التجمع الأنسب لك؛ يختلف موعد الانطلاق حسب الفندق.",
		viewMap: "عرض الموقع على الخريطة",
		factsEyebrow: "",
		factsTitle: "تجربة متكاملة، وحجز بسيط",
		facts: [
			{ value: "٥ ساعات", label: "مدة التجربة" },
			{ value: "حافلة مكيّفة", label: "نقل مريح" },
			{ value: "الأطفال مجانًا", label: "دون ١٢ سنة" },
		],
		faqEyebrow: "",
		faqTitle: "أسئلة قبل الرحلة",
		faqs: [
			{
				question: "متى تنطلق الجولة ومن أين؟",
				answer:
					"تنطلق الجولات المسائية بتوقيت مكة المكرمة الساعة ٢:٣٠ عصرًا من فندق فيرمونت مكة، أو الساعة ٣:٠٠ عصرًا من فندق أنجم مكة. اختر نقطة التجمع المناسبة عند الحجز.",
			},
			{
				question: "هل يتوفر الإرشاد الصوتي بلغتي؟",
				answer:
					"يوفر مزار إرشادًا سياحيًا صوتيًا بالعربية والإنجليزية والفرنسية والتركية والملايو، للتعرف على المعالم وقصصها.",
			},
			{
				question: "هل الأطفال مجانًا؟",
				answer:
					"الأطفال دون ١٢ سنة مجانًا ولا يلزم إدخال عددهم. عدّاد الحجز مخصص للبالغين فقط.",
			},
			{
				question: "ما طرق الدفع وهل توجد رسوم نقدية؟",
				answer:
					"يمكن الدفع أونلاين دون رسوم نقدية، أو الدفع نقدًا مع إضافة ٥ ريالات مرة واحدة على كامل الحجز، وليس لكل شخص.",
			},
			{
				question: "ما سياسة الإلغاء؟",
				answer: "عرض سياسة الإلغاء المعتمدة",
			},
		],
		bookingEyebrow: "ابدأ حجزك",
		bookingTitle: "احجز جولتك الإثرائية",
		bookingDescription:
			"اختر الموعد ونقطة التجمع، ثم أكمل بيانات الحجز. تفاصيل التوفر والسعر تظهر في النموذج.",
		bookingUnavailable:
			"تعذر تحميل خيارات الحجز الآن. يرجى تحديث الصفحة للمحاولة مرة أخرى.",
		bookMobile: "احجز الآن",
		mobilePriceFrom: "ابتداءً من",
		itineraryLabel: "محطة",
	},
	en: {
		breadcrumb: ["Home", "Experiences", "Makkah sightseeing Bus tour"],
		badge: "Makkah · Shared tour",
		eyebrow: "Mzar enrichment tours",
		title: "Makkah sightseeing Bus tour",
		heroDescription:
			"Explore Makkah with audio guidance in your language. Choose a 2:30 PM departure from Fairmont Hotel or 3:00 PM from Anjum Hotel.",
		languages: "Arabic · English · French · Turkish · Malay",
		book: "Book your tour",
		sponsorLabel: "This initiative is sponsored by",
		sponsorAlt: "Royal Commission for Makkah City and Holy Sites",
		carrierLabel: "Transport partner",
		carrierAlt: "Mazaya Group",
		guidanceEyebrow: "Every landmark has a story. Hear it in your language.",
		guidanceTitle: "Audio tour guidance in your language",
		guidanceDescription:
			"Listen to the stories of Makkah’s landmarks with audio tour guidance in your language, on an organized shared bus tour.",
		itineraryEyebrow: "Your journey, stop by stop",
		itineraryTitle: "Tour itinerary",
		itineraryDescription:
			"Choose a meeting point to see its departure time and tour route.",
		meetingEyebrow: "Your journey starts here",
		meetingTitle: "Meeting & departure points",
		meetingDescription: "Choose your preferred meeting point; departure time depends on the hotel.",
		viewMap: "View location on map",
		factsEyebrow: "",
		factsTitle: "A complete experience. A simple booking.",
		facts: [
			{ value: "5 hours", label: "Tour duration" },
			{ value: "Air-conditioned bus", label: "Comfortable bus" },
			{ value: "Kids go free", label: "Under 12" },
		],
		faqEyebrow: "",
		faqTitle: "Before you travel",
		faqs: [
			{
				question: "When and where does the tour depart?",
				answer:
					"The evening tours depart at 2:30 PM from Fairmont Hotel and 3:00 PM from Anjum Hotel, Makkah time. Choose the matching meeting point when booking.",
			},
			{
				question: "Is audio guidance available in my language?",
				answer:
					"Mzar offers audio tour guidance in Arabic, English, French, Turkish, and Malay to help you discover the landmarks and their stories.",
			},
			{
				question: "Are children free?",
				answer:
					"Children under 12 are free and do not need to be counted in the booking. The guest counter is for adults only.",
			},
			{
				question: "How can I pay? Is there a cash fee?",
				answer:
					"Pay online with no cash fee, or pay in cash with a one-time SAR 5 fee for the whole booking, not per person.",
			},
			{
				question: "What is the cancellation policy?",
				answer: "View the cancellation policy",
			},
		],
		bookingEyebrow: "Start your booking",
		bookingTitle: "Book your Makkah sightseeing Bus tour",
		bookingDescription:
			"Choose a date and meeting point, then complete your booking details. Current availability and pricing appear in the form.",
		bookingUnavailable:
			"Booking options could not be loaded. Refresh the page to try again.",
		bookMobile: "Book now",
		mobilePriceFrom: "Starting from",
		itineraryLabel: "Stop",
	}, fr: {
		breadcrumb: ["Accueil", "Expériences", "Circuit en bus touristique de La Mecque"],
		badge: "La Mecque · Visite partagée",
		eyebrow: "Visites enrichissantes Mzar",
		title: "Circuit en bus touristique de La Mecque",
		heroDescription:
			"Découvrez La Mecque avec un guidage audio dans votre langue. Départ à 14 h 30 de l'hôtel Fairmont ou à 15 h de l'hôtel Anjum.",
		languages: "Arabe · Anglais · Français · Turc · Malais",
		book: "Réservez votre visite",
		sponsorLabel: "Cette initiative est parrainée par",
		sponsorAlt: "Commission royale pour la ville de La Mecque et les lieux saints",
		carrierLabel: "Partenaire transport",
		carrierAlt: "Mazaya Group",
		guidanceEyebrow: "Chaque site a son histoire. Écoutez-la dans votre langue.",
		guidanceTitle: "Guidage audio dans votre langue",
		guidanceDescription:
			"Écoutez les récits des sites de La Mecque grâce au guidage audio dans votre langue, lors d'une visite organisée en bus partagé.",
		itineraryEyebrow: "Votre voyage, étape par étape",
		itineraryTitle: "Programme de la visite",
		itineraryDescription:
			"Choisissez un point de rendez-vous pour voir son heure de départ et l'itinéraire.",
		meetingEyebrow: "Votre voyage commence ici",
		meetingTitle: "Points de rendez-vous et de départ",
		meetingDescription: "Choisissez votre point de rendez-vous ; l'heure de départ dépend de l'hôtel.",
		viewMap: "Voir l'emplacement sur la carte",
		factsEyebrow: "",
		factsTitle: "Une expérience complète. Une réservation simple.",
		facts: [
			{ value: "5 heures", label: "Durée de la visite" },
			{ value: "Bus climatisé", label: "Bus confortable" },
			{ value: "Gratuit pour les enfants", label: "Moins de 12 ans" },
		],
		faqEyebrow: "",
		faqTitle: "Avant de partir",
		faqs: [
			{
				question: "Quand et d'où part la visite ?",
				answer:
					"Les visites du soir partent à 14 h 30 de l'hôtel Fairmont et à 15 h de l'hôtel Anjum, heure de La Mecque. Choisissez le point de rendez-vous correspondant lors de la réservation.",
			},
			{
				question: "Le guidage audio est-il disponible dans ma langue ?",
				answer:
					"Mzar propose un guidage audio en arabe, anglais, français, turc et malais pour vous aider à découvrir les sites et leurs histoires.",
			},
			{
				question: "Les enfants sont-ils gratuits ?",
				answer:
					"Les enfants de moins de 12 ans sont gratuits et n'ont pas à être comptés dans la réservation. Le compteur ne concerne que les adultes.",
			},
			{
				question: "Comment payer ? Y a-t-il des frais en espèces ?",
				answer:
					"Payez en ligne sans frais, ou en espèces avec des frais uniques de 5 SAR pour toute la réservation, et non par personne.",
			},
			{
				question: "Quelle est la politique d'annulation ?",
				answer: "Voir la politique d'annulation",
			},
		],
		bookingEyebrow: "Commencer la réservation",
		bookingTitle: "Réservez votre circuit en bus touristique de La Mecque",
		bookingDescription:
			"Choisissez une date et un point de rendez-vous, puis complétez les détails de votre réservation. Les disponibilités et tarifs actuels s'affichent dans le formulaire.",
		bookingUnavailable:
			"Impossible de charger les options de réservation. Actualisez la page pour réessayer.",
		bookMobile: "Réserver",
		mobilePriceFrom: "À partir de",
		itineraryLabel: "Arrêt",
	}, tr: {
		breadcrumb: ["Ana sayfa", "Deneyimler", "Mekke şehir turu otobüsü"],
		badge: "Mekke · Ortak tur",
		eyebrow: "Mzar zenginleştirici turları",
		title: "Mekke şehir turu otobüsü",
		heroDescription:
			"Kendi dilinizde sesli rehberlikle Mekke'yi keşfedin. Fairmont Otel'den 14:30'da veya Anjum Otel'den 15:00'te hareket seçin.",
		languages: "Arapça · İngilizce · Fransızca · Türkçe · Malayca",
		book: "Turunuzu rezerve edin",
		sponsorLabel: "Bu girişimin sponsoru",
		sponsorAlt: "Mekke Şehri ve Kutsal Mekânlar Kraliyet Komisyonu",
		carrierLabel: "Ulaşım ortağı",
		carrierAlt: "Mazaya Group",
		guidanceEyebrow: "Her mekânın bir hikâyesi var. Kendi dilinizde dinleyin.",
		guidanceTitle: "Kendi dilinizde sesli tur rehberliği",
		guidanceDescription:
			"Organize ortak otobüs turunda, kendi dilinizdeki sesli rehberlikle Mekke'nin mekânlarının hikâyelerini dinleyin.",
		itineraryEyebrow: "Yolculuğunuz, durak durak",
		itineraryTitle: "Tur programı",
		itineraryDescription:
			"Hareket saatini ve tur güzergâhını görmek için bir buluşma noktası seçin.",
		meetingEyebrow: "Yolculuğunuz burada başlıyor",
		meetingTitle: "Buluşma ve hareket noktaları",
		meetingDescription: "Tercih ettiğiniz buluşma noktasını seçin; hareket saati otele göre değişir.",
		viewMap: "Konumu haritada gör",
		factsEyebrow: "",
		factsTitle: "Eksiksiz bir deneyim. Basit bir rezervasyon.",
		facts: [
			{ value: "5 saat", label: "Tur süresi" },
			{ value: "Klimalı otobüs", label: "Konforlu otobüs" },
			{ value: "Çocuklar ücretsiz", label: "12 yaş altı" },
		],
		faqEyebrow: "",
		faqTitle: "Seyahatten önce",
		faqs: [
			{
				question: "Tur ne zaman ve nereden hareket ediyor?",
				answer:
					"Akşam turları Mekke saatiyle 14:30'da Fairmont Otel'den ve 15:00'te Anjum Otel'den hareket eder. Rezervasyon sırasında ilgili buluşma noktasını seçin.",
			},
			{
				question: "Sesli rehberlik benim dilimde mevcut mu?",
				answer:
					"Mzar, mekânları ve hikâyelerini keşfetmenize yardımcı olmak için Arapça, İngilizce, Fransızca, Türkçe ve Malayca sesli tur rehberliği sunar.",
			},
			{
				question: "Çocuklar ücretsiz mi?",
				answer:
					"12 yaş altı çocuklar ücretsizdir ve rezervasyonda sayılmalarına gerek yoktur. Misafir sayacı yalnızca yetişkinler içindir.",
			},
			{
				question: "Nasıl ödeyebilirim? Nakit ücreti var mı?",
				answer:
					"Nakit ücreti olmadan çevrimiçi ödeyin veya kişi başı değil, tüm rezervasyon için bir kez 5 SAR ücretle nakit ödeyin.",
			},
			{
				question: "İptal politikası nedir?",
				answer: "İptal politikasını görün",
			},
		],
		bookingEyebrow: "Rezervasyona başlayın",
		bookingTitle: "Mekke şehir turu otobüsünüzü rezerve edin",
		bookingDescription:
			"Bir tarih ve buluşma noktası seçin, ardından rezervasyon ayrıntılarınızı tamamlayın. Güncel müsaitlik ve fiyatlar formda görünür.",
		bookingUnavailable:
			"Rezervasyon seçenekleri yüklenemedi. Tekrar denemek için sayfayı yenileyin.",
		bookMobile: "Rezervasyon yap",
		mobilePriceFrom: "Başlangıç",
		itineraryLabel: "Durak",
	}, ur: {
		breadcrumb: ["ہوم", "تجربات", "مکہ سیاحتی بس ٹور"],
		badge: "مکہ · مشترکہ دورہ",
		eyebrow: "مزار کے معلوماتی دورے",
		title: "مکہ سیاحتی بس ٹور",
		heroDescription:
			"اپنی زبان میں آڈیو رہنمائی کے ساتھ مکہ کی سیر کریں۔ فیئرمونٹ ہوٹل سے 2:30 بجے یا انجم ہوٹل سے 3:00 بجے روانگی منتخب کریں۔",
		languages: "عربی · انگریزی · فرانسیسی · ترکی · مالے",
		book: "اپنا دورہ بُک کریں",
		sponsorLabel: "اس اقدام کی سرپرستی",
		sponsorAlt: "رائل کمیشن برائے مکہ مکرمہ شہر و مقدس مقامات",
		carrierLabel: "ٹرانسپورٹ پارٹنر",
		carrierAlt: "مزایا گروپ",
		guidanceEyebrow: "ہر مقام کی ایک کہانی ہے۔ اسے اپنی زبان میں سنیں۔",
		guidanceTitle: "آپ کی زبان میں آڈیو رہنمائی",
		guidanceDescription:
			"منظم مشترکہ بس ٹور میں اپنی زبان میں آڈیو رہنمائی کے ساتھ مکہ کے مقامات کی کہانیاں سنیں۔",
		itineraryEyebrow: "آپ کا سفر، پڑاؤ بہ پڑاؤ",
		itineraryTitle: "دورے کا پروگرام",
		itineraryDescription:
			"روانگی کا وقت اور راستہ دیکھنے کے لیے ملاقات کی جگہ منتخب کریں۔",
		meetingEyebrow: "آپ کا سفر یہاں سے شروع ہوتا ہے",
		meetingTitle: "ملاقات اور روانگی کے مقامات",
		meetingDescription: "اپنی پسند کی ملاقات کی جگہ منتخب کریں؛ روانگی کا وقت ہوٹل کے مطابق ہے۔",
		viewMap: "مقام نقشے پر دیکھیں",
		factsEyebrow: "",
		factsTitle: "مکمل تجربہ۔ آسان بُکنگ۔",
		facts: [
			{ value: "5 گھنٹے", label: "دورے کا دورانیہ" },
			{ value: "ایئر کنڈیشنڈ بس", label: "آرام دہ بس" },
			{ value: "بچے مفت", label: "12 سال سے کم" },
		],
		faqEyebrow: "",
		faqTitle: "سفر سے پہلے",
		faqs: [
			{
				question: "دورہ کب اور کہاں سے روانہ ہوتا ہے؟",
				answer:
					"شام کے دورے مکہ کے وقت کے مطابق 2:30 بجے فیئرمونٹ ہوٹل سے اور 3:00 بجے انجم ہوٹل سے روانہ ہوتے ہیں۔ بُکنگ کے وقت متعلقہ ملاقات کی جگہ منتخب کریں۔",
			},
			{
				question: "کیا آڈیو رہنمائی میری زبان میں دستیاب ہے؟",
				answer:
					"مزار عربی، انگریزی، فرانسیسی، ترکی اور مالے زبانوں میں آڈیو رہنمائی فراہم کرتا ہے تاکہ آپ مقامات اور ان کی کہانیاں جان سکیں۔",
			},
			{
				question: "کیا بچے مفت ہیں؟",
				answer:
					"12 سال سے کم عمر بچے مفت ہیں اور انہیں بُکنگ میں شمار کرنے کی ضرورت نہیں۔ مہمانوں کی گنتی صرف بالغوں کے لیے ہے۔",
			},
			{
				question: "میں کیسے ادائیگی کروں؟ کیا نقد ادائیگی کی فیس ہے؟",
				answer:
					"آن لائن بغیر فیس کے ادائیگی کریں، یا نقد ادائیگی کریں جس پر پوری بُکنگ کے لیے ایک بار 5 ریال فیس ہے، فی فرد نہیں۔",
			},
			{
				question: "منسوخی کی پالیسی کیا ہے؟",
				answer: "منسوخی کی پالیسی دیکھیں",
			},
		],
		bookingEyebrow: "بُکنگ شروع کریں",
		bookingTitle: "اپنا مکہ سیاحتی بس ٹور بُک کریں",
		bookingDescription:
			"تاریخ اور ملاقات کی جگہ منتخب کریں، پھر بُکنگ کی تفصیلات مکمل کریں۔ موجودہ دستیابی اور قیمتیں فارم میں نظر آتی ہیں۔",
		bookingUnavailable:
			"بُکنگ کے آپشنز لوڈ نہیں ہو سکے۔ دوبارہ کوشش کے لیے صفحہ ریفریش کریں۔",
		bookMobile: "ابھی بُک کریں",
		mobilePriceFrom: "شروع از",
		itineraryLabel: "پڑاؤ",
	}, ms: {
		breadcrumb: ["Utama", "Pengalaman", "Lawatan bas bersiar-siar Makkah"],
		badge: "Makkah · Lawatan berkongsi",
		eyebrow: "Lawatan pengayaan Mzar",
		title: "Lawatan bas bersiar-siar Makkah",
		heroDescription:
			"Terokai Makkah dengan panduan audio dalam bahasa anda. Pilih waktu bertolak 2:30 petang dari Hotel Fairmont atau 3:00 petang dari Hotel Anjum.",
		languages: "Arab · Inggeris · Perancis · Turki · Melayu",
		book: "Tempah lawatan anda",
		sponsorLabel: "Inisiatif ini ditaja oleh",
		sponsorAlt: "Suruhanjaya Diraja Bandar Makkah dan Tempat-tempat Suci",
		carrierLabel: "Rakan pengangkutan",
		carrierAlt: "Mazaya Group",
		guidanceEyebrow: "Setiap mercu tanda ada kisahnya. Dengarlah dalam bahasa anda.",
		guidanceTitle: "Panduan audio dalam bahasa anda",
		guidanceDescription:
			"Dengar kisah mercu tanda Makkah dengan panduan audio dalam bahasa anda, dalam lawatan bas berkongsi yang teratur.",
		itineraryEyebrow: "Perjalanan anda, hentian demi hentian",
		itineraryTitle: "Jadual lawatan",
		itineraryDescription:
			"Pilih tempat pertemuan untuk melihat masa bertolak dan laluan lawatan.",
		meetingEyebrow: "Perjalanan anda bermula di sini",
		meetingTitle: "Tempat pertemuan & berlepas",
		meetingDescription: "Pilih tempat pertemuan pilihan anda; masa bertolak bergantung pada hotel.",
		viewMap: "Lihat lokasi di peta",
		factsEyebrow: "",
		factsTitle: "Pengalaman lengkap. Tempahan mudah.",
		facts: [
			{ value: "5 jam", label: "Tempoh lawatan" },
			{ value: "Bas berhawa dingin", label: "Bas selesa" },
			{ value: "Kanak-kanak percuma", label: "Bawah 12 tahun" },
		],
		faqEyebrow: "",
		faqTitle: "Sebelum perjalanan",
		faqs: [
			{
				question: "Bila dan di mana lawatan bertolak?",
				answer:
					"Lawatan petang bertolak pada 2:30 petang dari Hotel Fairmont dan 3:00 petang dari Hotel Anjum, waktu Makkah. Pilih tempat pertemuan yang sepadan semasa menempah.",
			},
			{
				question: "Adakah panduan audio tersedia dalam bahasa saya?",
				answer:
					"Mzar menawarkan panduan audio dalam bahasa Arab, Inggeris, Perancis, Turki dan Melayu untuk membantu anda mengenali mercu tanda dan kisahnya.",
			},
			{
				question: "Adakah kanak-kanak percuma?",
				answer:
					"Kanak-kanak bawah 12 tahun percuma dan tidak perlu dikira dalam tempahan. Pengira tetamu adalah untuk orang dewasa sahaja.",
			},
			{
				question: "Bagaimana saya boleh membayar? Adakah caj tunai?",
				answer:
					"Bayar dalam talian tanpa caj tunai, atau bayar tunai dengan caj sekali sahaja SAR 5 untuk keseluruhan tempahan, bukan setiap orang.",
			},
			{
				question: "Apakah polisi pembatalan?",
				answer: "Lihat polisi pembatalan",
			},
		],
		bookingEyebrow: "Mulakan tempahan",
		bookingTitle: "Tempah lawatan bas bersiar-siar Makkah anda",
		bookingDescription:
			"Pilih tarikh dan tempat pertemuan, kemudian lengkapkan butiran tempahan. Ketersediaan dan harga semasa dipaparkan dalam borang.",
		bookingUnavailable:
			"Pilihan tempahan tidak dapat dimuatkan. Muat semula halaman untuk mencuba lagi.",
		bookMobile: "Tempah sekarang",
		mobilePriceFrom: "Bermula dari",
		itineraryLabel: "Hentian",
	}, ru: {
		breadcrumb: ["Главная", "Программы", "Обзорный автобусный тур по Мекке"],
		badge: "Мекка · групповой тур",
		eyebrow: "Познавательные экскурсии Mzar",
		title: "Обзорный автобусный тур по Мекке",
		heroDescription:
			"Откройте Мекку с аудиогидом на вашем языке. Отправление в 14:30 от отеля Fairmont или в 15:00 от отеля Anjum.",
		languages: "Арабский · английский · французский · турецкий · малайский",
		book: "Забронируйте тур",
		sponsorLabel: "Спонсор инициативы",
		sponsorAlt: "Королевская комиссия по городу Мекке и священным местам",
		carrierLabel: "Транспортный партнёр",
		carrierAlt: "Mazaya Group",
		guidanceEyebrow: "У каждого места — своя история. Послушайте её на своём языке.",
		guidanceTitle: "Аудиогид на вашем языке",
		guidanceDescription:
			"Слушайте истории мест Мекки с аудиогидом на вашем языке во время организованного группового автобусного тура.",
		itineraryEyebrow: "Ваш маршрут — остановка за остановкой",
		itineraryTitle: "Программа тура",
		itineraryDescription:
			"Выберите место встречи, чтобы увидеть время отправления и маршрут.",
		meetingEyebrow: "Путешествие начинается здесь",
		meetingTitle: "Места встречи и отправления",
		meetingDescription: "Выберите удобное место встречи; время отправления зависит от отеля.",
		viewMap: "Показать на карте",
		factsEyebrow: "",
		factsTitle: "Полная программа. Простое бронирование.",
		facts: [
			{ value: "5 часов", label: "Длительность" },
			{ value: "Автобус с кондиционером", label: "Комфортный автобус" },
			{ value: "Дети — бесплатно", label: "До 12 лет" },
		],
		faqEyebrow: "",
		faqTitle: "Перед поездкой",
		faqs: [
			{
				question: "Когда и откуда отправляется тур?",
				answer:
					"Вечерние туры отправляются в 14:30 от отеля Fairmont и в 15:00 от отеля Anjum по времени Мекки. При бронировании выберите нужное место встречи.",
			},
			{
				question: "Есть ли аудиогид на моём языке?",
				answer:
					"Mzar предлагает аудиогид на арабском, английском, французском, турецком и малайском языках, чтобы вы узнали места и их истории.",
			},
			{
				question: "Дети бесплатно?",
				answer:
					"Дети до 12 лет бесплатно и не учитываются в бронировании. Счётчик гостей — только для взрослых.",
			},
			{
				question: "Как оплатить? Есть ли сбор за наличные?",
				answer:
					"Оплачивайте онлайн без сбора или наличными с разовым сбором 5 SAR за всё бронирование, а не за каждого человека.",
			},
			{
				question: "Каковы правила отмены?",
				answer: "Правила отмены",
			},
		],
		bookingEyebrow: "Начать бронирование",
		bookingTitle: "Забронируйте обзорный автобусный тур по Мекке",
		bookingDescription:
			"Выберите дату и место встречи и заполните данные. Актуальное наличие мест и цены — в форме.",
		bookingUnavailable:
			"Не удалось загрузить варианты бронирования. Обновите страницу.",
		bookMobile: "Забронировать",
		mobilePriceFrom: "От",
		itineraryLabel: "Остановка",
	},
};

