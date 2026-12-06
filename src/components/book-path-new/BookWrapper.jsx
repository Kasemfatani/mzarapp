"use client";

import { pick as mzPick, dirOf as mzDir } from "@/i18n/locales";
import { getAttributionPayload } from "@/lib/attribution";
import React, { useEffect, useState } from "react";
import { TripSummaryCard } from "@/components/book-path-new/TripSummaryCard";
import { BookingForm } from "@/components/book-path-new/BookingForm";
import { PriceCalculationBox } from "@/components/book-path-new/PriceCalculationBox";
import { CustomerInfoFields } from "@/components/book-path-new/CustomerInfoFields";
import { ActionButtons } from "@/components/book-path-new/ActionButtons";
import PromoCodeSection from "@/components/book-path-new/PromoCodeSection";

import Loading from "@/app/loading";
import { API_BASE_URL } from "@/lib/apiConfig";
import { API_BASE_URL_NEW } from "@/lib/apiConfig";
import { API_BETA_URL } from "@/lib/apiConfig";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { trackBeginCheckout } from "@/lib/analytics";
import { trackAddToCart } from "@/lib/analytics";
import { handleInvalidForm } from "@/lib/formUtils";
import { format, addDays, startOfToday } from "date-fns";
import { parsePhoneNumberFromString } from "libphonenumber-js";
import { getAddonUnitPrice } from "@/lib/addonPricing"; // <-- NEW import
import { getPartnerId } from "@/lib/partnerAttribution";

const STORAGE_KEY = "path.selection";

const getSchema = (lang, max_people_count = 20, min_people_count = 1) => {
	const requiredDate =
		mzPick(lang, { ar: "يرجى اختيار تاريخ", en: "Please select a date", fr: "Veuillez choisir une date", tr: "Lütfen bir tarih seçin", ur: "براہ کرم تاریخ منتخب کریں", ms: "Sila pilih tarikh", ru: "Выберите дату" });
	const requiredTime =
		mzPick(lang, { ar: "يرجى اختيار الوقت", en: "Please choose a time", fr: "Veuillez choisir un horaire", tr: "Lütfen bir saat seçin", ur: "براہ کرم وقت منتخب کریں", ms: "Sila pilih masa", ru: "Выберите время" });
	const reqName = mzPick(lang, { ar: "الاسم مطلوب", en: "Name is required", fr: "Le nom est obligatoire", tr: "Ad zorunludur", ur: "نام درج کرنا ضروری ہے", ms: "Nama diperlukan", ru: "Укажите имя" });
	const reqPhone =
		mzPick(lang, { ar: "رقم الواتساب مطلوب", en: "WhatsApp is required", fr: "Le numéro WhatsApp est obligatoire", tr: "WhatsApp numarası zorunludur", ur: "واٹس ایپ نمبر ضروری ہے", ms: "Nombor WhatsApp diperlukan", ru: "Укажите номер WhatsApp" });
	const reqVehicle = mzPick(lang, { ar: "المركبة مطلوبة", en: "Vehicle is required", fr: "Le véhicule est obligatoire", tr: "Araç seçimi zorunludur", ur: "گاڑی منتخب کرنا ضروری ہے", ms: "Kenderaan diperlukan", ru: "Выберите автомобиль" });
	// new localized address messages
	const reqAddress = mzPick(lang, { ar: "العنوان مطلوب", en: "Address is required", fr: "L'adresse est obligatoire", tr: "Adres zorunludur", ur: "پتہ درج کرنا ضروری ہے", ms: "Alamat diperlukan", ru: "Укажите адрес" });
	const reqLat =
		mzPick(lang, { ar: "إحداثيات خط العرض مطلوبة", en: "Latitude is required", fr: "La latitude est obligatoire", tr: "Enlem zorunludur", ur: "عرض بلد ضروری ہے", ms: "Latitud diperlukan", ru: "Укажите широту" });
	const reqLng =
		mzPick(lang, { ar: "إحداثيات خط الطول مطلوبة", en: "Longitude is required", fr: "La longitude est obligatoire", tr: "Boylam zorunludur", ur: "طول بلد ضروری ہے", ms: "Longitud diperlukan", ru: "Укажите долготу" });

	return z.object({
		name: z.string().min(1, reqName).max(100),
		whatsapp: z.string().min(7, reqPhone),
		date: z
			.date({ invalid_type_error: requiredDate, required_error: requiredDate })
			.refine(Boolean, { message: requiredDate }),
		time: z
			.object(
				{ id: z.any(), name: z.string() },
				{ invalid_type_error: requiredTime, required_error: requiredTime },
			)
			.refine((v) => v && v.id && v.name, { message: requiredTime }),
		vehicle: z
			.object(
				{
					id: z.any(),
					name: z.string(),
					number_of_seats: z.number().optional(),
					web_price: z.any().optional(),
					express_price: z.any().optional(),
				},
				{ invalid_type_error: reqVehicle, required_error: reqVehicle },
			)
			.nullable()
			.refine((v) => v && v.id, {
				message: mzPick(lang, { ar: "اختر المركبة", en: "Please select vehicle", fr: "Veuillez choisir un véhicule", tr: "Lütfen bir araç seçin", ur: "براہ کرم گاڑی منتخب کریں", ms: "Sila pilih kenderaan", ru: "Выберите автомобиль" }),
			}),
		people: z.coerce.number().int().min(1).max(max_people_count).default(1),
		is_express: z.boolean().default(false),
		add_ons: z.array(z.number()).default([]),
		// new address fields (strings)
		// address_name: z.string().min(1, reqAddress),
		// address_lat: z.string().min(1, reqLat),
		// address_lng: z.string().min(1, reqLng),
	});
};

export default function BookTourPage({
	lang,
	busData,
	disabledDays = [],
	isSaudi = true,
	countryCode = "SA",
}) {
	const [leftSeats, setLeftSeats] = useState(null);
	const [loading, setLoading] = useState(false);
	const [selectedAddons, setSelectedAddons] = useState([]);
	const [promoCode, setPromoCode] = useState("");
	const [promoApplied, setPromoApplied] = useState(false);
	const [promoDiscountPercent, setPromoDiscountPercent] = useState(0);
	// availability state
	const [availability, setAvailability] = useState({
		status: true,
		message: "",
	});
	const [isPartOneSubmitted, setIsPartOneSubmitted] = useState(false);

	// console.log("BookWrapper busData:", busData);

	const today = startOfToday();
	const defaultDate = addDays(today, 1);

	const form = useForm({
		resolver: zodResolver(
			getSchema(
				lang || "en",
				busData?.max_people_count ?? 20,
				busData?.min_people_count ?? 1,
			),
		),
		defaultValues: {
			name: "",
			whatsapp: "",
			date: undefined,
			time: undefined,
			vehicle: undefined,
			people: busData?.min_people_count ?? 1,
			is_express: false,
			add_ons: [],
			// new address defaults
			// address_name: "",
			// address_lat: "",
			// address_lng: "",
		},
		shouldFocusError: false,
		mode: "onSubmit",
	});

	useEffect(() => {
		if (!busData) return;
		trackAddToCart({
			busData,
		});
	}, []);

	// sync selectedAddons state into form.add_ons
	useEffect(() => {
		form.setValue("add_ons", selectedAddons);
		// eslint-disable-next-line
	}, [selectedAddons]);

	useEffect(() => {
		if (busData?.min_people_count) {
			form.setValue("people", busData.min_people_count);
		}
		// eslint-disable-next-line
	}, [busData?.min_people_count]);

	useEffect(() => {
		const subscription = form.watch((values, { name }) => {
			if (name === "vehicle") {
				const v = form.getValues();
				const vehicle = v.vehicle;
				if (vehicle?.number_of_seats) {
					const currentPeople = v.people || 1;
					if (currentPeople > vehicle.number_of_seats) {
						form.setValue("people", vehicle.number_of_seats);
					}
				}
			}
		});
		return () => subscription.unsubscribe?.();
	}, [form]);

	// store promo_code from URL params (overwrites existing partnerPromoCode)
	useEffect(() => {
		if (typeof window === "undefined") return;
		const params = new URLSearchParams(window.location.search);
		const promoFromUrl = params.get("promo_code");
		if (promoFromUrl) {
			localStorage.setItem("partnerPromoCode", promoFromUrl);
		}
	}, []);

	// Availability check when date + time change (GET)
	useEffect(() => {
		const sub = form.watch((values, { name }) => {
			if (name === "date" || name === "time") {
				const v = form.getValues();
				if (v.date && v.time?.id && busData?.id) {
					const params = new URLSearchParams({
						package_id: busData.id,
						date: format(v.date, "yyyy-MM-dd"),
						time_id: v.time.id,
					});
					fetch(
						`${API_BASE_URL_NEW}/landing/trip/check-availability?${params.toString()}`,
						{
							method: "GET",
							headers: { lang: lang || "en" },
						},
					)
						.then((res) => res.json())
						.then((data) => {
							// expect { status: boolean, message: string, data: null|... }
							if (data?.status === false) {
								setAvailability({
									status: false,
									message:
										data?.message ||
										(mzPick(lang, { ar: "الاختيار غير متاح، يرجى تغيير التاريخ أو الوقت.", en: "Selected date/time is not available — please change date or time.", fr: "La date ou l'heure choisie n'est pas disponible — veuillez modifier la date ou l'heure.", tr: "Seçilen tarih/saat müsait değil — lütfen tarihi veya saati değiştirin.", ur: "منتخب تاریخ/وقت دستیاب نہیں — براہ کرم تاریخ یا وقت تبدیل کریں۔", ms: "Tarikh/masa yang dipilih tidak tersedia — sila tukar tarikh atau masa.", ru: "Выбранные дата или время недоступны — измените дату или время." })),
								});
							} else {
								setAvailability({ status: true, message: "" });
							}
						})
						.catch(() =>
							setAvailability({
								status: true,
								message: "",
							}),
						);
				} else {
					// clear availability message when no date/time selected
					setAvailability({ status: true, message: "" });
				}
			}
		});
		return () => sub.unsubscribe?.();
	}, [form, busData, lang]);

	const onConfirm = (method) =>
		form.handleSubmit(
			async (values) => {
				try {
					setLoading(true); // set loading true on submit
					const partnerId = getPartnerId();
					const selection = {
						date: format(values.date, "yyyy-MM-dd"),
						time: values.time,
						vehicle: values.vehicle,
						tour_id: busData?.id,
						people: values.people,
						is_express: values.is_express,
						add_ons: values.add_ons || selectedAddons,
						...(partnerId ? { partner_id: partnerId } : {}),
						// optional store address
						// address_name: values.address_name,
						// address_lat: values.address_lat,
						// address_lng: values.address_lng,
					};
					localStorage.setItem(STORAGE_KEY, JSON.stringify(selection));

					const whatsappParsed = parsePhoneNumberFromString(
						values.whatsapp || "",
					);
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
						phone: null,
						whatsapp,
						phone_country_code: null,
						whatsapp_country_code,
						package_id: busData?.id,
						date: selection.date,
						time_id: selection.time?.id,
						transportation_type_id: selection.vehicle?.id,
						people_count: selection.people,
						payment_type: method === "cash" ? "cash" : "online",
						promo_code: promoApplied ? promoCode : null, // <-- include promo
						...(partnerId ? { partner_id: partnerId } : {}),
						add_ons: values.add_ons || selectedAddons,
						is_express: !!values.is_express,
						// new address fields in payload
						// address_name: values.address_name,
						// address_lat: String(values.address_lat),
						// address_lng: String(values.address_lng),
					};
					console.log("Booking payload:", payload);

					const res = await fetch(`${API_BASE_URL_NEW}/landing/trip/booking`, {
						method: "POST",
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({ ...payload, attribution: getAttributionPayload() }),
					});
					const json = await res.json();

					if (!res.ok || !json.status) {
						toast.error(
							mzPick(lang, { ar: "حدث خطأ أثناء إرسال المعلومات", en: "Something went wrong sending the info", fr: "Une erreur s'est produite lors de l'envoi des informations", tr: "Bilgiler gönderilirken bir hata oluştu", ur: "معلومات بھیجتے وقت کوئی خرابی پیش آئی", ms: "Berlaku ralat semasa menghantar maklumat", ru: "Не удалось отправить данные" }),
						);
						return;
					}

					const { trip_id, customer_id, ref_no } = json.data || {};

					const cartId = `${ref_no}_${Date.now()}`;

					const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
					localStorage.setItem(
						STORAGE_KEY,
						JSON.stringify({
							...stored,
							trip_id,
							customer_id,
							ref_no,
							cart_id: cartId,
							customer_name: values.name,
							customer_whatsapp: whatsapp_country_code + whatsapp,
						}),
					);

					// Compute payment amount (must match PriceCalculationBox)
					const vehicle = values.vehicle;
					const vehicleId = vehicle?.id;
					const isExpressVal = !!values.is_express;

					const rawBase = Number(
						isExpressVal
							? (vehicle?.express_price ?? vehicle?.web_price ?? 0)
							: (vehicle?.web_price ?? 0),
					);

					const peopleCount = Number(values.people || 1);

					const selectedAddonsArray =
						(values.add_ons && values.add_ons.length
							? values.add_ons
							: selectedAddons) || [];

					const addonsTotal = selectedAddonsArray.reduce((sum, id) => {
						const a = (busData?.add_ons || []).find((x) => x.id === id);
						if (!a) return sum;

						const unitPrice = getAddonUnitPrice(a, vehicleId);
						const multiplier = a.allow_multiple ? peopleCount : 1;

						return sum + unitPrice * multiplier;
					}, 0);

					// apply promo discount on the base unit only
					const discountAmount = Number(
						((promoDiscountPercent / 100) * rawBase).toFixed(2),
					);
					const baseUnit = Number((rawBase - discountAmount).toFixed(2));

					// Standard Cash Calculation
					const totalBeforeTax = Number((baseUnit + addonsTotal).toFixed(2));
					const taxRate = Number(busData?.tax ?? 0);
					const taxAmount = Number((taxRate * totalBeforeTax).toFixed(2));
					let finalTotal = Number((totalBeforeTax + taxAmount).toFixed(2));

					// Apply 5% discount if paying online (Calculated on Base)
					if (method === "online") {
						// 1. Calculate 5% discount on the Raw Base
						const onlineDiscount = Number((rawBase * 0.05).toFixed(2));

						// 2. New Taxable Base = (RawBase + Addons) - PromoDiscount - OnlineDiscount
						const onlineTaxable = Number(
							(rawBase + addonsTotal - discountAmount - onlineDiscount).toFixed(
								2,
							),
						);

						// 3. New Tax
						const onlineTax = Number((taxRate * onlineTaxable).toFixed(2));

						// 4. New Total
						finalTotal = Number((onlineTaxable + onlineTax).toFixed(2));

						console.log(
							"Applying 5% Online Discount (On Base).",
							"Raw Base:",
							rawBase,
							"Online Discount (5%):",
							onlineDiscount,
							"Promo Discount:",
							discountAmount,
							"New Taxable:",
							onlineTaxable,
							"New Tax:",
							onlineTax,
							"New Final Total:",
							finalTotal,
						);
					}

					// persist useful info for success page analytics / debugging
					try {
						const storedPrev = JSON.parse(
							localStorage.getItem(STORAGE_KEY) || "{}",
						);
						localStorage.setItem(
							STORAGE_KEY,
							JSON.stringify({
								...storedPrev,
								bus_id: busData?.id ?? storedPrev.bus_id,
								bus_name: busData?.name ?? storedPrev.bus_name,
								bus_type: busData?.type ?? storedPrev.bus_type,
								finalTotal,
								promoCode: promoCode || storedPrev.promoCode || "",
								tax: taxAmount,
								people: selection.people || storedPrev.people || 1,
							}),
						);
					} catch (e) {
						// ignore localStorage errors
					}

					// fire add_to_cart before starting payment (for GA4)
					try {
						trackBeginCheckout({
							busData,
							finalTotal,
							promoCode,
							quantity: selection.people || 1,
							currency: "SAR",
						});
					} catch (e) {
						// non-blocking if analytics fails
						console.warn("trackBeginCheckout failed", e);
					}
					if (finalTotal == 0) {
						// free booking -> redirect to success page with free tranRef
						setLoading(false);
						window.location.href = `/book-path-success?status=success&tranRef=free`;
						return;
					}

					// Cash booking: skip payment gateway
					if (method === "cash") {
						setLoading(false);
						window.location.href = `/book-path-success?status=success&tranRef=cash`;
						return;
					}

					console.log(
						"Starting ClickPay payment for amount (finalTotal):",
						finalTotal,
						{
							baseUnit,
							addonsTotal,
							totalBeforeTax,
							taxRate,
							taxAmount,
							peopleCount,
						},
					);

					const clickpayRes = await fetch("/api/pay/clickpay/init", {
						method: "POST",
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({
							amount: finalTotal,
							lang,
							cart_id: cartId,
							customer_details: {
								name: "",
								email: "customer@gmail.com",
								whatsapp: whatsapp_country_code + whatsapp,
							},
							successPath: "/book-path-success",
							failPath: `/book-path/${busData?.id}`,
						}),
					});
					const clickpayJson = await clickpayRes.json();
					if (!clickpayRes.ok || !clickpayJson?.paymentUrl) {
						toast.error(
							clickpayJson?.error ||
								(mzPick(lang, { ar: "فشل بدء الدفع", en: "Failed to start payment", fr: "Impossible de lancer le paiement", tr: "Ödeme başlatılamadı", ur: "ادائیگی شروع نہیں ہو سکی", ms: "Gagal memulakan pembayaran", ru: "Не удалось начать оплату" })),
						);
						return;
					}
					window.location.href = clickpayJson.paymentUrl;
				} catch (e) {
					console.error("Booking or ClickPay error", e);
					toast.error(
						mzPick(lang, { ar: "فشل إرسال المعلومات أو بدء الدفع", en: "Failed to send info or start payment", fr: "Impossible d'envoyer les informations ou de lancer le paiement", tr: "Bilgiler gönderilemedi veya ödeme başlatılamadı", ur: "معلومات بھیجنا یا ادائیگی شروع کرنا ممکن نہیں ہوا", ms: "Gagal menghantar maklumat atau memulakan pembayaran", ru: "Не удалось отправить данные или начать оплату" }),
					);
				} finally {
					setLoading(false); // reset loading if error occurs
				}
			},
			(errors) => {
				// scroll / focus first invalid field
				if (typeof window !== "undefined") handleInvalidForm(form, errors);
			},
		);

	// Two explicit handlers
	const onPayNow = onConfirm("online");
	const onPayCash = onConfirm("cash");

	const onCancel = () => {
		if (typeof window !== "undefined") window.history.back();
	};

	if (loading) return <Loading />;

	const people = form.watch("people") || 1;
	const selectedVehicle = form.watch("vehicle");
	const vehicleMaxSeats = selectedVehicle?.number_of_seats ?? null;
	const isExpress = form.watch("is_express") || false; // <-- watch

	return (
		<div className={mzDir(lang)}>
			<div className=" bg-[#fafbfc] py-8">
				<div className="max-w-7xl mx-auto px-4">
					<div className="flex flex-col-reverse md:flex-row  gap-8 md:gap-12">
						{/* Booking Flow */}
						<div className="md:w-[60%] flex flex-col gap-6">
							<CustomerInfoFields
								lang={lang}
								form={form}
								countryCode={countryCode}
								packageId={busData?.id}
								onPartOneSubmit={() => setIsPartOneSubmitted(true)}
								packageName={busData?.name}
							/>

							<div
								className={`transition-opacity duration-500 ${
									isPartOneSubmitted ? "opacity-100" : "opacity-40"
								} `}
							>
								<BookingForm
									lang={lang}
									form={form}
									times={busData.times}
									busId={busData.id}
									minSeats={1}
									disabledDays={disabledDays}
									data={busData}
									addons={busData.add_ons ?? []}
									selectedAddons={selectedAddons}
									setSelectedAddons={setSelectedAddons}
									vehicleMaxSeats={vehicleMaxSeats}
									availability={availability}
									isSaudi={isSaudi}
								/>
							</div>

							{/* Promo section (after form) */}
							<PromoCodeSection
								lang={lang}
								value={promoCode}
								onApplied={({ code, discountPercent }) => {
									setPromoCode(code);
									setPromoApplied(true);
									setPromoDiscountPercent(discountPercent);
								}}
								onCleared={() => {
									setPromoCode("");
									setPromoApplied(false);
									setPromoDiscountPercent(0);
								}}
								promo_type="trip"
							/>

							<PriceCalculationBox
								vehicle={selectedVehicle}
								addons={busData.add_ons ?? []}
								selectedAddons={selectedAddons}
								people={people}
								isExpress={isExpress}
								lang={lang}
								tax={typeof busData?.tax === "number" ? busData.tax : 0}
								promoDiscountPercent={promoDiscountPercent} // <-- pass discount
								isSaudi={isSaudi}
							/>

							<ActionButtons
								onConfirm={onPayNow}
								onPayCash={onPayCash}
								onCancel={onCancel}
								lang={lang}
							/>
						</div>

						{/* Trip Summary */}
						<div className="md:w-[40%] flex flex-col gap-6">
							<TripSummaryCard
								imageUrl={busData.image}
								location={busData.city}
								rating={busData.rating}
								reviewCount={busData.rating_count}
								title={busData.name}
								subtitle={
									busData.short_description ? busData.short_description : ""
								}
								duration={busData.duration}
								maxPeople={busData.max_people_count}
								price={busData.price}
								minPeople={busData.min_people_count}
								lang={lang}
							/>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
