"use client";

import { pick as mzPick } from "@/i18n/locales";
import { useEffect, useState } from "react";
import {
	// Calendar icon from lucide-react (renamed to CalendarIcon)
	Calendar as CalendarIcon,
	Clock,
	Users,
	MapPin,
	Sun,
	Sunset,
	Moon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format, addDays, startOfToday } from "date-fns";
import {
	Form,
	FormField,
	FormItem,
	FormMessage,
	FormControl,
} from "@/components/ui/form";

// add react-day-picker imports (already present in project)
import { Calendar } from "@/components/ui/calendar";
import "react-day-picker/dist/style.css";

// shadcn popover / button (calendar wrapper uses react-day-picker under the hood)
import {
	Popover,
	PopoverTrigger,
	PopoverContent,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { DatePickerFormField } from "./DatePickerFormField";
import { is } from "date-fns/locale";
// optional: if you have shadcn Calendar component wrapper:
// import { Calendar } from "@/components/ui/calendar";
// we'll use DayPicker directly inside PopoverContent

const CURRENCY_SVG = (
	<svg
		viewBox="0 0 1124.14 1256.39"
		width="1.3em"
		height="1.3em"
		fill="currentColor"
		style={{ display: "inline", verticalAlign: "top" }}
	>
		<path d="M699.62,1113.02h0c-20.06,44.48-33.32,92.75-38.4,143.37l424.51-90.24c20.06-44.47,33.31-92.75,38.4-143.37l-424.51,90.24Z" />
		<path d="M1085.73,895.8c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.33v-135.2l292.27-62.11c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.27V66.13c-50.67,28.45-95.67,66.32-132.25,110.99v403.35l-132.25,28.11V0c-50.67,28.44-95.67,66.32-132.25,110.99v525.69l-295.91,62.88c-20.06,44.47-33.33,92.75-38.42,143.37l334.33-71.05v170.26l-358.3,76.14c-20.06,44.47-33.32,92.75-38.4,143.37l375.04-79.7c30.53-6.35,56.77-24.4,73.83-49.24l68.78-101.97v-.02c7.14-10.55,11.3-23.27,11.3-36.97v-149.98l132.25-28.11v270.4l424.53-90.28Z" />
	</svg>
);

export function BookingForm({
	lang = "ar",
	form,
	times = [],
	gatheringPoints = [],
	busId,
	disabledDays = [0, 1, 2, 3, 4, 5, 6],
	groupAgePrices = [], // <-- new prop
	leftSeats,
	tax = 0,
	isSaudi = true,
	maxDate = addDays(new Date(), 14),
	compact = false,
}) {
	// auto-select nearest gathering point (if user hasn't picked one)
	// useEffect(() => {
	// 	if (!gatheringPoints || gatheringPoints.length === 0) return;
	// 	if (typeof window === "undefined") return;
	// 	// if user already selected a meetingPoint, don't override
	// 	if (form.getValues().meetingPoint) return;
	// 	if (!navigator.geolocation) return;

	// 	let mounted = true;
	// 	const toRad = (v) => (v * Math.PI) / 180;
	// 	const haversine = (lat1, lon1, lat2, lon2) => {
	// 		const R = 6371; // km
	// 		const dLat = toRad(lat2 - lat1);
	// 		const dLon = toRad(lon2 - lon1);
	// 		const a =
	// 			Math.sin(dLat / 2) ** 2 +
	// 			Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
	// 		return 2 * R * Math.asin(Math.sqrt(a));
	// 	};

	// 	navigator.geolocation.getCurrentPosition(
	// 		(pos) => {
	// 			if (!mounted) return;
	// 			const { latitude, longitude } = pos.coords;
	// 			let closest = null;
	// 			let minDist = Infinity;
	// 			for (const p of gatheringPoints) {
	// 				if (p.lat == null || p.lng == null) continue;
	// 				const d = haversine(
	// 					latitude,
	// 					longitude,
	// 					Number(p.lat),
	// 					Number(p.lng)
	// 				);
	// 				if (d < minDist) {
	// 					minDist = d;
	// 					closest = p;
	// 				}
	// 			}
	// 			// console.log("distance to closest gathering point:", minDist);
	// 			console.log("Closest gathering point:", closest);
	// 			if (closest) {
	// 				form.setValue(
	// 					"meetingPoint",
	// 					{ id: closest.id, name: closest.name },
	// 					{ shouldValidate: true }
	// 				);
	// 			}
	// 		},
	// 		() => {
	// 			/* ignore geolocation errors */
	// 		},
	// 		{ enableHighAccuracy: true, timeout: 5000, maximumAge: 60_000 }
	// 	);

	// 	return () => {
	// 		mounted = false;
	// 	};
	// }, [gatheringPoints, form]);

	const isAr = lang === "ar";
	const today = startOfToday();
	const tomorrow = addDays(today, 1);
	// const maxDate = addDays(today, 14);

	// read current counts to render numbers
	const counts = form.watch("group_age_counts") || [];
	const getQty = (id) =>
		counts.find((c) => c.id === id)?.quantity ?? (id === 1 ? 1 : 0);

	// total people derived from group counts
	const totalPeople = counts.reduce((s, r) => s + Number(r.quantity || 0), 0);

	const setQty = (id, next) => {
		const minForId = id === 1 ? 1 : 0; // id 1 minimum is 1 person
		const desired = Number(next || 0);

		// current qty for this group
		const currentQty =
			counts.find((c) => c.id === id)?.quantity ?? (id === 1 ? 1 : 0);
		const otherTotal = totalPeople - currentQty;

		let nextVal;
		if (typeof leftSeats === "number") {
			// max allowed for this group without exceeding leftSeats
			const maxForThis = Math.max(0, leftSeats - otherTotal);
			nextVal = Math.min(Math.max(minForId, desired), maxForThis);
		} else {
			nextVal = Math.max(minForId, desired);
		}

		const nextArr = (() => {
			if (!counts.length) return [{ id, quantity: nextVal }];
			const exists = counts.some((c) => c.id === id);
			if (!exists) return [...counts, { id, quantity: nextVal }];
			return counts.map((c) => (c.id === id ? { ...c, quantity: nextVal } : c));
		})();
		form.setValue("group_age_counts", nextArr, { shouldValidate: true });
	};

	const numericTax = Number(tax) || 0;

	// --- NEW: same-day filtering using Makkah (Riyadh) time (UTC+3) ---
	const selectedDate = form.watch("date");

	const getRiyadhDateParts = (d) => {
		if (!d) return null;
		const parts = Object.fromEntries(
			new Intl.DateTimeFormat("en-GB", {
				timeZone: "Asia/Riyadh",
				year: "numeric",
				month: "2-digit",
				day: "2-digit",
			})
				.formatToParts(d)
				.map((p) => [p.type, p.value]),
		);
		return {
			y: Number(parts.year),
			m: Number(parts.month),
			d: Number(parts.day),
		};
	};

	const isSameDayInRiyadh = (d1, d2) => {
		const a = getRiyadhDateParts(d1);
		const b = getRiyadhDateParts(d2);
		return !!a && !!b && a.y === b.y && a.m === b.m && a.d === b.d;
	};

	const getRiyadhNow = () => {
		const parts = Object.fromEntries(
			new Intl.DateTimeFormat("en-GB", {
				timeZone: "Asia/Riyadh",
				hour12: false,
				hour: "2-digit",
				minute: "2-digit",
				second: "2-digit",
			})
				.formatToParts(new Date())
				.map((p) => [p.type, p.value]),
		);
		return {
			h: Number(parts.hour),
			m: Number(parts.minute),
			s: Number(parts.second),
		};
	};
	const nowRiyadh = getRiyadhNow();

	const parseTimeStr = (s = "") => {
		const parts = s.split(":").map((n) => Number(n || 0));
		return { h: parts[0] || 0, m: parts[1] || 0, s: parts[2] || 0 };
	};

	const isAfterNowRiyadh = (timeStr) => {
		const t = parseTimeStr(timeStr);
		if (t.h > nowRiyadh.h) return true;
		if (t.h < nowRiyadh.h) return false;
		if (t.m > nowRiyadh.m) return true;
		if (t.m < nowRiyadh.m) return false;
		return (t.s || 0) > (nowRiyadh.s || 0);
	};

	// compute eligible times to show (filter out past times only when selected date is today in Makkah)
	const eligibleTimes = (() => {
		if (!selectedDate) return times || [];
		const isTodayInMakkah = isSameDayInRiyadh(selectedDate, new Date());
		if (!isTodayInMakkah) return times || [];
		return (times || []).filter((t) => {
			const tm = t?.time || t?.time_string || "";
			if (!tm) return true;
			return isAfterNowRiyadh(tm);
		});
	})();
	// --- END NEW ---

	return (
		<div className={compact ? "w-full" : "bg-white rounded-[20px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1)] border-[0.8px] border-[rgba(243,244,246,0.6)] w-full"}>
			<div className={compact ? "flex flex-col gap-4" : "p-8 flex flex-col gap-6"}>
				{/* Header */}
				<div className={compact ? "flex w-full flex-col items-start justify-between gap-2" : "flex flex-col md:flex-row items-center justify-between w-full gap-2"}>
					<div className="flex flex-col">
						<h3 className={compact ? "text-lg font-semibold tracking-[-0.2px] text-[#3c6652]" : "text-[#3c6652] text-[30px] tracking-[-0.45px]"}>
							{mzPick(lang, { ar: "اختر موعد رحلتك", en: "Choose Your Trip Date", fr: "Choisissez la date de votre voyage", tr: "Gezi tarihinizi seçin", ur: "اپنے سفر کی تاریخ منتخب کریں", ms: "Pilih Tarikh Perjalanan", ru: "Выберите дату поездки" })}{" "}
						</h3>
						<p className="text-[#4a5565]">
							{mzPick(lang, { ar: "حدد التاريخ والوقت المناسب لك", en: "Select the date and time that suits you", fr: "Choisissez la date et l'heure qui vous conviennent", tr: "Size uygun tarih ve saati seçin", ur: "اپنی سہولت کی تاریخ اور وقت منتخب کریں", ms: "Pilih tarikh dan masa yang sesuai untuk anda", ru: "Выберите удобные дату и время" })}{" "}
						</p>
					</div>
					{!compact && <div className="bg-[rgba(231,211,175,0.2)] border-[0.8px] border-[#e7d3af] rounded-full px-2 py-2">
						<p className="text-[#867957]">
							{mzPick(lang, { ar: "خطوة 2 من  2", en: "Step 2 of 2", fr: "Étape 2 sur 2", tr: "Adım 2 / 2", ur: "مرحلہ 2 از 2", ms: "Langkah 2 daripada 2", ru: "Шаг 2 из 2" })}
						</p>
					</div>}
				</div>

				<Form {...form}>
					<form className={compact ? "flex flex-col gap-4" : "flex flex-col gap-6"}>
						{/* Meeting Point Selection */}
						<div className="flex flex-col gap-2">
							<div className="flex items-center gap-3">
								<MapPin className="w-6 h-6 text-[#867957]" strokeWidth={1.33} />
								<p className="text-[#364153]">
									{mzPick(lang, { ar: "اختيار نقطة التجمع الأقرب", en: "Choose the nearest gathering point", fr: "Choisissez le point de rassemblement le plus proche", tr: "En yakın buluşma noktasını seçin", ur: "قریب ترین جمع ہونے کی جگہ منتخب کریں", ms: "Pilih tempat berkumpul yang terdekat", ru: "Выберите ближайшую точку сбора" })}
								</p>
							</div>
							<FormField
								control={form.control}
								name="meetingPoint"
								id="meetingPoint"
								render={({ field }) => (
									<FormItem>
										<div className={compact ? "grid grid-cols-1 gap-2" : "grid grid-cols-1 md:grid-cols-2 gap-2"}>
											{gatheringPoints.map((point) => {
												const active = field.value?.id === point.id;
												return (
													<div
														key={point.id}
														onClick={() => {
															field.onChange({
																id: point.id,
																name: point.name,
															});
															// clear date/time on meeting point change for accuracy
															form.setValue("date", undefined, {
																shouldValidate: false,
															});
															form.setValue("time", undefined, {
																shouldValidate: false,
															});
														}}
													className={cn(
														compact ? "flex cursor-pointer items-center justify-between rounded-[10px] bg-white px-3 py-3 transition-all" : "bg-white rounded-[10px] px-6 py-4 flex items-center justify-between cursor-pointer transition-all",
															active
																? "border-2 border-[#3c6652] bg-[#fffff5]"
																: "border border-[rgba(4,67,67,0.32)] hover:border-[#867957]",
														)}
													>
														<div
															className={cn(
																"flex flex-col text-center",
																active
																	? "text-[#3c6652]"
																	: "text-[rgba(4,67,67,0.32)]",
															)}
														>
															<p>{point.name}</p>
														</div>
														{point.lat && point.lng && (
															<a
																href={`https://www.google.com/maps/search/?api=1&query=${point.lat},${point.lng}`}
																target="_blank"
																rel="noopener noreferrer"
																onClick={(e) => e.stopPropagation()}
														className={compact ? "rounded-lg bg-[#3c6652] px-2 py-1.5 text-xs text-white transition-colors hover:bg-[#2d4d3d]" : "bg-[#3c6652] text-white rounded-[15px] px-4 py-2 hover:bg-[#2d4d3d] transition-colors text-sm"}
															>
																{mzPick(lang, { ar: "عرض الموقع", en: "View location", fr: "Voir l'emplacement", tr: "Konumu gör", ur: "مقام دیکھیں", ms: "Lihat lokasi", ru: "Показать на карте" })}
															</a>
														)}
													</div>
												);
											})}
										</div>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>

						{/* Date (disabledDays comes from selected meeting point) */}
						<DatePickerFormField
							form={form}
							lang={lang}
							/* allow same-day bookings */
							minDate={today}
							maxDate={maxDate}
							disabledDays={disabledDays}
						/>

						{/* Time Slot Selector based on chosen date's weekday for selected meeting point */}
						<div className="flex flex-col gap-2">
							<div className="flex items-center gap-3">
								<Clock className="w-5 h-5 text-[#867957]" strokeWidth={1.67} />
								<p className="text-[#364153]">
									{mzPick(lang, { ar: "اختر الوقت المناسب", en: "Choose the suitable time", fr: "Choisissez l'horaire qui vous convient", tr: "Uygun saati seçin", ur: "مناسب وقت منتخب کریں", ms: "Pilih masa yang sesuai", ru: "Выберите подходящее время" })}
								</p>
							</div>
							<FormField
								control={form.control}
								name="time"
								render={({ field }) => (
									<FormItem>
										<div
											id="time"
												className={compact ? "flex flex-col justify-between gap-2" : "flex flex-col sm:flex-row md:items-stretch justify-between gap-4"}
										>
											{/* if there are no times for that day at all */}
											{(times || []).length === 0 && (
												<p className="text-sm text-[#6a7282]">
													{mzPick(lang, { ar: "اختر نقطة التجمع ثم التاريخ لإظهار الأوقات المتاحة", en: "Select a meeting point and then a date to show available times", fr: "Choisissez un point de rendez-vous puis une date pour afficher les horaires disponibles", tr: "Uygun saatleri görmek için önce bir buluşma noktası, ardından bir tarih seçin", ur: "دستیاب اوقات دیکھنے کے لیے پہلے ملاقات کی جگہ اور پھر تاریخ منتخب کریں", ms: "Pilih tempat pertemuan dan kemudian tarikh untuk melihat masa yang tersedia", ru: "Выберите место встречи и дату, чтобы увидеть доступное время" })}
												</p>
											)}

											{/* if user picked today but all times passed in Makkah */}
											{selectedDate &&
												isSameDayInRiyadh(selectedDate, new Date()) &&
												eligibleTimes.length === 0 &&
												(times || []).length > 0 && (
													<p className="text-sm text-[#b91c1c]">
														{mzPick(lang, { ar: "عذرًا، جميع الأوقات لليوم مضت. الرجاء اختيار تاريخ آخر.", en: "Sorry, all times for today have passed. Please choose a different date.", fr: "Désolé, tous les horaires d'aujourd'hui sont passés. Veuillez choisir une autre date.", tr: "Üzgünüz, bugünün tüm saatleri geçti. Lütfen başka bir tarih seçin.", ur: "معذرت، آج کے تمام اوقات گزر چکے ہیں۔ براہ کرم کوئی اور تاریخ منتخب کریں۔", ms: "Maaf, semua masa untuk hari ini telah berlalu. Sila pilih tarikh lain.", ru: "К сожалению, на сегодня всё время уже прошло. Выберите другую дату." })}
													</p>
												)}

											{(eligibleTimes || []).map((time) => {
												const active = field.value?.id === time.id;
												return (
													<button
														key={time.id}
														type="button"
														onClick={() =>
															field.onChange({ id: time.id, name: time.name })
														}
														className={cn(
															"flex-1 p-3 rounded-[10px] border transition-all",
															active
																? "bg-[#fffff5] border-[#3c6652] border-2"
																: "border-[#d0d0d0] hover:border-[#867957] cursor-pointer",
														)}
													>
														<div className="flex flex-col items-center w-full">
															<p className="text-[#1e2939]">{time.name}</p>
														</div>
													</button>
												);
											})}
										</div>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>

						{/* People Counter (new grouped design) */}
						<div className="flex flex-col gap-3">
							<div className="flex items-center gap-3">
								<Users className="w-5 h-5 text-[#867957]" strokeWidth={1.67} />
								<p className="text-[#364153]">
									{mzPick(lang, { ar: "عدد الأشخاص حسب الفئات", en: "People by age group", fr: "Personnes par tranche d'âge", tr: "Yaş grubuna göre kişiler", ur: "عمر کے لحاظ سے افراد", ms: "Bilangan mengikut kumpulan umur", ru: "Участники по возрастным группам" })}
								</p>
								{typeof leftSeats === "number" && (
									<span className="ms-2 rounded-full bg-[#ecfdf5] text-[#065f46] text-xs px-3 py-1">
										{mzPick(lang, { ar: `المقاعد المتاحة: ${leftSeats}`, en: `Available seats: ${leftSeats}`, fr: `Places disponibles : ${leftSeats}`, tr: `Mevcut koltuk: ${leftSeats}`, ur: `دستیاب نشستیں: ${leftSeats}`, ms: `Tempat tersedia: ${leftSeats}`, ru: `Свободных мест: ${leftSeats}` })}
									</span>
								)}
							</div>

							<div className="divide-y rounded-xl border bg-[#fffefb]">
								{groupAgePrices.map((g) => {
									const q = getQty(g.id);
									const priceWithTax = (
										Number(g.price || 0) *
										(1 + numericTax)
									).toFixed(2);
									return (
										<div
											key={g.id}
											className={compact ? "flex flex-row items-center justify-between gap-2 px-3 py-2" : "flex flex-col md:flex-row items-center justify-between gap-2 py-3 px-4"}
										>
											<div className="flex flex-col">
												<p className="text-[#111827] font-medium">{g.name}</p>
												<p className="text-[#6b7280] text-sm">
													{isSaudi
														? priceWithTax
														: (priceWithTax / 3.75).toFixed(2)}{" "}
													{mzPick(lang, { ar: isSaudi
															? "ريال للشخص"
															: "دولار للشخص", en: isSaudi
															? "SAR per person"
															: "USD per person", fr: isSaudi
															? "SAR par personne"
															: "USD par personne", tr: isSaudi
															? "Kişi başı SAR"
															: "Kişi başı USD", ur: isSaudi
															? "ریال فی فرد"
															: "ڈالر فی فرد", ms: isSaudi
															? "SAR seorang"
															: "USD seorang", ru: isSaudi
															? "SAR с человека"
															: "USD с человека" })}
												</p>
											</div>
											<div className={compact ? "flex items-center gap-2" : "flex items-center gap-4"}>
												<button
													type="button"
													onClick={() => setQty(g.id, q + 1)}
													className={cn(
														compact ? "h-8 w-8 rounded-full bg-[#3c6652] text-lg leading-none text-white flex items-center justify-center" : "w-10 h-10 rounded-full bg-[#3c6652] text-white text-xl leading-none flex items-center justify-center",
														typeof leftSeats === "number" &&
															totalPeople >= leftSeats &&
															"opacity-50 cursor-not-allowed",
													)}
													disabled={
														typeof leftSeats === "number" &&
														totalPeople >= leftSeats
													}
													aria-disabled={
														typeof leftSeats === "number" &&
														totalPeople >= leftSeats
													}
												>
													+
												</button>
													<span className={compact ? "min-w-[18px] text-center font-semibold text-[#111827]" : "min-w-[20px] text-lg font-semibold text-[#111827] text-center"}>
													{q}
												</span>
												{/** enforce minimum per group (id 1 => min 1) */}
												<button
													type="button"
													onClick={() => setQty(g.id, q - 1)}
													className={compact ? "h-8 w-8 rounded-full bg-[#f5f0ea] text-lg leading-none text-[#111827]/80 flex items-center justify-center" : "w-10 h-10 rounded-full bg-[#f5f0ea] text-[#111827]/80 text-xl leading-none flex items-center justify-center"}
													disabled={q <= (g.id === 1 ? 1 : 0)}
												>
													−
												</button>
											</div>
										</div>
									);
								})}
							</div>

							{/* Keep total people hidden; BookWrapper syncs it */}
							<input type="hidden" value={form.watch("people") || 0} readOnly />

							{/* Warning when selected people exceed available seats */}
							{typeof leftSeats === "number" &&
								(form.watch("people") || 0) > leftSeats && (
									<p className="text-sm text-[#b91c1c] mt-2">
										{mzPick(lang, { ar: `عذراً، عدد الأشخاص المحدد أكبر من المقاعد المتاحة (${leftSeats}).`, en: `Sorry, selected people exceed available seats (${leftSeats}).`, fr: `Désolé, le nombre de personnes choisi dépasse les places disponibles (${leftSeats}).`, tr: `Üzgünüz, seçilen kişi sayısı mevcut koltukları (${leftSeats}) aşıyor.`, ur: `معذرت، منتخب افراد کی تعداد دستیاب نشستوں (${leftSeats}) سے زیادہ ہے۔`, ms: `Maaf, bilangan orang yang dipilih melebihi tempat yang tersedia (${leftSeats}).`, ru: `К сожалению, выбранное число участников превышает количество свободных мест (${leftSeats}).` })}
									</p>
								)}
						</div>
					</form>
				</Form>
			</div>
		</div>
	);
}
