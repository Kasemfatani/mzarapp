import { pick as mzPick } from "@/i18n/locales";
import { ArrowLeft, CheckCircle2, X } from "lucide-react";

export function ActionButtons({
	onConfirm,
	onPayCash,
	onCancel,
	loading = false,
	lang,
	compact = false,
}) {
	const isAr = lang === "ar";
	return (
		<div className="flex w-full flex-col gap-3">
			{/* Primary Actions */}
			<div className={compact ? "flex w-full flex-col gap-2" : "flex flex-col md:flex-row gap-3 w-full"}>
				{/* Pay Now (online) */}
				<button
					onClick={onConfirm}
					disabled={loading}
					className={compact ? "flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#3c6652] px-4 py-3 text-white transition-colors hover:bg-[#2d4d3d]" : "w-full bg-[#3c6652] rounded-[30px] shadow-[0px_15px_25px_-15px_rgba(0,0,0,0.2)] px-8 py-4 flex items-center justify-center gap-2 hover:bg-[#2d4d3d] transition-colors"}
				>
					<p className="text-white">
						{mzPick(lang, { ar: loading
								? "جارٍ المعالجة..."
								: "الدفع الالكتروني", en: loading
								? "Processing..."
								: "Pay online", fr: loading
								? "Traitement en cours…"
								: "Payer en ligne", tr: loading
								? "İşleniyor..."
								: "Çevrimiçi öde", ur: loading
								? "کارروائی جاری ہے..."
								: "آن لائن ادائیگی", ms: loading
								? "Sedang diproses..."
								: "Bayar dalam talian", ru: loading
								? "Обработка…"
								: "Оплатить онлайн" })}
					</p>
					{/* <CheckCircle2 className="w-7 h-7 text-white" strokeWidth={2.33} /> */}
				</button>

				{/* Pay Cash */}
				<button
					onClick={onPayCash}
					disabled={loading}
					className={compact ? "flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#3c6652] bg-white px-4 py-3 text-[#3c6652] transition-colors hover:bg-[#f6f8f3]" : "w-full bg-[#3c6652] rounded-[30px] shadow-[0px_15px_25px_-15px_rgba(0,0,0,0.2)] px-8 py-4 flex items-center justify-center gap-2 hover:bg-[#2d4d3d] transition-colors"}
				>
					<p className={compact ? "text-[#3c6652]" : "text-white"}>{mzPick(lang, { ar: "الدفع نقدا", en: "Pay cash", fr: "Payer en espèces", tr: "Nakit öde", ur: "نقد ادائیگی", ms: "Bayar tunai", ru: "Оплатить наличными" })}</p>
					{/* <CheckCircle2 className="w-7 h-7 text-white" strokeWidth={2.33} /> */}
				</button>
			</div>

			{/* Cancel Button */}
			{!compact && <button
				onClick={onCancel}
				className="w-full rounded-[20px] py-2 flex items-center justify-center gap-3 hover:bg-red-50 transition-colors"
			>
				<X className="w-5 h-5 text-[#B52B2B]" strokeWidth={1.67} />
				<p className="text-[#b52b2b]">
					{mzPick(lang, { ar: "إلغاء والعودة", en: "Cancel and Go Back", fr: "Annuler et revenir", tr: "İptal et ve geri dön", ur: "منسوخ کریں اور واپس جائیں", ms: "Batal dan Kembali", ru: "Отменить и вернуться" })}
				</p>
			</button>}

			{/* Info Note */}
			<div className={compact ? "rounded-lg border border-[#fef3c7] bg-[#fffcf5] px-3 py-2 text-center text-xs" : "bg-[#fffcf5] border-[0.8px] border-[#fef3c7] rounded-[16.4px] px-6 py-2 text-center"}>
				<p className="text-[#4a5565]">
					{mzPick(lang, { ar: "لن يتم خصم أي مبلغ حتى تأكيد الحجز نهائياً", en: "No amount will be deducted until the booking is fully confirmed", fr: "Aucun montant ne sera débité avant la confirmation complète de la réservation", tr: "Rezervasyon tamamen onaylanana kadar hiçbir tutar tahsil edilmez", ur: "بُکنگ مکمل طور پر کنفرم ہونے تک کوئی رقم نہیں کاٹی جائے گی", ms: "Tiada jumlah akan ditolak sehingga tempahan disahkan sepenuhnya", ru: "Деньги не списываются до полного подтверждения бронирования" })}
				</p>
			</div>

			{/* Privacy Notice */}
			<div className={compact ? "px-1 text-center" : "text-center px-4"}>
				<p className={compact ? "text-xs leading-relaxed text-[#4a5565]" : "text-[#4a5565] text-sm"}>
					{mzPick(lang, { ar: "سياسة الحجز والإلغاء", en: "Booking and Cancellation Policy", fr: "Politique de réservation et d'annulation", tr: "Rezervasyon ve iptal politikası", ur: "بُکنگ اور منسوخی کی پالیسی", ms: "Polisi Tempahan dan Pembatalan", ru: "Правила бронирования и отмены" })}
					<span className="text-[#b52b2b]"> * </span>
					{mzPick(lang, { ar: "عند تأكيد الحجز ، أنت توافق على شروط الحجز وسياسة الإلغاء الخاصة بمزار. يمكن إلغاء الحجز قبل موعد الرحلة بساعتين دون رسوم، وبعدها تُطبق رسوم إلغاء بنسبة 100%. لمزيد من المساعدة، تواصل معنا مباشرة عبر الواتساب", en: "By confirming, you agree to Mzar’s booking and cancellation policy. You can cancel your booking up to 2 hours before the trip with no fees. For assistance, contact our WhatsApp", fr: "En confirmant, vous acceptez la politique de réservation et d'annulation de Mzar. Vous pouvez annuler sans frais jusqu'à 2 heures avant le voyage. Pour toute aide, contactez notre WhatsApp", tr: "Onaylayarak Mzar'ın rezervasyon ve iptal politikasını kabul etmiş olursunuz. Rezervasyonunuzu geziden 2 saat öncesine kadar ücretsiz iptal edebilirsiniz. Yardım için WhatsApp hattımıza ulaşın", ur: "تصدیق کر کے آپ مزار کی بُکنگ اور منسوخی کی پالیسی سے اتفاق کرتے ہیں۔ آپ سفر سے 2 گھنٹے پہلے تک بغیر فیس کے بُکنگ منسوخ کر سکتے ہیں۔ مدد کے لیے ہمارے واٹس ایپ پر رابطہ کریں", ms: "Dengan mengesahkan, anda bersetuju dengan polisi tempahan dan pembatalan Mzar. Anda boleh membatalkan tempahan sehingga 2 jam sebelum perjalanan tanpa caj. Untuk bantuan, hubungi WhatsApp kami", ru: "Подтверждая, вы соглашаетесь с правилами бронирования и отмены Mzar. Бесплатно отменить бронирование можно не позднее чем за 2 часа до поездки. Если нужна помощь, напишите нам в WhatsApp" })}{" "}
					<span dir="ltr">+966580121025</span>
				</p>
			</div>
		</div>
	);
}
