// Place (landmark) pages: /{lang}/places and /{lang}/places/{slug}.
// Content comes from the Mzar app's landmark content (backend /landing/places/*), which exists in
// more languages than the rest of the site, so place pages are also served in these extra languages.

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
	4: { ar: "الطائف", en: "Taif", ur: "طائف", tr: "Taif", ms: "Taif", fr: "Taëf", ru: "Таиф" },
	5: { ar: "جدة", en: "Jeddah", ur: "جدہ", tr: "Cidde", ms: "Jeddah", fr: "Djeddah", ru: "Джидда" },
};

const T = {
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

export function t(key, lang) {
	return T[key]?.[lang] || T[key]?.en || "";
}

export function placePath(slug, lang) {
	return `/${lang}/places/${slug}`;
}

/** Split the app's plain-text description into paragraphs; drop bare footnote markers like "(1)". */
export function paragraphs(text) {
	return String(text || "")
		.replace(/\r/g, "")
		.split(/\n\s*\n|\n/)
		.map((p) => p.replace(/\s*\(\d{1,2}\)(?=\s|$|[.،,])/g, "").trim())
		.filter(Boolean);
}
