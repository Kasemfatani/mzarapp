// Landmarks guide: interface text in every language of the Mzar app.
// Category keys come from the backend (config/landmark_guide.php); labels live here so every language has them.

export const GUIDE_LOCALES = ["ar", "en", "ur", "tr", "ms", "fr", "ru", "so", "bn", "de", "am"];

export const CATEGORY_LABELS = {
	mosque: { ar: "مساجد", en: "Mosques", ur: "مساجد", tr: "Camiler", ms: "Masjid", fr: "Mosquées", ru: "Мечети", so: "Masaajid", bn: "মসজিদ", de: "Moscheen", am: "መስጊዶች" },
	haram: { ar: "معالم المسجد الحرام", en: "Grand Mosque landmarks", ur: "مسجد الحرام کے مقامات", tr: "Mescid-i Haram'daki yerler", ms: "Tempat di Masjidil Haram", fr: "Lieux de la Grande Mosquée", ru: "Святыни Заповедной мечети", so: "Goobaha Masjidka Xurmada", bn: "মসজিদুল হারামের নিদর্শন", de: "Stätten der Heiligen Moschee", am: "የተከበረው መስጊድ ምልክቶች" },
	holy_sites: { ar: "المشاعر المقدسة", en: "Holy sites", ur: "مشاعر مقدسہ", tr: "Kutsal mekânlar", ms: "Tempat suci haji", fr: "Lieux saints", ru: "Священные места", so: "Goobaha barakaysan", bn: "পবিত্র স্থানসমূহ", de: "Heilige Stätten", am: "የተቀደሱ ቦታዎች" },
	sira: { ar: "معالم السيرة النبوية", en: "Prophetic biography sites", ur: "سیرت نبوی کے مقامات", tr: "Siyer mekânları", ms: "Tempat sirah Nabi", fr: "Lieux de la biographie du Prophète", ru: "Места жизнеописания Пророка", so: "Goobaha siirada Nebiga", bn: "নবীজির জীবনীর স্থান", de: "Stätten der Prophetenbiografie", am: "የነቢዩ ታሪክ ቦታዎች" },
	mountain: { ar: "جبال", en: "Mountains", ur: "پہاڑ", tr: "Dağlar", ms: "Gunung", fr: "Montagnes", ru: "Горы", so: "Buuro", bn: "পাহাড়", de: "Berge", am: "ተራሮች" },
	well: { ar: "آبار وعيون", en: "Wells and springs", ur: "کنویں اور چشمے", tr: "Kuyular ve pınarlar", ms: "Telaga dan mata air", fr: "Puits et sources", ru: "Колодцы и источники", so: "Ceelal iyo ilo", bn: "কূপ ও ঝরনা", de: "Brunnen und Quellen", am: "ጉድጓዶችና ምንጮች" },
	museum: { ar: "متاحف ومعارض", en: "Museums and exhibitions", ur: "عجائب گھر اور نمائشیں", tr: "Müzeler ve sergiler", ms: "Muzium dan pameran", fr: "Musées et expositions", ru: "Музеи и выставки", so: "Matxafyo iyo bandhigyo", bn: "জাদুঘর ও প্রদর্শনী", de: "Museen und Ausstellungen", am: "ሙዚየሞችና ኤግዚቢሽኖች" },
	palace: { ar: "قصور ومبانٍ تاريخية", en: "Palaces and historic buildings", ur: "محلات اور تاریخی عمارتیں", tr: "Saraylar ve tarihi yapılar", ms: "Istana dan bangunan bersejarah", fr: "Palais et bâtiments historiques", ru: "Дворцы и исторические здания", so: "Qasriyo iyo dhismayaal taariikhi ah", bn: "প্রাসাদ ও ঐতিহাসিক ভবন", de: "Paläste und historische Gebäude", am: "ቤተ መንግሥቶችና ታሪካዊ ሕንጻዎች" },
	cemetery: { ar: "مقابر تاريخية", en: "Historic cemeteries", ur: "تاریخی قبرستان", tr: "Tarihi mezarlıklar", ms: "Perkuburan bersejarah", fr: "Cimetières historiques", ru: "Исторические кладбища", so: "Qabuuro taariikhi ah", bn: "ঐতিহাসিক কবরস্থান", de: "Historische Friedhöfe", am: "ታሪካዊ የመቃብር ስፍራዎች" },
	district: { ar: "أحياء ومسارات تاريخية", en: "Historic districts and trails", ur: "تاریخی محلے اور راستے", tr: "Tarihi semtler ve yollar", ms: "Kawasan dan laluan bersejarah", fr: "Quartiers et parcours historiques", ru: "Исторические кварталы и маршруты", so: "Xaafado iyo waddooyin taariikhi ah", bn: "ঐতিহাসিক এলাকা ও পথ", de: "Historische Viertel und Wege", am: "ታሪካዊ ሰፈሮችና መንገዶች" },
	nature: { ar: "وجهات طبيعية", en: "Natural sites", ur: "قدرتی مقامات", tr: "Doğal alanlar", ms: "Tempat semula jadi", fr: "Sites naturels", ru: "Природные места", so: "Goobo dabiici ah", bn: "প্রাকৃতিক স্থান", de: "Naturstätten", am: "የተፈጥሮ ቦታዎች" },
	hospitality: { ar: "ضيافة وتراث", en: "Heritage hospitality", ur: "روایتی مہمان نوازی", tr: "Geleneksel ağırlama", ms: "Hospitaliti warisan", fr: "Hospitalité traditionnelle", ru: "Традиционное гостеприимство", so: "Martigelin dhaqameed", bn: "ঐতিহ্যবাহী আতিথেয়তা", de: "Traditionelle Gastfreundschaft", am: "ባህላዊ መስተንግዶ" },
	historic_site: { ar: "مواقع تاريخية", en: "Historic sites", ur: "تاریخی مقامات", tr: "Tarihi yerler", ms: "Tapak bersejarah", fr: "Sites historiques", ru: "Исторические места", so: "Goobo taariikhi ah", bn: "ঐতিহাসিক স্থান", de: "Historische Stätten", am: "ታሪካዊ ቦታዎች" },
};

export const CITY_INFO = {
	1: {
		name: { ar: "مكة المكرمة", en: "Makkah", ur: "مکہ مکرمہ", tr: "Mekke", ms: "Makkah", fr: "La Mecque", ru: "Мекка", so: "Maka", bn: "মক্কা", de: "Mekka", am: "መካ" },
		desc: { ar: "مهد الرسالة ومنبع التاريخ الإسلامي.", en: "Cradle of the Message and wellspring of Islamic history.", ur: "رسالت کا گہوارہ اور اسلامی تاریخ کا سرچشمہ۔", tr: "Risaletin beşiği, İslam tarihinin kaynağı.", ms: "Tempat lahir risalah dan sumber sejarah Islam.", fr: "Berceau du Message et source de l'histoire de l'islam.", ru: "Колыбель Послания и исток исламской истории.", so: "Meeshii farriintu ka bilaabatay iyo isha taariikhda Islaamka.", bn: "রিসালাতের সূতিকাগার ও ইসলামি ইতিহাসের উৎস।", de: "Wiege der Botschaft und Quelle der islamischen Geschichte.", am: "የመልእክቱ መነሻና የእስልምና ታሪክ ምንጭ።" },
	},
	2: {
		name: { ar: "المدينة المنورة", en: "Madinah", ur: "مدینہ منورہ", tr: "Medine", ms: "Madinah", fr: "Médine", ru: "Медина", so: "Madiina", bn: "মদিনা", de: "Medina", am: "መዲና" },
		desc: { ar: "مدينة الرسول ﷺ ودار الهجرة.", en: "City of the Prophet ﷺ and home of the Hijrah.", ur: "رسول اللہ ﷺ کا شہر اور دارِ ہجرت۔", tr: "Peygamber ﷺ şehri ve hicret yurdu.", ms: "Kota Rasulullah ﷺ dan negeri hijrah.", fr: "Ville du Prophète ﷺ et terre de l'Hégire.", ru: "Город Пророка ﷺ и обитель хиджры.", so: "Magaalada Rasuulka ﷺ iyo dalkii hijrada.", bn: "রাসুল ﷺ-এর শহর ও হিজরতের ভূমি।", de: "Stadt des Propheten ﷺ und Ort der Hidschra.", am: "የነቢዩ ﷺ ከተማና የሂጅራ ሀገር።" },
	},
	4: {
		name: { ar: "جدة", en: "Jeddah", ur: "جدہ", tr: "Cidde", ms: "Jeddah", fr: "Djeddah", ru: "Джидда", so: "Jiddah", bn: "জেদ্দা", de: "Dschidda", am: "ጂዳ" },
		desc: { ar: "بوابة الحرمين وذاكرة البحر الأحمر.", en: "Gateway to the Two Holy Mosques and memory of the Red Sea.", ur: "حرمین کا دروازہ اور بحیرہ احمر کی یادگار۔", tr: "İki Harem'in kapısı, Kızıldeniz'in hafızası.", ms: "Pintu masuk Dua Tanah Haram dan memori Laut Merah.", fr: "Porte des deux Lieux saints et mémoire de la mer Rouge.", ru: "Врата двух Святынь и память Красного моря.", so: "Albaabka Labada Xaram iyo xusuusta Badda Cas.", bn: "দুই হারামের প্রবেশদ্বার ও লোহিত সাগরের স্মৃতি।", de: "Tor zu den beiden heiligen Moscheen und Gedächtnis des Roten Meeres.", am: "የሁለቱ ቅዱሳን መስጊዶች መግቢያና የቀይ ባሕር ትዝታ።" },
	},
	5: {
		name: { ar: "الطائف", en: "Taif", ur: "طائف", tr: "Taif", ms: "Taif", fr: "Taëf", ru: "Таиф", so: "Daa'if", bn: "তায়েফ", de: "Taif", am: "ጣኢፍ" },
		desc: { ar: "مدينة التاريخ والطبيعة والثقافة.", en: "A city of history, nature and culture.", ur: "تاریخ، فطرت اور ثقافت کا شہر۔", tr: "Tarih, doğa ve kültür şehri.", ms: "Kota sejarah, alam dan budaya.", fr: "Ville d'histoire, de nature et de culture.", ru: "Город истории, природы и культуры.", so: "Magaalo taariikh, dabeecad iyo dhaqan leh.", bn: "ইতিহাস, প্রকৃতি ও সংস্কৃতির শহর।", de: "Stadt der Geschichte, Natur und Kultur.", am: "የታሪክ፣ የተፈጥሮና የባህል ከተማ።" },
	},
};

const G = {
	guideTitle: { ar: "دليل المعالم التاريخية والإثرائية", en: "Heritage & Landmarks Guide", ur: "تاریخی و معلوماتی مقامات کی رہنمائی", tr: "Tarihi Mekânlar Rehberi", ms: "Panduan Warisan & Tempat Bersejarah", fr: "Guide du patrimoine et des lieux historiques", ru: "Путеводитель по историческим местам", so: "Hagaha Goobaha Taariikhiga ah", bn: "ঐতিহাসিক নিদর্শন নির্দেশিকা", de: "Leitfaden zu historischen Stätten", am: "የታሪካዊ ቦታዎች መመሪያ" },
	guideShort: { ar: "دليل المعالم", en: "Landmarks Guide", ur: "مقامات کی رہنمائی", tr: "Mekânlar Rehberi", ms: "Panduan Tempat", fr: "Guide des lieux", ru: "Путеводитель", so: "Hagaha Goobaha", bn: "নিদর্শন নির্দেশিকা", de: "Stättenführer", am: "የቦታዎች መመሪያ" },
	tagline: { ar: "لكل مكان حكاية", en: "Every place has a story", ur: "ہر مقام کی ایک کہانی ہے", tr: "Her mekânın bir hikâyesi var", ms: "Setiap tempat ada kisahnya", fr: "Chaque lieu a son histoire", ru: "У каждого места своя история", so: "Goob kastaa sheeko ayay leedahay", bn: "প্রতিটি স্থানের একটি গল্প আছে", de: "Jeder Ort hat eine Geschichte", am: "እያንዳንዱ ቦታ ታሪክ አለው" },
	heroText: {
		ar: "اكتشف تاريخ الأماكن، وتعرّف على قصصها ومعالمها، وانطلق في رحلة معرفية عبر مكة المكرمة والمدينة المنورة وجدة والطائف.",
		en: "Discover the history, stories and cultural heritage of Makkah, Madinah, Jeddah and Taif through Mzar.",
		ur: "مکہ مکرمہ، مدینہ منورہ، جدہ اور طائف کے مقامات کی تاریخ اور ان کی کہانیاں مزار کے ساتھ دریافت کریں۔",
		tr: "Mekke, Medine, Cidde ve Taif'in tarihini, hikâyelerini ve kültürel mirasını Mzar ile keşfedin.",
		ms: "Terokai sejarah, kisah dan warisan budaya Makkah, Madinah, Jeddah dan Taif bersama Mzar.",
		fr: "Découvrez l'histoire, les récits et le patrimoine de La Mecque, Médine, Djeddah et Taëf avec Mzar.",
		ru: "Откройте историю, рассказы и наследие Мекки, Медины, Джидды и Таифа вместе с Mzar.",
		so: "Ka baro taariikhda, sheekooyinka iyo dhaxalka Maka, Madiina, Jiddah iyo Daa'if adigoo la socda Mzar.",
		bn: "Mzar-এর সঙ্গে মক্কা, মদিনা, জেদ্দা ও তায়েফের ইতিহাস, গল্প ও ঐতিহ্য আবিষ্কার করুন।",
		de: "Entdecken Sie mit Mzar Geschichte, Erzählungen und Kulturerbe von Mekka, Medina, Dschidda und Taif.",
		am: "የመካ፣ የመዲና፣ የጂዳና የጣኢፍን ታሪክ፣ ትረካዎችና ቅርስ ከMzar ጋር ያግኙ።",
	},
	searchPh: { ar: "ابحث عن معلم أو مسجد أو موقع تاريخي…", en: "Search for a landmark, mosque or historic site…", ur: "کسی مقام، مسجد یا تاریخی جگہ کو تلاش کریں…", tr: "Bir mekân, cami veya tarihi yer arayın…", ms: "Cari tempat, masjid atau tapak bersejarah…", fr: "Rechercher un lieu, une mosquée ou un site historique…", ru: "Найдите место, мечеть или исторический объект…", so: "Raadi goob, masjid ama meel taariikhi ah…", bn: "নিদর্শন, মসজিদ বা ঐতিহাসিক স্থান খুঁজুন…", de: "Stätte, Moschee oder historischen Ort suchen…", am: "ቦታ፣ መስጊድ ወይም ታሪካዊ ስፍራ ይፈልጉ…" },
	search: { ar: "بحث", en: "Search", ur: "تلاش", tr: "Ara", ms: "Cari", fr: "Rechercher", ru: "Найти", so: "Raadi", bn: "খুঁজুন", de: "Suchen", am: "ፈልግ" },
	statPlaces: { ar: "معلمًا موثقًا", en: "documented landmarks", ur: "دستاویزی مقامات", tr: "belgelenmiş mekân", ms: "tempat didokumenkan", fr: "lieux documentés", ru: "описанных мест", so: "goobood la diiwaangeliyay", bn: "নথিভুক্ত নিদর্শন", de: "dokumentierte Stätten", am: "የተመዘገቡ ቦታዎች" },
	statCities: { ar: "مدن", en: "cities", ur: "شہر", tr: "şehir", ms: "bandar", fr: "villes", ru: "города", so: "magaalo", bn: "শহর", de: "Städte", am: "ከተሞች" },
	statCats: { ar: "تصنيفات", en: "categories", ur: "زمرے", tr: "kategori", ms: "kategori", fr: "catégories", ru: "категорий", so: "qaybood", bn: "বিভাগ", de: "Kategorien", am: "ምድቦች" },
	statAudio: { ar: "بإرشاد صوتي في التطبيق", en: "with an audio guide in the app", ur: "ایپ میں آڈیو گائیڈ کے ساتھ", tr: "uygulamada sesli rehberli", ms: "dengan panduan audio dalam aplikasi", fr: "avec guide audio dans l'application", ru: "с аудиогидом в приложении", so: "hage cod ah oo ku jira app-ka", bn: "অ্যাপে অডিও গাইডসহ", de: "mit Audioguide in der App", am: "በመተግበሪያው የድምፅ መመሪያ ያላቸው" },
	byCity: { ar: "استكشف حسب المدينة", en: "Explore by city", ur: "شہر کے لحاظ سے دیکھیں", tr: "Şehre göre keşfedin", ms: "Terokai mengikut bandar", fr: "Explorer par ville", ru: "По городам", so: "Ku baadh magaalo ahaan", bn: "শহর অনুযায়ী দেখুন", de: "Nach Stadt entdecken", am: "በከተማ ያስሱ" },
	landmarksN: { ar: "عدد المعالم: {n}", en: "Landmarks: {n}", ur: "مقامات: {n}", tr: "Mekân: {n}", ms: "Tempat: {n}", fr: "Lieux : {n}", ru: "Мест: {n}", so: "Goobaha: {n}", bn: "নিদর্শন: {n}", de: "Stätten: {n}", am: "ቦታዎች: {n}" },
	exploreCity: { ar: "استكشف معالم المدينة", en: "Explore the city's landmarks", ur: "شہر کے مقامات دیکھیں", tr: "Şehrin mekânlarını keşfedin", ms: "Terokai tempat di bandar ini", fr: "Explorer les lieux de la ville", ru: "Смотреть места города", so: "Baadh goobaha magaalada", bn: "শহরের নিদর্শন দেখুন", de: "Stätten der Stadt entdecken", am: "የከተማዋን ቦታዎች ያስሱ" },
	mustSee: { ar: "معالم لا تفوّت زيارتها", en: "Must-explore landmarks", ur: "مقامات جو ضرور دیکھیں", tr: "Mutlaka görülmesi gerekenler", ms: "Tempat wajib dikunjungi", fr: "Lieux à ne pas manquer", ru: "Места, которые стоит увидеть", so: "Goobo aan la dhaafin", bn: "যে নিদর্শনগুলো দেখা উচিত", de: "Stätten, die man gesehen haben muss", am: "ሊያመልጦዎ የማይገባ ቦታዎች" },
	exploreAll: { ar: "استكشف جميع المعالم", en: "Explore all landmarks", ur: "تمام مقامات دیکھیں", tr: "Tüm mekânları keşfedin", ms: "Terokai semua tempat", fr: "Explorer tous les lieux", ru: "Все места", so: "Baadh dhammaan goobaha", bn: "সব নিদর্শন দেখুন", de: "Alle Stätten entdecken", am: "ሁሉንም ቦታዎች ያስሱ" },
	allCities: { ar: "جميع المدن", en: "All cities", ur: "تمام شہر", tr: "Tüm şehirler", ms: "Semua bandar", fr: "Toutes les villes", ru: "Все города", so: "Dhammaan magaalooyinka", bn: "সব শহর", de: "Alle Städte", am: "ሁሉም ከተሞች" },
	allCats: { ar: "جميع التصنيفات", en: "All categories", ur: "تمام زمرے", tr: "Tüm kategoriler", ms: "Semua kategori", fr: "Toutes les catégories", ru: "Все категории", so: "Dhammaan qaybaha", bn: "সব বিভাগ", de: "Alle Kategorien", am: "ሁሉም ምድቦች" },
	city: { ar: "المدينة", en: "City", ur: "شہر", tr: "Şehir", ms: "Bandar", fr: "Ville", ru: "Город", so: "Magaalo", bn: "শহর", de: "Stadt", am: "ከተማ" },
	category: { ar: "التصنيف", en: "Category", ur: "زمرہ", tr: "Kategori", ms: "Kategori", fr: "Catégorie", ru: "Категория", so: "Qayb", bn: "বিভাগ", de: "Kategorie", am: "ምድብ" },
	inExp: { ar: "ضمن تجارب مزار", en: "On Mzar experiences", ur: "مزار کے تجربات میں شامل", tr: "Mzar deneyimlerinde", ms: "Dalam pengalaman Mzar", fr: "Inclus dans les expériences Mzar", ru: "В экскурсиях Mzar", so: "Ku jira waayo-aragnimada Mzar", bn: "Mzar অভিজ্ঞতায় অন্তর্ভুক্ত", de: "Teil von Mzar-Erlebnissen", am: "በMzar ልምዶች ውስጥ" },
	withAudio: { ar: "بإرشاد صوتي", en: "With audio guide", ur: "آڈیو گائیڈ کے ساتھ", tr: "Sesli rehberli", ms: "Dengan panduan audio", fr: "Avec guide audio", ru: "С аудиогидом", so: "Leh hage cod ah", bn: "অডিও গাইডসহ", de: "Mit Audioguide", am: "የድምፅ መመሪያ ያለው" },
	sort: { ar: "الترتيب", en: "Sort", ur: "ترتیب", tr: "Sırala", ms: "Susun", fr: "Trier", ru: "Сортировка", so: "Kala horree", bn: "সাজান", de: "Sortieren", am: "ደርድር" },
	sortRoute: { ar: "حسب مسارات مزار", en: "Along Mzar routes", ur: "مزار کے راستوں کے مطابق", tr: "Mzar rotalarına göre", ms: "Mengikut laluan Mzar", fr: "Selon les parcours Mzar", ru: "По маршрутам Mzar", so: "Sida waddooyinka Mzar", bn: "Mzar রুট অনুযায়ী", de: "Entlang der Mzar-Routen", am: "በMzar መንገዶች" },
	sortAlpha: { ar: "الاسم أبجديًا", en: "Name A–Z", ur: "نام کے لحاظ سے", tr: "Ada göre A–Z", ms: "Nama A–Z", fr: "Nom A–Z", ru: "По названию", so: "Magac A–Z", bn: "নাম অনুযায়ী", de: "Name A–Z", am: "በስም" },
	results: { ar: "النتائج: {n}", en: "Results: {n}", ur: "نتائج: {n}", tr: "Sonuç: {n}", ms: "Hasil: {n}", fr: "Résultats : {n}", ru: "Найдено: {n}", so: "Natiijooyin: {n}", bn: "ফলাফল: {n}", de: "Ergebnisse: {n}", am: "ውጤቶች: {n}" },
	clear: { ar: "مسح الفلاتر", en: "Clear filters", ur: "فلٹر صاف کریں", tr: "Filtreleri temizle", ms: "Kosongkan penapis", fr: "Effacer les filtres", ru: "Сбросить фильтры", so: "Tirtir shaandheynta", bn: "ফিল্টার মুছুন", de: "Filter zurücksetzen", am: "ማጣሪያዎችን አጽዳ" },
	noResults: { ar: "لم نجد معلمًا يطابق بحثك.", en: "No landmark matches your search.", ur: "آپ کی تلاش سے کوئی مقام نہیں ملا۔", tr: "Aramanızla eşleşen mekân bulunamadı.", ms: "Tiada tempat sepadan dengan carian anda.", fr: "Aucun lieu ne correspond à votre recherche.", ru: "Ничего не найдено.", so: "Lama helin goob ku habboon raadintaada.", bn: "আপনার অনুসন্ধানে কোনো নিদর্শন পাওয়া যায়নি।", de: "Keine Stätte passt zu Ihrer Suche.", am: "ከፍለጋዎ ጋር የሚዛመድ ቦታ አልተገኘም።" },
	noResultsHint: { ar: "جرّب كلمة أقصر أو امسح الفلاتر.", en: "Try a shorter word or clear the filters.", ur: "مختصر لفظ آزمائیں یا فلٹر صاف کریں۔", tr: "Daha kısa bir kelime deneyin veya filtreleri temizleyin.", ms: "Cuba perkataan lebih pendek atau kosongkan penapis.", fr: "Essayez un mot plus court ou effacez les filtres.", ru: "Попробуйте более короткое слово или сбросьте фильтры.", so: "Isku day eray ka gaaban ama tirtir shaandheynta.", bn: "ছোট শব্দ চেষ্টা করুন বা ফিল্টার মুছুন।", de: "Versuchen Sie ein kürzeres Wort oder setzen Sie die Filter zurück.", am: "አጭር ቃል ይሞክሩ ወይም ማጣሪያዎችን ያጽዱ።" },
	loadMore: { ar: "عرض المزيد من المعالم", en: "Load more landmarks", ur: "مزید مقامات دیکھیں", tr: "Daha fazla mekân", ms: "Lihat lebih banyak tempat", fr: "Voir plus de lieux", ru: "Показать ещё", so: "Tus goobo kale", bn: "আরও নিদর্শন দেখুন", de: "Weitere Stätten anzeigen", am: "ተጨማሪ ቦታዎችን አሳይ" },
	discover: { ar: "اكتشف قصة المعلم", en: "Discover its story", ur: "اس کی کہانی جانیں", tr: "Hikâyesini keşfedin", ms: "Terokai kisahnya", fr: "Découvrir son histoire", ru: "Узнать историю", so: "Ogow sheekadeeda", bn: "এর গল্প জানুন", de: "Geschichte entdecken", am: "ታሪኩን ያግኙ" },
	audioApp: { ar: "إرشاد صوتي في التطبيق", en: "Audio guide in the app", ur: "ایپ میں آڈیو گائیڈ", tr: "Uygulamada sesli rehber", ms: "Panduan audio dalam aplikasi", fr: "Guide audio dans l'appli", ru: "Аудиогид в приложении", so: "Hage cod ah oo app-ka ku jira", bn: "অ্যাপে অডিও গাইড", de: "Audioguide in der App", am: "በመተግበሪያው የድምፅ መመሪያ" },
	expTitle: { ar: "لا تكتفِ بقراءة القصة، عش التجربة مع مزار", en: "Discover the story. Experience it with Mzar.", ur: "صرف کہانی نہ پڑھیں، مزار کے ساتھ تجربہ کریں", tr: "Hikâyeyi okuyun, Mzar ile yaşayın", ms: "Jangan sekadar membaca, alaminya bersama Mzar", fr: "Ne vous contentez pas de lire : vivez-le avec Mzar", ru: "Не просто читайте — побывайте с Mzar", so: "Ha ku ekaan akhrinta, la noolow Mzar", bn: "শুধু গল্প পড়বেন না, Mzar-এর সঙ্গে অভিজ্ঞতা নিন", de: "Nicht nur lesen – mit Mzar erleben", am: "ታሪኩን ብቻ አያንብቡ፣ ከMzar ጋር ይለማመዱት" },
	expIntro: {
		ar: "انطلق في جولات إثرائية تجمع بين تاريخ المكان وعمق المعرفة والتقنيات الحديثة، واكتشف المعالم ضمن تجارب مزار.",
		en: "Join enriching tours that combine the history of each place, deep knowledge and modern technology.",
		ur: "ایسی معلوماتی سیروں میں شامل ہوں جو تاریخ، علم اور جدید ٹیکنالوجی کو یکجا کرتی ہیں۔",
		tr: "Tarihi, derin bilgiyi ve modern teknolojiyi bir araya getiren turlara katılın.",
		ms: "Sertai lawatan yang menggabungkan sejarah, ilmu dan teknologi moden.",
		fr: "Participez à des visites qui allient histoire, savoir et technologies modernes.",
		ru: "Экскурсии, где история места сочетается с глубокими знаниями и современными технологиями.",
		so: "Ku biir socdaalo isku daraya taariikhda, aqoonta iyo tignoolajiyada casriga ah.",
		bn: "ইতিহাস, জ্ঞান ও আধুনিক প্রযুক্তি একসঙ্গে নিয়ে সমৃদ্ধ ভ্রমণে যোগ দিন।",
		de: "Touren, die Geschichte, Wissen und moderne Technik verbinden.",
		am: "ታሪክን፣ እውቀትንና ዘመናዊ ቴክኖሎጂን የሚያጣምሩ ጉብኝቶችን ይቀላቀሉ።",
	},
	expView: { ar: "تفاصيل التجربة", en: "View experience", ur: "تفصیل دیکھیں", tr: "Deneyimi görün", ms: "Lihat pengalaman", fr: "Voir l'expérience", ru: "Подробнее", so: "Eeg waayo-aragnimada", bn: "অভিজ্ঞতা দেখুন", de: "Erlebnis ansehen", am: "ልምዱን ይመልከቱ" },
	expAll: { ar: "جميع تجارب مزار", en: "All Mzar experiences", ur: "مزار کے تمام تجربات", tr: "Tüm Mzar deneyimleri", ms: "Semua pengalaman Mzar", fr: "Toutes les expériences Mzar", ru: "Все экскурсии Mzar", so: "Dhammaan waayo-aragnimada Mzar", bn: "Mzar-এর সব অভিজ্ঞতা", de: "Alle Mzar-Erlebnisse", am: "ሁሉም የMzar ልምዶች" },
	stopsN: { ar: "يشمل من الدليل: {n}", en: "Guide landmarks included: {n}", ur: "رہنمائی کے مقامات: {n}", tr: "Rehberdeki mekân: {n}", ms: "Tempat dalam panduan: {n}", fr: "Lieux du guide inclus : {n}", ru: "Мест из путеводителя: {n}", so: "Goobaha hagaha ku jira: {n}", bn: "নির্দেশিকার নিদর্শন: {n}", de: "Enthaltene Stätten: {n}", am: "የመመሪያው ቦታዎች: {n}" },
	alsoIn: { ar: "هذا الدليل متاح أيضًا بلغات:", en: "This guide is also available in:", ur: "یہ رہنمائی ان زبانوں میں بھی ہے:", tr: "Bu rehber şu dillerde de var:", ms: "Panduan ini juga tersedia dalam:", fr: "Ce guide existe aussi en :", ru: "Путеводитель также доступен на:", so: "Hagahan waxa kale oo lagu helaa:", bn: "এই নির্দেশিকা আরও যে ভাষায়:", de: "Dieser Leitfaden ist auch verfügbar auf:", am: "ይህ መመሪያ በሚከተሉት ቋንቋዎችም ይገኛል:" },
	listenTitle: { ar: "استمع إلى قصة هذا المعلم في تطبيق مزار", en: "Listen to this landmark's story in the Mzar app", ur: "اس مقام کی کہانی مزار ایپ میں سنیں", tr: "Bu mekânın hikâyesini Mzar uygulamasında dinleyin", ms: "Dengar kisah tempat ini dalam aplikasi Mzar", fr: "Écoutez l'histoire de ce lieu dans l'appli Mzar", ru: "Послушайте историю этого места в приложении Mzar", so: "Ka dhegayso sheekada goobtan app-ka Mzar", bn: "এই নিদর্শনের গল্প Mzar অ্যাপে শুনুন", de: "Hören Sie die Geschichte dieser Stätte in der Mzar-App", am: "የዚህን ቦታ ታሪክ በMzar መተግበሪያ ያዳምጡ" },
	listenText: {
		ar: "الإرشاد الصوتي متاح داخل التطبيق بثماني لغات، ويبدأ تلقائيًا عند وصولك إلى الموقع.",
		en: "The audio guide is available in the app in eight languages and starts automatically when you arrive.",
		ur: "آڈیو گائیڈ ایپ میں آٹھ زبانوں میں دستیاب ہے اور پہنچتے ہی خود بخود شروع ہوتا ہے۔",
		tr: "Sesli rehber uygulamada sekiz dilde mevcuttur ve vardığınızda kendiliğinden başlar.",
		ms: "Panduan audio tersedia dalam aplikasi dalam lapan bahasa dan bermula sendiri apabila anda tiba.",
		fr: "Le guide audio est disponible dans l'appli en huit langues et démarre à votre arrivée.",
		ru: "Аудиогид доступен в приложении на восьми языках и включается сам по прибытии.",
		so: "Hagaha codka ah wuxuu ku jiraa app-ka siddeed luqadood, wuxuuna si toos ah u bilaabmaa markaad timaado.",
		bn: "অডিও গাইড অ্যাপে আটটি ভাষায় পাওয়া যায় এবং পৌঁছালে নিজে থেকেই চালু হয়।",
		de: "Der Audioguide ist in der App in acht Sprachen verfügbar und startet bei Ankunft automatisch.",
		am: "የድምፅ መመሪያው በመተግበሪያው በስምንት ቋንቋዎች ይገኛል፤ ሲደርሱም በራሱ ይጀምራል።",
	},
	// FAQ
	q1: { ar: "ما هو دليل مزار للمعالم التاريخية والإثرائية؟", en: "What is the Mzar Heritage & Landmarks Guide?", ur: "مزار کی مقامات کی رہنمائی کیا ہے؟", tr: "Mzar Tarihi Mekânlar Rehberi nedir?", ms: "Apakah Panduan Warisan Mzar?", fr: "Qu'est-ce que le guide du patrimoine Mzar ?", ru: "Что такое путеводитель Mzar?", so: "Waa maxay Hagaha Goobaha ee Mzar?", bn: "Mzar নিদর্শন নির্দেশিকা কী?", de: "Was ist der Mzar-Stättenführer?", am: "የMzar የቦታዎች መመሪያ ምንድን ነው?" },
	a1: {
		ar: "دليل رقمي من مزار يعرّف بالمعالم التاريخية والإثرائية في {cities}، ويضم حاليًا {n} من المعالم، لكل منها صفحة تروي قصتها ومعلومات زيارتها والتجارب التي تشملها.",
		en: "A digital guide by Mzar to the historic and cultural landmarks of {cities}. It currently covers {n} landmarks, each with a page telling its story, visiting information and the experiences that include it.",
		ur: "مزار کی ڈیجیٹل رہنمائی جو {cities} کے تاریخی مقامات کا تعارف کراتی ہے۔ اس میں اس وقت {n} مقامات ہیں، ہر ایک کا الگ صفحہ ہے۔",
		tr: "Mzar'ın {cities} şehirlerindeki tarihi mekânları tanıtan dijital rehberi. Şu anda {n} mekân içerir; her birinin hikâyesini anlatan bir sayfası vardır.",
		ms: "Panduan digital Mzar tentang tempat bersejarah di {cities}. Kini merangkumi {n} tempat, setiap satu dengan halaman kisah dan maklumat lawatan.",
		fr: "Un guide numérique de Mzar consacré aux lieux historiques de {cities}. Il couvre actuellement {n} lieux, chacun avec une page qui raconte son histoire.",
		ru: "Цифровой путеводитель Mzar по историческим местам: {cities}. Сейчас в нём {n} мест, у каждого своя страница с историей.",
		so: "Hage dhijitaal ah oo Mzar ka sameysay goobaha taariikhiga ah ee {cities}. Hadda wuxuu ka kooban yahay {n} goobood.",
		bn: "{cities}-এর ঐতিহাসিক নিদর্শন নিয়ে Mzar-এর ডিজিটাল নির্দেশিকা। বর্তমানে এতে {n}টি নিদর্শন রয়েছে।",
		de: "Ein digitaler Leitfaden von Mzar zu den historischen Stätten in {cities}. Er umfasst derzeit {n} Stätten mit jeweils eigener Seite.",
		am: "በ{cities} ያሉ ታሪካዊ ቦታዎችን የሚያስተዋውቅ የMzar ዲጂታል መመሪያ። በአሁኑ ጊዜ {n} ቦታዎችን ይዟል።",
	},
	q2: { ar: "ما أبرز المعالم التاريخية في مكة المكرمة؟", en: "What are the main historic landmarks in Makkah?", ur: "مکہ مکرمہ کے اہم تاریخی مقامات کون سے ہیں؟", tr: "Mekke'nin başlıca tarihi mekânları nelerdir?", ms: "Apakah tempat bersejarah utama di Makkah?", fr: "Quels sont les principaux lieux historiques de La Mecque ?", ru: "Какие главные исторические места Мекки?", so: "Waa maxay goobaha taariikhiga ah ee ugu muhiimsan Maka?", bn: "মক্কার প্রধান ঐতিহাসিক নিদর্শন কোনগুলো?", de: "Welches sind die wichtigsten historischen Stätten in Mekka?", am: "በመካ ዋና ዋና ታሪካዊ ቦታዎች የትኞቹ ናቸው?" },
	q3: { ar: "ما أبرز معالم السيرة النبوية في المدينة المنورة؟", en: "Which Prophetic biography sites can I visit in Madinah?", ur: "مدینہ منورہ میں سیرت نبوی کے اہم مقامات کون سے ہیں؟", tr: "Medine'de hangi siyer mekânları ziyaret edilebilir?", ms: "Apakah tempat sirah Nabi di Madinah?", fr: "Quels lieux de la biographie du Prophète visiter à Médine ?", ru: "Какие места жизнеописания Пророка есть в Медине?", so: "Goobaha siirada Nebiga ee Madiina waa kuwee?", bn: "মদিনায় নবীজির জীবনীর কোন স্থানগুলো দেখা যায়?", de: "Welche Stätten der Prophetenbiografie gibt es in Medina?", am: "በመዲና የነቢዩ ታሪክ ቦታዎች የትኞቹ ናቸው?" },
	aList: { ar: "من أبرزها في دليل مزار: {list}.", en: "Highlights in the Mzar guide include {list}.", ur: "مزار کی رہنمائی میں نمایاں مقامات: {list}۔", tr: "Mzar rehberindeki öne çıkanlar: {list}.", ms: "Antara yang utama dalam panduan Mzar: {list}.", fr: "Parmi les lieux du guide Mzar : {list}.", ru: "Среди мест путеводителя Mzar: {list}.", so: "Kuwa ugu caansan hagaha Mzar: {list}.", bn: "Mzar নির্দেশিকার উল্লেখযোগ্য নিদর্শন: {list}।", de: "Zu den Höhepunkten im Mzar-Leitfaden gehören {list}.", am: "በMzar መመሪያ ውስጥ ከሚጠቀሱት: {list}።" },
	q4: { ar: "هل يمكن الاستماع إلى إرشاد صوتي عن المعالم؟", en: "Is there an audio guide for the landmarks?", ur: "کیا مقامات کے لیے آڈیو گائیڈ موجود ہے؟", tr: "Mekânlar için sesli rehber var mı?", ms: "Adakah terdapat panduan audio untuk tempat-tempat ini?", fr: "Existe-t-il un guide audio pour ces lieux ?", ru: "Есть ли аудиогид по этим местам?", so: "Ma jiraa hage cod ah oo goobaha ku saabsan?", bn: "নিদর্শনগুলোর জন্য কি অডিও গাইড আছে?", de: "Gibt es einen Audioguide zu den Stätten?", am: "ለቦታዎቹ የድምፅ መመሪያ አለ?" },
	a4: {
		ar: "نعم، عبر تطبيق مزار: تتوفر قصص صوتية لـ{n} من المعالم بثماني لغات، ويبدأ الإرشاد تلقائيًا عند وصولك إلى الموقع.",
		en: "Yes, in the Mzar app: audio stories are available for {n} landmarks in eight languages, and the guide starts automatically when you arrive.",
		ur: "جی ہاں، مزار ایپ میں {n} مقامات کی آڈیو کہانیاں آٹھ زبانوں میں دستیاب ہیں۔",
		tr: "Evet, Mzar uygulamasında {n} mekân için sekiz dilde sesli hikâyeler bulunur.",
		ms: "Ya, dalam aplikasi Mzar: kisah audio tersedia untuk {n} tempat dalam lapan bahasa.",
		fr: "Oui, dans l'appli Mzar : des récits audio existent pour {n} lieux, en huit langues.",
		ru: "Да, в приложении Mzar: аудиорассказы о {n} местах на восьми языках.",
		so: "Haa, app-ka Mzar: sheekooyin cod ah ayaa loo helaa {n} goobood oo siddeed luqadood ah.",
		bn: "হ্যাঁ, Mzar অ্যাপে {n}টি নিদর্শনের অডিও গল্প আটটি ভাষায় আছে।",
		de: "Ja, in der Mzar-App: Audiogeschichten zu {n} Stätten in acht Sprachen.",
		am: "አዎ፣ በMzar መተግበሪያ ለ{n} ቦታዎች በስምንት ቋንቋዎች የድምፅ ታሪኮች አሉ።",
	},
	q5: { ar: "هل توفر مزار جولات لزيارة هذه المعالم؟", en: "Does Mzar offer tours to these landmarks?", ur: "کیا مزار ان مقامات کی سیر کراتا ہے؟", tr: "Mzar bu mekânlara turlar düzenliyor mu?", ms: "Adakah Mzar menawarkan lawatan ke tempat ini?", fr: "Mzar propose-t-il des visites de ces lieux ?", ru: "Есть ли у Mzar экскурсии по этим местам?", so: "Mzar ma bixisaa socdaallo goobahan ah?", bn: "Mzar কি এই নিদর্শনগুলোতে ভ্রমণের ব্যবস্থা করে?", de: "Bietet Mzar Touren zu diesen Stätten an?", am: "Mzar ወደ እነዚህ ቦታዎች ጉብኝት ያቀርባል?" },
	a5: {
		ar: "نعم، تشمل تجارب مزار {n} من معالم الدليل، ومنها: {list}. ويمكن الحجز من صفحة كل تجربة.",
		en: "Yes. Mzar experiences include {n} of the guide's landmarks, for example {list}. You can book from each experience page.",
		ur: "جی ہاں، مزار کے تجربات میں رہنمائی کے {n} مقامات شامل ہیں، مثلاً {list}۔",
		tr: "Evet. Mzar deneyimleri rehberdeki {n} mekânı kapsar; örneğin {list}.",
		ms: "Ya. Pengalaman Mzar merangkumi {n} tempat dalam panduan, contohnya {list}.",
		fr: "Oui. Les expériences Mzar incluent {n} lieux du guide, par exemple {list}.",
		ru: "Да. Экскурсии Mzar включают {n} мест путеводителя, например {list}.",
		so: "Haa. Waayo-aragnimada Mzar waxay ka kooban tahay {n} goobood, sida {list}.",
		bn: "হ্যাঁ। Mzar অভিজ্ঞতায় নির্দেশিকার {n}টি নিদর্শন আছে, যেমন {list}।",
		de: "Ja. Mzar-Erlebnisse umfassen {n} Stätten des Leitfadens, zum Beispiel {list}.",
		am: "አዎ። የMzar ልምዶች {n} የመመሪያውን ቦታዎች ያካትታሉ፣ ለምሳሌ {list}።",
	},
	q6: { ar: "بأي لغات يتوفر دليل المعالم؟", en: "In which languages is the guide available?", ur: "یہ رہنمائی کن زبانوں میں دستیاب ہے؟", tr: "Rehber hangi dillerde mevcut?", ms: "Dalam bahasa apakah panduan ini tersedia?", fr: "Dans quelles langues le guide est-il disponible ?", ru: "На каких языках доступен путеводитель?", so: "Luqadahee lagu helaa hagaha?", bn: "নির্দেশিকা কোন কোন ভাষায় পাওয়া যায়?", de: "In welchen Sprachen gibt es den Leitfaden?", am: "መመሪያው በየትኞቹ ቋንቋዎች ይገኛል?" },
	a6: { ar: "يتوفر الدليل بلغات: {list}.", en: "The guide is available in {list}.", ur: "رہنمائی ان زبانوں میں ہے: {list}۔", tr: "Rehber şu dillerde mevcut: {list}.", ms: "Panduan tersedia dalam {list}.", fr: "Le guide existe en {list}.", ru: "Путеводитель доступен на языках: {list}.", so: "Hagaha waxaa lagu helaa {list}.", bn: "নির্দেশিকা পাওয়া যায়: {list}।", de: "Der Leitfaden ist verfügbar auf {list}.", am: "መመሪያው በ{list} ይገኛል።" },
};

export function g(key, lang, vars) {
	let out = G[key]?.[lang] || G[key]?.en || "";
	if (vars) for (const [k, v] of Object.entries(vars)) out = out.replaceAll(`{${k}}`, String(v));
	return out;
}

export function categoryLabel(key, lang) {
	return CATEGORY_LABELS[key]?.[lang] || CATEGORY_LABELS[key]?.en || key;
}

export function cityName(id, lang) {
	return CITY_INFO[id]?.name?.[lang] || CITY_INFO[id]?.name?.en || "";
}

export function listJoin(items, lang) {
	const sep = lang === "ar" || lang === "ur" ? "، " : ", ";
	return items.filter(Boolean).join(sep);
}
