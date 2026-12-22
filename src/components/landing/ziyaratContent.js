// Commercial landing page "Makkah Ziyarat Tour" (search intent: booking a ziyarat tour in Makkah).
// English (model page, approved 12 Dec 2026), Urdu, Malay and Turkish for foreign pilgrims, and Arabic
// (16 Dec 2026) for the "مزارات مكة" searches that land on the blog today.
// Facts only from Mzar's own data (prices, durations, places, ratings come from the API at render).

export const ZIYARAT_TOURS = [
	{ id: 96, kind: "bus", bookHref: "/book-tour/96" },
	{ id: 45, kind: "private" },
	{ id: 49, kind: "private" },
	{ id: 47, kind: "private" },
	{ id: 107, kind: "private" },
];

// Languages the page is published in (others get a 404 rather than an English copy).
export const ZIYARAT_LOCALES = ["ar", "en", "fr", "tr", "ur", "ms", "ru"];

export const ziyaratContent = {
	ar: {
		metaTitle: "جولة مزارات مكة بسيارة خاصة أو حافلة سياحية | مزار",
		metaDescription:
			"احجز جولة مزارات مكة المكرمة: المشاعر المقدسة (عرفات ومزدلفة ومنى) وجبل النور وغار حراء ومعالم مكة التاريخية. سيارة خاصة من فندقك أو حافلة سياحية، بإرشاد صوتي بـ8 لغات.",
		eyebrow: "مزارات مكة المكرمة",
		h1: "جولة مزارات مكة",
		lead:
			"زُر الأماكن المرتبطة بسيرة النبي ﷺ ومناسك الحج مع جهة سعودية مرخصة: بسيارة خاصة تستقبلك من فندقك، أو بالحافلة السياحية لمعالم مكة.",
		heroPoints: ["الاستقبال من فندقك في الجولات الخاصة", "إرشاد بـ8 لغات", "الدفع بمدى أو فيزا أو ماستركارد", "إلغاء مجاني حتى 24 ساعة قبل الجولة"],
		ctaPrimary: "اختر جولتك",
		ctaSecondary: "اسألنا عبر واتساب",
		licence: "مرخصة من وزارة السياحة · رقم الترخيص 73104705",

		chooseTitle: "أي جولة مزارات تناسبك؟",
		chooseLead: "الأسعار للفرد وتشمل الضريبة. أسعار الجولات الخاصة محسوبة لسيارة من 4 أشخاص، وتحجز السيارة كاملة لمجموعتك.",
		from: "من",
		perPerson: "للفرد",
		basedOn4: "على أساس 4 أشخاص",
		hours: "المدة",
		places: "المواقع",
		reviews: (n) => `${n} تقييم`,
		bookHere: "احجز هذه الجولة",
		details: "التفاصيل كاملة",
		kindLabel: { bus: "حافلة سياحية · مشتركة", private: "سيارة خاصة · لمجموعتك فقط" },

		familyTitle: "لأسرة من 4 أفراد",
		familyBus: (v) => `الحافلة السياحية: ${v} لأربعة مقاعد، في مواعيد ثابتة من نقطة التجمع`,
		familyPrivate: (v) => `السيارة الخاصة: من ${v} للسيارة كاملة، من فندقكم، وفي الوقت الذي تختارونه`,
		familyNote: "الأسعار شاملة الضريبة. الأطفال دون 12 سنة مجاناً في الحافلة.",

		compareTitle: "سيارة خاصة أم حافلة سياحية؟",
		compareCols: ["", "سيارة خاصة", "حافلة سياحية"],
		compareRows: [
			["من معك", "عائلتك أو مجموعتك فقط", "زوار آخرون"],
			["الاستقبال", "من فندقك في مكة", "نقاط تجمع ثابتة (فيرمونت برج الساعة أو أنجم)"],
			["المواعيد", "تختار اليوم والساعة", "رحلات بمواعيد ثابتة"],
			["السعر", "للسيارة، من 349 ريالاً حتى 4 أشخاص", "للفرد، من 45 ريالاً"],
			["الأنسب لـ", "العائلات وكبار السن والمجموعات الصغيرة", "الأفراد ومن يبحث عن السعر الأقل"],
		],

		bookTitle: "احجز جولة المزارات",
		bookLead: "اختر الجولة ثم التاريخ والوقت وعدد الأشخاص. الدفع آمن هنا في مزار.",
		busNote: "تُحجز الحافلة السياحية من صفحتها، حيث تختار نقطة التجمع والمقاعد.",
		busCta: "احجز الحافلة السياحية",

		practicalTitle: "قبل أن تذهب",
		practical: [
			["المواعيد", "جميع المواعيد بتوقيت مكة المكرمة. اختر وقتاً يناسب صلواتك في الحرم."],
			["الاستقبال", "الجولات الخاصة تستقبلك من فندقك في مكة وتعيدك إليه."],
			["اللغات", "إرشاد صوتي ومكتوب بـ8 لغات."],
			["الدفع", "إلكترونياً بمدى أو فيزا أو ماستركارد دون رسوم إضافية، أو نقداً يوم الجولة (5 ريالات إضافية لكل حجز)."],
			["الإلغاء", "إلغاء مجاني حتى 24 ساعة قبل الجولة."],
			["اللباس", "يُنصح بلباس محتشم وحذاء مريح، فبعض المواقع تتطلب المشي."],
		],

		faqTitle: "أسئلة يطرحها الزوار",
		faq: [
			["ما هي مزارات مكة؟", "مزارات مكة هي الأماكن المرتبطة بسيرة النبي ﷺ ومناسك الحج، مثل عرفات ومزدلفة ومنى وجبل النور، وتزورها في جولة مع مرشد يشرح تاريخها."],
			["كم سعر جولة مزارات مكة؟", "في مزار تبدأ الحافلة السياحية من 45 ريالاً للفرد. والجولات الخاصة من 349 ريالاً لسيارة حتى 4 أشخاص (نحو 88 ريالاً للفرد)، شاملة الضريبة."],
			["هل تستقبلوننا من الفندق؟", "نعم. الجولات الخاصة تبدأ وتنتهي عند فندقك في مكة. أما الحافلة السياحية فتنطلق من نقاط تجمع ثابتة."],
			["هل الإرشاد بلغتي؟", "الإرشاد متاح بـ8 لغات، صوتياً ومكتوباً."],
			["هل أستطيع الحجز والدفع عبر الإنترنت؟", "نعم. احجز من هذه الصفحة وادفع بمدى أو فيزا أو ماستركارد، أو اختر الدفع نقداً يوم الجولة."],
			["هل مزار مرخصة؟", "نعم. مزار مرخصة من وزارة السياحة (رقم الترخيص 73104705)."],
		],

		otherTitle: "تجارب أخرى في مكة والمدينة",
		otherCta: "كل التجارب",
		crumbs: ["الرئيسية", "التجارب", "جولة مزارات مكة"],
	},

	en: {
		metaTitle: "Makkah Ziyarat Tour: Private Car or Sightseeing Bus | Mzar",
		metaDescription:
			"Book a Makkah ziyarat tour online: the holy sites (Arafat, Muzdalifah, Mina), Jabal al-Nour and Cave Hira, and Makkah's historic landmarks. Licensed guides, pickup from your hotel, audio guidance in 8 languages.",
		eyebrow: "Makkah ziyarat tours",
		h1: "Makkah Ziyarat Tour",
		lead:
			"Visit the places of the Prophet's ﷺ story and the Hajj rites with a licensed Saudi operator: in a private car that picks you up from your hotel, or on the Makkah sightseeing bus.",
		heroPoints: ["Pickup from your hotel on private tours", "Guidance in 8 languages", "Pay online by mada, Visa or Mastercard", "Free cancellation up to 24 hours before"],
		ctaPrimary: "Choose your tour",
		ctaSecondary: "Ask us on WhatsApp",
		licence: "Licensed by the Saudi Ministry of Tourism · licence 73104705",

		chooseTitle: "Which ziyarat tour suits you?",
		chooseLead: "Prices are per person, VAT included. Private tours are priced for a car of 4; you book the whole car for your group.",
		from: "From",
		perPerson: "per person",
		basedOn4: "based on 4 people",
		hours: "Duration",
		places: "Places",
		reviews: (n) => `${n} reviews`,
		bookHere: "Book this tour",
		details: "Full details",
		kindLabel: { bus: "Sightseeing bus · shared", private: "Private car · your group only" },

		familyTitle: "For a family of 4",
		familyBus: (v) => `Sightseeing bus: ${v} for 4 seats, at set times from a meeting point`,
		familyPrivate: (v) => `Private car: from ${v} for the whole car, from your hotel, at the time you choose`,
		familyNote: "VAT included. Children under 12 ride the bus free.",

		compareTitle: "Private car or sightseeing bus?",
		compareCols: ["", "Private car", "Sightseeing bus"],
		compareRows: [
			["Who rides with you", "Only your family or group", "Other visitors"],
			["Pickup", "From your hotel in Makkah", "Set meeting points (Fairmont Clock Tower or Anjum)"],
			["Times", "You choose the day and hour", "Scheduled departures"],
			["Price", "Per car, from 349 SAR (≈ $94) for up to 4", "Per person, from 45 SAR (≈ $12)"],
			["Best for", "Families, elderly visitors, small groups", "Individuals and budget travellers"],
		],

		bookTitle: "Book your ziyarat tour",
		bookLead: "Pick a tour, then your date, time and group. You pay securely here on Mzar.",
		busNote: "The sightseeing bus is booked on its own page, where you choose the meeting point and seats.",
		busCta: "Book the sightseeing bus",

		practicalTitle: "Good to know before you go",
		practical: [
			["Times", "All times are Makkah time. Choose a slot that fits around your prayers at the Haram."],
			["Pickup", "Private tours pick you up from your hotel in Makkah and bring you back."],
			["Languages", "Audio and written guidance in 8 languages."],
			["Payment", "Pay online by mada, Visa or Mastercard at no extra charge, or pay cash on the day (+5 SAR per booking)."],
			["Cancellation", "Free cancellation up to 24 hours before the tour."],
			["Ihram and dress", "Modest clothing and comfortable shoes are recommended; some sites involve walking."],
		],

		faqTitle: "Questions visitors ask",
		faq: [
			["What is a ziyarat tour in Makkah?", "A ziyarat tour visits the places linked to the Prophet's ﷺ life and to the Hajj rites, such as Arafat, Muzdalifah, Mina and Jabal al-Nour, with a guide who explains their history."],
			["How much does a Makkah ziyarat tour cost?", "On Mzar, the sightseeing bus starts from 45 SAR per person. Private tours start from 349 SAR for a car of up to 4 people (about 88 SAR each), VAT included."],
			["Do you pick us up from our hotel?", "Yes. Private tours start and end at your hotel in Makkah. The sightseeing bus leaves from set meeting points."],
			["Is the tour in my language?", "Guidance is available in 8 languages, as audio and text."],
			["Can I book and pay online?", "Yes. You book on this page and pay by mada, Visa or Mastercard, or choose to pay cash on the day."],
			["Is Mzar licensed?", "Yes. Mzar is licensed by the Saudi Ministry of Tourism (licence 73104705)."],
		],

		otherTitle: "More experiences in Makkah and Madinah",
		otherCta: "See all experiences",
		crumbs: ["Home", "Experiences", "Makkah Ziyarat Tour"],
	},

	fr: {
		metaTitle: "Ziyara à La Mecque : visite privée ou bus touristique | Mzar",
		metaDescription:
			"Réservez votre ziyara à La Mecque : les lieux saints (Arafat, Muzdalifa, Mina), le Jabal al-Nour et la grotte de Hira, et les sites historiques de la ville. Agence agréée, prise en charge à l'hôtel, guidage audio en 8 langues.",
		eyebrow: "Ziyara à La Mecque",
		h1: "Ziyara à La Mecque : visite des lieux saints",
		lead:
			"Visitez les lieux de la vie du Prophète ﷺ et des rites du Hajj avec une agence saoudienne agréée : en voiture privée depuis votre hôtel, ou à bord du bus touristique de La Mecque.",
		heroPoints: ["Prise en charge à l'hôtel (visites privées)", "Guidage en 8 langues", "Paiement en ligne par mada, Visa ou Mastercard", "Annulation gratuite jusqu'à 24 h avant"],
		ctaPrimary: "Choisir ma visite",
		ctaSecondary: "Nous écrire sur WhatsApp",
		licence: "Agréée par le ministère saoudien du Tourisme · licence 73104705",

		chooseTitle: "Quelle visite vous convient ?",
		chooseLead: "Prix par personne, TVA incluse. Les visites privées sont calculées pour une voiture de 4 ; vous réservez la voiture entière pour votre groupe.",
		from: "À partir de",
		perPerson: "par personne",
		basedOn4: "base 4 personnes",
		hours: "Durée",
		places: "Lieux",
		reviews: (n) => `${n} avis`,
		bookHere: "Réserver cette visite",
		details: "Tous les détails",
		kindLabel: { bus: "Bus touristique · partagé", private: "Voiture privée · votre groupe seul" },

		familyTitle: "Pour une famille de 4",
		familyBus: (v) => `Bus touristique : ${v} pour 4 places, à horaires fixes depuis un point de rendez-vous`,
		familyPrivate: (v) => `Voiture privée : à partir de ${v} pour toute la voiture, depuis votre hôtel, à l'heure de votre choix`,
		familyNote: "TVA incluse. Les enfants de moins de 12 ans voyagent gratuitement dans le bus.",

		compareTitle: "Voiture privée ou bus touristique ?",
		compareCols: ["", "Voiture privée", "Bus touristique"],
		compareRows: [
			["Avec qui", "Votre famille ou votre groupe seulement", "D'autres visiteurs"],
			["Départ", "Depuis votre hôtel à La Mecque", "Points de rendez-vous fixes (Fairmont Clock Tower ou Anjum)"],
			["Horaires", "Vous choisissez le jour et l'heure", "Départs à horaires fixes"],
			["Prix", "Par voiture, à partir de 349 SAR (≈ 94 $) jusqu'à 4 personnes", "Par personne, à partir de 45 SAR (≈ 12 $)"],
			["Idéal pour", "Familles, personnes âgées, petits groupes", "Voyageurs seuls et petits budgets"],
		],

		bookTitle: "Réserver votre ziyara",
		bookLead: "Choisissez une visite, puis la date, l'heure et le nombre de personnes. Le paiement est sécurisé, ici sur Mzar.",
		busNote: "Le bus touristique se réserve sur sa propre page, où vous choisissez le point de rendez-vous et les places.",
		busCta: "Réserver le bus touristique",

		practicalTitle: "Bon à savoir avant de partir",
		practical: [
			["Horaires", "Tous les horaires sont à l'heure de La Mecque. Choisissez un créneau compatible avec vos prières au Haram."],
			["Prise en charge", "Les visites privées vous prennent à votre hôtel à La Mecque et vous y ramènent."],
			["Langues", "Guidage audio et écrit en 8 langues."],
			["Paiement", "En ligne par mada, Visa ou Mastercard sans frais, ou en espèces le jour même (+5 SAR par réservation)."],
			["Annulation", "Annulation gratuite jusqu'à 24 heures avant la visite."],
			["Tenue", "Tenue pudique et chaussures confortables conseillées ; certains sites demandent de marcher."],
		],

		faqTitle: "Questions fréquentes",
		faq: [
			["Qu'est-ce qu'une ziyara à La Mecque ?", "C'est la visite des lieux liés à la vie du Prophète ﷺ et aux rites du Hajj, comme Arafat, Muzdalifa, Mina et le Jabal al-Nour, avec un guide qui en raconte l'histoire."],
			["Combien coûte une ziyara à La Mecque ?", "Sur Mzar, le bus touristique commence à 45 SAR par personne. Les visites privées commencent à 349 SAR pour une voiture jusqu'à 4 personnes (environ 88 SAR chacun), TVA incluse."],
			["Venez-vous nous chercher à l'hôtel ?", "Oui. Les visites privées commencent et se terminent à votre hôtel à La Mecque. Le bus touristique part de points de rendez-vous fixes."],
			["La visite est-elle dans ma langue ?", "Le guidage est disponible en 8 langues, en audio et à l'écrit."],
			["Puis-je réserver et payer en ligne ?", "Oui. Vous réservez sur cette page et payez par mada, Visa ou Mastercard, ou vous choisissez de payer en espèces le jour même."],
			["Mzar est-elle agréée ?", "Oui. Mzar est agréée par le ministère saoudien du Tourisme (licence 73104705)."],
		],

		otherTitle: "Autres expériences à La Mecque et à Médine",
		otherCta: "Voir toutes les expériences",
		crumbs: ["Accueil", "Expériences", "Ziyara à La Mecque"],
	},
	ru: {
		metaTitle: "Зиярат в Мекке: частный тур или обзорный автобус | Mzar",
		metaDescription:
			"Забронируйте зиярат в Мекке онлайн: священные места (Арафат, Муздалифа, Мина), гора Ан-Нур и пещера Хира, исторические места города. Лицензированный оператор, трансфер от отеля, аудиогид на 8 языках.",
		eyebrow: "Зиярат в Мекке",
		h1: "Зиярат в Мекке: тур по священным местам",
		lead:
			"Посетите места, связанные с жизнью Пророка ﷺ и обрядами хаджа, с лицензированным саудовским оператором: на частной машине от вашего отеля или на обзорном автобусе по Мекке.",
		heroPoints: ["Трансфер от отеля на частных турах", "Гид на 8 языках", "Оплата онлайн: mada, Visa или Mastercard", "Бесплатная отмена за 24 часа"],
		ctaPrimary: "Выбрать тур",
		ctaSecondary: "Написать в WhatsApp",
		licence: "Лицензия Министерства туризма Саудовской Аравии · № 73104705",

		chooseTitle: "Какой тур вам подходит?",
		chooseLead: "Цены за человека, НДС включён. Частные туры рассчитаны на машину из 4 человек; вы бронируете всю машину для своей группы.",
		from: "От",
		perPerson: "с человека",
		basedOn4: "при 4 участниках",
		hours: "Длительность",
		places: "Места",
		reviews: (n) => `Отзывов: ${n}`,
		bookHere: "Забронировать тур",
		details: "Подробнее",
		kindLabel: { bus: "Обзорный автобус · общий", private: "Частная машина · только ваша группа" },

		familyTitle: "Для семьи из 4 человек",
		familyBus: (v) => `Обзорный автобус: ${v} за 4 места, по расписанию от точки сбора`,
		familyPrivate: (v) => `Частная машина: от ${v} за всю машину, от вашего отеля, в удобное вам время`,
		familyNote: "НДС включён. Дети до 12 лет едут в автобусе бесплатно.",

		compareTitle: "Частная машина или обзорный автобус?",
		compareCols: ["", "Частная машина", "Обзорный автобус"],
		compareRows: [
			["С кем вы едете", "Только ваша семья или группа", "С другими туристами"],
			["Откуда", "От вашего отеля в Мекке", "Постоянные точки сбора (Fairmont Clock Tower или Anjum)"],
			["Время", "Вы выбираете день и час", "Отправления по расписанию"],
			["Цена", "За машину, от 349 SAR (≈ $94) до 4 человек", "За человека, от 45 SAR (≈ $12)"],
			["Кому подходит", "Семьям, пожилым, небольшим группам", "Одиночным путешественникам и тем, кто экономит"],
		],

		bookTitle: "Забронировать зиярат",
		bookLead: "Выберите тур, затем дату, время и число участников. Оплата безопасна, здесь на Mzar.",
		busNote: "Обзорный автобус бронируется на его странице: там вы выбираете точку сбора и места.",
		busCta: "Забронировать автобус",

		practicalTitle: "Полезно знать",
		practical: [
			["Время", "Всё время указано по Мекке. Выберите время, удобное с учётом молитв в Харам."],
			["Трансфер", "Частные туры забирают вас от отеля в Мекке и привозят обратно."],
			["Языки", "Аудио- и текстовый гид на 8 языках."],
			["Оплата", "Онлайн через mada, Visa или Mastercard без доплаты, или наличными в день тура (+5 SAR за бронирование)."],
			["Отмена", "Бесплатная отмена не позднее чем за 24 часа до тура."],
			["Одежда", "Рекомендуются скромная одежда и удобная обувь: в некоторых местах придётся ходить пешком."],
		],

		faqTitle: "Частые вопросы",
		faq: [
			["Что такое зиярат в Мекке?", "Это посещение мест, связанных с жизнью Пророка ﷺ и обрядами хаджа, таких как Арафат, Муздалифа, Мина и гора Ан-Нур, с гидом, который рассказывает их историю."],
			["Сколько стоит зиярат в Мекке?", "На Mzar обзорный автобус стоит от 45 SAR с человека. Частные туры — от 349 SAR за машину до 4 человек (около 88 SAR с человека), НДС включён."],
			["Вы забираете из отеля?", "Да. Частные туры начинаются и заканчиваются у вашего отеля в Мекке. Обзорный автобус отправляется от постоянных точек сбора."],
			["Есть ли гид на моём языке?", "Гид доступен на 8 языках, в аудио и текстовом виде."],
			["Можно ли забронировать и оплатить онлайн?", "Да. Бронируйте на этой странице и оплачивайте через mada, Visa или Mastercard, или выберите оплату наличными в день тура."],
			["У Mzar есть лицензия?", "Да. Mzar лицензирована Министерством туризма Саудовской Аравии (лицензия № 73104705)."],
		],

		otherTitle: "Другие программы в Мекке и Медине",
		otherCta: "Все программы",
		crumbs: ["Главная", "Программы", "Зиярат в Мекке"],
	},
	ur: {
		metaTitle: "مکہ زیارات ٹور: ہوٹل سے پرائیویٹ کار یا سائٹ سیئنگ بس | مزار",
		metaDescription:
			"مکہ مکرمہ کا زیارات ٹور آن لائن بک کریں: مشاعر مقدسہ (عرفات، مزدلفہ، منیٰ)، جبلِ نور و غارِ حرا اور مکہ کے تاریخی مقامات۔ لائسنس یافتہ گائیڈز، ہوٹل سے پک اپ، 8 زبانوں میں آڈیو رہنمائی۔",
		eyebrow: "مکہ مکرمہ کے زیارات ٹورز",
		h1: "مکہ زیارات ٹور",
		lead:
			"نبی کریم ﷺ کی سیرت اور مناسکِ حج سے جڑے مقامات کی زیارت ایک لائسنس یافتہ سعودی ادارے کے ساتھ کریں: پرائیویٹ کار میں جو آپ کو ہوٹل سے لے، یا مکہ سائٹ سیئنگ بس میں۔",
		heroPoints: ["پرائیویٹ ٹورز میں ہوٹل سے پک اپ", "8 زبانوں میں رہنمائی", "مدیٰ، ویزا یا ماسٹرکارڈ سے آن لائن ادائیگی", "ٹور سے 24 گھنٹے پہلے تک مفت منسوخی"],
		ctaPrimary: "اپنا ٹور منتخب کریں",
		ctaSecondary: "واٹس ایپ پر پوچھیں",
		licence: "سعودی وزارتِ سیاحت سے لائسنس یافتہ · لائسنس نمبر 73104705",

		chooseTitle: "کون سا زیارات ٹور آپ کے لیے موزوں ہے؟",
		chooseLead: "قیمتیں فی کس ہیں، VAT شامل ہے۔ پرائیویٹ ٹورز کی قیمت 4 افراد کی ایک کار کے حساب سے ہے؛ آپ اپنے گروپ کے لیے پوری کار بک کرتے ہیں۔",
		from: "شروع از",
		perPerson: "فی کس",
		basedOn4: "4 افراد کی بنیاد پر",
		hours: "دورانیہ",
		places: "مقامات",
		reviews: (n) => `${n} جائزے`,
		bookHere: "یہ ٹور بک کریں",
		details: "مکمل تفصیل",
		kindLabel: { bus: "سائٹ سیئنگ بس · مشترکہ", private: "پرائیویٹ کار · صرف آپ کا گروپ" },

		familyTitle: "4 افراد کے خاندان کے لیے",
		familyBus: (v) => `سائٹ سیئنگ بس: 4 نشستیں ${v}، مقررہ اوقات اور مقام سے`,
		familyPrivate: (v) => `پرائیویٹ کار: پوری کار ${v} سے، آپ کے ہوٹل سے، آپ کے چنے ہوئے وقت پر`,
		familyNote: "VAT شامل ہے۔ 12 سال سے کم بچوں کے لیے بس مفت ہے۔",

		compareTitle: "پرائیویٹ کار یا سائٹ سیئنگ بس؟",
		compareCols: ["", "پرائیویٹ کار", "سائٹ سیئنگ بس"],
		compareRows: [
			["آپ کے ساتھ کون ہوگا", "صرف آپ کا خاندان یا گروپ", "دوسرے زائرین"],
			["پک اپ", "مکہ میں آپ کے ہوٹل سے", "مقررہ مقامات سے (فیئرمونٹ کلاک ٹاور یا انجم)"],
			["اوقات", "دن اور وقت آپ خود چنیں", "مقررہ روانگیاں"],
			["قیمت", "فی کار، 4 افراد تک 349 ریال (≈ $94) سے", "فی کس، 45 ریال (≈ $12) سے"],
			["کس کے لیے بہتر", "خاندان، بزرگ زائرین، چھوٹے گروپ", "انفرادی اور کم بجٹ مسافر"],
		],

		bookTitle: "اپنا زیارات ٹور بک کریں",
		bookLead: "ٹور منتخب کریں، پھر تاریخ، وقت اور افراد۔ ادائیگی یہیں مزار پر محفوظ طریقے سے ہوتی ہے۔",
		busNote: "سائٹ سیئنگ بس اپنے الگ صفحے پر بک ہوتی ہے، جہاں آپ ملاقات کا مقام اور نشستیں چنتے ہیں۔",
		busCta: "سائٹ سیئنگ بس بک کریں",

		practicalTitle: "جانے سے پہلے جاننے کی باتیں",
		practical: [
			["اوقات", "تمام اوقات مکہ مکرمہ کے وقت کے مطابق ہیں۔ ایسا وقت چنیں جو حرم میں آپ کی نمازوں کے ساتھ مناسب ہو۔"],
			["پک اپ", "پرائیویٹ ٹورز آپ کو مکہ میں آپ کے ہوٹل سے لیتے ہیں اور واپس چھوڑتے ہیں۔"],
			["زبانیں", "8 زبانوں میں آڈیو اور تحریری رہنمائی۔"],
			["ادائیگی", "مدیٰ، ویزا یا ماسٹرکارڈ سے آن لائن بغیر اضافی چارج کے، یا ٹور کے دن نقد (فی بکنگ 5 ریال اضافی)۔"],
			["منسوخی", "ٹور سے 24 گھنٹے پہلے تک مفت منسوخی۔"],
			["احرام اور لباس", "باحیا لباس اور آرام دہ جوتے تجویز کیے جاتے ہیں؛ کچھ مقامات پر پیدل چلنا پڑتا ہے۔"],
		],

		faqTitle: "زائرین کے عام سوالات",
		faq: [
			["مکہ میں زیارات ٹور کیا ہے؟", "زیارات ٹور میں نبی کریم ﷺ کی حیاتِ مبارکہ اور مناسکِ حج سے جڑے مقامات، جیسے عرفات، مزدلفہ، منیٰ اور جبلِ نور، کی زیارت ایک گائیڈ کے ساتھ کی جاتی ہے جو ان کی تاریخ بیان کرتا ہے۔"],
			["مکہ زیارات ٹور کی قیمت کتنی ہے؟", "مزار پر سائٹ سیئنگ بس 45 ریال فی کس سے شروع ہوتی ہے۔ پرائیویٹ ٹورز 4 افراد تک کی کار کے لیے 349 ریال سے شروع ہوتے ہیں (تقریباً 88 ریال فی کس)، VAT شامل ہے۔"],
			["کیا آپ ہمیں ہوٹل سے لیں گے؟", "جی ہاں۔ پرائیویٹ ٹورز مکہ میں آپ کے ہوٹل سے شروع اور وہیں ختم ہوتے ہیں۔ سائٹ سیئنگ بس مقررہ مقامات سے روانہ ہوتی ہے۔"],
			["کیا ٹور میری زبان میں ہے؟", "رہنمائی 8 زبانوں میں آڈیو اور تحریر کی صورت میں دستیاب ہے۔"],
			["کیا میں آن لائن بک اور ادائیگی کر سکتا ہوں؟", "جی ہاں۔ اسی صفحے پر بک کریں اور مدیٰ، ویزا یا ماسٹرکارڈ سے ادائیگی کریں، یا ٹور کے دن نقد ادائیگی کا انتخاب کریں۔"],
			["کیا مزار لائسنس یافتہ ہے؟", "جی ہاں۔ مزار سعودی وزارتِ سیاحت سے لائسنس یافتہ ہے (لائسنس نمبر 73104705)۔"],
		],

		otherTitle: "مکہ اور مدینہ میں مزید تجربات",
		otherCta: "تمام تجربات دیکھیں",
		crumbs: ["ہوم", "تجربات", "مکہ زیارات ٹور"],
	},
	ms: {
		metaTitle: "Lawatan Ziarah Makkah: Kereta Persendirian atau Bas | Mzar",
		metaDescription:
			"Tempah lawatan ziarah Makkah secara dalam talian: tempat-tempat suci (Arafah, Muzdalifah, Mina), Jabal al-Nour dan Gua Hira, serta tempat bersejarah di Makkah. Pemandu berlesen, jemputan dari hotel, panduan audio dalam 8 bahasa.",
		eyebrow: "Lawatan ziarah Makkah",
		h1: "Lawatan Ziarah Makkah",
		lead:
			"Ziarahi tempat-tempat dalam sirah Nabi ﷺ dan ibadah haji bersama pengendali Saudi berlesen: dengan kereta persendirian yang menjemput anda dari hotel, atau dengan bas bersiar Makkah.",
		heroPoints: ["Jemputan dari hotel untuk lawatan persendirian", "Panduan dalam 8 bahasa", "Bayar dalam talian dengan mada, Visa atau Mastercard", "Pembatalan percuma sehingga 24 jam sebelum lawatan"],
		ctaPrimary: "Pilih lawatan anda",
		ctaSecondary: "Tanya kami di WhatsApp",
		licence: "Berlesen oleh Kementerian Pelancongan Arab Saudi · lesen 73104705",

		chooseTitle: "Lawatan ziarah mana yang sesuai untuk anda?",
		chooseLead: "Harga seorang, termasuk VAT. Lawatan persendirian dikira untuk sebuah kereta 4 orang; anda menempah seluruh kereta untuk kumpulan anda.",
		from: "Dari",
		perPerson: "seorang",
		basedOn4: "berdasarkan 4 orang",
		hours: "Tempoh",
		places: "Tempat",
		reviews: (n) => `${n} ulasan`,
		bookHere: "Tempah lawatan ini",
		details: "Butiran penuh",
		kindLabel: { bus: "Bas bersiar · dikongsi", private: "Kereta persendirian · kumpulan anda sahaja" },

		familyTitle: "Untuk keluarga 4 orang",
		familyBus: (v) => `Bas bersiar: ${v} untuk 4 tempat duduk, pada waktu tetap dari titik pertemuan`,
		familyPrivate: (v) => `Kereta persendirian: dari ${v} untuk seluruh kereta, dari hotel anda, pada waktu pilihan anda`,
		familyNote: "Termasuk VAT. Kanak-kanak bawah 12 tahun naik bas secara percuma.",

		compareTitle: "Kereta persendirian atau bas bersiar?",
		compareCols: ["", "Kereta persendirian", "Bas bersiar"],
		compareRows: [
			["Siapa bersama anda", "Hanya keluarga atau kumpulan anda", "Pengunjung lain"],
			["Jemputan", "Dari hotel anda di Makkah", "Titik pertemuan tetap (Fairmont Clock Tower atau Anjum)"],
			["Masa", "Anda pilih hari dan jam", "Jadual perlepasan tetap"],
			["Harga", "Sekereta, dari 349 SAR (≈ $94) untuk hingga 4 orang", "Seorang, dari 45 SAR (≈ $12)"],
			["Sesuai untuk", "Keluarga, warga emas, kumpulan kecil", "Individu dan pengembara berbajet"],
		],

		bookTitle: "Tempah lawatan ziarah anda",
		bookLead: "Pilih lawatan, kemudian tarikh, masa dan bilangan orang. Anda membayar dengan selamat di sini di Mzar.",
		busNote: "Bas bersiar ditempah di halamannya sendiri, di mana anda memilih titik pertemuan dan tempat duduk.",
		busCta: "Tempah bas bersiar",

		practicalTitle: "Perkara yang perlu diketahui",
		practical: [
			["Masa", "Semua masa mengikut waktu Makkah. Pilih slot yang sesuai dengan solat anda di Masjidil Haram."],
			["Jemputan", "Lawatan persendirian menjemput anda dari hotel di Makkah dan menghantar anda kembali."],
			["Bahasa", "Panduan audio dan bertulis dalam 8 bahasa."],
			["Bayaran", "Bayar dalam talian dengan mada, Visa atau Mastercard tanpa caj tambahan, atau tunai pada hari lawatan (+5 SAR setiap tempahan)."],
			["Pembatalan", "Pembatalan percuma sehingga 24 jam sebelum lawatan."],
			["Ihram dan pakaian", "Pakaian sopan dan kasut yang selesa disyorkan; sesetengah tempat melibatkan berjalan kaki."],
		],

		faqTitle: "Soalan lazim pengunjung",
		faq: [
			["Apakah lawatan ziarah di Makkah?", "Lawatan ziarah menziarahi tempat-tempat yang berkaitan dengan kehidupan Nabi ﷺ dan ibadah haji, seperti Arafah, Muzdalifah, Mina dan Jabal al-Nour, bersama pemandu yang menerangkan sejarahnya."],
			["Berapakah kos lawatan ziarah Makkah?", "Di Mzar, bas bersiar bermula dari 45 SAR seorang. Lawatan persendirian bermula dari 349 SAR untuk sebuah kereta hingga 4 orang (kira-kira 88 SAR seorang), termasuk VAT."],
			["Adakah anda menjemput kami dari hotel?", "Ya. Lawatan persendirian bermula dan berakhir di hotel anda di Makkah. Bas bersiar bertolak dari titik pertemuan tetap."],
			["Adakah lawatan dalam bahasa saya?", "Panduan tersedia dalam 8 bahasa, dalam bentuk audio dan teks."],
			["Bolehkah saya tempah dan bayar dalam talian?", "Ya. Tempah di halaman ini dan bayar dengan mada, Visa atau Mastercard, atau pilih bayar tunai pada hari lawatan."],
			["Adakah Mzar berlesen?", "Ya. Mzar berlesen oleh Kementerian Pelancongan Arab Saudi (lesen 73104705)."],
		],

		otherTitle: "Lebih banyak pengalaman di Makkah dan Madinah",
		otherCta: "Lihat semua pengalaman",
		crumbs: ["Utama", "Pengalaman", "Lawatan Ziarah Makkah"],
	},
	tr: {
		metaTitle: "Mekke Ziyaret Turu: Otelden Özel Araç veya Şehir Turu Otobüsü | Mzar",
		metaDescription:
			"Mekke ziyaret turunuzu online ayırtın: kutsal mekânlar (Arafat, Müzdelife, Mina), Nur Dağı ve Hira Mağarası ile Mekke'nin tarihi yerleri. Lisanslı rehberler, otelden alış, 8 dilde sesli rehberlik.",
		eyebrow: "Mekke ziyaret turları",
		h1: "Mekke Ziyaret Turu",
		lead:
			"Peygamber Efendimiz'in ﷺ hayatına ve hac menasikine bağlı mekânları lisanslı bir Suudi kuruluşla ziyaret edin: sizi otelinizden alan özel bir araçla veya Mekke şehir turu otobüsüyle.",
		heroPoints: ["Özel turlarda otelden alış", "8 dilde rehberlik", "mada, Visa veya Mastercard ile online ödeme", "Turdan 24 saat öncesine kadar ücretsiz iptal"],
		ctaPrimary: "Turunuzu seçin",
		ctaSecondary: "WhatsApp'tan sorun",
		licence: "Suudi Arabistan Turizm Bakanlığı lisanslı · lisans 73104705",

		chooseTitle: "Hangi ziyaret turu size uygun?",
		chooseLead: "Fiyatlar kişi başıdır, KDV dahildir. Özel turlar 4 kişilik bir araç üzerinden fiyatlandırılır; grubunuz için aracın tamamını ayırtırsınız.",
		from: "Başlangıç",
		perPerson: "kişi başı",
		basedOn4: "4 kişi baz alınarak",
		hours: "Süre",
		places: "Mekânlar",
		reviews: (n) => `${n} değerlendirme`,
		bookHere: "Bu turu ayırtın",
		details: "Tüm detaylar",
		kindLabel: { bus: "Şehir turu otobüsü · ortak", private: "Özel araç · yalnızca sizin grubunuz" },

		familyTitle: "4 kişilik bir aile için",
		familyBus: (v) => `Şehir turu otobüsü: 4 koltuk ${v}, belirli saatlerde buluşma noktasından`,
		familyPrivate: (v) => `Özel araç: aracın tamamı ${v}'den başlayan fiyatla, otelinizden, seçtiğiniz saatte`,
		familyNote: "KDV dahil. 12 yaş altı çocuklar otobüste ücretsizdir.",

		compareTitle: "Özel araç mı, şehir turu otobüsü mü?",
		compareCols: ["", "Özel araç", "Şehir turu otobüsü"],
		compareRows: [
			["Sizinle kim olacak", "Yalnızca aileniz veya grubunuz", "Diğer ziyaretçiler"],
			["Alış noktası", "Mekke'deki otelinizden", "Belirli buluşma noktaları (Fairmont Clock Tower veya Anjum)"],
			["Saatler", "Gün ve saati siz seçersiniz", "Planlı kalkışlar"],
			["Fiyat", "Araç başı, 4 kişiye kadar 349 SAR'dan (≈ $94)", "Kişi başı, 45 SAR'dan (≈ $12)"],
			["Kimler için ideal", "Aileler, yaşlı ziyaretçiler, küçük gruplar", "Bireysel ve bütçe dostu gezginler"],
		],

		bookTitle: "Ziyaret turunuzu ayırtın",
		bookLead: "Bir tur seçin, ardından tarih, saat ve kişi sayısını. Ödemeyi burada, Mzar'da güvenle yaparsınız.",
		busNote: "Şehir turu otobüsü, buluşma noktası ve koltukları seçtiğiniz kendi sayfasında ayırtılır.",
		busCta: "Şehir turu otobüsünü ayırtın",

		practicalTitle: "Gitmeden önce bilmeniz gerekenler",
		practical: [
			["Saatler", "Tüm saatler Mekke saatidir. Harem'deki namazlarınıza uygun bir saat seçin."],
			["Alış", "Özel turlar sizi Mekke'deki otelinizden alır ve geri bırakır."],
			["Diller", "8 dilde sesli ve yazılı rehberlik."],
			["Ödeme", "mada, Visa veya Mastercard ile ek ücret olmadan online ödeyin ya da tur günü nakit ödeyin (rezervasyon başına +5 SAR)."],
			["İptal", "Turdan 24 saat öncesine kadar ücretsiz iptal."],
			["İhram ve kıyafet", "Tesettürlü kıyafet ve rahat ayakkabı önerilir; bazı mekânlarda yürümek gerekir."],
		],

		faqTitle: "Ziyaretçilerin sorduğu sorular",
		faq: [
			["Mekke'de ziyaret turu nedir?", "Ziyaret turu, Peygamber Efendimiz'in ﷺ hayatına ve hac menasikine bağlı Arafat, Müzdelife, Mina ve Nur Dağı gibi mekânları, tarihlerini anlatan bir rehber eşliğinde ziyaret etmektir."],
			["Mekke ziyaret turu ne kadar?", "Mzar'da şehir turu otobüsü kişi başı 45 SAR'dan başlar. Özel turlar 4 kişiye kadar bir araç için 349 SAR'dan başlar (kişi başı yaklaşık 88 SAR), KDV dahil."],
			["Bizi otelden alıyor musunuz?", "Evet. Özel turlar Mekke'deki otelinizde başlar ve biter. Şehir turu otobüsü belirli buluşma noktalarından kalkar."],
			["Tur benim dilimde mi?", "Rehberlik 8 dilde, sesli ve yazılı olarak sunulur."],
			["Online ayırtıp ödeyebilir miyim?", "Evet. Bu sayfadan ayırtın ve mada, Visa veya Mastercard ile ödeyin ya da tur günü nakit ödemeyi seçin."],
			["Mzar lisanslı mı?", "Evet. Mzar, Suudi Arabistan Turizm Bakanlığı tarafından lisanslıdır (lisans 73104705)."],
		],

		otherTitle: "Mekke ve Medine'de daha fazla deneyim",
		otherCta: "Tüm deneyimleri görün",
		crumbs: ["Ana sayfa", "Deneyimler", "Mekke Ziyaret Turu"],
	},
};
