import { pick as mzPick } from "@/i18n/locales";
import { getServerLocale } from "@/lib/localeServer";
import { map } from "zod";

export default function getShow(isAr) {
	const __loc = getServerLocale();
	return {
		id: 11,
		title: mzPick(__loc, { ar: "تجربة بإطلالة مهيبة على الحرم المكي", en: "A Majestic View Experience Over Al-Masjid Al-Haram", fr: "Une vue majestueuse sur la Grande Mosquée", tr: "Mescid-i Haram'a Muhteşem Manzara Deneyimi", ur: "مسجد الحرام کا شاندار نظارہ", ms: "Pengalaman Pemandangan Agung Masjidil Haram", ru: "Величественный вид на Заповедную мечеть" }),
		description: mzPick(__loc, { ar: "تجربة بإطلالة مهيبة على المسجد الحرام تمنحك لحظات فريدة تتجلى فيها عظمة المكان وجمال البناء ", en: "An elevated experience overlooking Al-Masjid Al-Haram, offering rare moments where the grandeur of the sacred site and the beauty of its architecture come together in a truly inspiring view.", fr: "Une expérience en hauteur surplombant la Grande Mosquée, offrant de rares instants où la grandeur du lieu saint et la beauté de son architecture se rejoignent dans une vue saisissante.", tr: "Mescid-i Haram'a tepeden bakan; kutsal mekânın ihtişamı ile mimarisinin güzelliğinin gerçekten ilham verici bir manzarada buluştuğu nadir anlar sunan bir deneyim.", ur: "مسجد الحرام پر بلندی سے نظر ڈالنے کا تجربہ، جو ایسے نایاب لمحات دیتا ہے جہاں مقدس مقام کی عظمت اور اس کے فنِ تعمیر کی خوبصورتی ایک دلکش منظر میں یکجا ہو جاتی ہے۔", ms: "Pengalaman dari ketinggian yang menghadap Masjidil Haram, menawarkan detik-detik langka di mana keagungan tempat suci dan keindahan seni binanya bersatu dalam pemandangan yang memberi inspirasi.", ru: "Вид на Заповедную мечеть с высоты — редкие мгновения, когда величие священного места и красота его архитектуры сливаются в вдохновляющую картину." }),
		image: "/trip-detail/water-bottles.webp",
		capacity: 20,
		duration: mzPick(__loc, { ar: "ساعتان", en: "2 hours", fr: "2 heures", tr: "2 saat", ur: "2 گھنٹے", ms: "2 jam", ru: "2 часа" }),
		rating: 4.8,
		reviewCount: 712,
		price: 309,
		availability: mzPick(__loc, { ar: "متاح يوميًا", en: "Available daily", fr: "Disponible tous les jours", tr: "Her gün mevcut", ur: "روزانہ دستیاب", ms: "Tersedia setiap hari", ru: "Ежедневно" }),
		times: mzPick(__loc, { ar: "7:00 ص - 12:00 م , 4:00 م - 9:00 م", en: "7:00 AM - 12:00 PM , 4:00 PM - 9:00 PM", fr: "7 h - 12 h, 16 h - 21 h", tr: "07:00 - 12:00, 16:00 - 21:00", ur: "صبح 7:00 - دوپہر 12:00، شام 4:00 - رات 9:00", ms: "7:00 pagi - 12:00 tengah hari, 4:00 - 9:00 malam", ru: "7:00–12:00, 16:00–21:00" }),
		meetingPoint: mzPick(__loc, { ar: "برج الساعة", en: "The Clock Tower", fr: "La tour de l'Horloge", tr: "Saat Kulesi", ur: "کلاک ٹاور", ms: "Menara Jam", ru: "Часовая башня" }),
		highlights: [
			{
				icon: "shield",
				title: mzPick(__loc, { ar: "مرشد سياحي", en: "Tour Guide", fr: "Guide", tr: "Tur rehberi", ur: "ٹور گائیڈ", ms: "Pemandu Pelancong", ru: "Гид" }),
				detail: mzPick(__loc, { ar: "مرشدون سياحيون معتمدون", en: "Licensed and certified tour guides", fr: "Des guides touristiques agréés et certifiés", tr: "Lisanslı ve sertifikalı tur rehberleri", ur: "لائسنس یافتہ اور مصدقہ ٹور گائیڈز", ms: "Pemandu pelancong berlesen dan bertauliah", ru: "Лицензированные и сертифицированные гиды" }),
			},
			{
				icon: "users",
				title: mzPick(__loc, { ar: "الفئة", en: "Category", fr: "Catégorie", tr: "Kategori", ur: "زمرہ", ms: "Kategori", ru: "Категория" }),
				detail: mzPick(__loc, { ar: "متاحة للرجال فقط", en: "Available for men only", fr: "Réservé aux hommes", tr: "Yalnızca erkekler için", ur: "صرف مردوں کے لیے", ms: "Untuk lelaki sahaja", ru: "Только для мужчин" }),
			},
			{
				icon: "map-pin",
				title: mzPick(__loc, { ar: "تفاعل", en: "Interaction", fr: "Interaction", tr: "Etkileşim", ur: "تعامل", ms: "Interaksi", ru: "Интерактив" }),
				detail: mzPick(__loc, { ar: "صور، خرائط، ترجمة فورية، واقع معزز", en: "Photos, maps, instant translation, augmented reality", fr: "Photos, cartes, traduction instantanée, réalité augmentée", tr: "Fotoğraflar, haritalar, anında çeviri, artırılmış gerçeklik", ur: "تصاویر، نقشے، فوری ترجمہ، آگمینٹڈ ریئلٹی", ms: "Foto, peta, terjemahan segera, realiti terimbuh", ru: "Фото, карты, мгновенный перевод, дополненная реальность" }),
			},

			{
				icon: "globe",
				title: mzPick(__loc, { ar: "اللغات المتاحة", en: "Available Languages", fr: "Langues disponibles", tr: "Mevcut diller", ur: "دستیاب زبانیں", ms: "Bahasa Tersedia", ru: "Доступные языки" }),
				detail: mzPick(__loc, { ar: "العربية، الإنجليزية، الفرنسية، التركية، الأردية، المالاوية", en: "Arabic, English, French, Turkish, Urdu, Malay", fr: "Arabe, anglais, français, turc, ourdou, malais", tr: "Arapça, İngilizce, Fransızca, Türkçe, Urduca, Malayca", ur: "عربی، انگریزی، فرانسیسی، ترکی، اردو، مالے", ms: "Arab, Inggeris, Perancis, Turki, Urdu, Melayu", ru: "Арабский, английский, французский, турецкий, урду, малайский" }),
			},
			{
				icon: "shield",
				title: mzPick(__loc, { ar: "جولات معتمدة", en: "Authorized Tours", fr: "Visites autorisées", tr: "İzinli turlar", ur: "منظور شدہ دورے", ms: "Lawatan Dibenarkan", ru: "Разрешённые туры" }),
				detail: mzPick(__loc, { ar: "تصريح رسمي من الهيئة العامة للعناية بشؤون الحرمين الشريفين", en: "Official permit issued by the General Authority for the Care of the Affairs of the Two Holy Mosques", fr: "Autorisation officielle délivrée par l'Autorité générale pour les affaires des deux Saintes Mosquées", tr: "Mescid-i Haram ve Mescid-i Nebevî İşleri Genel Kurumu tarafından verilen resmî izin", ur: "حرمین شریفین کے امور کی نگہداشت کی جنرل اتھارٹی کی جانب سے جاری کردہ سرکاری اجازت نامہ", ms: "Permit rasmi yang dikeluarkan oleh Pihak Berkuasa Am bagi Hal Ehwal Dua Masjid Suci", ru: "Официальное разрешение Главного управления по делам двух Священных мечетей" }),
			},
			{
				icon: "calendar",
				title: mzPick(__loc, { ar: "شهادة إتمام الزيارة وفلاتر تصوير", en: "Certificate of Completion & Photo Filters", fr: "Certificat de participation et filtres photo", tr: "Tamamlama sertifikası ve fotoğraf filtreleri", ur: "تکمیل کا سرٹیفکیٹ اور فوٹو فلٹرز", ms: "Sijil Penyertaan & Penapis Foto", ru: "Сертификат и фотофильтры" }),
				detail: mzPick(__loc, { ar: "توثيق التجربة وتخليد الذكرى", en: "To document the experience and preserve the memory", fr: "Pour immortaliser l'expérience et en garder le souvenir", tr: "Deneyimi belgelemek ve hatırasını saklamak için", ur: "تجربے کو محفوظ کرنے اور یاد قائم رکھنے کے لیے", ms: "Untuk mengabadikan pengalaman dan menyimpan kenangan", ru: "Чтобы сохранить впечатления и память о поездке" }),
			},
		],
		about: {
			desc: mzPick(__loc, { ar: "تبدأ رحلتك في متحف السيرة النبوية حيث يعرض تفاصيل حياة الرسول ﷺ بأسلوب تفاعلي مبهر، ومن ثم تصعد إلى متحف الساعة الذي يشرح تاريخ الزمن وأضخم ساعة في العالم، والتعرف على سيرة علماء الفلك المسلمين وأدوات قياس الزمن القديمة، وما أن تصل إلى الشرفة حتى تنكشف أمامك مكة في منظر يمنح الزائر شعوراً لا يُوصف، حيث يستمتع بإطلالة مهيبة على الحرم المكي من قلب برج الساعة، مدعومة بتجربة الواقع المعزّز تتعرف فيها على تاريخ المسجد الحرام والمعالم التاريخية حوله كأنك تعيشها على الحقيقة، تُثري لحظاتك وتُقرّبك أكثر إلى قدسية المكان. رحلة تجمع العلم والإيمان في لحظات لا تُنسى.", en: "Your journey begins at the Prophetic Biography Museum, where the life of the Messenger of Allah ﷺ is presented through an immersive and interactive experience. You will then ascend to the Clock Tower Museum, which explores the history of time, the world’s largest clock, and the legacy of Muslim astronomers and their historical time-measurement instruments. Upon reaching Veranda (the Observation Deck), Makkah unfolds before you in a breathtaking scene that evokes an indescribable sense of awe. From the heart of the Clock Tower, enjoy a majestic panoramic view of Al-Masjid Al-Haram, enhanced by an Augmented Reality experience that brings the history of the Grand Mosque and its surrounding landmarks vividly to life, allowing you to experience them as if you were witnessing history firsthand. A journey that brings together knowledge and faith in unforgettable moments. ", fr: "Votre voyage commence au musée de la Sîra prophétique, où la vie du Messager d'Allah ﷺ est présentée à travers une expérience immersive et interactive. Vous montez ensuite au musée de la tour de l'Horloge, qui retrace l'histoire de la mesure du temps, la plus grande horloge du monde et l'héritage des astronomes musulmans et de leurs instruments historiques. Arrivé à la Veranda (le belvédère), La Mecque se dévoile devant vous dans un spectacle saisissant qui inspire un indescriptible sentiment de révérence. Depuis le cœur de la tour de l'Horloge, profitez d'une vue panoramique majestueuse sur la Grande Mosquée, enrichie d'une expérience de réalité augmentée qui fait revivre l'histoire de la Grande Mosquée et des sites alentour, comme si vous en étiez témoin. Un voyage qui réunit savoir et foi dans des moments inoubliables. ", tr: "Yolculuğunuz, Allah Resulü ﷺ'in hayatının sürükleyici ve etkileşimli bir deneyimle anlatıldığı Siyer-i Nebî Müzesi'nde başlar. Ardından zamanın tarihini, dünyanın en büyük saatini ve Müslüman astronomların mirasını ve tarihî zaman ölçüm aletlerini anlatan Saat Kulesi Müzesi'ne çıkarsınız. Veranda'ya (seyir terasına) ulaştığınızda Mekke, tarifsiz bir huşu uyandıran nefes kesici bir manzarayla önünüze serilir. Saat Kulesi'nin kalbinden Mescid-i Haram'ın muhteşem panoramik manzarasının tadını çıkarın; artırılmış gerçeklik deneyimi Mescid-i Haram'ın ve çevresindeki mekânların tarihini canlandırarak tarihe bizzat tanıklık ediyormuş gibi hissettirir. Bilgiyi ve imanı unutulmaz anlarda buluşturan bir yolculuk. ", ur: "آپ کا سفر سیرتِ نبوی میوزیم سے شروع ہوتا ہے، جہاں رسول اللہ ﷺ کی حیاتِ مبارکہ ایک دلچسپ اور انٹرایکٹو تجربے کے ذریعے پیش کی جاتی ہے۔ پھر آپ کلاک ٹاور میوزیم جائیں گے، جو وقت کی تاریخ، دنیا کی سب سے بڑی گھڑی اور مسلم ماہرینِ فلکیات اور ان کے تاریخی آلات کی میراث بیان کرتا ہے۔ ورانڈا (آبزرویشن ڈیک) پر پہنچ کر مکہ مکرمہ آپ کے سامنے ایک دلکش منظر کی صورت میں کھلتا ہے جو ناقابلِ بیان ہیبت کا احساس پیدا کرتا ہے۔ کلاک ٹاور کے قلب سے مسجد الحرام کا شاندار پینورامک نظارہ کریں، آگمینٹڈ ریئلٹی کے ساتھ جو مسجد الحرام اور اردگرد کے مقامات کی تاریخ کو زندہ کر دیتی ہے، گویا آپ خود تاریخ کو دیکھ رہے ہوں۔ ایک ایسا سفر جو علم اور ایمان کو ناقابلِ فراموش لمحات میں یکجا کرتا ہے۔ ", ms: "Perjalanan anda bermula di Muzium Sirah Nabawiyah, di mana kehidupan Rasulullah ﷺ dipersembahkan melalui pengalaman yang mengasyikkan dan interaktif. Anda kemudian naik ke Muzium Menara Jam yang meneroka sejarah masa, jam terbesar di dunia dan warisan ahli astronomi Muslim serta alat pengukur masa bersejarah mereka. Setibanya di Veranda (Dek Pemerhatian), Makkah terbentang di hadapan anda dalam pemandangan menakjubkan yang membangkitkan rasa kagum yang tidak terungkap. Dari jantung Menara Jam, nikmati pemandangan panorama Masjidil Haram yang agung, dipertingkat dengan pengalaman realiti terimbuh yang menghidupkan sejarah Masjidil Haram dan mercu tanda sekitarnya, seolah-olah anda menyaksikan sejarah itu sendiri. Perjalanan yang menghimpunkan ilmu dan iman dalam detik-detik yang tidak dapat dilupakan. ", ru: "Путешествие начинается в Музее жизнеописания Пророка, где жизнь Посланника Аллаха ﷺ представлена в захватывающем интерактивном формате. Затем вы подниметесь в Музей часовой башни, рассказывающий об истории измерения времени, крупнейших часах в мире и наследии мусульманских астрономов с их историческими инструментами. На смотровой площадке Veranda перед вами открывается Мекка — зрелище, вызывающее неописуемое благоговение. Из сердца Часовой башни насладитесь величественной панорамой Заповедной мечети, а дополненная реальность оживит историю мечети и окрестных мест, словно вы сами её свидетель. Путешествие, соединяющее знания и веру в незабываемые мгновения. " }),
			list: isAr ? [] : [],
		},
		included: mzPick(__loc, { ar: [
					"تذكرة دخول إلى متحف السيرة النبوية",
					"تذكرة دخول إلى متحف الساعة",
					"تذكرة دخول إلى الشرفة (الأعلى في مكة)",
			  ], en: [
					"Admission ticket to the Prophetic Biography Museum",
					"Admission ticket to the Clock Tower Museum",
					"Admission ticket to the Veranda (Observation Deck - the highest viewpoint in Makkah)",
			  ], fr: [
					"Billet d'entrée au musée de la Sîra prophétique",
					"Billet d'entrée au musée de la tour de l'Horloge",
					"Billet d'entrée à la Veranda (belvédère, le point de vue le plus haut de La Mecque)",
			  ], tr: [
					"Siyer-i Nebî Müzesi giriş bileti",
					"Saat Kulesi Müzesi giriş bileti",
					"Veranda giriş bileti (seyir terası - Mekke'nin en yüksek manzara noktası)",
			  ], ur: [
					"سیرتِ نبوی میوزیم کا داخلہ ٹکٹ",
					"کلاک ٹاور میوزیم کا داخلہ ٹکٹ",
					"ورانڈا کا داخلہ ٹکٹ (آبزرویشن ڈیک - مکہ کا بلند ترین نظارہ مقام)",
			  ], ms: [
					"Tiket masuk ke Muzium Sirah Nabawiyah",
					"Tiket masuk ke Muzium Menara Jam",
					"Tiket masuk ke Veranda (Dek Pemerhatian - tempat pemandangan tertinggi di Makkah)",
			  ], ru: [
					"Входной билет в Музей жизнеописания Пророка",
					"Входной билет в Музей часовой башни",
					"Билет на Veranda (смотровая площадка — самая высокая точка обзора в Мекке)",
			  ] }),
		notIncluded: mzPick(__loc, { ar: [
					"خدمة التوصيل",
					"وجبات الطعام والمشروبات",
					"المشتريات والهدايا الشخصية",
					"مرشد سياحي مرافق",
			  ], en: [
					"Transportation service",
					"Meals and drinks",
					"Personal purchases and souvenirs",
					"Accompanying tour guide",
			  ], fr: [
					"Service de transport",
					"Repas et boissons",
					"Achats personnels et souvenirs",
					"Guide accompagnateur",
			  ], tr: [
					"Ulaşım hizmeti",
					"Yiyecek ve içecekler",
					"Kişisel alışveriş ve hediyelik eşyalar",
					"Eşlik eden tur rehberi",
			  ], ur: [
					"ٹرانسپورٹ سروس",
					"کھانا اور مشروبات",
					"ذاتی خریداری اور تحائف",
					"ساتھ رہنے والا ٹور گائیڈ",
			  ], ms: [
					"Perkhidmatan pengangkutan",
					"Makanan dan minuman",
					"Pembelian peribadi dan cenderamata",
					"Pemandu pelancong pengiring",
			  ], ru: [
					"Трансфер",
					"Еда и напитки",
					"Личные покупки и сувениры",
					"Сопровождающий гид",
			  ] }),
		
		mapLocation: {
			lat: 24.467,
			lng: 39.611,
			label: mzPick(__loc, { ar: "المسجد الحرام", en: "Masjid al-Haram", fr: "La Grande Mosquée", tr: "Mescid-i Haram", ur: "مسجد الحرام", ms: "Masjidil Haram", ru: "Заповедная мечеть" }),
		},
		mapCenter: { lat: 24.467, lng: 39.611 },
		mapLink: "https://www.google.com/maps/search/?api=1&query=24.467,39.611",
	};
}
