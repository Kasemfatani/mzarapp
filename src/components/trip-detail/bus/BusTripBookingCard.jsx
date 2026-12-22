"use client";

import { pick as mzPick, dirOf as mzDir } from "@/i18n/locales";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Headphones } from "lucide-react";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import { Form } from "@/components/ui/form";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { API_BASE_URL_NEW } from "@/lib/apiConfig";
import { BusTripPriceSummary } from "./BusTripPriceSummary";
import BusTripPaymentMethodField from "./BusTripPaymentMethodField";
import BusTripSelectionRecap from "./BusTripSelectionRecap";
import { formatBusMoney } from "./busTripPricing";
import styles from "./BusTripBookingCard.module.css";

function formatInputDate(value) {
	if (!value) return "";
	if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value)) {
		return value.slice(0, 10);
	}
	const date = value instanceof Date ? value : new Date(value);
	if (Number.isNaN(date.getTime())) return "";
	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const day = String(date.getDate()).padStart(2, "0");
	return `${year}-${month}-${day}`;
}

function getDepartureTimeMeta(time, lang) {
	const isAr = lang === "ar";
	const raw = [time?.name, time?.name_en, time?.name_ar, time?.time, time?.time_string]
		.filter(Boolean)
		.join(" ");
	const normalized = raw.replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
	const clock = normalized.match(/(\d{1,2}):(\d{2})(?::\d{2})?/);
	const hour = clock ? Number(clock[1]) : null;
	const isEvening = /evening|afternoon|\bpm\b|مساء|عصر/.test(normalized.toLowerCase()) || (hour !== null && hour >= 12);
	const period = isEvening ? (mzPick(lang, { ar: "مساءً", en: "PM", fr: "après-midi", tr: "ÖS", ur: "شام", ms: "PTG", ru: "PM" })) : (mzPick(lang, { ar: "صباحًا", en: "AM", fr: "matin", tr: "ÖÖ", ur: "صبح", ms: "PG", ru: "AM" }));
	let detail = "";

	if (clock) {
		const hour12 = (hour % 12) || 12;
		const hourText = isAr ? new Intl.NumberFormat("ar-SA", { useGrouping: false }).format(hour12) : String(hour12);
		const minuteText = isAr
			? String(clock[2]).replace(/[0-9]/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)])
			: clock[2];
		detail = hourText + ":" + minuteText + " " + period;
	}

	return {
		departure: isEvening ? "evening" : "morning",
		title: isEvening ? (mzPick(lang, { ar: "الجولة المسائية", en: "Evening tour", fr: "Visite du soir", tr: "Akşam turu", ur: "شام کا دورہ", ms: "Lawatan petang", ru: "Вечерний тур" })) : (mzPick(lang, { ar: "الجولة الصباحية", en: "Morning tour", fr: "Visite du matin", tr: "Sabah turu", ur: "صبح کا دورہ", ms: "Lawatan pagi", ru: "Утренний тур" })),
		detail: detail || time?.time_label || time?.time_label_en || time?.time_label_ar || "",
	};
}

export default function BusTripBookingCard({
	busData,
	lang,
	form,
	countryCode = "SA",
	times = [],
	gatheringPoints = [],
	leftSeats,
	tax = 0,
	maxDate,
	maxPeopleCount = 45,
	adultGroup,
	adultQuantity = 1,
	selectedDeparture = "evening",
	onDepartureChange,
	promoCode = "",
	promoDiscountPercent = 0,
	paymentMethod = "online",
	onPromoApplied,
	onPromoCleared,
	onPaymentMethodChange,
	onSubmitBooking,
	duplicateBooking = null,
	onCancelDuplicate,
	onContinueDuplicate,
	loading = false,
}) {
	const isAr = lang === "ar";
	const values = form.watch();
	const date = values.date;
	const selectedMeetingId = values.meetingPoint?.id ?? "";
	const selectedTimeId = values.time?.id ?? "";
	const errors = form.formState.errors;
	const today = new Date();
	today.setHours(0, 0, 0, 0);
	const maxDateValue = useMemo(() => formatInputDate(maxDate), [maxDate]);
	const configuredMaxPeople = Number(maxPeopleCount);
	const fallbackMaxPeople = Number.isFinite(configuredMaxPeople)
		? Math.max(0, configuredMaxPeople)
		: 45;
	const price = (value) => formatBusMoney(value, lang);
	const adultUnitPrice = Number(adultGroup?.price || 0);
	const adultUnitWithTax = adultUnitPrice * (1 + Number(tax || 0));
	const dateValue = formatInputDate(date);
	const [promo, setPromo] = useState(promoCode);
	const [promoLoading, setPromoLoading] = useState(false);
	const [promoMessage, setPromoMessage] = useState("");
	const [promoValid, setPromoValid] = useState(false);

	useEffect(() => {
		if (promoCode) setPromo(promoCode);
	}, [promoCode]);

	const invalidatePromo = useCallback(() => {
		setPromoValid(false);
		setPromoMessage("");
		onPromoCleared?.();
	}, [onPromoCleared]);

	useEffect(() => {
		try {
			const queryPromo = new URLSearchParams(window.location.search)
				.get("promo_code")
				?.trim();
			if (queryPromo) {
				const expiry = Date.now() + 24 * 60 * 60 * 1000;
				localStorage.setItem("partnerPromoCode", queryPromo);
				localStorage.setItem("partnerPromoCodeExpiry", String(expiry));
				setPromo(queryPromo);
				return;
			}

			const partnerPromo = localStorage.getItem("partnerPromoCode");
			const expiry = Number.parseInt(
				localStorage.getItem("partnerPromoCodeExpiry") || "0",
				10,
			);
			if (partnerPromo && expiry && Date.now() <= expiry) {
				setPromo(partnerPromo);
			} else if (partnerPromo) {
				localStorage.removeItem("partnerPromoCode");
				localStorage.removeItem("partnerPromoCodeExpiry");
			}
		} catch {
			// Ignore unavailable local storage.
		}
	}, []);

	useEffect(() => {
		if (!times.length) return;
		const preferredTime = times.find((time) => {
			const label = [time.name, time.name_en, time.name_ar, time.time, time.time_string]
				.filter(Boolean)
				.join(" ")
				.toLowerCase();
			if (selectedDeparture === "morning") {
				return /morning|\bam\b|صباح|07:|7:00|٧:٠٠|٧ صباح/.test(label);
			}
			return /evening|afternoon|\bpm\b|مساء|عصر|15:|3:00|٣:٠٠|3 عصر/.test(label);
		});
		const selectedTime = preferredTime || (times.length === 1 ? times[0] : undefined);
		if (selectedTime) {
			const currentTimeId = form.getValues("time")?.id;
			if (currentTimeId && String(currentTimeId) !== String(selectedTime.id)) {
				invalidatePromo();
			}
			const timeMeta = getDepartureTimeMeta(selectedTime, lang);
			if (timeMeta.departure !== selectedDeparture) onDepartureChange?.(timeMeta.departure);
			form.setValue("time", { id: selectedTime.id, name: selectedTime.name }, {
				shouldDirty: true,
				shouldValidate: true,
			});
		} else if (form.getValues("time")) {
			form.setValue("time", undefined, { shouldValidate: false });
		}
	}, [form, invalidatePromo, lang, onDepartureChange, selectedDeparture, times]);

	const applyPromo = async () => {
		if (!promo.trim()) {
			setPromoMessage(mzPick(lang, { ar: "أدخل كود الخصم أولًا", en: "Enter a promo code first.", fr: "Saisissez d'abord un code promo.", tr: "Önce bir promosyon kodu girin.", ur: "پہلے پرومو کوڈ درج کریں۔", ms: "Masukkan kod promo dahulu.", ru: "Сначала введите промокод." }));
			setPromoValid(false);
			return;
		}
		setPromoLoading(true);
		setPromoMessage("");
		setPromoValid(false);
		try {
			const query = new URLSearchParams({ promo_code: promo.trim(), promo_type: "bus" });
			const response = await fetch(`${API_BASE_URL_NEW}/landing/coupons/check?${query}`, {
				method: "GET",
				headers: { lang },
			});
			const result = await response.json();
			if (!response.ok || !result?.status || !result?.data) {
				throw new Error(result?.message || (mzPick(lang, { ar: "رمز الخصم غير صالح", en: "Invalid promo code.", fr: "Code promo invalide.", tr: "Geçersiz promosyon kodu.", ur: "غلط پرومو کوڈ۔", ms: "Kod promo tidak sah.", ru: "Неверный промокод." })));
			}
			const discountPercent = Number(result.data.discount_value || 0);
			onPromoApplied?.({ code: promo.trim(), discountPercent });
			setPromoMessage(mzPick(lang, { ar: `تم تطبيق الخصم (${discountPercent}٪)`, en: `Discount applied (${discountPercent}%).`, fr: `Réduction appliquée (${discountPercent} %).`, tr: `İndirim uygulandı (%${discountPercent}).`, ur: `رعایت لاگو ہو گئی (${discountPercent}٪)۔`, ms: `Diskaun digunakan (${discountPercent}%).`, ru: `Скидка применена (${discountPercent} %).` }));
			setPromoValid(true);
		} catch (error) {
			setPromoMessage(error.message || (mzPick(lang, { ar: "فشل التحقق من الرمز", en: "Could not check the promo code.", fr: "Impossible de vérifier le code promo.", tr: "Promosyon kodu kontrol edilemedi.", ur: "پرومو کوڈ کی جانچ نہیں ہو سکی۔", ms: "Kod promo tidak dapat disemak.", ru: "Не удалось проверить промокод." })));
			setPromoValid(false);
			onPromoCleared?.();
		} finally {
			setPromoLoading(false);
		}
	};

	const setMeetingPoint = (event) => {
		invalidatePromo();
		const selected = gatheringPoints.find((point) => String(point.id) === event.target.value);
		form.setValue(
			"meetingPoint",
			selected ? { id: selected.id, name: selected.name } : undefined,
			{ shouldDirty: true, shouldValidate: true },
		);
		form.setValue("date", undefined, { shouldValidate: false });
		form.setValue("time", undefined, { shouldValidate: false });
	};

	const setDate = (event) => {
		invalidatePromo();
		const value = event.target.value;
		form.setValue("date", value ? new Date(`${value}T12:00:00`) : undefined, {
			shouldDirty: true,
			shouldValidate: true,
		});
	};

	const setAdultCount = (next) => {
		const seatLimit = leftSeats !== null && leftSeats !== undefined && Number.isFinite(Number(leftSeats))
			? Number(leftSeats)
			: fallbackMaxPeople;
		const safeCount = Math.max(1, Math.min(seatLimit, Number(next)));
		if (!adultGroup) return;
		invalidatePromo();
		form.setValue("group_age_counts", [{ id: adultGroup.id, quantity: safeCount }], {
			shouldDirty: true,
			shouldValidate: true,
		});
		form.setValue("people", safeCount, { shouldDirty: true, shouldValidate: true });
	};

	const meetingPoint = gatheringPoints.find((point) => String(point.id) === String(selectedMeetingId));
	const selectedTime = times.find((time) => String(time.id) === String(selectedTimeId));
	const selectedTimeMeta = selectedTime ? getDepartureTimeMeta(selectedTime, lang) : null;
	const departureName = selectedTimeMeta?.title || (selectedDeparture === "morning"
		? (mzPick(lang, { ar: "الجولة الصباحية", en: "Morning tour", fr: "Visite du matin", tr: "Sabah turu", ur: "صبح کا دورہ", ms: "Lawatan pagi", ru: "Утренний тур" }))
		: (mzPick(lang, { ar: "الجولة المسائية", en: "Evening tour", fr: "Visite du soir", tr: "Akşam turu", ur: "شام کا دورہ", ms: "Lawatan petang", ru: "Вечерний тур" })));
	const departureSummary = [departureName, selectedTimeMeta?.detail].filter(Boolean).join(" · ");
	const noTimes = Boolean(date && times.length === 0);
	const maxCount = leftSeats !== null && leftSeats !== undefined && Number.isFinite(Number(leftSeats))
		? Number(leftSeats)
		: fallbackMaxPeople;
	const payDisabled = loading || promoLoading || noTimes || maxCount < 1 || (typeof leftSeats === "number" && leftSeats < 1);

	return (
		<div className={styles.card} lang={lang} dir={mzDir(lang)}>
			<div className={styles.cardHeader}>
				<p className={styles.eyebrow}>{mzPick(lang, { ar: "حجز سريع · خطوة واحدة", en: "Quick booking · One step", fr: "Réservation rapide · Une seule étape", tr: "Hızlı rezervasyon · Tek adım", ur: "فوری بُکنگ · صرف ایک مرحلہ", ms: "Tempahan pantas · Satu langkah", ru: "Быстрое бронирование · один шаг" })}</p>
				<h2 id="bus-booking-title">{mzPick(lang, { ar: "احجز جولتك بسهولة", en: "Book your tour with ease", fr: "Réservez votre visite facilement", tr: "Turunuzu kolayca rezerve edin", ur: "آسانی سے اپنا دورہ بُک کریں", ms: "Tempah lawatan anda dengan mudah", ru: "Забронируйте экскурсию легко" })}</h2>
				<div className={styles.unitPrice}>
					<strong>{price(adultUnitWithTax)}</strong>
					<span>{mzPick(lang, { ar: "للبالغ • شامل الضريبة", en: "per adult • tax included", fr: "par adulte • taxes incluses", tr: "yetişkin başı • vergi dahil", ur: "فی بالغ • ٹیکس شامل", ms: "seorang dewasa • termasuk cukai", ru: "за взрослого • с налогом" })}</span>
				</div>
				<div className={styles.audioNote}>
					<span aria-hidden="true"><Headphones size={16} strokeWidth={2} /></span>
					{mzPick(lang, { ar: "يشمل إرشادًا سياحيًا صوتيًا بلغتك", en: "Includes audio tour guidance in your language", fr: "Guidage audio dans votre langue inclus", tr: "Kendi dilinizde sesli tur rehberliği dahil", ur: "آپ کی زبان میں آڈیو رہنمائی شامل ہے", ms: "Termasuk panduan audio dalam bahasa anda", ru: "Аудиогид на вашем языке включён" })}
				</div>
			</div>

			<Form {...form}>
				<div className={styles.fields}>
					<label className={styles.field}>
						<span>{mzPick(lang, { ar: "نقطة التجمع *", en: "Meeting point *", fr: "Point de rendez-vous *", tr: "Buluşma noktası *", ur: "ملاقات کی جگہ *", ms: "Tempat pertemuan *", ru: "Место встречи *" })}</span>
						<select value={selectedMeetingId} onChange={setMeetingPoint} disabled={loading} required>
							<option value="" disabled>{mzPick(lang, { ar: "اختر نقطة التجمع", en: "Choose a meeting point", fr: "Choisissez un point de rendez-vous", tr: "Bir buluşma noktası seçin", ur: "ملاقات کی جگہ منتخب کریں", ms: "Pilih tempat pertemuan", ru: "Выберите место встречи" })}</option>
							{gatheringPoints.map((point) => <option key={point.id} value={point.id}>{point.name}</option>)}
						</select>
						{meetingPoint?.lat && meetingPoint?.lng && (
							<a className={styles.mapLink} href={`https://www.google.com/maps/search/?api=1&query=${meetingPoint.lat},${meetingPoint.lng}`} target="_blank" rel="noreferrer">
								{mzPick(lang, { ar: "⌖ عرض نقطة التجمع على الخريطة", en: "⌖ View meeting point on map", fr: "⌖ Voir le point de rendez-vous sur la carte", tr: "⌖ Buluşma noktasını haritada gör", ur: "⌖ ملاقات کی جگہ نقشے پر دیکھیں", ms: "⌖ Lihat tempat pertemuan di peta", ru: "⌖ Место встречи на карте" })}
							</a>
						)}
						{errors.meetingPoint && <small className={styles.error}>{errors.meetingPoint.message}</small>}
					</label>

					<label className={styles.field}>
						<span>{mzPick(lang, { ar: "تاريخ الجولة *", en: "Tour date *", fr: "Date de la visite *", tr: "Tur tarihi *", ur: "دورے کی تاریخ *", ms: "Tarikh lawatan *", ru: "Дата экскурсии *" })}</span>
						<input
							id="bus-tour-date"
							type="date"
							min={formatInputDate(today)}
							max={maxDateValue || undefined}
							value={dateValue}
							disabled={loading}
							onChange={setDate}
							required
						/>
						{errors.date && <small className={styles.error}>{errors.date.message}</small>}
					</label>

					<fieldset className={styles.fieldset} disabled={loading}>
						<legend>{mzPick(lang, { ar: "الجولة *", en: "Departure *", fr: "Départ *", tr: "Hareket *", ur: "روانگی *", ms: "Waktu bertolak *", ru: "Отправление *" })}</legend>
						<div className={styles.timeOptions + (times.length === 1 ? " " + styles.singleTimeOption : "")}>
							{times.map((time) => {
								const active = String(selectedTimeId) === String(time.id);
								const timeMeta = getDepartureTimeMeta(time, lang);
								return (
									<label
										key={time.id}
										className={styles.timeOption + (active ? " " + styles.activeOption : "")}
										aria-label={[timeMeta.title, timeMeta.detail].filter(Boolean).join(" ")}
									>
										<input
											type="radio"
											name="bus-departure-time"
											value={time.id}
											checked={active}
											onChange={() => {
												if (String(selectedTimeId) !== String(time.id)) invalidatePromo();
												onDepartureChange?.(timeMeta.departure);
												form.setValue("time", { id: time.id, name: time.name }, { shouldDirty: true, shouldValidate: true });
											}}
										/>
										<span className={styles.timeOptionCopy}>
											<strong>{timeMeta.title}</strong>
											{timeMeta.detail && <small>{timeMeta.detail}</small>}
										</span>
									</label>
								);
							})}
							{times.length === 0 && (
								<p className={styles.hint}>
									{mzPick(lang, { ar: date ? "لا توجد مواعيد متاحة لهذا التاريخ." : "اختر نقطة التجمع والتاريخ لعرض الأوقات المتاحة.", en: date ? "No departures are available for this date." : "Choose a meeting point and date to see available times.", fr: date ? "Aucun départ disponible à cette date." : "Choisissez un point de rendez-vous et une date pour voir les horaires disponibles.", tr: date ? "Bu tarih için uygun hareket yok." : "Uygun saatleri görmek için bir buluşma noktası ve tarih seçin.", ur: date ? "اس تاریخ کے لیے کوئی روانگی دستیاب نہیں۔" : "دستیاب اوقات دیکھنے کے لیے ملاقات کی جگہ اور تاریخ منتخب کریں۔", ms: date ? "Tiada waktu bertolak tersedia untuk tarikh ini." : "Pilih tempat pertemuan dan tarikh untuk melihat masa yang tersedia.", ru: date ? "На эту дату нет отправлений." : "Выберите место встречи и дату, чтобы увидеть время." })}
								</p>
							)}
						</div>
						{errors.time && <small className={styles.error}>{errors.time.message}</small>}
					</fieldset>

					<div className={styles.counterField}>
						<div className={styles.counterHeading}>
							<strong>{mzPick(lang, { ar: "عدد البالغين *", en: "Number of adults *", fr: "Nombre d'adultes *", tr: "Yetişkin sayısı *", ur: "بالغوں کی تعداد *", ms: "Bilangan dewasa *", ru: "Количество взрослых *" })}</strong>
							{typeof leftSeats === "number" && (
								<div className={styles.availabilityDetails}>
									<span className={styles.availableSeats}>{mzPick(lang, { ar: `المقاعد المتاحة: ${leftSeats}`, en: `${leftSeats} seats available`, fr: `${leftSeats} places disponibles`, tr: `${leftSeats} koltuk mevcut`, ur: `${leftSeats} نشستیں دستیاب`, ms: `${leftSeats} tempat tersedia`, ru: `Свободно мест: ${leftSeats}` })}</span>
									{leftSeats <= 0 && <span className={styles.unavailableStatus} role="status">{mzPick(lang, { ar: "غير متاح", en: "Not available", fr: "Indisponible", tr: "Mevcut değil", ur: "دستیاب نہیں", ms: "Tidak tersedia", ru: "Нет мест" })}</span>}
								</div>
							)}
						</div>
						<div className={styles.counterRow}>
							<p>{adultGroup?.name || (mzPick(lang, { ar: "بالغ، ١٢ سنة فأكثر", en: "Adult, 12 years and over", fr: "Adulte, 12 ans et plus", tr: "Yetişkin, 12 yaş ve üzeri", ur: "بالغ، 12 سال اور اس سے زائد", ms: "Dewasa, 12 tahun ke atas", ru: "Взрослый, от 12 лет" }))}<small>{price(adultUnitWithTax)} {mzPick(lang, { ar: "للشخص", en: "per person", fr: "par personne", tr: "kişi başı", ur: "فی فرد", ms: "seorang", ru: "с человека" })}</small></p>
							<div className={styles.counter}>
								<button type="button" aria-label={mzPick(lang, { ar: "تقليل عدد البالغين", en: "Fewer adults", fr: "Moins d'adultes", tr: "Daha az yetişkin", ur: "کم بالغ", ms: "Kurangkan dewasa", ru: "Меньше взрослых" })} onClick={() => setAdultCount(adultQuantity - 1)} disabled={adultQuantity <= 1 || loading}>−</button>
								<output aria-live="polite" aria-label={mzPick(lang, { ar: "عدد البالغين", en: "Number of adults", fr: "Nombre d'adultes", tr: "Yetişkin sayısı", ur: "بالغوں کی تعداد", ms: "Bilangan dewasa", ru: "Количество взрослых" })}>{adultQuantity}</output>
								<button type="button" aria-label={mzPick(lang, { ar: "زيادة عدد البالغين", en: "More adults", fr: "Plus d'adultes", tr: "Daha fazla yetişkin", ur: "زیادہ بالغ", ms: "Tambah dewasa", ru: "Больше взрослых" })} onClick={() => setAdultCount(adultQuantity + 1)} disabled={adultQuantity >= maxCount || loading}>+</button>
							</div>
						</div>
						<p className={styles.childrenNote}>{mzPick(lang, { ar: "الأطفال دون ١٢ سنة مجانًا. أدخل عدد البالغين فقط.", en: "Children under 12 go free. Count adults only.", fr: "Gratuit pour les enfants de moins de 12 ans. Ne comptez que les adultes.", tr: "12 yaş altı çocuklar ücretsizdir. Yalnızca yetişkinleri sayın.", ur: "12 سال سے کم عمر بچے مفت ہیں۔ صرف بالغوں کی تعداد لکھیں۔", ms: "Kanak-kanak bawah 12 tahun percuma. Kira dewasa sahaja.", ru: "Дети до 12 лет — бесплатно. Укажите только взрослых." })}</p>
						{errors.group_age_counts && <small className={styles.error}>{errors.group_age_counts.message}</small>}
					</div>

					<label className={styles.field}>
						<span>{mzPick(lang, { ar: "الاسم الكامل *", en: "Full name *", fr: "Nom complet *", tr: "Ad soyad *", ur: "پورا نام *", ms: "Nama penuh *", ru: "Полное имя *" })}</span>
						<input {...form.register("name")} autoComplete="name" type="text" maxLength={100} placeholder={mzPick(lang, { ar: "اسم صاحب الحجز", en: "Booking holder’s name", fr: "Nom du titulaire de la réservation", tr: "Rezervasyon sahibinin adı", ur: "بُکنگ کرنے والے کا نام", ms: "Nama pemegang tempahan", ru: "Имя на бронирование" })} disabled={loading} required />
						{errors.name && <small className={styles.error}>{errors.name.message}</small>}
					</label>

					<label className={styles.field}>
						<span>{mzPick(lang, { ar: "رقم الواتساب *", en: "WhatsApp number *", fr: "Numéro WhatsApp *", tr: "WhatsApp numarası *", ur: "واٹس ایپ نمبر *", ms: "Nombor WhatsApp *", ru: "Номер WhatsApp *" })}</span>
						<div className={styles.phoneInput} dir="ltr">
							<PhoneInput
								defaultCountry={countryCode ? countryCode.toLowerCase() : "sa"}
								value={values.whatsapp || ""}
								onChange={(value) => form.setValue("whatsapp", value, {
									shouldDirty: true,
									shouldValidate: Boolean(form.formState.errors.whatsapp),
								})}
								forceDialCode
								disabled={loading}
							/>
						</div>
						{errors.whatsapp && <small className={styles.error}>{errors.whatsapp.message}</small>}
					</label>

					<BusTripPaymentMethodField
						lang={lang}
						value={paymentMethod}
						onChange={(method) => {
							invalidatePromo();
							onPaymentMethodChange?.(method);
						}}
						disabled={loading || promoLoading}
					/>

					<div className={styles.promoField}>
						<label className={styles.promoLabel} htmlFor="bus-promo-code">
							{mzPick(lang, { ar: "البرومو كود (اختياري)", en: "Promo code (optional)", fr: "Code promo (facultatif)", tr: "Promosyon kodu (isteğe bağlı)", ur: "پرومو کوڈ (اختیاری)", ms: "Kod promo (pilihan)", ru: "Промокод (необязательно)" })}
						</label>
						<div className={styles.promoRow}>
							<input
								id="bus-promo-code"
								value={promo}
								onChange={(event) => {
									setPromo(event.target.value);
									invalidatePromo();
								}}
								placeholder={mzPick(lang, { ar: "أدخل كود الخصم", en: "Enter promo code", fr: "Saisissez le code promo", tr: "Promosyon kodunu girin", ur: "پرومو کوڈ درج کریں", ms: "Masukkan kod promo", ru: "Введите промокод" })}
								disabled={loading || promoLoading}
							/>
							<button type="button" onClick={applyPromo} disabled={loading || promoLoading || !promo.trim()}>
								{promoLoading ? "…" : mzPick(lang, { ar: "تطبيق", en: "Apply", fr: "Appliquer", tr: "Uygula", ur: "لاگو کریں", ms: "Guna", ru: "Применить" })}
							</button>
						</div>
						{promoMessage && <p className={promoValid ? styles.successText : styles.error}>{promoMessage}</p>}
						{promoDiscountPercent > 0 && <span className={styles.promoApplied}>{mzPick(lang, { ar: `تم تطبيق خصم ${promoDiscountPercent}٪`, en: `${promoDiscountPercent}% discount applied`, fr: `Réduction de ${promoDiscountPercent} % appliquée`, tr: `%${promoDiscountPercent} indirim uygulandı`, ur: `${promoDiscountPercent}٪ رعایت لاگو ہو گئی`, ms: `Diskaun ${promoDiscountPercent}% digunakan`, ru: `Скидка ${promoDiscountPercent} % применена` })}</span>}
					</div>

					<BusTripPriceSummary
						adultPrice={adultUnitPrice}
						quantity={adultQuantity}
						tax={tax}
						promoDiscountPercent={promoDiscountPercent}
						paymentMethod={paymentMethod}
						lang={lang}
					/>

					<BusTripSelectionRecap
						lang={lang}
						date={date}
						departure={departureSummary}
						meetingPoint={meetingPoint?.name}
					/>

					<button className={styles.bookingSubmit} type="button" onClick={onSubmitBooking} disabled={payDisabled}>
						{loading
							? (mzPick(lang, { ar: "جارٍ المعالجة…", en: "Processing…", fr: "Traitement en cours…", tr: "İşleniyor…", ur: "کارروائی جاری ہے…", ms: "Sedang diproses…", ru: "Обработка…" }))
							: paymentMethod === "online"
								? (mzPick(lang, { ar: "ادفع أونلاين وأكّد الحجز ←", en: "Pay online & confirm →", fr: "Payer en ligne et confirmer →", tr: "Çevrimiçi öde ve onayla →", ur: "آن لائن ادائیگی کریں اور تصدیق کریں ←", ms: "Bayar dalam talian & sahkan →", ru: "Оплатить онлайн и подтвердить →" }))
								: (mzPick(lang, { ar: "تأكيد الحجز والدفع نقدًا ←", en: "Confirm & pay in cash →", fr: "Confirmer et payer en espèces →", tr: "Onayla ve nakit öde →", ur: "تصدیق کریں اور نقد ادا کریں ←", ms: "Sahkan & bayar tunai →", ru: "Подтвердить и оплатить наличными →" }))}
					</button>
					<p className={styles.trustNote}>{mzPick(lang, { ar: "لن يتم خصم أي مبلغ حتى تأكيد الحجز نهائيًا", en: "No amount will be deducted until the booking is fully confirmed.", fr: "Aucun montant ne sera débité avant la confirmation complète de la réservation.", tr: "Rezervasyon tamamen onaylanana kadar hiçbir tutar tahsil edilmez.", ur: "بُکنگ مکمل طور پر کنفرم ہونے تک کوئی رقم نہیں کاٹی جائے گی۔", ms: "Tiada jumlah akan ditolak sehingga tempahan disahkan sepenuhnya.", ru: "Деньги не списываются до полного подтверждения бронирования." })}</p>
					<p className={styles.terms}>
						{mzPick(lang, { ar: "بالتأكيد توافق على ", en: "By confirming, you agree to our ", fr: "En confirmant, vous acceptez nos ", tr: "Onaylayarak şunları kabul edersiniz: ", ur: "تصدیق کر کے آپ ہماری ", ms: "Dengan mengesahkan, anda bersetuju dengan ", ru: "Подтверждая, вы соглашаетесь с " })}
						<a href={"/" + lang + "/terms-and-conditions"}>{mzPick(lang, { ar: "شروط الحجز", en: "booking terms", fr: "conditions de réservation", tr: "rezervasyon koşulları", ur: "بُکنگ کی شرائط", ms: "terma tempahan", ru: "условиями бронирования" })}</a>
						{mzPick(lang, { ar: " و", en: " and ", fr: " et la ", tr: " ve ", ur: " اور ", ms: " dan ", ru: " и " })}
						<a href={"/" + lang + "/cancellation-policy"}>{mzPick(lang, { ar: "سياسة الإلغاء", en: "cancellation policy", fr: "politique d'annulation", tr: "iptal politikası", ur: "منسوخی کی پالیسی", ms: "polisi pembatalan", ru: "правилами отмены" })}</a>.
					</p>
				</div>
			</Form>

			<Dialog
				open={Boolean(duplicateBooking)}
				onOpenChange={(open) => {
					if (!open) onCancelDuplicate?.();
				}}
			>
				<DialogContent className={styles.duplicateDialog} dir={mzDir(lang)}>
					<DialogHeader className={styles.duplicateDialogHeader}>
						<DialogTitle className={styles.duplicateDialogTitle}>
							{mzPick(lang, { ar: "لديك حجز لهذه الجولة في هذا التاريخ", en: "You already booked this tour for this date", fr: "Vous avez déjà réservé cette visite pour cette date", tr: "Bu tur için bu tarihte zaten rezervasyon yaptınız", ur: "اس تاریخ کو اس ٹور کے لیے آپ کی پہلے سے بکنگ موجود ہے", ms: "Anda sudah menempah lawatan ini untuk tarikh ini", ru: "Вы уже забронировали эту экскурсию на эту дату" })}
						</DialogTitle>
						<DialogDescription className={styles.duplicateDialogDescription}>
							{mzPick(lang, { ar: "ستضيف المتابعة حجزًا جديدًا، وسيبقى حجزك الحالي كما هو.", en: "Continuing will add another booking and leave your current booking unchanged.", fr: "En continuant, une autre réservation sera ajoutée et votre réservation actuelle restera inchangée.", tr: "Devam ederseniz mevcut rezervasyonunuz değişmeden yeni bir rezervasyon eklenir.", ur: "جاری رکھنے سے موجودہ بکنگ میں تبدیلی کیے بغیر ایک نئی بکنگ شامل ہو جائے گی۔", ms: "Jika diteruskan, satu lagi tempahan akan ditambah dan tempahan sedia ada kekal tanpa perubahan.", ru: "При продолжении добавится ещё одно бронирование, а текущее останется без изменений." })}
						</DialogDescription>
					</DialogHeader>
					<dl className={styles.duplicateBookingDetails}>
						{duplicateBooking?.package_name && <div><dt>{mzPick(lang, { ar: "الجولة", en: "Tour", fr: "Visite", tr: "Tur", ur: "ٹور", ms: "Lawatan", ru: "Экскурсия" })}</dt><dd>{duplicateBooking.package_name}</dd></div>}
						{duplicateBooking?.date && <div><dt>{mzPick(lang, { ar: "التاريخ", en: "Date", fr: "Date", tr: "Tarih", ur: "تاریخ", ms: "Tarikh", ru: "Дата" })}</dt><dd>{duplicateBooking.date}</dd></div>}
						{duplicateBooking?.time && <div><dt>{mzPick(lang, { ar: "الوقت", en: "Time", fr: "Heure", tr: "Saat", ur: "وقت", ms: "Masa", ru: "Время" })}</dt><dd>{duplicateBooking.time}</dd></div>}
						{duplicateBooking?.gathering_point && <div><dt>{mzPick(lang, { ar: "نقطة التجمع", en: "Meeting point", fr: "Point de rendez-vous", tr: "Buluşma noktası", ur: "ملاقات کی جگہ", ms: "Tempat pertemuan", ru: "Место встречи" })}</dt><dd>{duplicateBooking.gathering_point}</dd></div>}
						{duplicateBooking?.passengers != null && <div><dt>{mzPick(lang, { ar: "عدد المسافرين", en: "Passengers", fr: "Passagers", tr: "Yolcular", ur: "مسافروں کی تعداد", ms: "Penumpang", ru: "Пассажиры" })}</dt><dd>{duplicateBooking.passengers}</dd></div>}
					</dl>
					<DialogFooter className={styles.duplicateDialogActions}>
						<button className={styles.cancelNewBookingButton} type="button" onClick={onCancelDuplicate} disabled={loading}>
							{mzPick(lang, { ar: "إلغاء الحجز الجديد", en: "Cancel new booking", fr: "Annuler la nouvelle réservation", tr: "Yeni rezervasyonu iptal et", ur: "نئی بکنگ منسوخ کریں", ms: "Batalkan tempahan baharu", ru: "Отменить новое бронирование" })}
						</button>
						<button className={styles.continueNewBookingButton} type="button" onClick={onContinueDuplicate} disabled={loading}>
							{mzPick(lang, { ar: "متابعة الحجز الجديد", en: "Continue with new booking", fr: "Continuer avec une nouvelle réservation", tr: "Yeni rezervasyonla devam et", ur: "نئی بکنگ جاری رکھیں", ms: "Teruskan tempahan baharu", ru: "Продолжить новое бронирование" })}
						</button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}
