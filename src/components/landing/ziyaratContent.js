// Commercial landing page "Makkah Ziyarat Tour" (search intent: booking a ziyarat tour in Makkah).
// English first, as the model page; other languages are added after review.
// Facts only from Mzar's own data (prices, durations, places, ratings come from the API at render).

export const ZIYARAT_TOURS = [
	{ id: 96, kind: "bus" },
	{ id: 45, kind: "private" },
	{ id: 49, kind: "private" },
	{ id: 47, kind: "private" },
	{ id: 107, kind: "private" },
];

export const ziyaratContent = {
	en: {
		metaTitle: "Makkah Ziyarat Tour: Private Car from Your Hotel or Sightseeing Bus | Mzar",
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

		compareTitle: "Private car or sightseeing bus?",
		compareCols: ["", "Private car", "Sightseeing bus"],
		compareRows: [
			["Who rides with you", "Only your family or group", "Other visitors"],
			["Pickup", "From your hotel in Makkah", "Set meeting points (Fairmont Clock Tower or Anjum)"],
			["Times", "You choose the day and hour", "Scheduled departures"],
			["Price", "Per car, from 349 SAR for up to 4", "Per person, from 45 SAR"],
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
};
