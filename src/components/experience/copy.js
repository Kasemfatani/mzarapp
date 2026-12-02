// Labels and type-specific copy for the unified experience template.
// Three kinds of experiences (packages API `type`):
//   1 = private trips (your own vehicle, pickup from your accommodation, small group)
//   2 = Two Holy Mosques tours (guided group tour at a set time, meeting at the mosque)
//   3 = Makkah sightseeing Bus tour (shared bus with stops and multilingual guidance)
// Only facts that hold for every experience of a kind are written here; experience-specific
// facts come from the dashboard (headers, highlights, inclusions, itinerary, stations).

export const KIND = { 1: "private", 2: "haram", 3: "bus" };

export const COPY = {
	ar: {
		home: "الرئيسية",
		experiences: "التجارب",
		badge: { private: "جولة خاصة", haram: "جولات الحرمين الشريفين", bus: "جولة الحافلة" },
		kindLine: {
			private: "مركبة خاصة لمجموعتك، والاستقبال من مقر إقامتك",
			haram: "جولة بإرشاد معتمد داخل الحرم في موعد محدد",
			bus: "حافلة إثرائية بمحطات متعددة وإرشاد صوتي بلغتك",
		},
		facts: {
			duration: "المدة",
			start: "يبدأ من",
			group: "المجموعة",
			groupPrivate: (min, max) => (min && max ? `${min}–${max} أشخاص في مركبتك` : "مجموعتك فقط"),
			groupShared: (max) => (max ? `حتى ${max} مشاركًا` : "مجموعة صغيرة"),
			languages: "الإرشاد",
			languagesValue: "8 لغات صوتًا ونصًا",
			meeting: "نقطة الانطلاق",
			meetingPrivate: "من مقر إقامتك",
			meetingHaram: "داخل المسجد",
			meetingBus: "محطات الحافلة",
			city: "المدينة",
		},
		why: "لماذا يختارها ضيوفنا",
		overview: "عن التجربة",
		itinerary: "برنامج الجولة",
		places: "المعالم التي ستزورها",
		placeMore: "قصة المكان",
		included: "يشمل السعر",
		notIncluded: "لا يشمل",
		meetingTitle: "الاستقبال ونقطة اللقاء",
		meetingText: {
			private: "يصل السائق إلى موقعك في مكة المكرمة قبل الموعد بخمس دقائق، وتعود إلى مقر إقامتك بعد نهاية الجولة. لا حاجة إلى البحث عن نقطة تجمّع.",
			haram: "تبدأ الجولة من نقطة اللقاء المحددة في برنامج الجولة داخل المسجد، ويصلك تأكيد الحجز بتفاصيل الموعد والمكان.",
			bus: "اختر محطة الصعود المناسبة لك من محطات الحافلة، وتصلك تفاصيل المحطات والمواعيد مع تأكيد الحجز.",
		},
		routeMap: "خريطة المسار",
		important: "قبل أن تنطلق",
		importantList: {
			private: ["أكّد موقع الاستقبال ورقم التواصل عند الحجز.", "احرص على الجاهزية قبل الموعد بخمس دقائق.", "ارتدِ لباسًا مريحًا ومحتشمًا مناسبًا للمعالم الدينية."],
			haram: ["التزم باللباس المحتشم وآداب المسجد.", "احضر إلى نقطة اللقاء قبل الموعد بعشر دقائق.", "اصطحب هاتفك مشحونًا لتشغيل الإرشاد الصوتي في تطبيق مزار."],
			bus: ["احضر إلى محطة الصعود قبل الموعد بعشر دقائق.", "اصطحب سماعات وهاتفًا مشحونًا للإرشاد الصوتي بلغتك.", "احتفظ بتأكيد الحجز لإبرازه عند الصعود."],
		},
		cancellation: "سياسة الإلغاء",
		freeCancel: "إلغاء مجاني حتى 24 ساعة قبل الموعد، واسترداد كامل المبلغ.",
		policyLink: "اقرأ سياسة الإلغاء والاسترجاع كاملة",
		faq: "أسئلة شائعة",
		related: "تجارب أخرى قد تعجبك",
		from: "يبدأ من",
		perPerson: "للفرد",
		was: "بدلًا من",
		book: "تحقق من التوفر واحجز",
		unavailable: "غير متاحة للحجز حاليًا",
		ask: "اسأل فريق مزار عبر واتساب",
		bookingPoints: {
			private: ["مركبة خاصة لمجموعتك", "استقبال وعودة من مقر الإقامة"],
			haram: ["إرشاد معتمد بلغتك", "مجموعة منظمة في موعد محدد"],
			bus: ["صعود من محطات متعددة", "إرشاد صوتي بـ8 لغات"],
		},
		secure: "دفع آمن عبر مدى وبطاقات Visa وMastercard",
		reviewsLink: (n) => `${n} تقييم`,
		currency: { SAR: "ريال", USD: "دولار" },
		whatsappText: (name) => `السلام عليكم، أرغب في الاستفسار عن ${name}`,
	},
	en: {
		home: "Home",
		experiences: "Experiences",
		badge: { private: "Private tour", haram: "Two Holy Mosques tours", bus: "Bus tour" },
		kindLine: {
			private: "A private vehicle for your group, with pickup from your accommodation",
			haram: "A licensed guided tour inside the Haram at a set time",
			bus: "An enrichment bus with several stops and audio guidance in your language",
		},
		facts: {
			duration: "Duration",
			start: "Starts at",
			group: "Group",
			groupPrivate: (min, max) => (min && max ? `${min}–${max} guests in your vehicle` : "Your group only"),
			groupShared: (max) => (max ? `Up to ${max} guests` : "Small group"),
			languages: "Guidance",
			languagesValue: "8 languages, audio and text",
			meeting: "Starting point",
			meetingPrivate: "Your accommodation",
			meetingHaram: "Inside the mosque",
			meetingBus: "Bus stops",
			city: "City",
		},
		why: "Why guests choose it",
		overview: "About this experience",
		itinerary: "Itinerary",
		places: "Places you will visit",
		placeMore: "The story of the place",
		included: "Included",
		notIncluded: "Not included",
		meetingTitle: "Pickup and meeting point",
		meetingText: {
			private: "Your driver arrives at your location in Makkah five minutes before the start and brings you back after the tour. There is no meeting point to find.",
			haram: "The tour starts at the meeting point shown in the itinerary inside the mosque; your booking confirmation includes the time and place.",
			bus: "Choose the boarding stop that suits you; stop details and times come with your booking confirmation.",
		},
		routeMap: "Route map",
		important: "Before you go",
		importantList: {
			private: ["Confirm your pickup location and phone number when booking.", "Be ready five minutes before the start.", "Wear comfortable, modest clothing suitable for religious sites."],
			haram: ["Wear modest clothing and follow the mosque's etiquette.", "Arrive at the meeting point ten minutes early.", "Bring a charged phone for the audio guidance in the Mzar app."],
			bus: ["Arrive at your boarding stop ten minutes early.", "Bring earphones and a charged phone for audio guidance in your language.", "Keep your booking confirmation to show when boarding."],
		},
		cancellation: "Cancellation policy",
		freeCancel: "Free cancellation up to 24 hours before the start, with a full refund.",
		policyLink: "Read the full cancellation and refund policy",
		faq: "Frequently asked questions",
		related: "You may also like",
		from: "From",
		perPerson: "per person",
		was: "was",
		book: "Check availability and book",
		unavailable: "Not available for booking right now",
		ask: "Ask the Mzar team on WhatsApp",
		bookingPoints: {
			private: ["A private vehicle for your group", "Pickup and return at your accommodation"],
			haram: ["Licensed guidance in your language", "An organized group at a set time"],
			bus: ["Board at several stops", "Audio guidance in 8 languages"],
		},
		secure: "Secure payment with mada, Visa and Mastercard",
		reviewsLink: (n) => `${n} ratings`,
		currency: { SAR: "SAR", USD: "USD" },
		whatsappText: (name) => `Hello, I would like to ask about ${name}`,
	}, fr: {
		home: "Accueil",
		experiences: "Expériences",
		badge: { private: "Visite privée", haram: "Visites des deux Saintes Mosquées", bus: "Circuit en bus" },
		kindLine: {
			private: "Un véhicule privé pour votre groupe, avec prise en charge à votre hébergement",
			haram: "Une visite guidée agréée à l'intérieur du Haram, à heure fixe",
			bus: "Un bus enrichissant avec plusieurs arrêts et un guidage audio dans votre langue",
		},
		facts: {
			duration: "Durée",
			start: "Départ",
			group: "Groupe",
			groupPrivate: (min, max) => (min && max ? `${min} à ${max} personnes dans votre véhicule` : "Votre groupe uniquement"),
			groupShared: (max) => (max ? `Jusqu'à ${max} personnes` : "Petit groupe"),
			languages: "Guidage",
			languagesValue: "8 langues, audio et texte",
			meeting: "Point de départ",
			meetingPrivate: "Votre hébergement",
			meetingHaram: "À l'intérieur de la mosquée",
			meetingBus: "Arrêts de bus",
			city: "Ville",
		},
		why: "Pourquoi les visiteurs la choisissent",
		overview: "À propos de cette expérience",
		itinerary: "Programme",
		places: "Lieux que vous visiterez",
		placeMore: "L'histoire du lieu",
		included: "Inclus",
		notIncluded: "Non inclus",
		meetingTitle: "Prise en charge et point de rendez-vous",
		meetingText: {
			private: "Votre chauffeur arrive à votre adresse à La Mecque cinq minutes avant le début et vous ramène après la visite. Pas de point de rendez-vous à chercher.",
			haram: "La visite commence au point de rendez-vous indiqué dans le programme à l'intérieur de la mosquée ; votre confirmation de réservation précise l'heure et le lieu.",
			bus: "Choisissez l'arrêt de montée qui vous convient ; les détails et horaires des arrêts accompagnent votre confirmation de réservation.",
		},
		routeMap: "Carte de l'itinéraire",
		important: "Avant de partir",
		importantList: {
			private: ["Confirmez votre lieu de prise en charge et votre numéro de téléphone lors de la réservation.", "Soyez prêt cinq minutes avant le début.", "Portez des vêtements confortables et pudiques, adaptés aux lieux religieux."],
			haram: ["Portez des vêtements pudiques et respectez les règles de la mosquée.", "Arrivez au point de rendez-vous dix minutes en avance.", "Apportez un téléphone chargé pour le guidage audio de l'application Mzar."],
			bus: ["Arrivez à votre arrêt de montée dix minutes en avance.", "Apportez des écouteurs et un téléphone chargé pour le guidage audio dans votre langue.", "Gardez votre confirmation de réservation à présenter à la montée."],
		},
		cancellation: "Politique d'annulation",
		freeCancel: "Annulation gratuite jusqu'à 24 heures avant le début, avec remboursement intégral.",
		policyLink: "Lire la politique complète d'annulation et de remboursement",
		faq: "Questions fréquentes",
		related: "Vous aimerez aussi",
		from: "À partir de",
		perPerson: "par personne",
		was: "au lieu de",
		book: "Vérifier les disponibilités et réserver",
		unavailable: "Réservation indisponible pour le moment",
		ask: "Posez votre question à l'équipe Mzar sur WhatsApp",
		bookingPoints: {
			private: ["Un véhicule privé pour votre groupe", "Prise en charge et retour à votre hébergement"],
			haram: ["Un guidage agréé dans votre langue", "Un groupe organisé à heure fixe"],
			bus: ["Montée possible à plusieurs arrêts", "Guidage audio en 8 langues"],
		},
		secure: "Paiement sécurisé par mada, Visa et Mastercard",
		reviewsLink: (n) => `${n} évaluations`,
		currency: { SAR: "SAR", USD: "USD" },
		whatsappText: (name) => `Bonjour, je souhaite me renseigner sur ${name}`,
	}, tr: {
		home: "Ana sayfa",
		experiences: "Deneyimler",
		badge: { private: "Özel tur", haram: "İki Harem turları", bus: "Otobüs turu" },
		kindLine: {
			private: "Grubunuza özel araç, konaklama yerinizden alınarak",
			haram: "Belirli bir saatte Harem içinde lisanslı rehberli tur",
			bus: "Birkaç duraklı ve kendi dilinizde sesli rehberlikli zenginleştirici otobüs",
		},
		facts: {
			duration: "Süre",
			start: "Başlangıç",
			group: "Grup",
			groupPrivate: (min, max) => (min && max ? `Aracınızda ${min}–${max} misafir` : "Yalnızca sizin grubunuz"),
			groupShared: (max) => (max ? `En fazla ${max} misafir` : "Küçük grup"),
			languages: "Rehberlik",
			languagesValue: "8 dil, sesli ve yazılı",
			meeting: "Başlangıç noktası",
			meetingPrivate: "Konaklama yeriniz",
			meetingHaram: "Mescidin içinde",
			meetingBus: "Otobüs durakları",
			city: "Şehir",
		},
		why: "Misafirler neden tercih ediyor",
		overview: "Bu deneyim hakkında",
		itinerary: "Program",
		places: "Ziyaret edeceğiniz yerler",
		placeMore: "Mekânın hikâyesi",
		included: "Dahil olanlar",
		notIncluded: "Dahil olmayanlar",
		meetingTitle: "Karşılama ve buluşma noktası",
		meetingText: {
			private: "Sürücünüz başlangıçtan beş dakika önce Mekke'deki bulunduğunuz yere gelir ve turdan sonra sizi geri bırakır. Bulmanız gereken bir buluşma noktası yoktur.",
			haram: "Tur, mescit içinde programda gösterilen buluşma noktasında başlar; rezervasyon onayınızda saat ve yer yer alır.",
			bus: "Size uygun biniş durağını seçin; durak ayrıntıları ve saatleri rezervasyon onayınızla gelir.",
		},
		routeMap: "Güzergâh haritası",
		important: "Gitmeden önce",
		importantList: {
			private: ["Rezervasyon sırasında alınma yerinizi ve telefon numaranızı teyit edin.", "Başlangıçtan beş dakika önce hazır olun.", "Dinî mekânlara uygun, rahat ve tesettüre uygun kıyafetler giyin."],
			haram: ["Tesettüre uygun giyinin ve mescit adabına uyun.", "Buluşma noktasına on dakika erken gelin.", "Mzar uygulamasındaki sesli rehberlik için şarjlı bir telefon getirin."],
			bus: ["Biniş durağınıza on dakika erken gelin.", "Kendi dilinizde sesli rehberlik için kulaklık ve şarjlı bir telefon getirin.", "Binişte göstermek için rezervasyon onayınızı yanınızda bulundurun."],
		},
		cancellation: "İptal politikası",
		freeCancel: "Başlangıçtan 24 saat öncesine kadar tam iadeyle ücretsiz iptal.",
		policyLink: "İptal ve iade politikasının tamamını okuyun",
		faq: "Sıkça sorulan sorular",
		related: "Bunları da beğenebilirsiniz",
		from: "Başlangıç",
		perPerson: "kişi başı",
		was: "önceki fiyat",
		book: "Müsaitliği kontrol et ve rezervasyon yap",
		unavailable: "Şu anda rezervasyona kapalı",
		ask: "Mzar ekibine WhatsApp'tan sorun",
		bookingPoints: {
			private: ["Grubunuza özel araç", "Konaklama yerinizden alınış ve dönüş"],
			haram: ["Kendi dilinizde lisanslı rehberlik", "Belirli saatte düzenli grup"],
			bus: ["Birden fazla duraktan biniş", "8 dilde sesli rehberlik"],
		},
		secure: "mada, Visa ve Mastercard ile güvenli ödeme",
		reviewsLink: (n) => `${n} değerlendirme`,
		currency: { SAR: "SAR", USD: "USD" },
		whatsappText: (name) => `Merhaba, ${name} hakkında bilgi almak istiyorum`,
	}, ur: {
		home: "ہوم",
		experiences: "تجربات",
		badge: { private: "نجی دورہ", haram: "حرمین شریفین کے دورے", bus: "بس ٹور" },
		kindLine: {
			private: "آپ کے گروپ کے لیے نجی گاڑی، آپ کی رہائش گاہ سے پک اپ کے ساتھ",
			haram: "مقررہ وقت پر حرم کے اندر لائسنس یافتہ گائیڈڈ دورہ",
			bus: "کئی اسٹاپس والی معلوماتی بس، آپ کی زبان میں آڈیو رہنمائی کے ساتھ",
		},
		facts: {
			duration: "دورانیہ",
			start: "آغاز",
			group: "گروپ",
			groupPrivate: (min, max) => (min && max ? `آپ کی گاڑی میں ${min} سے ${max} مہمان` : "صرف آپ کا گروپ"),
			groupShared: (max) => (max ? `زیادہ سے زیادہ ${max} مہمان` : "چھوٹا گروپ"),
			languages: "رہنمائی",
			languagesValue: "8 زبانیں، آڈیو اور تحریر",
			meeting: "نقطۂ آغاز",
			meetingPrivate: "آپ کی رہائش گاہ",
			meetingHaram: "مسجد کے اندر",
			meetingBus: "بس اسٹاپس",
			city: "شہر",
		},
		why: "مہمان اسے کیوں چنتے ہیں",
		overview: "اس تجربے کے بارے میں",
		itinerary: "پروگرام",
		places: "وہ مقامات جن کی آپ زیارت کریں گے",
		placeMore: "مقام کی کہانی",
		included: "شامل ہے",
		notIncluded: "شامل نہیں",
		meetingTitle: "پک اپ اور ملاقات کی جگہ",
		meetingText: {
			private: "آپ کا ڈرائیور آغاز سے پانچ منٹ پہلے مکہ میں آپ کی جگہ پہنچتا ہے اور دورے کے بعد آپ کو واپس چھوڑ دیتا ہے۔ کوئی ملاقات کی جگہ تلاش کرنے کی ضرورت نہیں۔",
			haram: "دورہ مسجد کے اندر پروگرام میں بتائی گئی ملاقات کی جگہ سے شروع ہوتا ہے؛ وقت اور جگہ آپ کی بُکنگ کی تصدیق میں درج ہے۔",
			bus: "اپنی سہولت کا سوار ہونے کا اسٹاپ منتخب کریں؛ اسٹاپس کی تفصیل اور اوقات بُکنگ کی تصدیق کے ساتھ ملیں گے۔",
		},
		routeMap: "راستے کا نقشہ",
		important: "روانگی سے پہلے",
		importantList: {
			private: ["بُکنگ کے وقت پک اپ کی جگہ اور فون نمبر کی تصدیق کریں۔", "آغاز سے پانچ منٹ پہلے تیار رہیں۔", "آرام دہ اور باوقار لباس پہنیں جو دینی مقامات کے لیے موزوں ہو۔"],
			haram: ["باوقار لباس پہنیں اور مسجد کے آداب کا خیال رکھیں۔", "ملاقات کی جگہ پر دس منٹ پہلے پہنچیں۔", "مزار ایپ میں آڈیو رہنمائی کے لیے چارج شدہ فون ساتھ رکھیں۔"],
			bus: ["اپنے سوار ہونے کے اسٹاپ پر دس منٹ پہلے پہنچیں۔", "اپنی زبان میں آڈیو رہنمائی کے لیے ایئرفون اور چارج شدہ فون ساتھ رکھیں۔", "سوار ہوتے وقت دکھانے کے لیے بُکنگ کی تصدیق اپنے پاس رکھیں۔"],
		},
		cancellation: "منسوخی کی پالیسی",
		freeCancel: "آغاز سے 24 گھنٹے پہلے تک مفت منسوخی اور پوری رقم کی واپسی۔",
		policyLink: "منسوخی اور رقم کی واپسی کی مکمل پالیسی پڑھیں",
		faq: "عام سوالات",
		related: "آپ کو یہ بھی پسند آ سکتے ہیں",
		from: "شروع از",
		perPerson: "فی فرد",
		was: "پہلے",
		book: "دستیابی دیکھیں اور بُک کریں",
		unavailable: "فی الحال بُکنگ کے لیے دستیاب نہیں",
		ask: "واٹس ایپ پر مزار ٹیم سے پوچھیں",
		bookingPoints: {
			private: ["آپ کے گروپ کے لیے نجی گاڑی", "رہائش گاہ سے پک اپ اور واپسی"],
			haram: ["آپ کی زبان میں لائسنس یافتہ رہنمائی", "مقررہ وقت پر منظم گروپ"],
			bus: ["کئی اسٹاپس سے سوار ہوں", "8 زبانوں میں آڈیو رہنمائی"],
		},
		secure: "مدیٰ، ویزا اور ماسٹر کارڈ سے محفوظ ادائیگی",
		reviewsLink: (n) => `${n} ریٹنگز`,
		currency: { SAR: "ریال", USD: "ڈالر" },
		whatsappText: (name) => `السلام علیکم، میں ${name} کے بارے میں پوچھنا چاہتا ہوں`,
	}, ms: {
		home: "Utama",
		experiences: "Pengalaman",
		badge: { private: "Lawatan persendirian", haram: "Lawatan Dua Tanah Suci", bus: "Lawatan bas" },
		kindLine: {
			private: "Kenderaan persendirian untuk kumpulan anda, dengan pengambilan dari penginapan anda",
			haram: "Lawatan berpandu berlesen di dalam Tanah Haram pada masa yang ditetapkan",
			bus: "Bas pengayaan dengan beberapa hentian dan panduan audio dalam bahasa anda",
		},
		facts: {
			duration: "Tempoh",
			start: "Bermula",
			group: "Kumpulan",
			groupPrivate: (min, max) => (min && max ? `${min}–${max} tetamu dalam kenderaan anda` : "Kumpulan anda sahaja"),
			groupShared: (max) => (max ? `Sehingga ${max} tetamu` : "Kumpulan kecil"),
			languages: "Panduan",
			languagesValue: "8 bahasa, audio dan teks",
			meeting: "Tempat bermula",
			meetingPrivate: "Penginapan anda",
			meetingHaram: "Di dalam masjid",
			meetingBus: "Perhentian bas",
			city: "Bandar",
		},
		why: "Mengapa tetamu memilihnya",
		overview: "Tentang pengalaman ini",
		itinerary: "Jadual perjalanan",
		places: "Tempat yang akan anda lawati",
		placeMore: "Kisah tempat ini",
		included: "Termasuk",
		notIncluded: "Tidak termasuk",
		meetingTitle: "Pengambilan dan tempat pertemuan",
		meetingText: {
			private: "Pemandu anda tiba di lokasi anda di Makkah lima minit sebelum bermula dan menghantar anda pulang selepas lawatan. Tiada tempat pertemuan yang perlu dicari.",
			haram: "Lawatan bermula di tempat pertemuan yang ditunjukkan dalam jadual di dalam masjid; pengesahan tempahan anda menyatakan masa dan tempat.",
			bus: "Pilih perhentian menaiki bas yang sesuai; butiran dan masa perhentian disertakan dalam pengesahan tempahan anda.",
		},
		routeMap: "Peta laluan",
		important: "Sebelum anda pergi",
		importantList: {
			private: ["Sahkan lokasi pengambilan dan nombor telefon anda semasa menempah.", "Bersedia lima minit sebelum bermula.", "Pakai pakaian yang selesa dan sopan, sesuai untuk tempat keagamaan."],
			haram: ["Pakai pakaian sopan dan patuhi adab masjid.", "Tiba di tempat pertemuan sepuluh minit lebih awal.", "Bawa telefon yang dicas untuk panduan audio dalam aplikasi Mzar."],
			bus: ["Tiba di perhentian menaiki bas sepuluh minit lebih awal.", "Bawa fon telinga dan telefon yang dicas untuk panduan audio dalam bahasa anda.", "Simpan pengesahan tempahan untuk ditunjukkan semasa menaiki bas."],
		},
		cancellation: "Polisi pembatalan",
		freeCancel: "Pembatalan percuma sehingga 24 jam sebelum bermula, dengan bayaran balik penuh.",
		policyLink: "Baca polisi pembatalan dan bayaran balik penuh",
		faq: "Soalan lazim",
		related: "Anda mungkin juga suka",
		from: "Dari",
		perPerson: "seorang",
		was: "sebelum ini",
		book: "Semak ketersediaan dan tempah",
		unavailable: "Tidak tersedia untuk tempahan buat masa ini",
		ask: "Tanya pasukan Mzar di WhatsApp",
		bookingPoints: {
			private: ["Kenderaan persendirian untuk kumpulan anda", "Pengambilan dan penghantaran di penginapan anda"],
			haram: ["Panduan berlesen dalam bahasa anda", "Kumpulan teratur pada masa yang ditetapkan"],
			bus: ["Naik di beberapa perhentian", "Panduan audio dalam 8 bahasa"],
		},
		secure: "Pembayaran selamat dengan mada, Visa dan Mastercard",
		reviewsLink: (n) => `${n} penilaian`,
		currency: { SAR: "SAR", USD: "USD" },
		whatsappText: (name) => `Assalamualaikum, saya ingin bertanya tentang ${name}`,
	}, ru: {
		home: "Главная",
		experiences: "Программы",
		badge: { private: "Частный тур", haram: "Экскурсии по двум Священным мечетям", bus: "Автобусный тур" },
		kindLine: {
			private: "Отдельный автомобиль для вашей группы с трансфером от места проживания",
			haram: "Лицензированная экскурсия внутри Харама в назначенное время",
			bus: "Познавательный автобус с несколькими остановками и аудиогидом на вашем языке",
		},
		facts: {
			duration: "Длительность",
			start: "Начало",
			group: "Группа",
			groupPrivate: (min, max) => (min && max ? `${min}–${max} гостей в вашем автомобиле` : "Только ваша группа"),
			groupShared: (max) => (max ? `До ${max} гостей` : "Небольшая группа"),
			languages: "Сопровождение",
			languagesValue: "8 языков, аудио и текст",
			meeting: "Место начала",
			meetingPrivate: "Место проживания",
			meetingHaram: "Внутри мечети",
			meetingBus: "Остановки автобуса",
			city: "Город",
		},
		why: "Почему её выбирают",
		overview: "О программе",
		itinerary: "Маршрут",
		places: "Что вы увидите",
		placeMore: "История места",
		included: "Включено",
		notIncluded: "Не включено",
		meetingTitle: "Трансфер и место встречи",
		meetingText: {
			private: "Водитель приедет к вам в Мекке за пять минут до начала и отвезёт обратно после экскурсии. Искать место встречи не нужно.",
			haram: "Экскурсия начинается в месте встречи внутри мечети, указанном в программе; время и место — в подтверждении бронирования.",
			bus: "Выберите удобную остановку посадки; подробности и время придут вместе с подтверждением бронирования.",
		},
		routeMap: "Карта маршрута",
		important: "Перед поездкой",
		importantList: {
			private: ["При бронировании подтвердите адрес и номер телефона.", "Будьте готовы за пять минут до начала.", "Наденьте удобную и скромную одежду, уместную для религиозных мест."],
			haram: ["Одевайтесь скромно и соблюдайте правила поведения в мечети.", "Приходите к месту встречи за десять минут.", "Возьмите заряженный телефон для аудиогида в приложении Mzar."],
			bus: ["Приходите на остановку посадки за десять минут.", "Возьмите наушники и заряженный телефон для аудиогида на вашем языке.", "Сохраните подтверждение бронирования, чтобы показать при посадке."],
		},
		cancellation: "Правила отмены",
		freeCancel: "Бесплатная отмена не позднее чем за 24 часа с полным возвратом.",
		policyLink: "Полные правила отмены и возврата",
		faq: "Частые вопросы",
		related: "Вам также может понравиться",
		from: "От",
		perPerson: "с человека",
		was: "было",
		book: "Проверить наличие и забронировать",
		unavailable: "Сейчас недоступно для бронирования",
		ask: "Спросите команду Mzar в WhatsApp",
		bookingPoints: {
			private: ["Отдельный автомобиль для вашей группы", "Трансфер от и до места проживания"],
			haram: ["Лицензированное сопровождение на вашем языке", "Организованная группа в назначенное время"],
			bus: ["Посадка на нескольких остановках", "Аудиогид на 8 языках"],
		},
		secure: "Безопасная оплата картами mada, Visa и Mastercard",
		reviewsLink: (n) => `Оценок: ${n}`,
		currency: { SAR: "SAR", USD: "USD" },
		whatsappText: (name) => `Здравствуйте, хочу узнать о «${name}»`,
	},
};

/** Keep the language count consistent with the rest of the site (dashboard texts may still say 6 or 7). */
export function normalizeLanguages(text) {
	return String(text || "")
		.replace(/(ب|بـ\s?)?[٦٧67]\s*لغات(\s*عالمية)?/g, (m, b, w) => `${b ? "بـ" : ""}8 لغات${w || ""}`)
		.replace(/\b(six|seven|6|7)\s+(international\s+|global\s+)?languages\b/gi, (m, n, w) => `8 ${w || ""}languages`);
}

/** Dashboard texts sometimes start lines with emoji; the page reads better without them. */
export function cleanLine(text) {
	return normalizeLanguages(String(text || ""))
		.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, "")
		.replace(/(\d)([\u0621-\u064A])/g, "$1 $2")
		.replace(/(^|\s)1\s*ساعات/g, "$1ساعة")
		.replace(/(^|\s)2\s*ساعات/g, "$1ساعتان")
		.replace(/\s{2,}/g, " ")
		.trim();
}

export function cleanParagraphs(text) {
	return String(text || "")
		.replace(/\r/g, "")
		.split(/\n+/)
		.map(cleanLine)
		.filter(Boolean);
}

/**
 * Where each experience starts. Fixed meeting points for the mosque tours and the bus;
 * every other experience picks the guest up from their accommodation.
 */
const MEETING = {
	grandMosque: {
		ar: { fact: "باب 114 – توسعة الملك عبدالله", points: [{ name: "باب رقم 114 بجوار توسعة الملك عبدالله، المسجد الحرام", map: "Gate 114 King Abdullah Expansion Masjid Al Haram" }], text: "يستقبلك المرشد عند باب رقم 114 بجوار توسعة الملك عبدالله في المسجد الحرام. احضر قبل موعد الجولة بعشر دقائق، وستجد تفاصيل الموعد في تأكيد الحجز." },
		en: { fact: "Gate 114 – King Abdullah expansion", points: [{ name: "Gate 114, next to the King Abdullah expansion, Al-Masjid Al-Haram", map: "Gate 114 King Abdullah Expansion Masjid Al Haram" }], text: "Your guide meets you at Gate 114, next to the King Abdullah expansion of Al-Masjid Al-Haram. Please arrive ten minutes before the tour; the time is in your booking confirmation." }, fr: { fact: "Porte 114 – extension du Roi Abdallah", points: [{ name: "Porte 114, à côté de l'extension du Roi Abdallah, Grande Mosquée", map: "Gate 114 King Abdullah Expansion Masjid Al Haram" }], text: "Votre guide vous retrouve à la porte 114, à côté de l'extension du Roi Abdallah de la Grande Mosquée. Merci d'arriver dix minutes avant la visite ; l'heure figure dans votre confirmation de réservation." }, tr: { fact: "114 No'lu Kapı – Kral Abdullah genişletmesi", points: [{ name: "114 No'lu Kapı, Kral Abdullah genişletmesinin yanı, Mescid-i Haram", map: "Gate 114 King Abdullah Expansion Masjid Al Haram" }], text: "Rehberiniz sizi Mescid-i Haram'ın Kral Abdullah genişletmesinin yanındaki 114 No'lu Kapı'da karşılar. Lütfen turdan on dakika önce gelin; saat rezervasyon onayınızda yer alır." }, ur: { fact: "گیٹ نمبر 114 – شاہ عبداللہ توسیع", points: [{ name: "گیٹ نمبر 114، شاہ عبداللہ توسیع کے ساتھ، مسجد الحرام", map: "Gate 114 King Abdullah Expansion Masjid Al Haram" }], text: "آپ کا گائیڈ مسجد الحرام کی شاہ عبداللہ توسیع کے ساتھ گیٹ نمبر 114 پر آپ سے ملے گا۔ براہ کرم دورے سے دس منٹ پہلے پہنچیں؛ وقت آپ کی بُکنگ کی تصدیق میں درج ہے۔" }, ms: { fact: "Pintu 114 – perluasan Raja Abdullah", points: [{ name: "Pintu 114, bersebelahan perluasan Raja Abdullah, Masjidil Haram", map: "Gate 114 King Abdullah Expansion Masjid Al Haram" }], text: "Pemandu anda akan menemui anda di Pintu 114, bersebelahan perluasan Raja Abdullah Masjidil Haram. Sila tiba sepuluh minit sebelum lawatan; masa dinyatakan dalam pengesahan tempahan anda." }, ru: { fact: "Ворота № 114 — расширение короля Абдуллы", points: [{ name: "Ворота № 114 рядом с расширением короля Абдуллы, Заповедная мечеть", map: "Gate 114 King Abdullah Expansion Masjid Al Haram" }], text: "Гид встретит вас у ворот № 114 рядом с расширением короля Абдуллы Заповедной мечети. Приходите за десять минут до начала; время указано в подтверждении бронирования." },
	},
	prophetsMosque: {
		ar: { fact: "معرض عمارة المسجد النبوي", points: [{ name: "معرض عمارة المسجد النبوي، المدينة المنورة", map: "Al Masjid an Nabawi Architecture Exhibition" }], text: "يستقبلك المرشد عند معرض عمارة المسجد النبوي، وهو المحطة الأولى في الجولة. احضر قبل الموعد بعشر دقائق." },
		en: { fact: "Prophet's Mosque Architecture Exhibition", points: [{ name: "Al-Masjid An-Nabawi Architecture Exhibition, Madinah", map: "Al Masjid an Nabawi Architecture Exhibition" }], text: "Your guide meets you at the Al-Masjid An-Nabawi Architecture Exhibition, the first stop of the tour. Please arrive ten minutes early." }, fr: { fact: "Exposition sur l'architecture de la Mosquée du Prophète", points: [{ name: "Exposition sur l'architecture de la Mosquée du Prophète, Médine", map: "Al Masjid an Nabawi Architecture Exhibition" }], text: "Votre guide vous retrouve à l'exposition sur l'architecture de la Mosquée du Prophète, première étape de la visite. Merci d'arriver dix minutes en avance." }, tr: { fact: "Mescid-i Nebevî Mimarisi Sergisi", points: [{ name: "Mescid-i Nebevî Mimarisi Sergisi, Medine", map: "Al Masjid an Nabawi Architecture Exhibition" }], text: "Rehberiniz sizi turun ilk durağı olan Mescid-i Nebevî Mimarisi Sergisi'nde karşılar. Lütfen on dakika erken gelin." }, ur: { fact: "مسجد نبوی کے فنِ تعمیر کی نمائش", points: [{ name: "مسجد نبوی کے فنِ تعمیر کی نمائش، مدینہ منورہ", map: "Al Masjid an Nabawi Architecture Exhibition" }], text: "آپ کا گائیڈ دورے کے پہلے پڑاؤ، مسجد نبوی کے فنِ تعمیر کی نمائش پر آپ سے ملے گا۔ براہ کرم دس منٹ پہلے پہنچیں۔" }, ms: { fact: "Pameran Seni Bina Masjid Nabawi", points: [{ name: "Pameran Seni Bina Masjid Nabawi, Madinah", map: "Al Masjid an Nabawi Architecture Exhibition" }], text: "Pemandu anda akan menemui anda di Pameran Seni Bina Masjid Nabawi, hentian pertama lawatan. Sila tiba sepuluh minit lebih awal." }, ru: { fact: "Выставка архитектуры Мечети Пророка", points: [{ name: "Выставка архитектуры Мечети Пророка, Медина", map: "Al Masjid an Nabawi Architecture Exhibition" }], text: "Гид встретит вас у выставки архитектуры Мечети Пророка — первой остановки экскурсии. Приходите за десять минут." },
	},
	bus: {
		ar: {
			fact: "فيرمونت برج الساعة أو أنجم",
			points: [
				{ name: "فندق فيرمونت برج الساعة", time: "الانطلاق 2:30 عصرًا", map: "Fairmont Makkah Clock Royal Tower" },
				{ name: "فندق أنجم مكة", time: "الانطلاق 3:00 عصرًا", map: "Anjum Hotel Makkah" },
			],
			text: "اختر نقطة التجمع الأقرب لك عند الحجز. المواعيد بتوقيت مكة المكرمة، ونوصي بالحضور قبل الانطلاق بعشر دقائق.",
		},
		en: {
			fact: "Fairmont Clock Tower or Anjum",
			points: [
				{ name: "Fairmont Makkah Clock Royal Tower", time: "Departs 2:30 PM", map: "Fairmont Makkah Clock Royal Tower" },
				{ name: "Anjum Hotel Makkah", time: "Departs 3:00 PM", map: "Anjum Hotel Makkah" },
			],
			text: "Choose the meeting point closest to you when booking. Times are Makkah time; please arrive ten minutes before departure.",
		}, fr: {
			fact: "Fairmont Clock Tower ou Anjum",
			points: [
				{ name: "Fairmont Makkah Clock Royal Tower", time: "Départ à 14 h 30", map: "Fairmont Makkah Clock Royal Tower" },
				{ name: "Hôtel Anjum Makkah", time: "Départ à 15 h", map: "Anjum Hotel Makkah" },
			],
			text: "Choisissez le point de rendez-vous le plus proche lors de la réservation. Les horaires sont à l'heure de La Mecque ; merci d'arriver dix minutes avant le départ.",
		}, tr: {
			fact: "Fairmont Clock Tower veya Anjum",
			points: [
				{ name: "Fairmont Makkah Clock Royal Tower", time: "Hareket 14:30", map: "Fairmont Makkah Clock Royal Tower" },
				{ name: "Anjum Hotel Makkah", time: "Hareket 15:00", map: "Anjum Hotel Makkah" },
			],
			text: "Rezervasyon sırasında size en yakın buluşma noktasını seçin. Saatler Mekke saatidir; lütfen hareketten on dakika önce gelin.",
		}, ur: {
			fact: "فیئرمونٹ کلاک ٹاور یا انجم",
			points: [
				{ name: "فیئرمونٹ مکہ کلاک رائل ٹاور", time: "روانگی 2:30 بجے دوپہر", map: "Fairmont Makkah Clock Royal Tower" },
				{ name: "انجم ہوٹل مکہ", time: "روانگی 3:00 بجے سہ پہر", map: "Anjum Hotel Makkah" },
			],
			text: "بُکنگ کے وقت اپنے قریب ترین ملاقات کی جگہ منتخب کریں۔ اوقات مکہ کے وقت کے مطابق ہیں؛ براہ کرم روانگی سے دس منٹ پہلے پہنچیں۔",
		}, ms: {
			fact: "Fairmont Clock Tower atau Anjum",
			points: [
				{ name: "Fairmont Makkah Clock Royal Tower", time: "Bertolak 2:30 petang", map: "Fairmont Makkah Clock Royal Tower" },
				{ name: "Hotel Anjum Makkah", time: "Bertolak 3:00 petang", map: "Anjum Hotel Makkah" },
			],
			text: "Pilih tempat pertemuan terdekat semasa menempah. Masa adalah waktu Makkah; sila tiba sepuluh minit sebelum bertolak.",
		}, ru: {
			fact: "Fairmont Clock Tower или Anjum",
			points: [
				{ name: "Fairmont Makkah Clock Royal Tower", time: "Отправление в 14:30", map: "Fairmont Makkah Clock Royal Tower" },
				{ name: "Отель Anjum Makkah", time: "Отправление в 15:00", map: "Anjum Hotel Makkah" },
			],
			text: "При бронировании выберите ближайшее место встречи. Время указано по Мекке; приходите за десять минут до отправления.",
		},
	},
	accommodation: {
		ar: { fact: "من مقر إقامتك", points: [], text: "يصل السائق إلى مقر إقامتك قبل الموعد بخمس دقائق، ويعيدك إليه بعد نهاية الجولة. لا حاجة إلى البحث عن نقطة تجمّع." },
		en: { fact: "Your accommodation", points: [], text: "Your driver arrives at your accommodation five minutes before the start and brings you back after the tour. No meeting point to find." }, fr: { fact: "Votre hébergement", points: [], text: "Votre chauffeur arrive à votre hébergement cinq minutes avant le début et vous ramène après la visite. Pas de point de rendez-vous à chercher." }, tr: { fact: "Konaklama yeriniz", points: [], text: "Sürücünüz başlangıçtan beş dakika önce konaklama yerinize gelir ve turdan sonra sizi geri bırakır. Bulmanız gereken bir buluşma noktası yoktur." }, ur: { fact: "آپ کی رہائش گاہ", points: [], text: "آپ کا ڈرائیور آغاز سے پانچ منٹ پہلے آپ کی رہائش گاہ پہنچتا ہے اور دورے کے بعد آپ کو واپس چھوڑ دیتا ہے۔ کوئی ملاقات کی جگہ تلاش کرنے کی ضرورت نہیں۔" }, ms: { fact: "Penginapan anda", points: [], text: "Pemandu anda tiba di penginapan anda lima minit sebelum bermula dan menghantar anda pulang selepas lawatan. Tiada tempat pertemuan yang perlu dicari." }, ru: { fact: "Место проживания", points: [], text: "Водитель приедет к месту вашего проживания за пять минут до начала и отвезёт обратно после экскурсии. Искать место встречи не нужно." },
	},
};

export function meetingFor(id, type, lang) {
	const l = lang;
	const n = Number(id);
	if (n === 88 || n === 122) return MEETING.grandMosque[l];
	if (n === 87) return MEETING.prophetsMosque[l];
	if (Number(type) === 3) return MEETING.bus[l];
	return MEETING.accommodation[l];
}
