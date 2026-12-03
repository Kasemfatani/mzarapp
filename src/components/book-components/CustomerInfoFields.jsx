import { pick as mzPick } from "@/i18n/locales";
import React, { useState, useEffect } from "react";
import { User, Lock, ChevronsUpDown, Check } from "lucide-react";
import {
	Form,
	FormField,
	FormItem,
	FormLabel,
	FormControl,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import { API_BASE_URL_NEW } from "@/lib/apiConfig";

import {
	Popover,
	PopoverTrigger,
	PopoverContent,
} from "@/components/ui/popover";
import {
	Command,
	CommandInput,
	CommandEmpty,
	CommandGroup,
	CommandItem,
	CommandList,
} from "@/components/ui/command";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { parsePhoneNumberFromString } from "libphonenumber-js";
import FixedWhatsLink from "@/components/common/FixedWhatsLink";

export function CustomerInfoFields({
	lang = "ar",
	form,
	countryCode = "SA",
	packageId,
	onPartOneSubmit,
	packageName,
	compact = false,
}) {
	const isAr = lang === "ar";
	const [nationalityOpen, setNationalityOpen] = useState(false);
	const [countries, setCountries] = useState([]);

	const [isSubmitting, setIsSubmitting] = useState(false);
	const [isSaved, setIsSaved] = useState(false);
	const [savedWhats, setSavedWhats] = useState(null); // { name, countryName }

	const handlePartOneSubmit = async () => {
		const result = await form.trigger(["name", "whatsapp", "country_id"]);
		if (!result) {
			return;
		}

		setIsSubmitting(true);
		const values = form.getValues();

		const whatsappParsed = parsePhoneNumberFromString(values.whatsapp || "");
		const stripLeadingZero = (num) =>
			num && num.startsWith("0") ? num.replace(/^0+/, "") : num;
		const whatsapp = whatsappParsed
			? stripLeadingZero(whatsappParsed.nationalNumber)
			: stripLeadingZero(values.whatsapp);
		const whatsapp_country_code = whatsappParsed
			? whatsappParsed.countryCallingCode
			: "";

		const payload = {
			name: values.name,
			whatsapp: whatsapp,
			whatsapp_country_code: whatsapp_country_code,
			package_id: packageId,
			country_id: values.country_id,
		};
		// console.log("payload:", payload);
		// save data for whatsapp link
		const countryName = getCountryName(values.country_id) || "";
		setSavedWhats({
			name: values.name || "",
			countryName,
		});

		try {
			const res = await fetch(`${API_BASE_URL_NEW}/landing/customer/add`, {
				method: "POST",
				headers: { "Content-Type": "application/json", lang },
				body: JSON.stringify(payload),
			});

			const data = await res.json();

			if (!res.ok || !data.status) {
				throw new Error(
					data.message ||
						(mzPick(lang, { ar: "فشل إرسال المعلومات. يرجى المحاولة مرة أخرى.", en: "Failed to submit information. Please try again.", fr: "L'envoi des informations a échoué. Veuillez réessayer.", tr: "Bilgiler gönderilemedi. Lütfen tekrar deneyin.", ur: "معلومات جمع نہیں ہو سکیں۔ براہ کرم دوبارہ کوشش کریں۔", ms: "Gagal menghantar maklumat. Sila cuba lagi.", ru: "Не удалось отправить данные. Попробуйте ещё раз." })),
				);
			}

			toast.success(
				mzPick(lang, { ar: "تم حفظ معلوماتك بنجاح! يرجى إكمال تفاصيل الحجز.", en: "Information saved successfully! Please complete your booking details.", fr: "Informations enregistrées ! Veuillez compléter les détails de votre réservation.", tr: "Bilgiler başarıyla kaydedildi! Lütfen rezervasyon ayrıntılarınızı tamamlayın.", ur: "معلومات کامیابی سے محفوظ ہو گئیں! براہ کرم بُکنگ کی تفصیلات مکمل کریں۔", ms: "Maklumat berjaya disimpan! Sila lengkapkan butiran tempahan anda.", ru: "Данные сохранены! Заполните детали бронирования." }),
			);

			setIsSubmitting(false);
			setIsSaved(true); // show "Saved" and keep button disabled
			onPartOneSubmit(); // Notify parent (will make BookingForm opaque -> normal)
		} catch (error) {
			toast.error(error.message);
			setIsSubmitting(false); // Re-enable button on error
		}
	};

	useEffect(() => {
		fetch(`${API_BASE_URL_NEW}/landing/countries`, { headers: { lang } })
			.then((res) => res.json())
			.then((data) => {
				if (Array.isArray(data)) setCountries(data);
				else if (Array.isArray(data.data)) setCountries(data.data);
			})
			.catch(() => setCountries([]));
	}, [lang]);

	const getCountryName = (id) => {
		const country = countries.find((c) => c.id === id);
		return country ? country.name : "";
	};

	return (
		<div className={compact ? "w-full" : "bg-white rounded-[20px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)] border-[0.8px] border-[rgba(243,244,246,0.6)] w-full"}>
			{/* when save, show floating whatsapp link with prefilled text */}
			{savedWhats && (
				<FixedWhatsLink
					lang={lang}
					packageName={packageName || ""}
					name={savedWhats.name}
					countryName={savedWhats.countryName || ""}
				/>
			)}
			<div className={compact ? "flex flex-col gap-4" : "p-6 flex flex-col gap-8"}>
				{/* Header */}
				<div className={compact ? "flex flex-col items-start justify-between gap-2" : "flex flex-col md:flex-row items-center justify-between gap-2"}>
					<div className="flex flex-col">
						<h3 className={compact ? "text-lg font-semibold tracking-[-0.2px] text-[#3c6652]" : "text-[#3c6652] text-2xl tracking-[-0.24px]"}>
							{mzPick(lang, { ar: "معلوماتك الشخصية", en: "Your Personal Information", fr: "Vos informations personnelles", tr: "Kişisel bilgileriniz", ur: "آپ کی ذاتی معلومات", ms: "Maklumat Peribadi Anda", ru: "Ваши личные данные" })}
						</h3>
						<p className="text-[#4a5565]">
							{mzPick(lang, { ar: "نحتاج بعض المعلومات لإتمام حجزك", en: "We need some information to complete your booking", fr: "Nous avons besoin de quelques informations pour finaliser votre réservation", tr: "Rezervasyonunuzu tamamlamak için bazı bilgilere ihtiyacımız var", ur: "بُکنگ مکمل کرنے کے لیے ہمیں کچھ معلومات درکار ہیں", ms: "Kami memerlukan beberapa maklumat untuk melengkapkan tempahan anda", ru: "Для завершения бронирования нам нужны некоторые данные" })}
						</p>
					</div>
					{!compact && <div className="bg-[rgba(231,211,175,0.2)] border-[0.8px] border-[#e7d3af] rounded-full px-2 py-1">
						<p className="text-[#867957]">
							{mzPick(lang, { ar: "خطوة 1 من 2", en: "Step 1 of 2", fr: "Étape 1 sur 2", tr: "Adım 1 / 2", ur: "مرحلہ 1 از 2", ms: "Langkah 1 daripada 2", ru: "Шаг 1 из 2" })}
						</p>
					</div>}
				</div>

				<Form {...form}>
					<form className={compact ? "flex flex-col gap-3" : "flex flex-col gap-4"}>
						{/* Full Name */}
						<FormField
							control={form.control}
							name="name"
							render={({ field }) => (
								<FormItem>
									<FormLabel className="flex items-center gap-2">
										<User
											className="w-5 h-5 text-[#867957]"
											strokeWidth={1.67}
										/>
										<span className="text-[#364153]">
											{mzPick(lang, { ar: "الاسم الكامل", en: "Full Name", fr: "Nom complet", tr: "Ad soyad", ur: "پورا نام", ms: "Nama Penuh", ru: "Полное имя" })}
										</span>
										<span className="text-[#fb2c36]">*</span>
									</FormLabel>
									<FormControl>
										<Input
											type="text"
											placeholder={
												mzPick(lang, { ar: "أدخل اسمك الكامل", en: "Enter your full name", fr: "Saisissez votre nom complet", tr: "Adınızı ve soyadınızı girin", ur: "اپنا پورا نام درج کریں", ms: "Masukkan nama penuh anda", ru: "Введите полное имя" })
											}
											className="w-full shadow-none bg-gradient-to-b from-[#f8f4ed] to-[#f5f1eb] border-[0.8px] border-[rgba(229,231,235,0.6)] rounded-[18px] p-4 placeholder:text-[#9ca3af]"
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						{/* WhatsApp + Nationality row */}
						<div className={compact ? "flex flex-col gap-3" : "flex flex-col md:flex-row gap-4"}>
							{/* WhatsApp only */}
							<FormField
								control={form.control}
								name="whatsapp"
								render={({ field }) => (
									<FormItem className="flex-1">
										<FormLabel className="text-[#364153]">
											{mzPick(lang, { ar: "رقم الواتساب", en: "WhatsApp Number", fr: "Numéro WhatsApp", tr: "WhatsApp numarası", ur: "واٹس ایپ نمبر", ms: "Nombor WhatsApp", ru: "Номер WhatsApp" })}
											<span className="text-[#fb2c36]"> *</span>
										</FormLabel>
										<FormControl>
											<div
												id="whatsapp"
												data-error-for="whatsapp"
												className="phone-input-book"
												style={{ direction: "ltr" }}
											>
												<PhoneInput
													defaultCountry={
														countryCode ? countryCode.toLowerCase() : "sa"
													}
													value={field.value}
													onChange={field.onChange}
													className=""
													forceDialCode={true}
												/>
											</div>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>

							{/* Nationality combobox (stores country id) */}
							<FormField
								control={form.control}
								name="country_id"
								render={({ field }) => (
									<FormItem className="flex-1">
										<FormLabel className="text-[#364153]">
											{mzPick(lang, { ar: "الجنسية", en: "Nationality", fr: "Nationalité", tr: "Uyruk", ur: "قومیت", ms: "Kewarganegaraan", ru: "Гражданство" })}
											<span id="country_id" className="text-[#fb2c36]">
												{" "}
												*
											</span>
										</FormLabel>

										<Popover
											open={nationalityOpen}
											onOpenChange={setNationalityOpen}
										>
											<PopoverTrigger asChild>
												<Button
													type="button"
													variant="outline"
													role="combobox"
													aria-expanded={nationalityOpen}
													className="h-12 w-full justify-between bg-gradient-to-b from-[#f8f4ed] to-[#f5f1eb] border-[0.8px] border-[rgba(229,231,235,0.6)] rounded-[12px] p-2 text-start"
												>
													{field.value
														? getCountryName(field.value)
														: mzPick(lang, { ar: "اختر الجنسية", en: "Select nationality", fr: "Choisir la nationalité", tr: "Uyruk seçin", ur: "قومیت منتخب کریں", ms: "Pilih kewarganegaraan", ru: "Выберите гражданство" })}
													<ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
												</Button>
											</PopoverTrigger>
											<PopoverContent className="p-0 w-[var(--radix-popover-trigger-width)]">
												<Command>
													<CommandInput
														placeholder={mzPick(lang, { ar: "ابحث...", en: "Search...", fr: "Rechercher…", tr: "Ara...", ur: "تلاش کریں...", ms: "Cari...", ru: "Поиск…" })}
													/>
													<CommandList>
														<CommandEmpty>
															{mzPick(lang, { ar: "لا توجد نتائج", en: "No results found.", fr: "Aucun résultat.", tr: "Sonuç bulunamadı.", ur: "کوئی نتیجہ نہیں ملا۔", ms: "Tiada keputusan ditemui.", ru: "Ничего не найдено." })}
														</CommandEmpty>
														<CommandGroup>
															{countries.map((country) => (
																<CommandItem
																	key={country.id}
																	value={country.name}
																	onSelect={() => {
																		field.onChange(country.id);
																		setNationalityOpen(false);
																	}}
																>
																	<Check
																		className={`mr-2 h-4 w-4 ${field.value === country.id ? "opacity-100" : "opacity-0"}`}
																	/>
																	{country.name}
																</CommandItem>
															))}
														</CommandGroup>
													</CommandList>
												</Command>
											</PopoverContent>
										</Popover>

										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
					</form>
				</Form>

				<Button
					type="button"
					onClick={handlePartOneSubmit}
					disabled={isSubmitting || isSaved}
					className="w-full bg-[#3c6652]"
				>
					{isSubmitting
						? mzPick(lang, { ar: "جار الحفظ...", en: "Saving...", fr: "Enregistrement…", tr: "Kaydediliyor...", ur: "محفوظ ہو رہا ہے...", ms: "Menyimpan...", ru: "Сохранение…" })
						: isSaved
							? mzPick(lang, { ar: "تم الحفظ", en: "Saved", fr: "Enregistré", tr: "Kaydedildi", ur: "محفوظ ہو گیا", ms: "Disimpan", ru: "Сохранено" })
							: mzPick(lang, { ar: "حفظ ومتابعة", en: "Save and Continue", fr: "Enregistrer et continuer", tr: "Kaydet ve devam et", ur: "محفوظ کریں اور جاری رکھیں", ms: "Simpan dan Teruskan", ru: "Сохранить и продолжить" })}
				</Button>
			</div>
		</div>
	);
}
