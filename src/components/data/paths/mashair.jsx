import { pick as mzPick } from "@/i18n/locales";
import { getServerLocale } from "@/lib/localeServer";

export default function getMashair(isAr) {
	const __loc = getServerLocale();
	return {
		id: 45,
		title: mzPick(__loc, { ar: "تجربة زيارة المشاعر المقدسة", en: "Experience Visiting the Holy Sites", fr: "Expérience de visite des lieux saints", tr: "Kutsal Mekânları Ziyaret Deneyimi", ur: "مقدس مقامات کی زیارت کا تجربہ", ms: "Pengalaman Melawat Tempat-tempat Suci", ru: "Программа посещения священных мест" }),
		description: mzPick(__loc, { ar: "مسار المشاعر رحلة إيمانية تاريخية عبر المشاعر المقدسة ابتداءً من عرفات مروراً بمزدلفة ومن ثم منى وانتهاءً بجبل النور وحي حراء الثقافي. ", en: "Masha’er Tour – A spiritual and historical journey across the Holy Sites, beginning from ‘Arafat, passing through Muzdalifah, then Mina, and ending at Jabal Al-Noor & the Hira Cultural District.", fr: "Circuit des Mashaer – un voyage spirituel et historique à travers les lieux saints, d'Arafat à Muzdalifa, puis Mina, jusqu'au Jabal al-Nour et au quartier culturel de Hira.", tr: "Meşair Turu – Arafat'tan başlayıp Müzdelife ve Mina'dan geçerek Nur Dağı ve Hira Kültür Bölgesi'nde sona eren, kutsal mekânlar boyunca manevi ve tarihî bir yolculuk.", ur: "مشاعر کا دورہ – مقدس مقامات میں ایک روحانی اور تاریخی سفر، جو عرفات سے شروع ہو کر مزدلفہ اور منیٰ سے گزرتا ہوا جبلِ نور اور حرا ثقافتی ڈسٹرکٹ پر ختم ہوتا ہے۔", ms: "Lawatan Mashair – perjalanan rohani dan sejarah merentasi tempat-tempat suci, bermula dari Arafah, melalui Muzdalifah, kemudian Mina, dan berakhir di Jabal Nur & Daerah Budaya Hira.", ru: "Тур по Машаир — духовное и историческое путешествие по священным местам: от Арафата через Муздалифу и Мину к горе Ан-Нур и культурному кварталу Хира." }),
		image: "/trip-detail/water-bottles.webp",
		capacity: 45,
		duration: mzPick(__loc, { ar: "4 ساعات", en: "4 hours", fr: "4 heures", tr: "4 saat", ur: "4 گھنٹے", ms: "4 jam", ru: "4 часа" }),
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
			desc: mzPick(__loc, { ar: "نأخذكم في رحلة إيمانية تاريخية، نسير فيها معكم عبر المشاعر المقدسة ابتداءً من عرفات مروراً بمزدلفة ومن ثم منى وانتهاءً بجبل النور وحي حراء الثقافي.", en: "We take you on a spiritual and historical journey, walking with you through the Holy Sites ــ beginning from ‘Arafat, passing through Muzdalifah, then Mina, and ending at Al-Noor Mountain and Hira Cultural District.", fr: "Nous vous emmenons dans un voyage spirituel et historique à travers les lieux saints : d'Arafat à Muzdalifa, puis Mina, jusqu'au Jabal al-Nour et au quartier culturel de Hira.", tr: "Sizi kutsal mekânlarda manevi ve tarihî bir yolculuğa çıkarıyoruz: Arafat'tan başlayıp Müzdelife ve Mina'dan geçerek Nur Dağı ve Hira Kültür Bölgesi'ne.", ur: "ہم آپ کو مقدس مقامات کے ایک روحانی اور تاریخی سفر پر لے جاتے ہیں — عرفات سے شروع ہو کر مزدلفہ، پھر منیٰ سے گزرتے ہوئے جبلِ نور اور حرا ثقافتی ڈسٹرکٹ تک۔", ms: "Kami membawa anda dalam perjalanan rohani dan sejarah merentasi tempat-tempat suci — bermula dari Arafah, melalui Muzdalifah, kemudian Mina, dan berakhir di Jabal Nur dan Daerah Budaya Hira.", ru: "Мы проведём вас по священным местам: от Арафата через Муздалифу и Мину к горе Ан-Нур и культурному кварталу Хира." }),
			list: mzPick(__loc, { ar: [
						"عرفات ــ ثلاث وجهات رئيسية: جبل الرحمة ومسجد نمرة وخاصرة عين زبيدة.",
						"مزدلفة ــ وفيها مسجد المشعر الحرام.",
						"منى ــ حيث نطوف بكم بين: جسر الجمرات ومسجد الخيف.",
						"وفي نهاية الرحلة يمكنكم زيارة جبل النور وحي حراء الثقافي، والاستمتاع بجولة معرفية وإثرائية بين جنبات متاحفه.",
						"في هذه الرحلة نمزج بين السير في أراضي المشاعر والتحليق في سموّ المشاعر، وإثراء التجربة. ",
				  ], en: [
						"Arafat ــ Three main destinations: Jabal Al-Rahmah (Mount of Mercy), Namira Mosque, and the Zubaida Spring",
						"Muzdalifah ــ which includes Al-Mash’ar Al-Haram Mosque.",
						"Mina ــ where we take you between Jamarat Bridge and Al-Khaif Mosque.",
						"At the end of the journey, you can visit Al-Noor Mountain and Hira Cultural District, and explore its knowledge-rich museums.",
						"In this journey, we combine walking through the lands of the Holy Sites with soaring in the essence of the sacred experience, enriching your journey throughout.",
				  ], fr: [
						"Arafat — trois destinations principales : le Jabal al-Rahma (mont de la Miséricorde), la mosquée Namira et la source de Zubaida",
						"Muzdalifa — qui abrite la mosquée al-Mash'ar al-Haram.",
						"Mina — où nous vous conduisons entre le pont des Jamarat et la mosquée al-Khayf.",
						"À la fin du parcours, vous pouvez visiter le Jabal al-Nour et le quartier culturel de Hira, et découvrir ses musées riches en savoir.",
						"Dans ce voyage, nous allions la marche sur les terres des lieux saints et l'élévation de l'âme au cœur de l'expérience sacrée, pour enrichir chaque instant.",
				  ], tr: [
						"Arafat — üç ana durak: Cebel-i Rahme (Rahmet Dağı), Nemire Mescidi ve Zübeyde Çeşmesi",
						"Müzdelife — Meş'ar-i Haram Mescidi'nin bulunduğu yer.",
						"Mina — sizi Cemerat Köprüsü ile Hayf Mescidi arasında gezdirdiğimiz yer.",
						"Yolculuğun sonunda Nur Dağı'nı ve Hira Kültür Bölgesi'ni ziyaret edip bilgi dolu müzelerini keşfedebilirsiniz.",
						"Bu yolculukta kutsal mekânların topraklarında yürümeyi, kutsal deneyimin özünde manevi bir yükselişle birleştirerek yolculuğunuzu baştan sona zenginleştiriyoruz.",
				  ], ur: [
						"عرفات — تین اہم مقامات: جبلِ رحمت، مسجدِ نمرہ اور نہرِ زبیدہ",
						"مزدلفہ — جہاں مسجدِ مشعرِ حرام واقع ہے۔",
						"منیٰ — جہاں ہم آپ کو جمرات پل اور مسجدِ خیف کے درمیان لے جاتے ہیں۔",
						"سفر کے اختتام پر آپ جبلِ نور اور حرا ثقافتی ڈسٹرکٹ کی زیارت کر کے اس کے معلوماتی عجائب گھر دیکھ سکتے ہیں۔",
						"اس سفر میں ہم مقدس سرزمین پر چلنے کو اس مقدس تجربے کی روح میں ڈوب جانے کے ساتھ جوڑتے ہیں، تاکہ پورا سفر بامعنی ہو۔",
				  ], ms: [
						"Arafah — tiga destinasi utama: Jabal Rahmah (Bukit Rahmah), Masjid Namirah dan Mata Air Zubaidah",
						"Muzdalifah — yang menempatkan Masjid al-Masy'ar al-Haram.",
						"Mina — tempat kami membawa anda antara Jambatan Jamrah dan Masjid al-Khaif.",
						"Di akhir perjalanan, anda boleh melawat Jabal Nur dan Daerah Budaya Hira serta meneroka muzium-muziumnya yang kaya ilmu.",
						"Dalam perjalanan ini, kami menggabungkan langkah di bumi tempat-tempat suci dengan penghayatan inti pengalaman suci itu, memperkaya perjalanan anda sepanjang masa.",
				  ], ru: [
						"Арафат — три главные точки: гора Джабаль ар-Рахма (гора Милосердия), мечеть Намира и источник Зубайды",
						"Муздалифа — здесь находится мечеть аль-Маш'ар аль-Харам.",
						"Мина — мы проедем от моста Джамарат к мечети аль-Хайф.",
						"В конце маршрута можно посетить гору Ан-Нур и культурный квартал Хира с его познавательными музеями.",
						"В этом путешествии мы соединяем прогулку по священной земле с глубоким переживанием её смысла, делая каждый шаг насыщенным.",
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
