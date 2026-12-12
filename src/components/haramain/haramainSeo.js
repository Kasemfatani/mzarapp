import { pick } from "@/i18n/locales";
import { copyFor } from "./haramainCopy";
import { formatSar, formatTime } from "./haramainApi";

/**
 * SEO / AEO / GEO for the Haramain tours, built from the live offer (backend = source of truth):
 * page title and description, schema.org offers, and FAQ answers with the real prices and rules.
 */

function weekdayName(offer, lang) {
	return copyFor(lang).weekdays[(Number(offer?.shared?.weekday) || 3) - 1];
}

export function haramainTitle(offer, lang, baseName) {
	const from = offer ? formatSar(Math.min(offer.shared?.price || Infinity, offer.private?.enabled ? offer.private.price : Infinity), lang) : "";
	const priceText = offer?.shared?.price ? formatSar(offer.shared.price, lang) : from;
	const brand = lang === "ar" || lang === "ur" ? "مزار" : "Mzar";
	if (!offer || !priceText) return `${baseName} | ${brand}`;
	const word = pick(lang, { ar: "من", en: "from", fr: "dès", tr: "", ur: "سے", ms: "dari", ru: "от" });
	const priced = lang === "tr" ? `${priceText}'den başlayan` : lang === "ur" ? `${priceText} ${word}` : `${word} ${priceText}`;

	const full = `${baseName} | ${priced} | ${brand}`;
	// Search engines cut titles past ~70 characters: keep the name and brand, drop the price.
	return full.length > 70 ? `${baseName} | ${brand}` : full;
}

export function haramainDescription(offer, lang, intro) {
	if (!offer) return intro;
	const sh = offer.shared;
	const pr = offer.private;
	const day = weekdayName(offer, lang);
	const time = formatTime(sh?.time, lang);
	if (!offer.booking_enabled) {
		return `${intro} ${pick(lang, {
			ar: "لا توجد مواعيد متاحة للحجز حاليًا.",
			en: "No dates are open for booking at the moment.",
			fr: "Aucune date n'est ouverte à la réservation pour le moment.",
			tr: "Şu anda rezervasyona açık tarih yok.",
			ur: "فی الحال بکنگ کے لیے کوئی تاریخ دستیاب نہیں۔",
			ms: "Tiada tarikh dibuka untuk tempahan buat masa ini.",
			ru: "Сейчас нет дат, открытых для бронирования.",
		})}`.trim();
	}
	const parts = {
		ar: `${intro} جولة أسبوعية مشتركة كل ${day} الساعة ${time} بتوقيت مكة المكرمة بـ${formatSar(sh.price, "ar")} للشخص${pr?.enabled ? `، أو جولة خاصة لمجموعتك حتى ${pr.max_people} شخصًا بـ${formatSar(pr.price, "ar")} للمجموعة` : ""}. الأسعار شاملة الضريبة.`,
		en: `${intro} Weekly shared tour every ${day} at ${time} Makkah time for ${formatSar(sh.price, "en")} per person${pr?.enabled ? `, or a private tour for up to ${pr.max_people} people at ${formatSar(pr.price, "en")} per group` : ""}. VAT included.`,
		fr: `${intro} Visite partagée chaque ${day} à ${time} pour ${formatSar(sh.price, "fr")} par personne${pr?.enabled ? `, ou visite privée jusqu'à ${pr.max_people} personnes pour ${formatSar(pr.price, "fr")} le groupe` : ""}. TVA incluse.`,
		tr: `${intro} Her ${day} saat ${time}'de kişi başı ${formatSar(sh.price, "tr")} haftalık ortak tur${pr?.enabled ? ` veya en fazla ${pr.max_people} kişilik grup için ${formatSar(pr.price, "tr")} özel tur` : ""}. KDV dahil.`,
		ur: `${intro} ہر ${day} ${time} بجے ہفتہ وار مشترکہ دورہ، ${formatSar(sh.price, "ur")} فی فرد${pr?.enabled ? `، یا ${pr.max_people} افراد تک کے گروپ کے لیے ${formatSar(pr.price, "ur")} میں نجی دورہ` : ""}۔ قیمتوں میں VAT شامل ہے۔`,
		ms: `${intro} Lawatan berkongsi setiap ${day} jam ${time} pada ${formatSar(sh.price, "ms")} seorang${pr?.enabled ? `, atau lawatan persendirian sehingga ${pr.max_people} orang pada ${formatSar(pr.price, "ms")} sekumpulan` : ""}. Termasuk VAT.`,
		ru: `${intro} Групповая экскурсия каждую ${day === "среда" ? "среду" : day} в ${time} за ${formatSar(sh.price, "ru")} с человека${pr?.enabled ? ` или частная экскурсия для группы до ${pr.max_people} человек за ${formatSar(pr.price, "ru")}` : ""}. НДС включён.`,
	};
	return (parts[lang] || parts.en).trim();
}

/** schema.org Offer list: the shared tour per person and the private tour per group. */
export function haramainOffers(offer, lang, url) {
	if (!offer) return undefined;
	const availability = offer.booking_enabled ? "https://schema.org/InStock" : "https://schema.org/OutOfStock";
	const seller = { "@id": "https://www.mzarapp.com#organization" };
	const out = [];
	const unit = (u) => (u === "group"
		? pick(lang, { ar: "مجموعة", en: "group", fr: "groupe", tr: "grup", ur: "گروپ", ms: "kumpulan", ru: "группа" })
		: pick(lang, { ar: "شخص", en: "person", fr: "personne", tr: "kişi", ur: "فرد", ms: "orang", ru: "чел." }));
	const c = copyFor(lang);
	const add = (key, name, description) => {
		const o = offer[key];
		if (!o || (!o.enabled && offer.booking_enabled)) return;
		if (key === "shared" && !o.enabled && offer.group?.enabled) return;
		out.push({
			"@type": "Offer",
			...(offer.booking_enabled ? { name } : {}),
			url: `${url}#booking`,
			price: Number(o.price),
			priceCurrency: "SAR",
			availability,
			...(offer.booking_enabled ? { description } : {}),
			seller,
			priceSpecification: [
				{ "@type": "UnitPriceSpecification", price: Number(o.price), priceCurrency: "SAR", unitText: unit(o.price_unit), valueAddedTaxIncluded: true },
				...(o.price_original > o.price
					? [{ "@type": "UnitPriceSpecification", priceType: "https://schema.org/StrikethroughPrice", price: Number(o.price_original), priceCurrency: "SAR", unitText: unit(o.price_unit), valueAddedTaxIncluded: true }]
					: []),
			],
			...(key === "private" ? { eligibleQuantity: { "@type": "QuantitativeValue", minValue: 1, maxValue: Number(o.max_people) || undefined } } : {}),
			...(key === "group" ? { eligibleQuantity: { "@type": "QuantitativeValue", minValue: Number(o.min_per_booking) || 1, maxValue: Number(o.max_per_booking) || undefined } } : {}),
		});
	};
	add("shared", c.sharedTitle, `${c.sharedWhen(weekdayName(offer, lang), formatTime(offer.shared?.time, lang))}. ${c.sharedPoints(offer.shared?.min_people, offer.shared?.max_people, offer.shared?.confirm_hours_before).join(". ")}.`);
	if (offer.group?.enabled) {
		add("group", c.groupTitle, c.groupPoints(offer.group?.lead_hours || 48).join(". ") + ".");
	}
	if (offer.private?.enabled) {
		add("private", c.privateTitle, `${c.perGroup(offer.private.max_people)}. ${c.privatePoints(offer.private.lead_hours).join(". ")}.`);
	}
	return out.length ? out : undefined;
}

/** FAQ answers about booking, price and rules (other answers stay in the page content). */
export function haramainFaq(offer, lang) {
	if (!offer) return [];
	// Per-person tours (e.g. with the museum) keep their own page FAQ; booking rules sit in the terms.
	if (offer.group?.enabled && !offer.shared?.enabled) return [];
	const sh = offer.shared;
	const pr = offer.private;
	const day = weekdayName(offer, lang);
	const time = formatTime(sh.time, lang);
	const S = (v) => formatSar(v, lang);
	if (!offer.booking_enabled) {
		return [[
			pick(lang, { ar: "هل يمكن حجز الجولة الآن؟", en: "Can I book this tour now?", fr: "Puis-je réserver cette visite maintenant ?", tr: "Bu turu şimdi rezerve edebilir miyim?", ur: "کیا میں یہ دورہ ابھی بک کر سکتا ہوں؟", ms: "Bolehkah saya menempah lawatan ini sekarang?", ru: "Можно ли забронировать экскурсию сейчас?" }),
			pick(lang, { ar: "لا توجد مواعيد متاحة حاليًا. يظهر الحجز في هذه الصفحة فور فتح مواعيد جديدة.", en: "No dates are available at the moment. Booking will appear on this page as soon as new dates open.", fr: "Aucune date n'est disponible pour le moment. La réservation apparaîtra sur cette page dès l'ouverture de nouvelles dates.", tr: "Şu anda uygun tarih yok. Yeni tarihler açıldığında rezervasyon bu sayfada görünecek.", ur: "فی الحال کوئی وقت دستیاب نہیں۔ نئی تاریخیں کھلتے ہی بکنگ اسی صفحے پر ظاہر ہو گی۔", ms: "Tiada tarikh tersedia buat masa ini. Tempahan akan muncul di halaman ini sebaik tarikh baharu dibuka.", ru: "Сейчас нет доступных дат. Бронирование появится на этой странице, как только откроются новые даты." }),
		]];
	}
	const q = {
		ar: [
			["ما الفرق بين الجولة المشتركة والجولة الخاصة؟", `الجولة الأسبوعية المشتركة كل ${day} الساعة ${time} بتوقيت مكة المكرمة، بسعر ${S(sh.price)} للشخص بدل ${S(sh.price_original)}. ${pr?.enabled ? `الجولة الخاصة لمجموعتك وحدها ${pr.times?.length === 1 ? `في أي يوم الساعة ${formatTime(pr.times[0], "ar")} بتوقيت مكة المكرمة` : "في أي يوم ووقت متاح"}، تُحجز قبل الموعد بـ${pr.lead_hours || 48} ساعة على الأقل، بسعر ${S(pr.price)} للمجموعة كاملة حتى ${pr.max_people} شخصًا بدل ${S(pr.price_original)}.` : ""} جميع الأسعار شاملة ضريبة القيمة المضافة.`],
			["متى تُؤكَّد الجولة المشتركة؟", `تُؤكَّد الجولة نهائيًا قبل موعدها بـ${sh.confirm_hours_before} ساعة، ويصلك التأكيد على واتساب. إن لم تُشغَّل تختار بين استرداد كامل المبلغ أو الانتقال إلى موعد آخر بنفس السعر.`],
			...(pr?.enabled ? [["كيف أحجز جولة خاصة؟", `اختر «جولة خاصة» ثم اليوم والوقت المناسبين من المواعيد المتاحة. يجب الحجز قبل الموعد بـ${pr.lead_hours} ساعة على الأقل، ولا يشترط عدد معيّن لتشغيلها.`]] : []),
		],
		en: [
			["What is the difference between the shared and private tour?", `The weekly shared tour runs every ${day} at ${time} Makkah time for ${S(sh.price)} per person instead of ${S(sh.price_original)}. ${pr?.enabled ? `The private tour is just for your group on any available day and time, for ${S(pr.price)} for the whole group of up to ${pr.max_people} people instead of ${S(pr.price_original)}.` : ""} All prices include VAT.`],
			["When is the shared tour confirmed?", `The tour is finally confirmed ${sh.confirm_hours_before} hours before it starts, and you receive the confirmation on WhatsApp. If it does not run, you choose a full refund or another date at the same price.`],
			...(pr?.enabled ? [["How do I book a private tour?", `Choose "Private tour", then an available day and time. Book at least ${pr.lead_hours} hours in advance; there is no minimum group size.`]] : []),
		],
		fr: [
			["Quelle différence entre la visite partagée et la visite privée ?", `La visite hebdomadaire partagée a lieu chaque ${day} à ${time} (heure de La Mecque) pour ${S(sh.price)} par personne au lieu de ${S(sh.price_original)}. ${pr?.enabled ? `La visite privée est réservée à votre groupe, le jour et l'heure de votre choix parmi les disponibilités, pour ${S(pr.price)} pour tout le groupe jusqu'à ${pr.max_people} personnes au lieu de ${S(pr.price_original)}.` : ""} Tous les prix incluent la TVA.`],
			["Quand la visite partagée est-elle confirmée ?", `La visite est confirmée définitivement ${sh.confirm_hours_before} heures avant le départ, et vous recevez la confirmation sur WhatsApp. Si elle n'a pas lieu, vous choisissez un remboursement intégral ou une autre date au même prix.`],
			...(pr?.enabled ? [["Comment réserver une visite privée ?", `Choisissez « Visite privée », puis un jour et une heure disponibles. Réservez au moins ${pr.lead_hours} heures à l'avance ; aucun minimum de participants.`]] : []),
		],
		tr: [
			["Ortak tur ile özel tur arasındaki fark nedir?", `Haftalık ortak tur her ${day} saat ${time}'de (Mekke saati) kişi başı ${S(sh.price_original)} yerine ${S(sh.price)}. ${pr?.enabled ? `Özel tur yalnızca grubunuz için, uygun herhangi bir gün ve saatte; en fazla ${pr.max_people} kişilik grup için ${S(pr.price_original)} yerine ${S(pr.price)}.` : ""} Tüm fiyatlara KDV dahildir.`],
			["Ortak tur ne zaman onaylanır?", `Tur, başlamadan ${sh.confirm_hours_before} saat önce kesin olarak onaylanır ve onay WhatsApp'tan gelir. Yapılmazsa tam iade veya aynı fiyatla başka bir tarih seçersiniz.`],
			...(pr?.enabled ? [["Özel tur nasıl rezerve edilir?", `"Özel tur"u, ardından uygun gün ve saati seçin. En az ${pr.lead_hours} saat önceden rezervasyon gerekir; asgari kişi sayısı yoktur.`]] : []),
		],
		ur: [
			["مشترکہ اور نجی دورے میں کیا فرق ہے؟", `ہفتہ وار مشترکہ دورہ ہر ${day} ${time} بجے (مکہ کا وقت) ہوتا ہے، قیمت ${S(sh.price_original)} کی بجائے ${S(sh.price)} فی فرد۔ ${pr?.enabled ? `نجی دورہ صرف آپ کے گروپ کے لیے، کسی بھی دستیاب دن اور وقت پر؛ ${pr.max_people} افراد تک کے پورے گروپ کے لیے ${S(pr.price_original)} کی بجائے ${S(pr.price)}۔` : ""} تمام قیمتوں میں VAT شامل ہے۔`],
			["مشترکہ دورے کی تصدیق کب ہوتی ہے؟", `دورے کی حتمی تصدیق آغاز سے ${sh.confirm_hours_before} گھنٹے پہلے ہوتی ہے اور واٹس ایپ پر بھیجی جاتی ہے۔ اگر دورہ نہ ہو تو آپ پوری رقم کی واپسی یا اسی قیمت پر دوسری تاریخ منتخب کرتے ہیں۔`],
			...(pr?.enabled ? [["نجی دورہ کیسے بک کروں؟", `«نجی دورہ» منتخب کریں، پھر دستیاب دن اور وقت۔ کم از کم ${pr.lead_hours} گھنٹے پہلے بکنگ ضروری ہے؛ افراد کی کوئی کم از کم تعداد نہیں۔`]] : []),
		],
		ms: [
			["Apakah beza lawatan berkongsi dan persendirian?", `Lawatan berkongsi mingguan setiap ${day} jam ${time} (waktu Makkah) pada ${S(sh.price)} seorang berbanding ${S(sh.price_original)}. ${pr?.enabled ? `Lawatan persendirian hanya untuk kumpulan anda pada mana-mana hari dan masa yang tersedia, ${S(pr.price)} untuk seluruh kumpulan sehingga ${pr.max_people} orang berbanding ${S(pr.price_original)}.` : ""} Semua harga termasuk VAT.`],
			["Bilakah lawatan berkongsi disahkan?", `Lawatan disahkan secara muktamad ${sh.confirm_hours_before} jam sebelum bermula dan pengesahan dihantar melalui WhatsApp. Jika tidak berjalan, anda pilih bayaran balik penuh atau tarikh lain pada harga yang sama.`],
			...(pr?.enabled ? [["Bagaimana menempah lawatan persendirian?", `Pilih "Lawatan persendirian", kemudian hari dan masa yang tersedia. Tempah sekurang-kurangnya ${pr.lead_hours} jam lebih awal; tiada bilangan minimum.`]] : []),
		],
		ru: [
			["Чем групповая экскурсия отличается от частной?", `Еженедельная групповая экскурсия проходит каждую ${day === "среда" ? "среду" : day} в ${time} по времени Мекки и стоит ${S(sh.price)} с человека вместо ${S(sh.price_original)}. ${pr?.enabled ? `Частная экскурсия — только для вашей группы в любой доступный день и время, ${S(pr.price)} за всю группу до ${pr.max_people} человек вместо ${S(pr.price_original)}.` : ""} Все цены включают НДС.`],
			["Когда подтверждается групповая экскурсия?", `Экскурсия окончательно подтверждается за ${sh.confirm_hours_before} ч до начала, подтверждение приходит в WhatsApp. Если она не состоится, вы выбираете полный возврат или другую дату по той же цене.`],
			...(pr?.enabled ? [["Как забронировать частную экскурсию?", `Выберите «Частная экскурсия», затем доступный день и время. Бронируйте минимум за ${pr.lead_hours} ч; минимального числа участников нет.`]] : []),
		],
	};
	return (q[lang] || q.en).map(([a, b]) => [a, b.replace(/\s{2,}/g, " ").trim()]);
}
