import { pick as mzPick } from "@/i18n/locales";
export function formatPrivateTourMoney(value, lang) {
	const amount = Number(value || 0);
	if (lang === "ar") {
		const formatted = new Intl.NumberFormat("ar-SA", { maximumFractionDigits: 2 }).format(amount);
		return `${formatted} ريال`;
	}
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD",
		minimumFractionDigits: 0,
		maximumFractionDigits: 0,
	}).format(amount / 3.75);
}

export function getPrivateTourFaqItems({ lang, minGuests, maxGuests, price }) {
	const isArabic = lang === "ar";
	const money = (value) => formatPrivateTourMoney(value, lang);

	return [
		[
			mzPick(lang, { ar: "هل الجولة خاصة بمجموعتي؟", en: "Is the tour private?", fr: "La visite est-elle privée ?", tr: "Tur özel mi?", ur: "کیا دورہ نجی ہے؟", ms: "Adakah lawatan ini persendirian?", ru: "Это частный тур?" }),
			mzPick(lang, { ar: `نعم، المركبة مخصصة لمجموعتك. عدد المشاركين من ${minGuests} إلى ${maxGuests} أشخاص.`, en: `Yes. The vehicle is reserved for your group of ${minGuests}–${maxGuests} guests.`, fr: `Oui. Le véhicule est réservé à votre groupe de ${minGuests} à ${maxGuests} personnes.`, tr: `Evet. Araç ${minGuests}–${maxGuests} kişilik grubunuza ayrılmıştır.`, ur: `جی ہاں۔ گاڑی آپ کے ${minGuests} سے ${maxGuests} مہمانوں کے گروپ کے لیے مخصوص ہے۔`, ms: `Ya. Kenderaan ditempah khas untuk kumpulan anda seramai ${minGuests}–${maxGuests} tetamu.`, ru: `Да. Автомобиль закреплён за вашей группой из ${minGuests}–${maxGuests} гостей.` }),
		],
		[
			mzPick(lang, { ar: "ماذا يشمل السعر؟", en: "What does the price include?", fr: "Que comprend le prix ?", tr: "Fiyata neler dahil?", ur: "قیمت میں کیا شامل ہے؟", ms: "Apakah yang termasuk dalam harga?", ru: "Что входит в цену?" }),
			mzPick(lang, { ar: `يشمل سعر ${money(price)} للفرد الضريبة وتذكرة معرض الوحي لكل مشارك.`, en: `${money(price)} per guest, including VAT and a Revelation Exhibition ticket for each guest. Payment is processed in SAR.`, fr: `${money(price)} par personne, TVA comprise, avec un billet pour l'exposition de la Révélation pour chaque participant. Le paiement est effectué en SAR.`, tr: `Misafir başına ${money(price)}; KDV ve her misafir için Vahiy Sergisi bileti dahildir. Ödeme SAR olarak işlenir.`, ur: `فی مہمان ${money(price)}، جس میں VAT اور ہر مہمان کے لیے نمائشِ وحی کا ٹکٹ شامل ہے۔ ادائیگی سعودی ریال میں ہوتی ہے۔`, ms: `${money(price)} seorang, termasuk VAT dan tiket Pameran Wahyu untuk setiap tetamu. Pembayaran diproses dalam SAR.`, ru: `${money(price)} с человека, включая НДС и билет на выставку Откровения для каждого гостя. Оплата в SAR.` }),
		],
		[
			mzPick(lang, { ar: "كيف أدفع؟ وهل توجد رسوم إضافية؟", en: "How can I pay? Are there extra fees?", fr: "Comment payer ? Y a-t-il des frais supplémentaires ?", tr: "Nasıl ödeyebilirim? Ek ücret var mı?", ur: "میں کیسے ادائیگی کروں؟ کیا کوئی اضافی فیس ہے؟", ms: "Bagaimana saya boleh membayar? Adakah caj tambahan?", ru: "Как оплатить? Есть ли доплаты?" }),
			mzPick(lang, { ar: "الدفع الإلكتروني دون رسوم إضافية. الدفع النقدي يضيف ٥ ريالات مرة واحدة على الحجز.", en: "Online payment has no extra fee. Cash adds SAR 5 once per booking.", fr: "Le paiement en ligne est sans frais supplémentaires. Le paiement en espèces ajoute 5 SAR une seule fois par réservation.", tr: "Çevrimiçi ödemede ek ücret yoktur. Nakit ödemede rezervasyon başına bir kez 5 SAR eklenir.", ur: "آن لائن ادائیگی پر کوئی اضافی فیس نہیں۔ نقد ادائیگی پر فی بُکنگ ایک بار 5 ریال اضافی ہیں۔", ms: "Pembayaran dalam talian tiada caj tambahan. Bayaran tunai menambah SAR 5 sekali bagi setiap tempahan.", ru: "Онлайн-оплата без доплат. При оплате наличными — разовый сбор 5 SAR за бронирование." }),
		],
		[
			mzPick(lang, { ar: "كيف أستخدم الإرشاد الصوتي؟", en: "How do I access the audio guidance?", fr: "Comment accéder au guidage audio ?", tr: "Sesli rehberliğe nasıl erişirim?", ur: "میں آڈیو رہنمائی تک کیسے رسائی حاصل کروں؟", ms: "Bagaimana saya mengakses panduan audio?", ru: "Как получить аудиогид?" }),
			mzPick(lang, { ar: "استخدم تطبيق مزار للإرشاد الصوتي والنصي بثماني لغات.", en: "Use the Mzar app for smart audio and text guidance in eight languages.", fr: "Utilisez l'application Mzar pour un guidage intelligent audio et texte en huit langues.", tr: "Sekiz dilde akıllı sesli ve yazılı rehberlik için Mzar uygulamasını kullanın.", ur: "آٹھ زبانوں میں اسمارٹ آڈیو اور تحریری رہنمائی کے لیے مزار ایپ استعمال کریں۔", ms: "Gunakan aplikasi Mzar untuk panduan audio dan teks pintar dalam lapan bahasa.", ru: "Используйте приложение Mzar — умный аудио- и текстовый гид на восьми языках." }),
		],
		[
			mzPick(lang, { ar: "من أين تبدأ الجولة؟", en: "Where does the tour start?", fr: "Où commence la visite ?", tr: "Tur nereden başlıyor?", ur: "دورہ کہاں سے شروع ہوتا ہے؟", ms: "Di manakah lawatan bermula?", ru: "Где начинается экскурсия?" }),
			mzPick(lang, { ar: "الاستقبال والعودة من مقر إقامتكم المتفق عليه في مكة. مدة الجولة أربع ساعات.", en: "Pickup and return are at your agreed accommodation in Makkah. The tour lasts four hours.", fr: "La prise en charge et le retour se font à l'hébergement convenu à La Mecque. La visite dure quatre heures.", tr: "Alınış ve dönüş, Mekke'de kararlaştırılan konaklama yerinizdendir. Tur dört saat sürer.", ur: "پک اپ اور واپسی مکہ میں طے شدہ رہائش گاہ سے ہوتی ہے۔ دورہ چار گھنٹے کا ہے۔", ms: "Pengambilan dan penghantaran di penginapan yang dipersetujui di Makkah. Lawatan mengambil masa empat jam.", ru: "Трансфер от и до согласованного места проживания в Мекке. Экскурсия длится четыре часа." }),
		],
	];
}
