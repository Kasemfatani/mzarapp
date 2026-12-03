"use client";

import { pick as mzPick } from "@/i18n/locales";
import { useEffect } from "react";
import {
	Calendar,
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
import { DatePickerFormField } from "@/components/book-components/DatePickerFormField";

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
	leftSeats,
	setLeftSeats,
	minSeats = 1,
	disabledDays = [],
}) {
	const isAr = lang === "ar";
	const today = startOfToday();
	const tomorrow = addDays(today, 1);
	const maxDate = addDays(today, 14);

	return (
		<div className="bg-white rounded-[20px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1)] border-[0.8px] border-[rgba(243,244,246,0.6)] w-full">
			<div className="p-8 flex flex-col gap-6">
				{/* Header */}
				<div className="flex flex-col md:flex-row items-center justify-between w-full gap-2">
					<div className="flex flex-col">
						<h3 className="text-[#3c6652] text-[30px] tracking-[-0.45px]">
							{mzPick(lang, { ar: "اختر موعد رحلتك", en: "Choose Your Trip Date", fr: "Choisissez la date de votre voyage", tr: "Gezi tarihinizi seçin", ur: "اپنے سفر کی تاریخ منتخب کریں", ms: "Pilih Tarikh Perjalanan", ru: "Выберите дату поездки" })}{" "}
							 
							<span className="ms-2 rounded-full bg-[#fdf0ec] text-[#aa0d07] text-base px-3 py-1">
								{mzPick(lang, { ar: `للرجال فقط`, en: `Only For Men`, fr: `Réservé aux hommes`, tr: `Yalnızca erkekler için`, ur: `صرف مردوں کے لیے`, ms: `Untuk Lelaki Sahaja`, ru: `Только для мужчин` })}
							</span>
						</h3>
						<p className="text-[#4a5565]" >{mzPick(lang, { ar: "حدد التاريخ والوقت المناسب لك", en: "Select the date and time that suits you", fr: "Choisissez la date et l'heure qui vous conviennent", tr: "Size uygun tarih ve saati seçin", ur: "اپنی سہولت کی تاریخ اور وقت منتخب کریں", ms: "Pilih tarikh dan masa yang sesuai untuk anda", ru: "Выберите удобные дату и время" })}</p>
					</div>
					<div className="bg-[rgba(231,211,175,0.2)] border-[0.8px] border-[#e7d3af] rounded-full px-2 py-2">
						<p className="text-[#867957]">{mzPick(lang, { ar: "خطوة 2 من  2", en: "Step 2 of 2", fr: "Étape 2 sur 2", tr: "Adım 2 / 2", ur: "مرحلہ 2 از 2", ms: "Langkah 2 daripada 2", ru: "Шаг 2 из 2" })}</p>
					</div>
				</div>

				<Form {...form}>
					<form className="flex flex-col gap-6">
						<DatePickerFormField
							form={form}
							lang={lang}
							minDate={tomorrow}
							maxDate={maxDate}
							label={mzPick(lang, { ar: "اختر التاريخ المناسب", en: "Pick a date", fr: "Choisir une date", tr: "Tarih seçin", ur: "تاریخ منتخب کریں", ms: "Pilih tarikh", ru: "Выберите дату" })}
							disabledDays={disabledDays}
						/>

						{/* Time Slot Selector (no label/icon, buttons only) */}
						<div className="flex flex-col gap-2">
							<div className="flex items-center gap-3">
								<Clock className="w-5 h-5 text-[#867957]" strokeWidth={1.67} />
								<p className="text-[#364153]">{mzPick(lang, { ar: "اختر الوقت المناسب", en: "Choose the appropriate time", fr: "Choisissez l'horaire approprié", tr: "Uygun saati seçin", ur: "مناسب وقت منتخب کریں", ms: "Pilih masa yang sesuai", ru: "Выберите подходящее время" })}</p>
							</div>
							<FormField
								control={form.control}
								name="time"
								
								render={({ field }) => (
									<FormItem>
										<div id="time" className="flex flex-col sm:flex-row md:items-stretch justify-between gap-4">
											{times.map((time) => {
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
																: "border-[#d0d0d0] hover:border-[#867957] cursor-pointer"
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

						{/* People Counter + Available seats pill */}
						<div className="flex flex-col gap-1 my-2">
							<div className="flex items-center gap-3">
								<Users className="w-5 h-5 text-[#867957]" strokeWidth={1.67} />
								<p className="text-[#364153]">{mzPick(lang, { ar: "عدد الأشخاص", en: "Number of People", fr: "Nombre de personnes", tr: "Kişi sayısı", ur: "افراد کی تعداد", ms: "Bilangan Orang", ru: "Количество человек" })}</p>
								{typeof leftSeats === "number" && (
									<span className="ms-2 rounded-full bg-[#ecfdf5] text-[#065f46] text-xs px-3 py-1">
										{mzPick(lang, { ar: `المقاعد المتاحة: ${leftSeats}`, en: `Available seats: ${leftSeats}`, fr: `Places disponibles : ${leftSeats}`, tr: `Mevcut koltuk: ${leftSeats}`, ur: `دستیاب نشستیں: ${leftSeats}`, ms: `Tempat tersedia: ${leftSeats}`, ru: `Свободных мест: ${leftSeats}` })}
									</span>
								)}
							</div>
							<FormField
								control={form.control}
								name="people"
								id="people"
								render={({ field }) => (
									<FormItem>
										<FormControl>
											<div className="flex items-center gap-5 h-16">
												<button
													type="button"
													onClick={() =>
														field.onChange(
															Math.max(minSeats, (field.value || minSeats) - 1)
														)
													}
													disabled={(field.value || minSeats) <= minSeats}
													className={`w-16 h-16 rounded-[16px] flex items-center justify-center ${
														(field.value || minSeats) <= minSeats
															? "opacity-30"
															: ""
													}`}
												>
													<div className="w-6 h-0.5 bg-[#3C6652]" />
												</button>
												<div className="flex-1 h-[54.4px] bg-gradient-to-r from-[rgba(231,211,175,0.3)] to-[rgba(231,211,175,0.2)] border-[1.6px] border-[rgba(231,211,175,0.6)] rounded-[18px] flex flex-col items-center justify-center">
													<p className="text-[#3c6652]">
														{field.value || minSeats}
													</p>
													<p className="text-[#4a5565]">{mzPick(lang, { ar: "شخص", en: "Person", fr: "Personne", tr: "Kişi", ur: "فرد", ms: "Orang", ru: "Человек" })}</p>
												</div>
												<button
													type="button"
													onClick={() =>
														field.onChange(
															Math.min(
																typeof leftSeats === "number"
																	? leftSeats
																	: Infinity,
																(field.value || minSeats) + 1
															)
														)
													}
													disabled={
														typeof leftSeats === "number"
															? (field.value || minSeats) >= leftSeats
															: false
													}
													className={`w-16 h-16 rounded-[16px] flex items-center justify-center ${
														typeof leftSeats === "number" &&
														(field.value || minSeats) >= leftSeats
															? "opacity-30"
															: ""
													}`}
												>
													<div className="relative w-6 h-6">
														<div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-0.5 bg-[#3C6652]" />
														<div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-0.5 bg-[#3C6652]" />
													</div>
												</button>
											</div>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
					</form>
				</Form>
			</div>
		</div>
	);
}
