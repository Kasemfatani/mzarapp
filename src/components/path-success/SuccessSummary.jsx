"use client";

import { pick as mzPick } from "@/i18n/locales";
import React, { useEffect, useState } from "react";
import { CheckCircle2, Calendar, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import Loading from "@/app/loading";
import { API_BASE_URL_NEW } from "@/lib/apiConfig";
import { API_BETA_URL } from "@/lib/apiConfig";
import { toast } from "sonner";
// import DownloadButtons from "./DownloadButtons"
// add purchase analytics import
import { trackPurchase, experienceTypeName } from "@/lib/analytics";

const STORAGE_KEY = "path.selection";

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
		finalizeFailedDesc:
			" There was a problem . Please save the transaction ID below and contact our support team.",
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
		finalizeFailedDesc:
			" Un problème est survenu. Veuillez conserver l'identifiant de transaction ci-dessous et contacter notre équipe d'assistance.",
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
		finalizeFailedDesc:
			" Bir sorun oluştu. Lütfen aşağıdaki işlem numarasını kaydedin ve destek ekibimizle iletişime geçin.",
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
		finalizeFailedDesc:
			" ایک مسئلہ پیش آیا۔ براہ کرم نیچے دیا گیا ٹرانزیکشن آئی ڈی محفوظ کریں اور ہماری سپورٹ ٹیم سے رابطہ کریں۔",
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
		finalizeFailedDesc:
			" Terdapat masalah. Sila simpan ID transaksi di bawah dan hubungi pasukan sokongan kami.",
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
		finalizeFailedDesc:
			" Возникла проблема. Сохраните номер транзакции ниже и свяжитесь со службой поддержки.",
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
			"حدثت مشكلة . يرجى حفظ رقم العملية أدناه والتواصل مع فريق الدعم",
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

	// On mount: create booking with backend using localStorage + tranid from URL
	useEffect(() => {
		(async () => {
			if (typeof window === "undefined") return;

			const params = new URLSearchParams(window.location.search);
			const status = params.get("status");
			// support ClickPay tranRef and legacy names
			const urlTran =
				params.get("tranRef") ||
				params.get("tranid") ||
				params.get("TranId") ||
				params.get("trackId") ||
				params.get("trackid") ||
				"";

			// Persist tran id for UI
			setTranId((prev) => (prev || urlTran ? urlTran || prev : prev));

			// Read selection from localStorage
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
				window.location.replace("/book-path"); ///// /// change redirect path
				return;
			}

			// If status is pending, query ClickPay by cart_id to get tran_ref (or failed info)
			if (status === "pending") {
				// small delay for server callback
				await new Promise((r) => setTimeout(r, 2000));
				try {
					const verifyRes = await fetch("/api/pay/clickpay/query", {
						method: "POST",
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({ cart_id: cartId }),
					});

					// parse response body (route now returns 200 with status field even when payment failed)
					const verifyData = await verifyRes.json().catch(() => ({}));
					console.log("ClickPay verify data:", verifyData);
					if (!verifyRes.ok) {
						throw new Error(
							verifyData.message || "Payment verification failed"
						);
					}

					const tranRef = verifyData?.data?.tran_ref;
					if (!tranRef) throw new Error("Transaction reference not found");

					setTranId(tranRef);

					// set URL status based on verification result so effect can handle it
					const newUrl = new URL(window.location.href);
					newUrl.searchParams.set(
						"status",
						verifyData?.status === "success" ? "success" : "failed"
					);
					newUrl.searchParams.set("tranRef", tranRef);
					window.history.replaceState({}, "", newUrl.toString());
					return; // will re-run effect because tranId / status changed
				} catch (err) {
					console.error("Payment verification error:", err);
					toast.error(
						mzPick(lang, { ar: "فشل التحقق من الدفع. يرجى الاتصال بالدعم.", en: "Payment verification failed. Please contact support.", fr: "La vérification du paiement a échoué. Veuillez contacter l'assistance.", tr: "Ödeme doğrulaması başarısız oldu. Lütfen destekle iletişime geçin.", ur: "ادائیگی کی تصدیق ناکام ہو گئی۔ براہ کرم سپورٹ سے رابطہ کریں۔", ms: "Pengesahan pembayaran gagal. Sila hubungi sokongan.", ru: "Не удалось проверить платёж. Свяжитесь с поддержкой." })
					);
					setFinalizeError(true);
					setSubmitting(false);
					return;
				}
			}

			// If status indicates success, ensure tranId exists (from URL or state)
			if (status === "success") {
				const finalTran = urlTran || tranId;
				if (!finalTran) {
					setFinalizeError(true);
					setSubmitting(false);
					return;
				}
				if (finalTran !== tranId) {
					setTranId(finalTran);
					return; // wait for tranId change
				}
			}

			// If status indicates failure, show fallback UI with tran id (do NOT attempt finalization)
			if (status === "failed") {
				const finalTran = urlTran || tranId;
				if (finalTran && finalTran !== tranId) {
					setTranId(finalTran);
				}
				// Payment rejected — show fallback UI with tranId and don't finalize booking
				setFinalizeError(true);
				setSubmitting(false);
				return;
			}

			// Only proceed when tranId is available (and status is success)
			if (!tranId) {
				// waiting for verification to complete
				return;
			}

			// validate selection fields
			if (
				!sel ||
				!sel.date ||
				!sel.time?.id ||
				!sel.customer_id ||
				!sel.ref_no ||
				!sel.trip_id
			) {
				setFinalizeError(true);
				setSubmitting(false);
				return;
			}

			// Save UI fields
			setDate(sel.date);
			setTimeName(sel.time?.name || "");

			const payload = {
				trip_id: sel.trip_id,
				customer_id: sel.customer_id,
				ref_no: sel.ref_no,
				transaction_id: tranId,
				...(sel.partner_id ? { partner_id: sel.partner_id } : {}),
			};

			console.log("Finalizing haram booking with payload:", payload);

			try {
				const res = await fetch(
					`${API_BASE_URL_NEW}/landing/trip/booking-payment`,
					{
						method: "POST",
						headers: {
							"Content-Type": "application/json",
							Accept: "application/json",
							lang: lang,
						},
						body: JSON.stringify(payload),
					}
				);
				const json = await res.json().catch(() => ({}));
				if (!res.ok || !json.status) {
					toast.error(
						(mzPick(lang, { ar: "حدث خطأ أثناء إتمام الحجز: ", en: "Something went wrong finalizing the booking: ", fr: "Un problème est survenu lors de la finalisation de la réservation : ", tr: "Rezervasyon tamamlanırken bir sorun oluştu: ", ur: "بُکنگ مکمل کرتے وقت ایک مسئلہ پیش آیا: ", ms: "Berlaku masalah semasa memuktamadkan tempahan: ", ru: "Ошибка при завершении бронирования: " })) +
							(json.message || "")
					);
					setFinalizeError(true);
					setSubmitting(false);
					return;
				}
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
						item_category: stored.bus_type ? experienceTypeName(stored.bus_type) : "private_tour",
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
				console.error("haram-booking-create error", e);
				setFinalizeError(true);
				setSubmitting(false);
			}
		})();
	}, [lang, tranId]); // run again when tranId changes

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

	const whatsappHref = `https://wa.me/+966580121025`;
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
						<div className="size-28 md:size-32 rounded-full bg-emerald-100 flex items-center justify-center mb-6">
							<CheckCircle2 className="text-emerald-600" size={56} />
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
							{/* {data?.ticket ? (
								<a
									href={data.ticket}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center justify-center h-12 px-6 rounded-lg text-white bg-[var(--main-color,#14532d)] hover:bg-[var(--sec-color,#86efac)] hover:text-black transition-colors"
								>
									{t.downloadTicket}
								</a>
							) : null} */}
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
						<div className="flex flex-col md:flex-row justify-center items-center gap-3 border rounded-lg px-4 py-3 mb-4">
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

						{/* Show trip_id, customer_id, ref_no */}
						<div className="flex flex-col gap-2 mb-4">
							{selection.trip_id ? (
								<div>
									<strong>Trip ID:</strong>{" "}
									<span className="font-mono">{selection?.trip_id || "—"}</span>
								</div>
							) : null}

							{selection.customer_id ? (
								<div>
									<strong>Customer ID:</strong>{" "}
									<span className="font-mono">
										{selection?.customer_id || "—"}
									</span>
								</div>
							) : null}

							{selection.ref_no ? (
								<div>
									<strong>Ref No:</strong>{" "}
									<span className="font-mono">{selection?.ref_no || "—"}</span>
								</div>
							) : null}
						</div>

						<div className="text-red-500 mb-8">{t.takeScreenshot}</div>

						{/* Support CTAs */}
						<div className="w-full flex flex-col md:flex-row gap-3 justify-center mb-10">
							<a
								href={whatsappHref}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center justify-center h-11 px-5 rounded-lg border border-[var(--main-color,#14532d)] text-[var(--main-color,#14532d)] hover:bg-[var(--main-color,#14532d)] hover:text-white transition-colors"
							>
								{t.whatsappUs} (+966580121025)
							</a>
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
