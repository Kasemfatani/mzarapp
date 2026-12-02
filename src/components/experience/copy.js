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
		en: { fact: "Gate 114 – King Abdullah expansion", points: [{ name: "Gate 114, next to the King Abdullah expansion, Al-Masjid Al-Haram", map: "Gate 114 King Abdullah Expansion Masjid Al Haram" }], text: "Your guide meets you at Gate 114, next to the King Abdullah expansion of Al-Masjid Al-Haram. Please arrive ten minutes before the tour; the time is in your booking confirmation." },
	},
	prophetsMosque: {
		ar: { fact: "معرض عمارة المسجد النبوي", points: [{ name: "معرض عمارة المسجد النبوي، المدينة المنورة", map: "Al Masjid an Nabawi Architecture Exhibition" }], text: "يستقبلك المرشد عند معرض عمارة المسجد النبوي، وهو المحطة الأولى في الجولة. احضر قبل الموعد بعشر دقائق." },
		en: { fact: "Prophet's Mosque Architecture Exhibition", points: [{ name: "Al-Masjid An-Nabawi Architecture Exhibition, Madinah", map: "Al Masjid an Nabawi Architecture Exhibition" }], text: "Your guide meets you at the Al-Masjid An-Nabawi Architecture Exhibition, the first stop of the tour. Please arrive ten minutes early." },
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
		},
	},
	accommodation: {
		ar: { fact: "من مقر إقامتك", points: [], text: "يصل السائق إلى مقر إقامتك قبل الموعد بخمس دقائق، ويعيدك إليه بعد نهاية الجولة. لا حاجة إلى البحث عن نقطة تجمّع." },
		en: { fact: "Your accommodation", points: [], text: "Your driver arrives at your accommodation five minutes before the start and brings you back after the tour. No meeting point to find." },
	},
};

export function meetingFor(id, type, lang) {
	const l = lang === "ar" ? "ar" : "en";
	const n = Number(id);
	if (n === 88 || n === 122) return MEETING.grandMosque[l];
	if (n === 87) return MEETING.prophetsMosque[l];
	if (Number(type) === 3) return MEETING.bus[l];
	return MEETING.accommodation[l];
}
