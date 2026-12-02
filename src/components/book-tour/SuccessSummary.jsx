"use client";

import { pick as mzPick } from "@/i18n/locales";
import React, { useEffect, useState } from "react";
import { CheckCircle2, Calendar, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import Loading from "@/app/loading";
import { API_BASE_URL_NEW } from "@/lib/apiConfig";
import { toast } from "sonner";
// add purchase analytics import
import { trackPurchase } from "@/lib/analytics";

const STORAGE_KEY = "bookTour.selection";

const messages = {
	en: {
		title: "Your booking is confirmed",
		bookingNo: "Booking No:",
		thanks: "Thank you!",
		done: "Your booking is complete.",
		downloadTicket: "Download your ticket",
		sendWhatsapp: "Send your ticket to WhatsApp",
		getApp: "Get the app",
		googlePlay: "Get it on Google Play",
		appStore: "Download on the App Store",

		// Fallback (payment ok but booking not finalized)
		paymentOk: "Payment received",
		finalizeFailedTitle: "We couldn’t finalize your booking",
		finalizeFailedDesc: "there was a problem. Please contact our support team.",
		transactionId: "Transaction ID",
		takeScreenshot: "Tip: Take a screenshot of this page.",
		contactSupport: "Contact support",
		callUs: "Call us",
		whatsappUs: "WhatsApp us",
		emailUs: "Email us",
		copy: "Copy",
		copied: "Copied",
	}, fr: {
		title: "Votre réservation est confirmée",
		bookingNo: "N° de réservation :",
		thanks: "Merci !",
		done: "Votre réservation est finalisée.",
		downloadTicket: "Télécharger votre billet",
		sendWhatsapp: "Envoyer votre billet sur WhatsApp",
		getApp: "Obtenir l'application",
		googlePlay: "Disponible sur Google Play",
		appStore: "Télécharger dans l'App Store",

		// Fallback (payment ok but booking not finalized)
		paymentOk: "Paiement reçu",
		finalizeFailedTitle: "Nous n'avons pas pu finaliser votre réservation",
		finalizeFailedDesc: "un problème est survenu. Veuillez contacter notre équipe d'assistance.",
		transactionId: "Identifiant de transaction",
		takeScreenshot: "Astuce : faites une capture d'écran de cette page.",
		contactSupport: "Contacter l'assistance",
		callUs: "Appelez-nous",
		whatsappUs: "Écrivez-nous sur WhatsApp",
		emailUs: "Envoyez-nous un e-mail",
		copy: "Copier",
		copied: "Copié",
	}, tr: {
		title: "Rezervasyonunuz onaylandı",
		bookingNo: "Rezervasyon no:",
		thanks: "Teşekkürler!",
		done: "Rezervasyonunuz tamamlandı.",
		downloadTicket: "Biletinizi indirin",
		sendWhatsapp: "Biletinizi WhatsApp'a gönderin",
		getApp: "Uygulamayı edinin",
		googlePlay: "Google Play'den edinin",
		appStore: "App Store'dan indirin",

		// Fallback (payment ok but booking not finalized)
		paymentOk: "Ödeme alındı",
		finalizeFailedTitle: "Rezervasyonunuzu tamamlayamadık",
		finalizeFailedDesc: "bir sorun oluştu. Lütfen destek ekibimizle iletişime geçin.",
		transactionId: "İşlem numarası",
		takeScreenshot: "İpucu: Bu sayfanın ekran görüntüsünü alın.",
		contactSupport: "Destekle iletişime geç",
		callUs: "Bizi arayın",
		whatsappUs: "WhatsApp'tan yazın",
		emailUs: "Bize e-posta gönderin",
		copy: "Kopyala",
		copied: "Kopyalandı",
	}, ur: {
		title: "آپ کی بُکنگ کنفرم ہو گئی",
		bookingNo: "بُکنگ نمبر:",
		thanks: "شکریہ!",
		done: "آپ کی بُکنگ مکمل ہو گئی۔",
		downloadTicket: "اپنا ٹکٹ ڈاؤن لوڈ کریں",
		sendWhatsapp: "اپنا ٹکٹ واٹس ایپ پر بھیجیں",
		getApp: "ایپ حاصل کریں",
		googlePlay: "Google Play پر حاصل کریں",
		appStore: "App Store سے ڈاؤن لوڈ کریں",

		// Fallback (payment ok but booking not finalized)
		paymentOk: "ادائیگی موصول ہو گئی",
		finalizeFailedTitle: "ہم آپ کی بُکنگ مکمل نہیں کر سکے",
		finalizeFailedDesc: "ایک مسئلہ پیش آیا۔ براہ کرم ہماری سپورٹ ٹیم سے رابطہ کریں۔",
		transactionId: "ٹرانزیکشن آئی ڈی",
		takeScreenshot: "مشورہ: اس صفحے کا اسکرین شاٹ لے لیں۔",
		contactSupport: "سپورٹ سے رابطہ کریں",
		callUs: "ہمیں کال کریں",
		whatsappUs: "واٹس ایپ پر پیغام بھیجیں",
		emailUs: "ہمیں ای میل کریں",
		copy: "کاپی کریں",
		copied: "کاپی ہو گیا",
	}, ms: {
		title: "Tempahan anda telah disahkan",
		bookingNo: "No. Tempahan:",
		thanks: "Terima kasih!",
		done: "Tempahan anda telah lengkap.",
		downloadTicket: "Muat turun tiket anda",
		sendWhatsapp: "Hantar tiket anda ke WhatsApp",
		getApp: "Dapatkan aplikasi",
		googlePlay: "Dapatkan di Google Play",
		appStore: "Muat turun di App Store",

		// Fallback (payment ok but booking not finalized)
		paymentOk: "Pembayaran diterima",
		finalizeFailedTitle: "Kami tidak dapat memuktamadkan tempahan anda",
		finalizeFailedDesc: "terdapat masalah. Sila hubungi pasukan sokongan kami.",
		transactionId: "ID Transaksi",
		takeScreenshot: "Petua: Ambil tangkapan skrin halaman ini.",
		contactSupport: "Hubungi sokongan",
		callUs: "Hubungi kami",
		whatsappUs: "WhatsApp kami",
		emailUs: "E-mel kami",
		copy: "Salin",
		copied: "Disalin",
	}, ru: {
		title: "Ваше бронирование подтверждено",
		bookingNo: "№ бронирования:",
		thanks: "Спасибо!",
		done: "Бронирование завершено.",
		downloadTicket: "Скачать билет",
		sendWhatsapp: "Отправить билет в WhatsApp",
		getApp: "Установить приложение",
		googlePlay: "Доступно в Google Play",
		appStore: "Загрузите в App Store",

		// Fallback (payment ok but booking not finalized)
		paymentOk: "Платёж получен",
		finalizeFailedTitle: "Не удалось завершить бронирование",
		finalizeFailedDesc: "возникла проблема. Свяжитесь со службой поддержки.",
		transactionId: "Номер транзакции",
		takeScreenshot: "Совет: сделайте снимок экрана этой страницы.",
		contactSupport: "Связаться с поддержкой",
		callUs: "Позвонить нам",
		whatsappUs: "Написать в WhatsApp",
		emailUs: "Написать на почту",
		copy: "Копировать",
		copied: "Скопировано",
	},
	ar: {
		title: "تم تأكيد حجزك بنجاح",
		bookingNo: "رقم الحجز:",
		thanks: "شكرًا لك!",
		done: "تم إكمال حجزك. ستصلك رسالة بتفاصيل الحجز.",
		downloadTicket: "تحميل تذكرتك",
		sendWhatsapp: "إرسال تذكرتك إلى واتساب",
		getApp: "تنزيل التطبيق",
		googlePlay: "احصل عليه من Google Play",
		appStore: "حمِّله من App Store",

		// Fallback (payment ok but booking not finalized)
		paymentOk: "تم استلام الدفع",
		finalizeFailedTitle: "تعذر إكمال الحجز",
		finalizeFailedDesc:
			"حدثت مشكلة عند إتمام الحجز. يرجى حفظ رقم العملية أدناه والتواصل مع فريق الدعم.",
		transactionId: "رقم العملية",
		takeScreenshot: "معلومة: التقط لقطة شاشة لهذه الصفحة.",
		contactSupport: "تواصل مع الدعم",
		callUs: "اتصل بنا",
		whatsappUs: "واتساب",
		emailUs: "البريد الإلكتروني",
		copy: "نسخ",
		copied: "تم النسخ",
	},
};

export default function SuccessSummary({ initialLang = "en" }) {
	const lang = initialLang;
	const t = messages[lang];

	const [submitting, setSubmitting] = useState(true);
	const [bookingNo, setBookingNo] = useState("");
	const [date, setDate] = useState("");
	const [timeName, setTimeName] = useState("");
	const [data, setData] = useState("");
	const [tranId, setTranId] = useState("");
	const [finalizeError, setFinalizeError] = useState(false);
	const [selection, setSelection] = useState(null);
	const [copied, setCopied] = useState(false);
	const [ticketUrl, setTicketUrl] = useState("");

	// On mount: create booking with backend using localStorage + tranid from URL
	useEffect(() => {
		(async () => {
			if (typeof window === "undefined") return;

			const params = new URLSearchParams(window.location.search);
			const status = params.get("status");
			const urlTran =
				params.get("tranRef") ||
				params.get("tranid") ||
				params.get("TranId") ||
				params.get("trackId") ||
				params.get("trackid") ||
				"";

			setTranId((prev) => (prev || urlTran ? urlTran || prev : prev));

			// Read selection from localStorage to get process_id (cart_id)
			let sel;
			try {
				sel = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
			} catch {
				sel = null;
			}
			setSelection(sel || null);

			const cartId = sel?.cart_id;

			if (!cartId && status !== "failed") {
				toast.error(
					mzPick(lang, { ar: "لم يتم العثور على بيانات الحجز", en: "Booking data not found", fr: "Données de réservation introuvables", tr: "Rezervasyon bilgileri bulunamadı", ur: "بُکنگ کا ڈیٹا نہیں ملا", ms: "Data tempahan tidak ditemui", ru: "Данные бронирования не найдены" })
				);
				window.location.replace("/book-tour");
				return;
			}

			// If status is pending, we need to verify with ClickPay
			if (status === "pending") {
				console.log("Payment pending, querying ClickPay for cart_id:", cartId);

				// Wait a moment for the server callback to arrive
				await new Promise((resolve) => setTimeout(resolve, 2000));

				try {
					// Query ClickPay using the cart_id
					const verifyRes = await fetch("/api/pay/clickpay/query", {
						method: "POST",
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({ cart_id: cartId }),
					});

					const verifyData = await verifyRes.json().catch(() => ({}));

					if (!verifyRes.ok) {
						throw new Error(
							verifyData.message || "Payment verification failed."
						);
					}

					const tranRef = verifyData?.data?.tran_ref;

					if (!tranRef) {
						throw new Error("Transaction reference not found");
					}

					console.log("Payment verified, tranRef:", tranRef);
					setTranId(tranRef);

					// Update URL to show final status
					const newUrl = new URL(window.location.href);
					newUrl.searchParams.set(
						"status",
						verifyData?.status === "success" ? "success" : "failed"
					);
					newUrl.searchParams.set("tranRef", tranRef);
					window.history.replaceState({}, "", newUrl.toString());

					// The useEffect will re-run due to tranId/status change
					return;
				} catch (verificationError) {
					console.error("Payment verification error:", verificationError);
					toast.error(
						mzPick(lang, { ar: "فشل التحقق من الدفع. يرجى الاتصال بالدعم.", en: "Payment verification failed. Please contact support.", fr: "La vérification du paiement a échoué. Veuillez contacter l'assistance.", tr: "Ödeme doğrulaması başarısız oldu. Lütfen destekle iletişime geçin.", ur: "ادائیگی کی تصدیق ناکام ہو گئی۔ براہ کرم سپورٹ سے رابطہ کریں۔", ms: "Pengesahan pembayaran gagal. Sila hubungi sokongan.", ru: "Не удалось проверить платёж. Свяжитесь с поддержкой." })
					);
					setFinalizeError(true);
					setSubmitting(false);
					return;
				}
			} else if (status === "success") {
				const finalTran = urlTran || tranId;
				if (!finalTran) {
					setFinalizeError(true);
					setSubmitting(false);
					return;
				}
				if (finalTran !== tranId) {
					setTranId(finalTran);
					return; // Will re-run when tranId updates
				}
			} else if (status === "failed") {
				const finalTran = urlTran || tranId;
				if (finalTran && finalTran !== tranId) {
					setTranId(finalTran);
				}
				setFinalizeError(true);
				setSubmitting(false);
				return;
			} else {
				// Fallback for any other invalid status
				toast.error(
					mzPick(lang, { ar: "حالة دفع غير صالحة", en: "Invalid payment status", fr: "Statut de paiement invalide", tr: "Geçersiz ödeme durumu", ur: "ادائیگی کی حیثیت درست نہیں", ms: "Status pembayaran tidak sah", ru: "Неверный статус платежа" })
				);
				window.location.replace("/book-tour");
				return;
			}

			// Only proceed with booking finalization if we have a tranId
			if (!tranId) {
				console.log("Waiting for tranId to be set...");
				return;
			}

			if (
				!sel ||
				!sel.date ||
				!sel.time?.id ||
				!sel.customer_id ||
				!sel.process_id ||
				!sel.trip_id
			) {
				setFinalizeError(true);
				setSubmitting(false);
				return;
			}

			// Save UI fields
			setDate(sel.date);
			setTimeName(sel.time?.name || "");
			setTicketUrl(sel.ticket || "");

			const payload = {
				trip_id: sel.trip_id,
				customer_id: sel.customer_id,
				process_id: sel.process_id,
				transaction_id: tranId,
				...(sel.partner_id ? { partner_id: sel.partner_id } : {}),
			};
			console.log("Finalizing booking with payload:", payload);

			try {
				const res = await fetch(
					`${API_BASE_URL_NEW}/landing/landing-bus-trip/booking-payment`,
					{
						method: "POST",
						headers: {
							"Content-Type": "application/json",
							Accept: "application/json",
							lang,
						},
						body: JSON.stringify(payload),
					}
				);
				const json = await res.json().catch(() => ({}));
				console.log("bus-booking-create response:", json);
				if (!res.ok || !json.status) {
					toast.error(
						(mzPick(lang, { ar: "حدث خطأ أثناء إتمام الحجز: ", en: "Something went wrong finalizing the booking: ", fr: "Un problème est survenu lors de la finalisation de la réservation : ", tr: "Rezervasyon tamamlanırken bir sorun oluştu: ", ur: "بُکنگ مکمل کرتے وقت ایک مسئلہ پیش آیا: ", ms: "Berlaku masalah semasa memuktamadkan tempahan: ", ru: "Ошибка при завершении бронирования: " })) +
							(json.message || "")
					);
					setFinalizeError(true);
					setSubmitting(false);
					return;
				}
				console.log("Booking finalized successfully");
				// If API returns a reference number, capture it
				const refNo = json?.data?.ref_no || "";
				if (refNo) setBookingNo(refNo);
				setData(json?.data || "");
				setSubmitting(false);

				// push GA4 purchase event (use saved localStorage selection)
				try {
					const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
					const purchaseValue = Number(stored.finalTotal || 0);
					const purchaseTax = Number(stored.tax || 0);
					const coupon = stored.promoCode || undefined;
					const itemObj = {
						// package id (same id as view_item), not the booking's trip id
						item_id: String(stored.tour_id || stored.bus_id || stored.package_id || stored.trip_id || ""),
						item_name: stored.bus_name || stored.tour_name || "",
						item_brand: "Mzar",
						item_category: "bus_tour",
						// GA4 multiplies price × quantity, so price must be per person
						price: Number((purchaseValue / Math.max(Number(stored.people || 1), 1)).toFixed(2)),
						quantity: Number(stored.people || 1),
						coupon: coupon || undefined,
					};

					trackPurchase({
						transaction_id: tranId,
						value: purchaseValue,
						tax: purchaseTax,
						currency: "SAR",
						coupon,
						items: [itemObj],
					});
				} catch (e) {
					console.warn("trackPurchase failed", e);
				}
			} catch (e) {
				console.error("bus-booking-create error", e);
				setFinalizeError(true);
				setSubmitting(false);
			}
		})();
	}, [lang, tranId]); // Added tranId to dependency array

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(tranId || "");
			setCopied(true);
			setTimeout(() => setCopied(false), 1500);
		} catch {
			// ignore
		}
	};

	// Support CTAs with prefilled text including the transaction id and basic context
	const name = selection?.info?.name || "";
	const baseLineEn =
		`I completed a payment but the system could not finalize my booking.\n` +
		`Transaction ID: ${tranId}\n` +
		(name ? `Name: ${name}\n` : "") +
		(date ? `Date: ${date}\n` : "") +
		(timeName ? `Time: ${timeName}\n` : "");
	const baseLineAr =
		`لقد أكملت عملية الدفع ولكن لم يتم إتمام الحجز.\n` +
		`رقم العملية: ${tranId}\n` +
		(name ? `الاسم: ${name}\n` : "") +
		(date ? `التاريخ: ${date}\n` : "") +
		(timeName ? `الوقت: ${timeName}\n` : "");

	const whatsappHref = `https://wa.me/+966580121025?text=${encodeURIComponent(
		lang === "ar" ? baseLineAr : baseLineEn
	)}`;
	const emailSubject =
		mzPick(lang, { ar: `مزار - تم الدفع وتعذر إتمام الحجز - ${tranId}`, en: `Mzar - Payment received, booking not finalized - ${tranId}`, fr: `Mzar - Paiement reçu, réservation non finalisée - ${tranId}`, tr: `Mzar - Ödeme alındı, rezervasyon tamamlanmadı - ${tranId}`, ur: `مزار - ادائیگی موصول، بُکنگ مکمل نہیں ہوئی - ${tranId}`, ms: `Mzar - Pembayaran diterima, tempahan belum dimuktamadkan - ${tranId}`, ru: `Mzar — платёж получен, бронирование не завершено — ${tranId}` });
	const emailBody = lang === "ar" ? baseLineAr : baseLineEn;
	const emailHref = `mailto:contact@mzarapp.com?subject=${encodeURIComponent(
		emailSubject
	)}&body=${encodeURIComponent(emailBody)}`;

	if (submitting) {
		return <Loading />;
	}

	return (
		<section className="container mx-auto px-6 md:px-20 my-12">
			<div className="flex flex-col items-center text-center">
				{/* If booking finalized */}
				{!finalizeError ? (
					<>
						<div
							className={cn(
								"size-28 md:size-32 rounded-full flex items-center justify-center mb-6",
								!finalizeError ? "bg-emerald-100" : "bg-red-100"
							)}
						>
							<CheckCircle2
								className={!finalizeError ? "text-emerald-600" : "text-red-600"}
								size={56}
							/>
						</div>
						<h1 className="text-2xl md:text-3xl font-extrabold mb-3">
							{t.title}
						</h1>
						{bookingNo ? (
							<div className="text-muted-foreground mb-4 text-lg">
								<span className="font-semibold">{t.bookingNo}</span>{" "}
								<span className="font-mono">{bookingNo}</span>
							</div>
						) : null}
						<p className="max-w-2xl text-gray-700 mb-8">
							<span className="font-semibold">{t.thanks}</span> {t.done}
						</p>
						<div className="flex flex-col md:flex-row gap-4 md:gap-8 mb-8">
							<div className="flex items-center gap-3 border rounded-full px-4 py-2">
								<Calendar className="text-gray-600" size={18} />
								<span className="text-sm md:text-base">{date || "—"}</span>
							</div>
							<div className="flex items-center gap-3 border rounded-full px-4 py-2">
								<Clock className="text-gray-600" size={18} />
								<span className="text-sm md:text-base">{timeName || "—"}</span>
							</div>
						</div>
						<div
							className={cn(
								"flex flex-col md:flex-row gap-4 mb-12 w-full justify-center"
							)}
						>
							{ticketUrl ? (
								<a
									href={ticketUrl}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center justify-center h-12 px-6 rounded-lg text-white bg-[var(--main-color,#14532d)] hover:bg-[var(--sec-color,#86efac)] hover:text-black transition-colors"
								>
									{t.downloadTicket}
								</a>
							) : null}
							{/* Keep WhatsApp share of ticket if needed later */}
						</div>
					</>
				) : (
					// Fallback UI: payment ok, booking not finalized
					<>
						<h2 className="text-xl md:text-2xl font-semibold text-red-600 mb-4">
							{t.finalizeFailedTitle}
						</h2>
						<p className="max-w-2xl text-gray-700 mb-6">
							{t.finalizeFailedDesc}
						</p>

						{/* Transaction ID box with copy */}
						<div className="flex items-center gap-3 border rounded-lg px-4 py-3 mb-4">
							<span className="font-medium">{t.transactionId}:</span>
							<span className="font-mono text-sm md:text-base">
								{tranId || "—"}
							</span>
							{tranId ? (
								<button
									onClick={handleCopy}
									className="ml-2 px-3 py-1 text-sm rounded border border-gray-300 hover:bg-gray-100"
								>
									{copied ? t.copied : t.copy}
								</button>
							) : null}
						</div>
						<div className="text-red-500 mb-8">{t.takeScreenshot}</div>

						{/* Support CTAs */}
						<div className="w-full flex flex-col md:flex-row gap-3 justify-center mb-10">
							{/* <a
								href="tel:920005785"
								className="inline-flex items-center justify-center h-11 px-5 rounded-lg text-white bg-[var(--main-color,#14532d)] hover:bg-[var(--sec-color,#86efac)] hover:text-black transition-colors"
							>
								{t.callUs} (920005785)
							</a> */}
							<a
								href={whatsappHref}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center justify-center h-11 px-5 rounded-lg border border-[var(--main-color,#14532d)] text-[var(--main-color,#14532d)] hover:bg-[var(--main-color,#14532d)] hover:text-white transition-colors"
							>
								{t.whatsappUs} (+966580121025)
							</a>
							{/* <a
                                href={emailHref}
                                className="inline-flex items-center justify-center h-11 px-5 rounded-lg border border-gray-300 hover:bg-gray-100 transition-colors"
                            >
                                {t.emailUs} (contact@mzarapp.com)
                            </a> */}
						</div>

						{/* Show date/time we know to help support */}
						{/* <div className="flex flex-col md:flex-row gap-4 md:gap-8">
							<div className="flex items-center gap-3 border rounded-full px-4 py-2">
								<Calendar className="text-gray-600" size={18} />
								<span className="text-sm md:text-base">{date || "—"}</span>
							</div>
							<div className="flex items-center gap-3 border rounded-full px-4 py-2">
								<Clock className="text-gray-600" size={18} />
								<span className="text-sm md:text-base">{timeName || "—"}</span>
							</div>
						</div> */}
					</>
				)}
			</div>
		</section>
	);
}
