import { pick as mzPick } from "@/i18n/locales";
import { getServerLocale } from "@/lib/localeServer";
export default function getTuwa(isAr) {
	const __loc = getServerLocale();
	return {
		id: 47,
		title: mzPick(__loc, { ar: "تجربة زيارة معالم وادي ذي طوى", en: "Experience the Visit to the Landmarks of Wadi Dhi Tuwa ", fr: "Expérience de visite des sites du Wadi Dhi Tuwa ", tr: "Zî Tuvâ Vadisi Mekânlarını Ziyaret Deneyimi ", ur: "وادیٔ ذی طویٰ کے مقامات کی زیارت کا تجربہ ", ms: "Pengalaman Melawat Tapak Wadi Dhi Tuwa ", ru: "Программа «Достопримечательности долины Зу-Тува» " }),
		description: mzPick(__loc, { ar: "مسار طوى رحلة إيمانية تاريخية، نتنقل فيها بين أبرز المعالم النبوية والتاريخية في مكة المكرمة. ", en: "Tuwa Tour ــ a spiritual and historical journey that takes you through some of the most significant Prophetic and historical sites in Makkah Al-Mukarramah.", fr: "Circuit de Tuwa — un voyage spirituel et historique à travers certains des sites prophétiques et historiques les plus importants de La Mecque.", tr: "Tuvâ Turu — Mekke-i Mükerreme'nin en önemli nebevî ve tarihî mekânlarından bazılarını kapsayan manevi ve tarihî bir yolculuk.", ur: "طویٰ کا دورہ — ایک روحانی اور تاریخی سفر جو آپ کو مکہ مکرمہ کے چند اہم ترین نبوی اور تاریخی مقامات تک لے جاتا ہے۔", ms: "Lawatan Tuwa — perjalanan rohani dan sejarah yang membawa anda ke beberapa tapak kenabian dan sejarah terpenting di Makkah Al-Mukarramah.", ru: "Тур Тува — духовное и историческое путешествие по важнейшим пророческим и историческим местам Мекки." }),
		image: "/trip-detail/water-bottles.webp",
		capacity: 45,
		duration: mzPick(__loc, { ar: "4 ساعات", en: "4 hours", fr: "4 heures", tr: "4 saat", ur: "4 گھنٹے", ms: "4 jam", ru: "4 часа" }),
		rating: 4.7,
		reviewCount: 412,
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
			desc: mzPick(__loc, { ar: "نأخذكم في رحلة إيمانية تاريخية، نتنقل فيها بين أبرز المعالم النبوية في مكة المكرمة: بئر طوى، مسجد الإجابة، مسجد الجن، مسجد الشجرة، وريع الحجون.", en: "We take you on a spiritual and historical journey as we move between the most prominent Prophetic landmarks in Makkah: Tuwa Well, Al-Ijabah Mosque, Jinn Mosque, Ash Shajarah Mosque and Al-Hajun Valley. ", fr: "Nous vous emmenons dans un voyage spirituel et historique entre les sites prophétiques les plus marquants de La Mecque : le puits de Tuwa, la mosquée al-Ijaba, la mosquée des Djinns, la mosquée al-Shajara et la vallée d'al-Hajun. ", tr: "Sizi Mekke'nin en önemli nebevî mekânları arasında manevi ve tarihî bir yolculuğa çıkarıyoruz: Tuvâ Kuyusu, İcâbe Mescidi, Cin Mescidi, Şecere Mescidi ve Hacûn Vadisi. ", ur: "ہم آپ کو مکہ کے نمایاں نبوی مقامات کے درمیان ایک روحانی اور تاریخی سفر پر لے جاتے ہیں: بئرِ طویٰ، مسجدِ اجابہ، مسجدِ جن، مسجدِ شجرہ اور وادیٔ حجون۔ ", ms: "Kami membawa anda dalam perjalanan rohani dan sejarah antara tapak kenabian paling terkenal di Makkah: Perigi Tuwa, Masjid al-Ijabah, Masjid Jin, Masjid al-Syajarah dan Lembah al-Hajun. ", ru: "Мы отправимся в духовное и историческое путешествие по главным пророческим местам Мекки: колодец Тува, мечеть аль-Иджаба, мечеть Джиннов, мечеть аш-Шаджара и долина аль-Худжун. " }),
			list: mzPick(__loc, { ar: [
						"بئر طوى ــ البئر التي كان يغتسل منها النبي ﷺ.",
						"مسجد الإجابة ــ موضع نزل فيه الرسول ﷺ.",
						"مسجد الجن ــ موضع لقاء النبي ﷺ بالجن ودعوتهم إلى الإسلام.",
						"مسجد الشجرة ــ موضع شجرة كانت لها مع رسول الله ﷺ قصة.",
						"ريع الحجون ــ موقع تاريخي وقعت فيه أحداث تاريخية هامة.",
						"وفي نهاية الرحلة يمكنكم زيارة حي حراء الثقافي والاستمتاع بجولة معرفية وإثرائية بين جنبات متاحفه.",
						"في هذه الرحلة نسير بكم بين آثار نبوية تبعد أمتاراً قليلة عن المسجد الحرام، لكل وجهة منها قصة، تصنع الذكرى وتثري التجربة.",
				  ], en: [
						"Tuwa Well ــ The well from which the Prophet ﷺ used to bathe.",
						"Al-Ijabah Mosque ــ A location where the Messenger ﷺ stayed.",
						"Jinn Mosque ــ The site where the Prophet ﷺ met the jinn and invited them to Islam.",
						"Ash Shajarah Mosque ــ The site of a tree that had a story with the Messenger of Allah ﷺ.",
						"Al-Hajun ــ A historical area where important early Islamic events took place.",
						"At the end of the journey, you may visit the Hira Cultural District and enjoy an informative, enriching tour of its museums.",
						"On this journey, we guide you through Prophetic traces located just a short distance from Al-Masjid Al-Haram, each destination holding a story that enriches your experience.",
				  ], fr: [
						"Le puits de Tuwa — le puits où le Prophète ﷺ faisait ses ablutions complètes.",
						"La mosquée al-Ijaba — un lieu où le Messager ﷺ fit halte.",
						"La mosquée des Djinns — le lieu où le Prophète ﷺ rencontra les djinns et les appela à l'islam.",
						"La mosquée al-Shajara — le lieu d'un arbre lié à un récit du Messager d'Allah ﷺ.",
						"Al-Hajun — un site historique où se sont déroulés d'importants événements des débuts de l'islam.",
						"À la fin du parcours, vous pouvez visiter le quartier culturel de Hira et profiter d'une visite instructive de ses musées.",
						"Au cours de ce voyage, nous vous guidons à travers des traces prophétiques situées à quelques pas de la Grande Mosquée ; chaque étape porte un récit qui enrichit votre expérience.",
				  ], tr: [
						"Tuvâ Kuyusu — Peygamber ﷺ'in suyuyla yıkandığı kuyu.",
						"İcâbe Mescidi — Resulullah ﷺ'in konakladığı yer.",
						"Cin Mescidi — Peygamber ﷺ'in cinlerle karşılaşıp onları İslam'a davet ettiği yer.",
						"Şecere Mescidi — Resulullah ﷺ ile ilgili bir kıssası olan ağacın bulunduğu yer.",
						"Hacûn — İslam'ın ilk dönemlerinde önemli olayların yaşandığı tarihî bölge.",
						"Yolculuğun sonunda Hira Kültür Bölgesi'ni ziyaret edip müzelerinde bilgilendirici bir tur yapabilirsiniz.",
						"Bu yolculukta sizi Mescid-i Haram'a kısa bir mesafedeki nebevî izlerde gezdiriyoruz; her durak deneyiminizi zenginleştiren bir hikâye taşır.",
				  ], ur: [
						"بئرِ طویٰ — وہ کنواں جس کے پانی سے نبی کریم ﷺ غسل فرماتے تھے۔",
						"مسجدِ اجابہ — وہ جگہ جہاں رسول اللہ ﷺ نے قیام فرمایا۔",
						"مسجدِ جن — وہ جگہ جہاں نبی کریم ﷺ نے جنات سے ملاقات کی اور انہیں اسلام کی دعوت دی۔",
						"مسجدِ شجرہ — اس درخت کی جگہ جس کا رسول اللہ ﷺ کے ساتھ ایک واقعہ ہے۔",
						"حجون — ایک تاریخی علاقہ جہاں اسلام کے ابتدائی دور کے اہم واقعات پیش آئے۔",
						"سفر کے اختتام پر آپ حرا ثقافتی ڈسٹرکٹ کی زیارت کر کے اس کے عجائب گھروں کا معلوماتی دورہ کر سکتے ہیں۔",
						"اس سفر میں ہم آپ کو مسجد الحرام سے کچھ ہی فاصلے پر واقع نبوی آثار کی سیر کراتے ہیں، اور ہر مقام کے پیچھے ایک کہانی ہے جو آپ کے تجربے کو بھرپور بناتی ہے۔",
				  ], ms: [
						"Perigi Tuwa — perigi yang airnya digunakan Nabi ﷺ untuk mandi.",
						"Masjid al-Ijabah — lokasi tempat Rasulullah ﷺ singgah.",
						"Masjid Jin — tempat Nabi ﷺ bertemu jin dan menyeru mereka kepada Islam.",
						"Masjid al-Syajarah — tapak sebatang pokok yang mempunyai kisah bersama Rasulullah ﷺ.",
						"Al-Hajun — kawasan bersejarah tempat berlakunya peristiwa penting pada awal Islam.",
						"Di akhir perjalanan, anda boleh melawat Daerah Budaya Hira dan menikmati lawatan bermaklumat ke muzium-muziumnya.",
						"Dalam perjalanan ini, kami membawa anda melihat kesan-kesan kenabian yang terletak tidak jauh dari Masjidil Haram, setiap destinasi menyimpan kisah yang memperkaya pengalaman anda.",
				  ], ru: [
						"Колодец Тува — колодец, водой которого совершал омовение Пророк ﷺ.",
						"Мечеть аль-Иджаба — место, где останавливался Посланник ﷺ.",
						"Мечеть Джиннов — место, где Пророк ﷺ встретил джиннов и призвал их к исламу.",
						"Мечеть аш-Шаджара — место дерева, с которым связана история Посланника Аллаха ﷺ.",
						"Аль-Худжун — исторический район, где произошли важные события раннего ислама.",
						"В конце маршрута можно посетить культурный квартал Хира и его познавательные музеи.",
						"В этом путешествии мы проведём вас по пророческим местам в нескольких шагах от Заповедной мечети; у каждой остановки — своя история.",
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
