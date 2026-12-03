import { pick as mzPick } from "@/i18n/locales";
import { getServerLocale } from "@/lib/localeServer";

export default function getRevelation(isAr) {
	const __loc = getServerLocale();
	return {
		id: 49,
		title: mzPick(__loc, { ar: "تجربة زيارة بداية الوحي ", en: "Revelation Beginning Visit Experience", fr: "Expérience de visite : les débuts de la Révélation", tr: "Vahyin Başlangıcı Ziyaret Deneyimi", ur: "آغازِ وحی کی زیارت کا تجربہ", ms: "Pengalaman Lawatan Permulaan Wahyu", ru: "Программа «Начало Откровения»" }),
		description: mzPick(__loc, { ar: "مسار حراء رحلة إيمانية تاريخية، نتقفى فيها أثر رسول الله ﷺ من جبل ثور منطلق الهجرة حتى موطن النور ونزول القرآن. ", en: "Hira Path is a spiritual and historical journey, tracing the footsteps of the Messenger of Allah ﷺ from Mount Thawr, the starting point of the migration, to the abode of light and the revelation of the Quran.", fr: "Le parcours de Hira est un voyage spirituel et historique sur les pas du Messager d'Allah ﷺ, du mont Thawr, point de départ de l'Hégire, jusqu'au lieu de la lumière et de la révélation du Coran.", tr: "Hira Rotası, Allah Resulü ﷺ'in izinden giden manevi ve tarihî bir yolculuktur: hicretin başladığı Sevr Dağı'ndan nurun ve Kur'an vahyinin indiği yere.", ur: "حرا کا راستہ ایک روحانی اور تاریخی سفر ہے جو رسول اللہ ﷺ کے نقشِ قدم پر ہجرت کے نقطۂ آغاز جبلِ ثور سے نور اور نزولِ قرآن کی جگہ تک لے جاتا ہے۔", ms: "Laluan Hira ialah perjalanan rohani dan sejarah menjejaki langkah Rasulullah ﷺ dari Gunung Thur, titik permulaan hijrah, hingga ke tempat turunnya cahaya dan wahyu al-Quran.", ru: "Маршрут Хира — духовное и историческое путешествие по стопам Посланника Аллаха ﷺ: от горы Саур, откуда началась хиджра, к месту света и ниспослания Корана." }),
		image: "/trip-detail/water-bottles.webp",
		capacity: 45,
		duration: mzPick(__loc, { ar: " ساعتان و 30 دقيقة", en: "2 hours and 30 minutes", fr: "2 h 30", tr: "2 saat 30 dakika", ur: "2 گھنٹے 30 منٹ", ms: "2 jam 30 minit", ru: "2 часа 30 минут" }),
		rating: 4.7,
		reviewCount: 512,
		price: 89,
		availability: mzPick(__loc, { ar: "متاحة يومياً", en: "Available daily", fr: "Disponible tous les jours", tr: "Her gün mevcut", ur: "روزانہ دستیاب", ms: "Tersedia setiap hari", ru: "Ежедневно" }),
		times: mzPick(__loc, { ar: " 6:00 ص - 5:00 م", en: " 6:00 AM - 5:00 PM", fr: " 6 h - 17 h", tr: " 06:00 - 17:00", ur: " صبح 6:00 - شام 5:00", ms: " 6:00 pagi - 5:00 petang", ru: " 6:00–17:00" }),
		meetingPoint: "-",
		highlights: [
			{
				icon: "map-pin",
				title: mzPick(__loc, { ar: "نقطة الانطلاق", en: "Meeting  Point", fr: "Point de rendez-vous", tr: "Buluşma noktası", ur: "ملاقات کی جگہ", ms: "Tempat Pertemuan", ru: "Место встречи" }),
				detail: mzPick(__loc, { ar: "السائق يصل إلى موقعك في أي مكان", en: "Driver arrives at your location anywhere", fr: "Le chauffeur vient vous chercher où que vous soyez", tr: "Sürücü bulunduğunuz her yere gelir", ur: "ڈرائیور جہاں بھی آپ ہوں وہاں پہنچ جاتا ہے", ms: "Pemandu tiba di lokasi anda di mana-mana sahaja", ru: "Водитель приедет за вами в любое место" }),
			},
			{
				icon: "compass",
				title: mzPick(__loc, { ar: "تحقق ذكي ", en: "Smart Verification", fr: "Vérification intelligente", tr: "Akıllı doğrulama", ur: "اسمارٹ تصدیق", ms: "Pengesahan Pintar", ru: "Умная проверка" }),
				detail: mzPick(__loc, { ar: "تحقق من الوصول للوجهة تلقائياً", en: "Automatic verification upon arrival at each destination", fr: "Vérification automatique à l'arrivée à chaque destination", tr: "Her durağa varışta otomatik doğrulama", ur: "ہر مقام پر پہنچنے پر خودکار تصدیق", ms: "Pengesahan automatik semasa tiba di setiap destinasi", ru: "Автоматическая отметка по прибытии в каждую точку" }),
			},
			{
				icon: "globe",
				title: mzPick(__loc, { ar: "محتوى بعدة لغات", en: "Multilingual Content", fr: "Contenu multilingue", tr: "Çok dilli içerik", ur: "کثیر لسانی مواد", ms: "Kandungan Pelbagai Bahasa", ru: "Контент на многих языках" }),
				detail: mzPick(__loc, { ar: "محتوى إثرائي متوفر بـ8 لغات عالمية", en: "Enriching content available in 8 international languages", fr: "Un contenu enrichissant disponible en 8 langues internationales", tr: "8 uluslararası dilde zenginleştirici içerik", ur: "8 بین الاقوامی زبانوں میں معلوماتی مواد", ms: "Kandungan pengayaan tersedia dalam 8 bahasa antarabangsa", ru: "Познавательный контент на 8 международных языках" }),
			},
			{
				icon: "calendar",
				title: mzPick(__loc, { ar: "حجز مرن", en: "Flexible Booking", fr: "Réservation flexible", tr: "Esnek rezervasyon", ur: "لچکدار بُکنگ", ms: "Tempahan Fleksibel", ru: "Гибкое бронирование" }),
				detail: mzPick(__loc, { ar: "إلغاء مجاني حتى 24 ساعة قبل الموعد", en: "Free cancellation up to 24 hours before the appointment", fr: "Annulation gratuite jusqu'à 24 heures avant le rendez-vous", tr: "Randevudan 24 saat öncesine kadar ücretsiz iptal", ur: "وقت سے 24 گھنٹے پہلے تک مفت منسوخی", ms: "Pembatalan percuma sehingga 24 jam sebelum temu janji", ru: "Бесплатная отмена не позднее чем за 24 часа" }),
			},
			{
				icon: "shield",
				title: mzPick(__loc, { ar: "روايات موثوقة", en: "Verified Narratives", fr: "Des récits vérifiés", tr: "Doğrulanmış anlatılar", ur: "مستند روایات", ms: "Kisah Disahkan", ru: "Проверенные рассказы" }),
				detail: mzPick(__loc, { ar: "قصص إثرائية معتمدة تُحكى لأول مرة", en: "Authentic enrichment stories shared for the first time", fr: "Des récits enrichissants authentiques partagés pour la première fois", tr: "İlk kez paylaşılan özgün zenginleştirici anlatılar", ur: "پہلی بار پیش کی جانے والی مستند معلوماتی کہانیاں", ms: "Kisah pengayaan autentik yang dikongsi buat kali pertama", ru: "Подлинные познавательные истории, впервые доступные публике" }),
			},
			{
				icon: "map-pin",
				title: mzPick(__loc, { ar: "شهادة إتمام الزيارة وفلاتر تصوير", en: "Certificate of Completion & Photo Filters", fr: "Certificat de participation et filtres photo", tr: "Tamamlama sertifikası ve fotoğraf filtreleri", ur: "تکمیل کا سرٹیفکیٹ اور فوٹو فلٹرز", ms: "Sijil Penyertaan & Penapis Foto", ru: "Сертификат и фотофильтры" }),
				detail: mzPick(__loc, { ar: "توثيق التجربة وتخليد الذكرى", en: "Document your experience & preserve the memory ", fr: "Immortalisez votre expérience et gardez-en le souvenir ", tr: "Deneyiminizi belgeleyin ve hatırasını saklayın ", ur: "اپنے تجربے کو محفوظ کریں اور یاد کو قائم رکھیں ", ms: "Abadikan pengalaman anda dan simpan kenangannya ", ru: "Сохраните впечатления и память о поездке " }),
			},
		],
		about: {
			desc: mzPick(__loc, { ar: "نأخذكم في رحلة تاريخية وإثرائية، نتقفى فيها أثر رسول الله ﷺ من منطلق الهجرة جبل ثور حتى موطن النور ونزول القرآن بجبل حراء. ", en: "We take you on a historical and enriching journey, tracing the footsteps of the Messenger of Allah ﷺ from the starting point of the migration, Mount Thawr, to the abode of light and the revelation of the Quran at Mount Hira.", fr: "Nous vous emmenons dans un voyage historique et enrichissant sur les pas du Messager d'Allah ﷺ, du point de départ de l'Hégire, le mont Thawr, jusqu'au lieu de la lumière et de la révélation du Coran au mont Hira.", tr: "Sizi, Allah Resulü ﷺ'in izinden giden tarihî ve zenginleştirici bir yolculuğa çıkarıyoruz: hicretin başlangıç noktası Sevr Dağı'ndan Hira Dağı'nda nurun ve Kur'an vahyinin indiği yere.", ur: "ہم آپ کو ایک تاریخی اور معلوماتی سفر پر لے جاتے ہیں، رسول اللہ ﷺ کے نقشِ قدم پر ہجرت کے نقطۂ آغاز جبلِ ثور سے جبلِ حرا پر نور اور نزولِ قرآن کی جگہ تک۔", ms: "Kami membawa anda dalam perjalanan sejarah dan pengayaan menjejaki langkah Rasulullah ﷺ dari titik permulaan hijrah, Gunung Thur, hingga ke tempat turunnya cahaya dan wahyu al-Quran di Gunung Hira.", ru: "Мы отправимся в историческое путешествие по стопам Посланника Аллаха ﷺ: от горы Саур, откуда началась хиджра, к горе Хира, где снизошли свет и откровение Корана." }),
			list: mzPick(__loc, { ar: [
						"جبل ثور ــ الجبل الذي آوى النبي ﷺ وصاحبه أبو بكر رضي الله عنه في الغار ثلاث ليالٍ أثناء الهجرة.",
						"مسجد البيعة ــ حيث بايع الأنصار النبي ﷺ بيعتي العقبة الأولى والثانية.",
						"وادي إبراهيم عليه السلام ــ وادٍ مبارك ارتبط بسيرة خليل الله إبراهيم وماء زمزم.",
						"جبل النور وغار حراء ــ حيث نزل الوحي لأول مرة وبدأت الرسالة. ",
						"وفي نهاية الرحلة يمكنكم زيارة حي حراء الثقافي والاستمتاع بجولة معرفية وإثرائية بين جنبات متاحفه.",
            "في هذه الرحلة نمزج بين مشاعر القلوب، وتجسيد الحاضر، وإثراء التجربة. ",
				  ], en: [
						"Mount Thawr — The mountain that the Prophet ﷺ and his companion Abu Bakr (may Allah be pleased with him) took refuge in the cave for three nights during the migration.",
						"Masjid al-Bay'ah — Where the Ansar pledged allegiance to the Prophet ﷺ in the first and second pledges of Aqabah.",
						"Wadi Ibrahim — A blessed valley associated with the story of the Friend of Allah Ibrahim and the Zamzam water.",
						"Jabal al-Noor and Hira Cave — Where the revelation first descended and the message began.",
						"At the end of the journey, you can visit the cultural district of Hira and enjoy an informative and enriching tour among its museums.",
						"In this journey, we blend the feelings of the heart, embodying the present, and enriching the experience.",
				  ], fr: [
						"Le mont Thawr — la montagne dont la grotte abrita le Prophète ﷺ et son compagnon Abou Bakr (qu'Allah l'agrée) pendant trois nuits lors de l'Hégire.",
						"La mosquée al-Bay'ah — où les Ansar prêtèrent allégeance au Prophète ﷺ lors des premier et second serments d'Aqaba.",
						"Le Wadi Ibrahim — une vallée bénie liée à l'histoire de l'Ami d'Allah, Ibrahim, et à l'eau de Zamzam.",
						"Le Jabal al-Nour et la grotte de Hira — là où la révélation descendit pour la première fois et où commença le message.",
						"À la fin du parcours, vous pouvez visiter le quartier culturel de Hira et découvrir ses musées instructifs.",
						"Dans ce voyage, nous mêlons les émotions du cœur, l'ancrage dans le présent et l'enrichissement de l'expérience.",
				  ], tr: [
						"Sevr Dağı — Peygamber ﷺ ve arkadaşı Hz. Ebû Bekir'in (r.a.) hicret sırasında üç gece sığındığı mağaranın bulunduğu dağ.",
						"Biat Mescidi — Ensar'ın birinci ve ikinci Akabe biatlarında Peygamber ﷺ'e biat ettiği yer.",
						"İbrahim Vadisi — Allah'ın dostu Hz. İbrahim'in kıssası ve zemzem suyuyla ilişkili mübarek vadi.",
						"Nur Dağı ve Hira Mağarası — vahyin ilk kez indiği ve risaletin başladığı yer.",
						"Yolculuğun sonunda Hira Kültür Bölgesi'ni ziyaret edip müzelerinde bilgilendirici ve zenginleştirici bir tur yapabilirsiniz.",
						"Bu yolculukta gönlün duygularını, anı yaşamayı ve deneyimi zenginleştirmeyi bir araya getiriyoruz.",
				  ], ur: [
						"جبلِ ثور — وہ پہاڑ جس کے غار میں ہجرت کے دوران نبی کریم ﷺ اور آپ کے ساتھی حضرت ابوبکر رضی اللہ عنہ نے تین راتیں پناہ لی۔",
						"مسجدِ بیعت — جہاں انصار نے بیعتِ عقبہ اولیٰ اور ثانیہ میں نبی کریم ﷺ سے بیعت کی۔",
						"وادیٔ ابراہیم — ایک بابرکت وادی جو خلیل اللہ حضرت ابراہیم علیہ السلام کے واقعے اور آبِ زمزم سے وابستہ ہے۔",
						"جبلِ نور اور غارِ حرا — جہاں پہلی وحی نازل ہوئی اور رسالت کا آغاز ہوا۔",
						"سفر کے اختتام پر آپ حرا ثقافتی ڈسٹرکٹ کی زیارت کر سکتے ہیں اور اس کے عجائب گھروں میں معلوماتی دورے سے لطف اٹھا سکتے ہیں۔",
						"اس سفر میں ہم دل کے احساسات، حال کی موجودگی اور تجربے کی گہرائی کو یکجا کرتے ہیں۔",
				  ], ms: [
						"Gunung Thur — gunung yang guanya menjadi tempat Nabi ﷺ dan sahabat baginda Abu Bakar (radiallahu 'anhu) berlindung selama tiga malam semasa hijrah.",
						"Masjid al-Bai'ah — tempat kaum Ansar berbai'ah kepada Nabi ﷺ dalam Bai'ah Aqabah pertama dan kedua.",
						"Wadi Ibrahim — lembah yang diberkati yang berkait dengan kisah Khalilullah Ibrahim dan air Zamzam.",
						"Jabal Nur dan Gua Hira — tempat wahyu pertama diturunkan dan risalah bermula.",
						"Di akhir perjalanan, anda boleh melawat Daerah Budaya Hira dan menikmati lawatan bermaklumat di muzium-muziumnya.",
						"Dalam perjalanan ini, kami menggabungkan perasaan hati, menghayati masa kini dan memperkaya pengalaman.",
				  ], ru: [
						"Гора Саур — гора, в пещере которой Пророк ﷺ и его спутник Абу Бакр (да будет доволен им Аллах) укрывались три ночи во время хиджры.",
						"Мечеть аль-Бай'а — место, где ансары присягнули Пророку ﷺ в первой и второй присяге Акабы.",
						"Вади Ибрахим — благословенная долина, связанная с историей Ибрахима, друга Аллаха, и водой Замзам.",
						"Гора Ан-Нур и пещера Хира — место, где впервые снизошло откровение и началась пророческая миссия.",
						"В конце маршрута можно посетить культурный квартал Хира и его познавательные музеи.",
						"В этом путешествии мы соединяем чувства сердца, ощущение момента и новые знания.",
				  ] }),
		},
		included: mzPick(__loc, { ar: [
					"مرشد ذكي صوتي ونصي موثوق وبعدة لغات.",
					"نقل آمن ومريح عبر مركبات مكيفة.",
					"دخول جميع المواقع والأماكن المقدسة. ",
					"وسائل الراحة: واي فاي، كيابل الشحن، مياه معدنية.",
					"مواقف مهيأة بجوار جبل الرحمة تسهل لك الوصول بدون مشي ومشقة. ",
			  ], en: [
					"A reliable smart audio and text guide in multiple languages",
					"Safe, comfortable transportation in air-conditioned vehicles ",
					"Access to all sacred sites and locations ",
					"Amenities: Wi-Fi, charging cables, bottled water",
					"Dedicated parking areas near Jabal Al-Rahmah for easy access without walking or effort ",
			  ], fr: [
					"Un guide intelligent audio et texte, fiable et multilingue",
					"Un transport sûr et confortable en véhicules climatisés ",
					"Accès à tous les lieux et sites saints ",
					"Équipements : Wi-Fi, câbles de recharge, eau en bouteille",
					"Des aires de stationnement dédiées près du Jabal al-Rahma pour un accès facile, sans marche ni effort ",
			  ], tr: [
					"Güvenilir, çok dilli akıllı sesli ve yazılı rehber",
					"Klimalı araçlarla güvenli ve konforlu ulaşım ",
					"Tüm kutsal mekânlara ve yerlere erişim ",
					"Olanaklar: Wi-Fi, şarj kabloları, şişe su",
					"Kolay erişim için Cebel-i Rahme yakınında yürüme veya zahmet gerektirmeyen özel park alanları ",
			  ], ur: [
					"کئی زبانوں میں قابلِ اعتماد اسمارٹ آڈیو اور تحریری گائیڈ",
					"ایئر کنڈیشنڈ گاڑیوں میں محفوظ اور آرام دہ سفر ",
					"تمام مقدس مقامات تک رسائی ",
					"سہولیات: وائی فائی، چارجنگ کیبلز، بوتل بند پانی",
					"جبلِ رحمت کے قریب مخصوص پارکنگ، تاکہ بغیر پیدل چلے اور مشقت کے آسانی سے پہنچا جا سکے ",
			  ], ms: [
					"Pemandu pintar audio dan teks yang dipercayai dalam pelbagai bahasa",
					"Pengangkutan selamat dan selesa dengan kenderaan berhawa dingin ",
					"Akses ke semua tempat dan lokasi suci ",
					"Kemudahan: Wi-Fi, kabel pengecas, air botol",
					"Kawasan letak kenderaan khas berhampiran Jabal Rahmah untuk akses mudah tanpa perlu berjalan atau bersusah payah ",
			  ], ru: [
					"Надёжный умный аудио- и текстовый гид на нескольких языках",
					"Безопасный и комфортный трансфер на автомобилях с кондиционером ",
					"Посещение всех священных мест ",
					"Удобства: Wi-Fi, зарядные кабели, питьевая вода",
					"Специальные парковки у горы Джабаль ар-Рахма — удобный доступ без долгой ходьбы ",
			  ] }),
		notIncluded: mzPick(__loc, { ar: [
					"المشتريات والهدايا الشخصية.",
					"الوجبات.",
					"تذاكر المتاحف (يمكنك شراؤها عبر التطبيق). ",
			  ], en: [
					"Personal purchases and souvenirs",
					"Meals",
					"Museum tickets (available for sale through the app)",
			  ], fr: [
					"Achats personnels et souvenirs",
					"Repas",
					"Billets de musée (en vente dans l'application)",
			  ], tr: [
					"Kişisel alışveriş ve hediyelik eşyalar",
					"Yemekler",
					"Müze biletleri (uygulama üzerinden satın alınabilir)",
			  ], ur: [
					"ذاتی خریداری اور تحائف",
					"کھانا",
					"عجائب گھروں کے ٹکٹ (ایپ کے ذریعے دستیاب)",
			  ], ms: [
					"Pembelian peribadi dan cenderamata",
					"Makanan",
					"Tiket muzium (boleh dibeli melalui aplikasi)",
			  ], ru: [
					"Личные покупки и сувениры",
					"Питание",
					"Билеты в музеи (продаются в приложении)",
			  ] }),
    mapTitle : mzPick(__loc, { ar: "الوجهات", en: "Destinations", fr: "Destinations", tr: "Duraklar", ur: "مقامات", ms: "Destinasi", ru: "Остановки" }),
		
	};
}
