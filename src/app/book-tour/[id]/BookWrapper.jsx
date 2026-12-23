"use client";

import { pick as mzPick, dirOf as mzDir } from "@/i18n/locales";
import { getAttributionPayload } from "@/lib/attribution";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { TripSummaryCard } from "@/components/book-components/TripSummaryCard";
import { BookingForm } from "@/components/book-components/BookingForm";
import { PriceCalculationBox } from "@/components/book-components/PriceCalculationBox";
import { CustomerInfoFields } from "@/components/book-components/CustomerInfoFields";
import { ActionButtons } from "@/components/book-components/ActionButtons";

import Loading from "@/app/loading";
import { API_BASE_URL } from "@/lib/apiConfig";
import { API_BASE_URL_NEW } from "@/lib/apiConfig";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
// add analytics import
import { trackBeginCheckout } from "@/lib/analytics";
import { trackAddToCart } from "@/lib/analytics";
import { handleInvalidForm } from "@/lib/formUtils";
import { format, addDays, startOfToday } from "date-fns";
import { parsePhoneNumberFromString } from "libphonenumber-js";
import PromoCodeSection from "@/components/book-path-new/PromoCodeSection";
import BusTripBookingCard from "@/components/trip-detail/bus/BusTripBookingCard";
import { BUS_CASH_FEE_SAR, getBusAdultGroup, getBusTripQuote } from "@/components/trip-detail/bus/busTripPricing";
import { getPartnerId } from "@/lib/partnerAttribution";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";

const STORAGE_KEY = "bookTour.selection";

const getSchema = (lang, max_people_count = 20) => {
	const requiredDate =
		mzPick(lang, { ar: "يرجى اختيار تاريخ", en: "Please select a date", fr: "Veuillez choisir une date", tr: "Lütfen bir tarih seçin", ur: "براہ کرم تاریخ منتخب کریں", ms: "Sila pilih tarikh", ru: "Выберите дату" });
	const requiredTime =
		mzPick(lang, { ar: "يرجى اختيار الوقت", en: "Please choose a time", fr: "Veuillez choisir un horaire", tr: "Lütfen bir saat seçin", ur: "براہ کرم وقت منتخب کریں", ms: "Sila pilih masa", ru: "Выберите время" });
	const requiredMeet =
		mzPick(lang, { ar: "يرجى اختيار نقطة التجمع", en: "Please select a meeting point", fr: "Veuillez choisir un point de rendez-vous", tr: "Lütfen bir buluşma noktası seçin", ur: "براہ کرم ملاقات کی جگہ منتخب کریں", ms: "Sila pilih tempat pertemuan", ru: "Выберите место встречи" });
	const reqName = mzPick(lang, { ar: "الاسم مطلوب", en: "Name is required", fr: "Le nom est obligatoire", tr: "Ad zorunludur", ur: "نام درج کرنا ضروری ہے", ms: "Nama diperlukan", ru: "Укажите имя" });
	const reqPhone =
		mzPick(lang, { ar: "رقم الواتساب مطلوب", en: "WhatsApp is required", fr: "Le numéro WhatsApp est obligatoire", tr: "WhatsApp numarası zorunludur", ur: "واٹس ایپ نمبر ضروری ہے", ms: "Nombor WhatsApp diperlukan", ru: "Укажите номер WhatsApp" });

	return z
		.object({
			name: z.string().min(1, reqName).max(100),
			whatsapp: z.string().min(7, reqPhone),
			country_id: z.number().optional(),
			date: z
				.date({
					invalid_type_error: requiredDate,
					required_error: requiredDate,
				})
				.refine(Boolean, { message: requiredDate }),
			time: z
				.object(
					{ id: z.any(), name: z.string() },
					{ invalid_type_error: requiredTime, required_error: requiredTime },
				)
				.refine((v) => v && v.id && v.name, { message: requiredTime }),
			meetingPoint: z
				.object(
					{ id: z.any(), name: z.string() },
					{ invalid_type_error: requiredMeet, required_error: requiredMeet },
				)
				.refine((v) => v && v.id && v.name, { message: requiredMeet }),
			people: z.coerce.number().int().min(1).max(max_people_count).default(1),
			// new: per-age-group quantities
			group_age_counts: z
				.array(
					z.object({
						id: z.coerce.number(),
						quantity: z.coerce.number().int().min(0),
					}),
				)
				.default([]),
		})
		.refine(
			(vals) =>
				(vals.group_age_counts || []).reduce(
					(s, r) => s + Number(r.quantity || 0),
					0,
				) > 0,
			{
				path: ["group_age_counts"],
				message:
					mzPick(lang, { ar: "يرجى إضافة شخص واحد على الأقل", en: "Please add at least one person", fr: "Veuillez ajouter au moins une personne", tr: "Lütfen en az bir kişi ekleyin", ur: "براہ کرم کم از کم ایک فرد شامل کریں", ms: "Sila tambah sekurang-kurangnya seorang", ru: "Добавьте хотя бы одного человека" }),
			},
		);
};

export default function BookTourPage({
	busData,
	lang,
	isSaudi = true,
	countryCode = "SA",
	variant = "default",
	selectedDeparture = "evening",
	onDepartureChange,
}) {
	const isSidebar = variant === "sidebar";
	const agePrices = busData?.group_age_prices || [];
	const adultGroup = getBusAdultGroup(agePrices);
	const [leftSeats, setLeftSeats] = useState(null);
	const [loading, setLoading] = useState(false);
	const [disabledDays, setDisabledDays] = useState([0, 1, 2, 3, 4, 5, 6]);
	const [dayTimes, setDayTimes] = useState([]);

	// promo state (used by PromoCodeSection and PriceCalculationBox)
	const [promoCode, setPromoCode] = useState("");
	const [promoApplied, setPromoApplied] = useState(false);
	const [promoDiscountPercent, setPromoDiscountPercent] = useState(0);
	const [paymentMethod, setPaymentMethod] = useState("online");
	const [duplicateBooking, setDuplicateBooking] = useState(null);
	const [duplicatePaymentMethod, setDuplicatePaymentMethod] = useState(null);
	// One booking per tap: a second tap (or a tap while we leave for the payment page) does nothing.
	const submittingRef = useRef(false);
	const clearBusPromo = useCallback(() => {
		setPromoCode("");
		setPromoApplied(false);
		setPromoDiscountPercent(0);
	}, []);

	const [isPartOneSubmitted, setIsPartOneSubmitted] = useState(false);

	// helpers to convert between Day indexes and slugs coming from API
	const slugToIndex = {
		Sun: 0,
		Mon: 1,
		Tue: 2,
		Wed: 3,
		Thu: 4,
		Fri: 5,
		Sat: 6,
	};
	const indexToSlug = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

	// Show toast if payment failed
	useEffect(() => {
		function getQueryParams() {
			if (typeof window !== "undefined") {
				const params = new URLSearchParams(window.location.search);
				if (params.get("status") === "failed") {
					toast.error(
						mzPick(lang, { ar: "فشلت عملية الدفع. يرجى المحاولة مرة أخرى.", en: "Payment failed. Please try again.", fr: "Le paiement a échoué. Veuillez réessayer.", tr: "Ödeme başarısız oldu. Lütfen tekrar deneyin.", ur: "ادائیگی ناکام ہو گئی۔ براہ کرم دوبارہ کوشش کریں۔", ms: "Pembayaran gagal. Sila cuba lagi.", ru: "Оплата не прошла. Попробуйте ещё раз." }),
					);
				}
			}
		}
		if (lang) getQueryParams();
	}, []);

	// On the booking page, opening it is the add_to_cart. Inside the experience page
	// (sidebar form), it counts only once the visitor starts using the form.
	const cartTracked = useRef(false);
	const trackCartOnce = () => {
		if (cartTracked.current || !busData) return;
		cartTracked.current = true;
		trackAddToCart({ busData, finalTotal: Number(busData?.start_price) || 0 });
	};
	useEffect(() => {
		if (!isSidebar) trackCartOnce();
	}, []);

	// store promo_code from URL params (overwrites existing partnerPromoCode)
	useEffect(() => {
		if (typeof window === "undefined") return;
		const params = new URLSearchParams(window.location.search);
		const promoFromUrl = params.get("promo_code");
		if (promoFromUrl) {
			localStorage.setItem("partnerPromoCode", promoFromUrl);
		}
	}, []);

	const today = startOfToday();
	const defaultDate = addDays(today, 1);

	// The bus detail page charges adults only; under-12 child counts stay out of this flow.
	const seedCounts =
		(busData?.group_age_prices || []).map((g, idx) => ({
			id: g.id,
			quantity: isSidebar
				? String(g.id) === String(adultGroup?.id) ? 1 : 0
				: idx === 0 ? 1 : 0,
		})) || [];

	const form = useForm({
		resolver: zodResolver(getSchema(
			lang || "en",
			isSidebar ? Number(leftSeats ?? busData?.max_people_count ?? 45) : leftSeats ?? 20,
		)),
		defaultValues: {
			date: undefined,
			time: undefined,
			meetingPoint: undefined,
			people: seedCounts.reduce((s, r) => s + r.quantity, 0) || 1,
			// new
			group_age_counts: seedCounts,

			name: "",
			whatsapp: "",
			country_id: undefined,
		},
		shouldFocusError: false,
		mode: "onSubmit",
	});

	useEffect(() => {
		if (!isSidebar || form.getValues("meetingPoint")) return;
		const points = busData?.gathering_points || [];
		if (points.length === 1) {
			form.setValue("meetingPoint", { id: points[0].id, name: points[0].name });
		}
	}, [form, isSidebar, busData]);

	// keep people = sum(group_age_counts)
	useEffect(() => {
		const sub = form.watch((values, { name }) => {
			if (name === "group_age_counts") {
				const total =
					(values.group_age_counts || []).reduce(
						(s, r) => s + Number(r.quantity || 0),
						0,
					) || 0;
				form.setValue("people", Math.max(1, total), { shouldValidate: true });
			}
		});
		return () => sub.unsubscribe?.();
	}, [form]);

	// Availability check when date + time change
	useEffect(() => {
		const sub = form.watch((values, { name }) => {
			if (name === "date" || name === "time" || name === "meetingPoint") {
				const v = form.getValues();
				if (v.date && v.time?.id && busData?.id && v.meetingPoint?.id) {
					const params = new URLSearchParams({
						bus_id: busData.id,
						date: format(v.date, "yyyy-MM-dd"),
						time_id: v.time.id,
						gathering_point_id: v.meetingPoint.id,
					});
					fetch(
						`${API_BASE_URL_NEW}/landing/landing-bus-trip/check-availability?${params.toString()}`,
						{
							method: "GET",
							headers: { lang: lang || "en" },
						},
					)
						.then((res) => res.json())
						.then((data) => {
							if (data.status && data.data) {
								setLeftSeats(data.data.left_seats);
							} else {
								setLeftSeats(null);
							}
						})
						.catch(() => setLeftSeats(null));
				} else {
					setLeftSeats(null);
				}
			}
		});
		return () => sub.unsubscribe?.();
	}, [form, busData, lang]);

	// Recompute disabledDays and times when meetingPoint or date changes
	useEffect(() => {
		const subscription = form.watch((values, { name }) => {
			const selectedPoint = (busData?.gathering_points || []).find(
				(p) => p.id === values.meetingPoint?.id,
			);

			// If meeting point changed: compute allowed days and reset time
			if (name === "meetingPoint" && selectedPoint) {
				// allowed day indexes from this meeting point
				const allowed = (selectedPoint.days || [])
					.map((d) => slugToIndex[d.slug])
					.filter((n) => typeof n === "number");
				const all = [0, 1, 2, 3, 4, 5, 6];
				setDisabledDays(all.filter((i) => !allowed.includes(i)));

				// clear previously selected time
				form.setValue("time", undefined, { shouldValidate: false });

				// if a date is already chosen, recompute that day's times
				if (values.date) {
					const dayIdx = values.date.getDay();
					const slug = indexToSlug[dayIdx];
					const day = (selectedPoint.days || []).find((d) => d.slug === slug);
					setDayTimes(day?.times || []);
				} else {
					setDayTimes([]);
				}
			}

			// If date changed: compute times for that weekday from the selected meeting point
			if (name === "date") {
				if (selectedPoint && values.date) {
					const dayIdx = values.date.getDay();
					const slug = indexToSlug[dayIdx];
					const day = (selectedPoint.days || []).find((d) => d.slug === slug);
					setDayTimes(day?.times || []);
					// clear time if current selected time is not in the new list
					const hasSelected =
						values.time &&
						(day?.times || []).some((t) => t.id === values.time.id);
					if (!hasSelected) {
						form.setValue("time", undefined, { shouldValidate: false });
					}
				} else {
					setDayTimes([]);
				}
			}
		});
		return () => subscription.unsubscribe?.();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [form, busData]);

	const onConfirm = (method, skipDuplicateCheck = false) =>
		form.handleSubmit(
			async (values) => {
				if (submittingRef.current) return;
				submittingRef.current = true;
				let leavingPage = false;
				const submittedAgeCounts = isSidebar
					? (values.group_age_counts || [])
							.filter((row) => String(row.id) === String(adultGroup?.id))
							.map((row) => ({ ...row, quantity: Number(row.quantity || 0) }))
					: values.group_age_counts || [];
				const bookingValues = isSidebar
					? {
							...values,
							people: submittedAgeCounts.reduce((sum, row) => sum + row.quantity, 0),
							group_age_counts: submittedAgeCounts,
						}
					: values;

				// prevent booking when requested people > available seats
				if (
					typeof leftSeats === "number" &&
					Number(bookingValues.people || 0) > Number(leftSeats)
				) {
					toast.error(
						mzPick(lang, { ar: `الحد الأقصى للمقاعد المتاحة هو ${leftSeats}`, en: `Available seats limit is ${leftSeats}`, fr: `Le nombre maximal de places disponibles est ${leftSeats}`, tr: `Mevcut koltuk sınırı ${leftSeats}`, ur: `دستیاب نشستوں کی حد ${leftSeats} ہے`, ms: `Had tempat duduk yang tersedia ialah ${leftSeats}`, ru: `Максимум доступных мест: ${leftSeats}` }),
					);
					submittingRef.current = false;
					return;
				}

				try {
					setLoading(true); // set loading true on submit
					const partnerId = getPartnerId();
					const selection = {
						date: format(values.date, "yyyy-MM-dd"),
						time: values.time,
						meetingPoint: values.meetingPoint,
						lang,
						bus_id: busData?.id,
						people: bookingValues.people,
						paymentMethod: method,
						cashFeeSAR: isSidebar && method === "cash" ? BUS_CASH_FEE_SAR : 0,
						pricingMode: isSidebar ? "trip-96-reference" : "legacy",
						// store age counts
						group_age_counts: bookingValues.group_age_counts,
						...(partnerId ? { partner_id: partnerId } : {}),
					};

					// Parse whatsapp using PhoneInput value (already full international)
					// --- Add whatsapp_country_code and strip leading zero ---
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

					if (!skipDuplicateCheck) {
						const params = new URLSearchParams({
							bus_id: String(busData?.id || ""),
							date: selection.date,
							whatsapp,
						});
						const checkResponse = await fetch(
							`${API_BASE_URL_NEW}/landing/landing-bus-trip/check-customer-booking?${params.toString()}`,
							{ headers: { Accept: "application/json", lang: lang || "en" } },
						);
						let checkResult;
						try {
							checkResult = await checkResponse.json();
						} catch {
							throw new Error("duplicate_check_failed");
						}

						if (!checkResponse.ok) {
							throw new Error("duplicate_check_failed");
						}
						if (checkResult?.status === false && checkResult?.data && typeof checkResult.data === "object") {
							setDuplicateBooking(checkResult.data);
							setDuplicatePaymentMethod(method);
							return;
						}
						if (checkResult?.status !== true || checkResult?.data != null) {
							throw new Error("duplicate_check_failed");
						}
					}
					localStorage.setItem(STORAGE_KEY, JSON.stringify(selection));

					if (isSidebar) {
						const customerResponse = await fetch(
							`${API_BASE_URL_NEW}/landing/customer/add`,
							{
								method: "POST",
								headers: { "Content-Type": "application/json", lang: lang || "en" },
								body: JSON.stringify({
									name: bookingValues.name,
									whatsapp,
									whatsapp_country_code,
									package_id: busData?.id,
								}),
							},
						);
						const customerResult = await customerResponse.json();
						if (!customerResponse.ok || !customerResult?.status) {
							throw new Error(
								customerResult?.message ||
									(mzPick(lang, { ar: "تعذر حفظ معلومات الحجز", en: "Could not save your booking details.", fr: "Impossible d'enregistrer les détails de votre réservation.", tr: "Rezervasyon bilgileriniz kaydedilemedi.", ur: "آپ کی بکنگ کی تفصیلات محفوظ نہیں ہو سکیں۔", ms: "Butiran tempahan anda tidak dapat disimpan.", ru: "Не удалось сохранить данные бронирования." })),
							);
						}
					}

					// Build booking payload (+ group_age_counts)
					const payload = {
						name: bookingValues.name,
						phone: null,
						whatsapp,
						phone_country_code: null,
						whatsapp_country_code,
						bus_id: busData?.id,
						date: selection.date,
						time_id: selection.time?.id,
						gathering_point_id: Number(selection.meetingPoint?.id),
						people_count: selection.people,
						payment_method: method === "cash" ? "cash" : "online",
						...(!isSidebar ? { country_id: values.country_id } : {}),

						promo_code: promoCode ? promoCode : null,
						group_age_counts: bookingValues.group_age_counts.map((r) => ({
							id: Number(r.id),
							quantity: Number(r.quantity || 0),
						})),
						...(partnerId ? { partner_id: partnerId } : {}),
					};
					console.log("Booking payload:", payload);

					const res = await fetch(
						`${API_BASE_URL_NEW}/landing/landing-bus-trip/booking`,
						{
							method: "POST",
							headers: { "Content-Type": "application/json" },
							body: JSON.stringify({ ...payload, attribution: getAttributionPayload() }),
						},
					);
					const json = await res.json();

					if (!res.ok || !json.status) {
						toast.error(
							mzPick(lang, { ar: "حدث خطأ أثناء إرسال المعلومات", en: "Something went wrong sending the info", fr: "Une erreur s'est produite lors de l'envoi des informations", tr: "Bilgiler gönderilirken bir hata oluştu", ur: "معلومات بھیجتے وقت کوئی خرابی پیش آئی", ms: "Berlaku ralat semasa menghantar maklumat", ru: "Не удалось отправить данные" }),
						);
						return;
					}

					const { trip_id, customer_id, process_id, ticket } = json.data || {};

					const cartId = `${process_id}_${Date.now()}`;

					const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
					localStorage.setItem(
						STORAGE_KEY,
						JSON.stringify({
							...stored,
							trip_id,
							customer_id,
							process_id,
							cart_id: cartId,
							ticket,
							// customer_email: values.email,
							customer_name: bookingValues.name,
							customer_whatsapp: whatsapp_country_code + whatsapp,
						}),
					);

					// Payment amount: keep the legacy calculation for standalone booking pages;
					// the integrated trip-96 page uses its tax-inclusive quote and cash fee.
					const prices = busData?.group_age_prices || [];
					const counts = bookingValues.group_age_counts || [];
					const base = counts.reduce((sum, r) => {
						const gp = prices.find((p) => p.id === r.id);
						return sum + Number(gp?.price || 0) * Number(r.quantity || 0);
					}, 0);

					// apply promo discount on the base (matches PriceCalculationBox)
					const discountAmount = Number(
						((Number(promoDiscountPercent || 0) / 100) * base).toFixed(2),
					);
					const totalBeforeTax = Number((base - discountAmount).toFixed(2));

					const taxRate = Number(busData?.tax ?? 0);
					let taxAmount;
					let finalTotal;
					let cashFeeSAR = 0;
					if (isSidebar) {
						const quote = getBusTripQuote({
							adultUnitPrice: adultGroup?.price,
							adultCount: bookingValues.people,
							taxRate,
							promoDiscountPercent,
							paymentMethod: method,
						});
						taxAmount = quote.taxSAR;
						finalTotal = quote.totalSAR;
						cashFeeSAR = quote.cashFeeSAR;
					} else {
						// Existing standalone booking pages retain their original tax and payment rules.
						taxAmount = Number((taxRate * totalBeforeTax).toFixed(2));
						finalTotal = Number((totalBeforeTax + taxAmount).toFixed(2));
						if (method === "online") {
							const onlineDiscount = Number((base * 0.05).toFixed(2));
							const onlineTaxable = Number((base - discountAmount - onlineDiscount).toFixed(2));
							const onlineTax = Number((taxRate * onlineTaxable).toFixed(2));
							finalTotal = Number((onlineTaxable + onlineTax).toFixed(2));
						}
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
								finalTotal,
								promoCode: promoCode || storedPrev.promoCode || "",
								tax: taxAmount,
								paymentMethod: method,
								cashFeeSAR,
								pricingMode: isSidebar ? "trip-96-reference" : "legacy",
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
						leavingPage = true;
						window.location.href = `/book-tour-success?status=success&tranRef=free`;
						return;
					}

					// Cash booking: skip payment gateway
					if (method === "cash") {
						leavingPage = true;
						window.location.href = `/book-tour-success?status=success&tranRef=cash`;
						return;
					}

					console.log("Payment calc:", {
						base,
						discountAmount,
						totalBeforeTax,
						taxRate,
						taxAmount,
						finalTotal,
					});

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
							successPath: "/book-tour-success",
							failPath: "/book-tour",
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
					leavingPage = true;
					window.location.href = clickpayJson.paymentUrl;
				} catch (e) {
					console.error("Booking or ClickPay error", e);
					toast.error(e?.message === "duplicate_check_failed"
						? mzPick(lang, { ar: "تعذر التحقق من الحجوزات السابقة. يرجى المحاولة مرة أخرى.", en: "Could not check for existing bookings. Please try again.", fr: "Impossible de vérifier les réservations existantes. Veuillez réessayer.", tr: "Mevcut rezervasyonlar kontrol edilemedi. Lütfen tekrar deneyin.", ur: "پہلی بکنگز چیک نہیں ہو سکیں۔ براہ کرم دوبارہ کوشش کریں۔", ms: "Tempahan sedia ada tidak dapat disemak. Sila cuba lagi.", ru: "Не удалось проверить существующие бронирования. Попробуйте ещё раз." })
						: mzPick(lang, { ar: "فشل إرسال المعلومات أو بدء الدفع", en: "Failed to send info or start payment", fr: "Impossible d'envoyer les informations ou de lancer le paiement", tr: "Bilgiler gönderilemedi veya ödeme başlatılamadı", ur: "معلومات بھیجنا یا ادائیگی شروع کرنا ممکن نہیں ہوا", ms: "Gagal menghantar maklumat atau memulakan pembayaran", ru: "Не удалось отправить данные или начать оплату" }));
				} finally {
					// Keep the button locked while the browser leaves for the payment or success page.
					if (!leavingPage) {
						setLoading(false);
						submittingRef.current = false;
					}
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

	if ((!isSidebar && loading) || !busData) return <Loading />;

	const people = form.watch("people") || 1;
	const groupCounts = form.watch("group_age_counts") || [];

	if (isSidebar) {
		return (
			<div onFocusCapture={trackCartOnce} onPointerDownCapture={trackCartOnce}>
			<BusTripBookingCard
				busData={busData}
				lang={lang}
				form={form}
				countryCode={countryCode}
				times={dayTimes}
				gatheringPoints={busData.gathering_points || []}
				leftSeats={leftSeats}
				tax={typeof busData.tax === "number" ? busData.tax : 0}
				maxDate={busData.last_date}
				maxPeopleCount={busData.max_people_count}
				adultGroup={adultGroup}
				selectedDeparture={selectedDeparture}
				onDepartureChange={onDepartureChange}
				adultQuantity={Number(groupCounts.find((row) => String(row.id) === String(adultGroup?.id))?.quantity || 0)}
				promoCode={promoCode}
				duplicateBooking={duplicateBooking}
				onCancelDuplicate={() => {
					setDuplicateBooking(null);
					setDuplicatePaymentMethod(null);
				}}
				onContinueDuplicate={() => {
					const method = duplicatePaymentMethod;
					setDuplicateBooking(null);
					setDuplicatePaymentMethod(null);
					if (method) onConfirm(method, true)();
				}}
				promoDiscountPercent={promoDiscountPercent}
				paymentMethod={paymentMethod}
				onPromoApplied={({ code, discountPercent }) => {
					setPromoCode(code);
					setPromoApplied(true);
					setPromoDiscountPercent(Number(discountPercent || 0));
				}}
				onPromoCleared={clearBusPromo}
				onPaymentMethodChange={(method) => {
					setPaymentMethod(method);
					clearBusPromo();
				}}
				onSubmitBooking={onConfirm(paymentMethod)}
				loading={loading}
			/>
			</div>
		);
	}

	return (
		<div className={mzDir(lang)}>
			<div className=" bg-[#fafbfc] py-8">
				<div className="max-w-7xl mx-auto px-4">
					<div className="flex flex-col-reverse md:flex-row  gap-8 md:gap-12">
						{/* Booking Flow */}
						<div className="md:w-[60%] flex flex-col gap-6">
							{/* Customer info fields */}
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
									times={dayTimes}
									gatheringPoints={busData.gathering_points}
									busId={busData.id}
									disabledDays={disabledDays}
									groupAgePrices={busData.group_age_prices || []}
									leftSeats={leftSeats}
									tax={typeof busData?.tax === "number" ? busData.tax : 0}
									isSaudi={isSaudi}
									maxDate={busData.last_date}
								/>
							</div>

							{/* Promo section (after form) */}
							<PromoCodeSection
								lang={lang}
								value={promoCode}
								onApplied={({ code, discountPercent }) => {
									setPromoCode(code);
									setPromoApplied(true);
									setPromoDiscountPercent(Number(discountPercent || 0));
								}}
								onCleared={() => {
									setPromoCode("");
									setPromoApplied(false);
									setPromoDiscountPercent(0);
								}}
								promo_type="bus"
							/>

							<PriceCalculationBox
								startPrice={busData.start_price}
								minPeople={1}
								people={people}
								groupAgePrices={busData.group_age_prices || []}
								groupAgeCounts={groupCounts}
								// tax from API
								tax={typeof busData?.tax === "number" ? busData.tax : 0}
								// apply promo discount
								promoDiscountPercent={promoDiscountPercent}
								lang={lang}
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
								subtitle={busData.subtitle ? busData.subtitle : ""}
								duration={busData.duration}
								maxPeople={busData.max_people_count}
								price={busData.start_price}
								minPeople={busData.min_people_count || 1}
								lang={lang}
								tax={typeof busData?.tax === "number" ? busData.tax : 0}
								isSaudi={isSaudi}
							/>
						</div>
					</div>
				</div>
			</div>
			<Dialog
				open={Boolean(duplicateBooking)}
				onOpenChange={(open) => {
					if (!open) {
						setDuplicateBooking(null);
						setDuplicatePaymentMethod(null);
					}
				}}
			>
				<DialogContent dir={mzDir(lang)}>
					<DialogHeader>
						<DialogTitle>{mzPick(lang, { ar: "لديك حجز لهذه الجولة في هذا التاريخ", en: "You already booked this tour for this date", fr: "Vous avez déjà réservé cette visite pour cette date", tr: "Bu tur için bu tarihte zaten rezervasyon yaptınız", ur: "اس تاریخ کو اس ٹور کے لیے آپ کی پہلے سے بکنگ موجود ہے", ms: "Anda sudah menempah lawatan ini untuk tarikh ini", ru: "Вы уже забронировали эту экскурсию на эту дату" })}</DialogTitle>
						<DialogDescription>{mzPick(lang, { ar: "ستضيف المتابعة حجزًا جديدًا، وسيبقى حجزك الحالي كما هو.", en: "Continuing will add another booking and leave your current booking unchanged.", fr: "En continuant, une autre réservation sera ajoutée et votre réservation actuelle restera inchangée.", tr: "Devam ederseniz mevcut rezervasyonunuz değişmeden yeni bir rezervasyon eklenir.", ur: "جاری رکھنے سے موجودہ بکنگ میں تبدیلی کیے بغیر ایک نئی بکنگ شامل ہو جائے گی۔", ms: "Jika diteruskan, satu lagi tempahan akan ditambah dan tempahan sedia ada kekal tanpa perubahan.", ru: "При продолжении добавится ещё одно бронирование, а текущее останется без изменений." })}</DialogDescription>
					</DialogHeader>
					<dl className="grid gap-2 text-sm">
						{duplicateBooking?.date != null && <div className="flex justify-between gap-4"><dt className="text-gray-500">{mzPick(lang, { ar: "التاريخ", en: "Date", fr: "Date", tr: "Tarih", ur: "تاریخ", ms: "Tarikh", ru: "Дата" })}</dt><dd>{duplicateBooking.date}</dd></div>}
						{duplicateBooking?.time != null && <div className="flex justify-between gap-4"><dt className="text-gray-500">{mzPick(lang, { ar: "الوقت", en: "Time", fr: "Heure", tr: "Saat", ur: "وقت", ms: "Masa", ru: "Время" })}</dt><dd>{duplicateBooking.time}</dd></div>}
						{duplicateBooking?.passengers != null && <div className="flex justify-between gap-4"><dt className="text-gray-500">{mzPick(lang, { ar: "عدد المسافرين", en: "Passengers", fr: "Passagers", tr: "Yolcular", ur: "مسافروں کی تعداد", ms: "Penumpang", ru: "Пассажиры" })}</dt><dd>{duplicateBooking.passengers}</dd></div>}
					</dl>
					<DialogFooter className="gap-2">
						<button type="button" className="rounded-lg border px-4 py-2" onClick={() => { setDuplicateBooking(null); setDuplicatePaymentMethod(null); }}>{mzPick(lang, { ar: "إلغاء الحجز الجديد", en: "Cancel new booking", fr: "Annuler la nouvelle réservation", tr: "Yeni rezervasyonu iptal et", ur: "نئی بکنگ منسوخ کریں", ms: "Batalkan tempahan baharu", ru: "Отменить новое бронирование" })}</button>
						<button type="button" className="rounded-lg bg-[#3D6753] px-4 py-2 text-white" onClick={() => { const method = duplicatePaymentMethod; setDuplicateBooking(null); setDuplicatePaymentMethod(null); if (method) onConfirm(method, true)(); }}>{mzPick(lang, { ar: "متابعة الحجز الجديد", en: "Continue with new booking", fr: "Continuer avec une nouvelle réservation", tr: "Yeni rezervasyonla devam et", ur: "نئی بکنگ جاری رکھیں", ms: "Teruskan tempahan baharu", ru: "Продолжить новое бронирование" })}</button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}
