// Server-rendered descriptions and FAQs for the standard trip pages, so search
// engines and AI assistants can read them (the dashboard sections load only in
// the browser). Facts come from each trip's current page. Prices, ratings and
// dates are deliberately left out: they live in the dashboard and change.
// Writing rules: the brand is "مزار" in Arabic (no diacritics) and "Mzar" in English.

const pickupAr = "يصل السائق إلى موقعك في مكة أينما كنت، فلا حاجة إلى الذهاب إلى نقطة تجمّع.";
const pickupEn = "Your driver picks you up from your location, so there is no meeting point to find.";

const smallGroupAr = [
	"محتوى إثرائي بثماني لغات عالمية.",
	"قصص إثرائية معتمدة وروايات موثوقة.",
	"تحقق ذكي من الوصول إلى كل وجهة تلقائيًا.",
	"شهادة إتمام الزيارة وفلاتر تصوير لتوثيق التجربة.",
	"تأكيد فوري وإلغاء مجاني حتى 24 ساعة قبل الموعد.",
];
const smallGroupEn = [
	"Enrichment content in eight international languages.",
	"Approved enrichment stories based on reliable accounts.",
	"Smart check-in confirms your arrival at each stop automatically.",
	"A visit completion certificate and photo filters to keep the memory.",
	"Instant confirmation and free cancellation up to 24 hours before the tour.",
];

function smallGroupFaq(lang, { duration, maxGuests }) {
	return lang === "ar"
		? [
				["كم مدة الرحلة وكم عدد المشاركين؟", `مدة الرحلة ${duration}، والحد الأقصى ${maxGuests} أشخاص في المجموعة.`],
				["أين نقطة اللقاء؟", pickupAr],
				["هل يمكنني إلغاء الحجز؟", "نعم، الإلغاء مجاني حتى 24 ساعة قبل الموعد، والتأكيد فوري عند الحجز."],
				["بأي لغات يتوفر المحتوى؟", "يتوفر المحتوى الإثرائي بثماني لغات عالمية عبر تطبيق مزار."],
				["ماذا أحصل عليه في نهاية الزيارة؟", "شهادة إتمام الزيارة، وفلاتر تصوير لتوثيق التجربة."],
			]
		: [
				["How long is the tour and how many guests can join?", `The tour lasts ${duration}, for up to ${maxGuests} guests.`],
				["Where is the meeting point?", pickupEn],
				["Can I cancel my booking?", "Yes. Cancellation is free up to 24 hours before the tour, and confirmation is instant."],
				["Which languages is the content available in?", "Enrichment content is available in eight international languages through the Mzar app."],
				["What do I receive at the end?", "A visit completion certificate and photo filters to document the experience."],
			];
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
		},
	},
};

export function getTripSeoContent(id, lang) {
	const entry = tripSeoContent[String(id)];
	return entry ? entry[lang === "en" ? "en" : "ar"] : null;
}
