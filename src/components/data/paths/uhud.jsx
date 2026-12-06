import { pick as mzPick } from "@/i18n/locales";
import { getServerLocale } from "@/lib/localeServer";
export default function getUhud(isAr) {
	const __loc = getServerLocale();
	return {
		id: 74,
		title: mzPick(__loc, { ar: "تجربة زيارة آثار غزوة أحد", en: "Experience the Visit to the Sites of the Battle of Uhud", fr: "Expérience de visite des sites de la bataille d'Uhud", tr: "Uhud Savaşı Mekânlarını Ziyaret Deneyimi", ur: "غزوۂ اُحد کے مقامات کی زیارت کا تجربہ", ms: "Pengalaman Melawat Tapak Perang Uhud", ru: "Программа «Места битвы при Ухуде»" }),
		description: mzPick(__loc, { ar: "مسار أحد جولة تاريخية إلى موقع غزوة أُحد، إحدى أهم غزوات النبي ﷺ وموقع استشهاد سيد الشهداء حمزة بن عبدالمطلب", en: "Uhud Tour ــ a historical trip to the site of the Battle of Uhud, one of the most significant battles of the Prophet ﷺ and the place where the Master of Martyrs Hamzah ibn ‘Abd al-Muttalib (رضي الله عنه) was martyred. ", fr: "Circuit d'Uhud — un voyage historique sur le site de la bataille d'Uhud, l'une des batailles les plus importantes du Prophète ﷺ, où tomba en martyr le maître des martyrs, Hamza ibn 'Abd al-Muttalib (qu'Allah l'agrée). ", tr: "Uhud Turu — Peygamber ﷺ'in en önemli savaşlarından biri olan Uhud Savaşı'nın yaşandığı ve Seyyidü'ş-Şühedâ Hz. Hamza bin Abdülmuttalib'in (r.a.) şehit düştüğü yere tarihî bir gezi. ", ur: "اُحد کا دورہ — غزوۂ اُحد کے مقام کا ایک تاریخی سفر، جو نبی کریم ﷺ کے اہم ترین غزوات میں سے ہے اور جہاں سید الشہداء حضرت حمزہ بن عبدالمطلب رضی اللہ عنہ شہید ہوئے۔ ", ms: "Lawatan Uhud — perjalanan sejarah ke tapak Perang Uhud, salah satu peperangan terpenting Nabi ﷺ dan tempat gugurnya Penghulu Para Syuhada, Hamzah ibn 'Abd al-Muttalib (radiallahu 'anhu). ", ru: "Тур к Ухуду — историческая поездка на место битвы при Ухуде, одной из важнейших битв Пророка ﷺ, где пал мученической смертью Господин мучеников Хамза ибн Абд аль-Мутталиб (да будет доволен им Аллах). " }),
		image: "/trip-detail/water-bottles.webp",
		capacity: 45,
		duration: mzPick(__loc, { ar: "3 ساعات", en: "3 hours", fr: "3 heures", tr: "3 saat", ur: "3 گھنٹے", ms: "3 jam", ru: "3 часа" }),
		rating: 4.8,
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
			desc: mzPick(__loc, { ar: "نأخذكم في رحلة مهيبة إلى موقع غزوة أُحد، إحدى أهم غزوات النبي ﷺ وموقع استشهاد سيد الشهداء حمزة بن عبدالمطلب وشهداء أحد رضوان الله عليهم.", en: "We take you on a profound journey to the site of the Battle of Uhud ــ one of the most important battles of the Prophet ﷺ and the place where the Master of Martyrs, Hamzah ibn ‘Abd al-Muttalib (رضي الله عنه), along with the martyrs of Uhud (رضي الله عنهم), fell.", fr: "Nous vous emmenons dans un voyage profond sur le site de la bataille d'Uhud — l'une des batailles les plus importantes du Prophète ﷺ, où tombèrent le maître des martyrs, Hamza ibn 'Abd al-Muttalib (qu'Allah l'agrée), et les martyrs d'Uhud (qu'Allah les agrée).", tr: "Sizi, Peygamber ﷺ'in en önemli savaşlarından biri olan ve Seyyidü'ş-Şühedâ Hz. Hamza bin Abdülmuttalib (r.a.) ile Uhud şehitlerinin (r.anhüm) şehit düştüğü Uhud Savaşı mekânına derin bir yolculuğa çıkarıyoruz.", ur: "ہم آپ کو غزوۂ اُحد کے مقام کے ایک گہرے سفر پر لے جاتے ہیں — جو نبی کریم ﷺ کے اہم ترین غزوات میں سے ہے، اور جہاں سید الشہداء حضرت حمزہ بن عبدالمطلب رضی اللہ عنہ اور شہدائے اُحد رضی اللہ عنہم شہید ہوئے۔", ms: "Kami membawa anda dalam perjalanan yang mendalam ke tapak Perang Uhud — salah satu peperangan terpenting Nabi ﷺ dan tempat gugurnya Penghulu Para Syuhada, Hamzah ibn 'Abd al-Muttalib (radiallahu 'anhu), bersama para syuhada Uhud (radiallahu 'anhum).", ru: "Мы приглашаем вас в глубокое путешествие к месту битвы при Ухуде — одной из важнейших битв Пророка ﷺ, где пали Господин мучеников Хамза ибн Абд аль-Мутталиб (да будет доволен им Аллах) и мученики Ухуда (да будет доволен ими Аллах)." }),
			list: mzPick(__loc, { ar: [
						"مسجد المستراح ــ موضع استراحة ودعاء النبي ﷺ.",
						"مسجد الدرع ــ حيث ارتدى ﷺ درعه الشريف.",
						"جبل الرماة ومقبرة الشهداء ــ ميدان البطولة ومثوى الصحابة رضي الله عنهم.",
						"مسجد الفسح ــ موضع دعاء النبي ﷺ بالنصر والثبات.",
						'جبل أُحد ــ حيث قال ﷺ: "أُحد جبلٌ يحبّنا ونحبّه".',
						"نختم بمسجد القبلتين ــ حيث نزل أمر الله بتحويل القبلة.",
						"رحلة تُجسّد دروس الصبر والإيمان على أرض أُحد المباركة.",
				  ], en: [
						"Al-Mustarah Mosque ــ Where the Prophet ﷺ rested and supplicated.",
						"Masjid Al-Dira’ (The Armor Mosque) ــ Where the Prophet ﷺ put on his blessed armor.",
						"Jabal al-Rumah (The Archers’ Mount) & the Graveyard of the Martyrs ــ The field of courage and the resting place of the noble Companions.",
						"Al-Fath Mosque ــ Where the Prophet ﷺ prayed for victory and steadfastness.",
						"Mount Uhud ــ About which the Prophet ﷺ said: “Uhud is a mountain that loves us, and we love it.”",
						"We conclude with Al-Qiblatain Mosque ــ The site where Allah commanded the change of the Qiblah.",
						"A journey that embodies the lessons of patience and faith on the blessed grounds of Uhud.",
				  ], fr: [
						"La mosquée al-Mustarah — où le Prophète ﷺ se reposa et fit des invocations.",
						"La mosquée al-Dir' (mosquée de l'Armure) — où le Prophète ﷺ revêtit sa cotte de mailles bénie.",
						"Le Jabal al-Rumat (mont des Archers) et le cimetière des Martyrs — le champ de la bravoure et le lieu de repos des nobles Compagnons.",
						"La mosquée al-Fath — où le Prophète ﷺ invoqua Allah pour la victoire et la fermeté.",
						"Le mont Uhud — dont le Prophète ﷺ a dit : « Uhud est une montagne qui nous aime et que nous aimons. »",
						"Nous terminons par la mosquée al-Qiblatayn — le lieu où Allah ordonna le changement de la qibla.",
						"Un voyage qui incarne les leçons de patience et de foi sur la terre bénie d'Uhud.",
				  ], tr: [
						"Müsterâh Mescidi — Peygamber ﷺ'in dinlenip dua ettiği yer.",
						"Dır' Mescidi (Zırh Mescidi) — Peygamber ﷺ'in mübarek zırhını giydiği yer.",
						"Cebel-i Rumât (Okçular Tepesi) ve Şehitler Kabristanı — cesaretin meydanı ve değerli sahabelerin istirahatgâhı.",
						"Fetih Mescidi — Peygamber ﷺ'in zafer ve sebat için dua ettiği yer.",
						"Uhud Dağı — Peygamber ﷺ'in hakkında «Uhud bizi seven, bizim de onu sevdiğimiz bir dağdır» buyurduğu dağ.",
						"Kıbleteyn Mescidi ile bitiriyoruz — Allah'ın kıblenin değiştirilmesini emrettiği yer.",
						"Uhud'un mübarek topraklarında sabır ve imanın derslerini yansıtan bir yolculuk.",
				  ], ur: [
						"مسجدِ مستراح — جہاں نبی کریم ﷺ نے آرام فرمایا اور دعا کی۔",
						"مسجدِ درع (زرہ والی مسجد) — جہاں نبی کریم ﷺ نے اپنی مبارک زرہ پہنی۔",
						"جبلِ رُماۃ (تیر اندازوں کی پہاڑی) اور شہداء کا قبرستان — بہادری کا میدان اور جلیل القدر صحابہ کی آرام گاہ۔",
						"مسجدِ فتح — جہاں نبی کریم ﷺ نے فتح اور ثابت قدمی کی دعا کی۔",
						"جبلِ اُحد — جس کے بارے میں نبی کریم ﷺ نے فرمایا: «اُحد ایسا پہاڑ ہے جو ہم سے محبت کرتا ہے اور ہم اس سے محبت کرتے ہیں۔»",
						"ہم مسجدِ قبلتین پر اختتام کرتے ہیں — وہ جگہ جہاں اللہ تعالیٰ نے قبلہ کی تبدیلی کا حکم دیا۔",
						"ایک ایسا سفر جو اُحد کی مبارک سرزمین پر صبر اور ایمان کے اسباق کو مجسم کرتا ہے۔",
				  ], ms: [
						"Masjid al-Mustarah — tempat Nabi ﷺ berehat dan berdoa.",
						"Masjid al-Dir' (Masjid Baju Besi) — tempat Nabi ﷺ memakai baju besi baginda yang mulia.",
						"Jabal al-Rumah (Bukit Pemanah) & Perkuburan Syuhada — medan keberanian dan tempat bersemadi para sahabat yang mulia.",
						"Masjid al-Fath — tempat Nabi ﷺ berdoa memohon kemenangan dan keteguhan.",
						"Gunung Uhud — yang mengenainya Nabi ﷺ bersabda: «Uhud ialah gunung yang mencintai kami dan kami mencintainya.»",
						"Kami mengakhiri dengan Masjid al-Qiblatain — tempat Allah memerintahkan perubahan arah kiblat.",
						"Perjalanan yang menghayati pengajaran kesabaran dan keimanan di bumi Uhud yang diberkati.",
				  ], ru: [
						"Мечеть аль-Мустарах — место, где Пророк ﷺ отдыхал и обращался к Аллаху с мольбой.",
						"Мечеть ад-Ди'р (мечеть Кольчуги) — здесь Пророк ﷺ надел свою благословенную кольчугу.",
						"Джабаль ар-Румат (гора Лучников) и кладбище мучеников — поле мужества и место упокоения благородных сподвижников.",
						"Мечеть аль-Фатх — где Пророк ﷺ молил Аллаха о победе и стойкости.",
						"Гора Ухуд — о ней Пророк ﷺ сказал: «Ухуд — гора, которая любит нас, и мы любим её».",
						"Завершаем в мечети аль-Кыблатайн — месте, где Аллах повелел сменить киблу.",
						"Путешествие, в котором оживают уроки терпения и веры на благословенной земле Ухуда.",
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
		mapTitle: mzPick(__loc, { ar: "الوجهات", en: "Destinations", fr: "Destinations", tr: "Duraklar", ur: "مقامات", ms: "Destinasi", ru: "Остановки" }),
	};
}
