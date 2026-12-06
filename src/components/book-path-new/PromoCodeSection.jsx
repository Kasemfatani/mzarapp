import { pick as mzPick, isRtl as mzIsRtl } from "@/i18n/locales";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle2, Clock4, RotateCcw } from "lucide-react";
import { API_BASE_URL_NEW } from "@/lib/apiConfig";

export default function PromoCodeSection({
	lang = "ar",
	value = "",
	onApplied = () => {},
	onCleared = () => {},
	promo_type = "trip",
	compact = false,
}) {
	const isAr = lang === "ar";
	const [code, setCode] = useState(value || "");
	const [loading, setLoading] = useState(false);
	const [message, setMessage] = useState("");
	const [ok, setOk] = useState(false);

	useEffect(() => setCode(value || ""), [value]);

	// Pre-fill promo code from localStorage on mount
	useEffect(() => {
		try {
			// partner promo (global)
			const partnerPromo = localStorage.getItem("partnerPromoCode");
			const partnerExpiry = localStorage.getItem("partnerPromoCodeExpiry");
			const now = Date.now();

			if (partnerPromo) {
				if (!partnerExpiry) {
					// expiry missing , remove partner promo
					localStorage.removeItem("partnerPromoCode");
				} else if (partnerExpiry && now > parseInt(partnerExpiry, 10)) {
					localStorage.removeItem("partnerPromoCode");
					localStorage.removeItem("partnerPromoCodeExpiry");
				} else {
					setCode(partnerPromo);
				}
			}

			// if current page is /book-haram (booking page for package id 88),
			// prefer haram-specific promo stored by HaramPromoSaver
			if (typeof window !== "undefined") {
				const pathname = window.location.pathname || "";
				// handle both '/book-haram' and '/book-haram/' variants
				if (pathname.startsWith("/book-haram")) {
					const haramPromo = localStorage.getItem("haramPromoCode");
					const haramExpiry = localStorage.getItem("haramPromoCodeExpiry");
					if (haramPromo) {
						if (!haramExpiry) {
							// expiry missing , remove haram promo
							localStorage.removeItem("haramPromoCode");
						} else if (haramExpiry && now > parseInt(haramExpiry, 10)) {
							// expiry passed, remove haram promo
							localStorage.removeItem("haramPromoCode");
							localStorage.removeItem("haramPromoCodeExpiry");
						} else {
							// override partner promo on the haram booking page
							setCode(haramPromo);
						}
					}
				}
			}
		} catch (e) {
			/* ignore errors */
		}
	}, []);

	const apply = async () => {
		if (!code.trim()) return;
		setLoading(true);
		setMessage("");
		setOk(false);
		try {
			const url = `${API_BASE_URL_NEW}/landing/coupons/check?promo_code=${encodeURIComponent(
				code.trim(),
			)}&promo_type=${encodeURIComponent(promo_type)}`;
			const res = await fetch(url, { method: "GET", headers: { lang } });
			const json = await res.json();
			if (res.ok && json?.status && json?.data) {
				const discount = Number(json.data.discount_value || 0);
				onApplied({ code: code.trim(), discountPercent: discount });
				setOk(true);
				setMessage(
					mzPick(lang, { ar: `تم تطبيق الخصم (${discount}٪)`, en: `Discount applied (${discount}%)`, fr: `Réduction appliquée (${discount} %)`, tr: `İndirim uygulandı (%${discount})`, ur: `رعایت لاگو ہو گئی (${discount}٪)`, ms: `Diskaun digunakan (${discount}%)`, ru: `Скидка применена (${discount} %)` }),
				);
			} else {
				setOk(false);
				setMessage(
					json?.message || (mzPick(lang, { ar: "رمز الخصم غير صالح", en: "Invalid promo code", fr: "Code promo invalide", tr: "Geçersiz promosyon kodu", ur: "غلط پرومو کوڈ", ms: "Kod promo tidak sah", ru: "Неверный промокод" })),
				);
			}
		} catch (e) {
			setOk(false);
			setMessage(mzPick(lang, { ar: "فشل التحقق من الرمز", en: "Failed to check promo code", fr: "Impossible de vérifier le code promo", tr: "Promosyon kodu kontrol edilemedi", ur: "پرومو کوڈ کی جانچ ممکن نہیں ہوئی", ms: "Gagal menyemak kod promo", ru: "Не удалось проверить промокод" }));
		} finally {
			setLoading(false);
		}
	};

	const clearCode = () => {
		setCode("");
		setOk(false);
		setMessage("");
		onCleared();
	};

	return (
		<div className={compact ? "rounded-xl border border-[#e7d3af] bg-white p-3" : "rounded-[20px] border border-[#e7d3af] bg-white shadow-md p-4 md:p-5"}>
			<h4 className={compact ? "mb-2 text-base font-semibold text-[#3c6652]" : "text-[#3c6652] text-lg md:text-xl font-semibold mb-1"}>
				{mzPick(lang, { ar: "هل لديك كود خصم؟", en: "Do you have a promo code?", fr: "Vous avez un code promo ?", tr: "Promosyon kodunuz var mı?", ur: "کیا آپ کے پاس پرومو کوڈ ہے؟", ms: "Ada kod promo?", ru: "Есть промокод?" })}
			</h4>
			{!compact && <p className="text-[#6a7282] mb-3">
				{mzPick(lang, { ar: "أدخل الكود للاستفادة من أفضل سعر متاح", en: "Enter the code to get the best available price", fr: "Saisissez le code pour obtenir le meilleur prix disponible", tr: "En iyi fiyatı almak için kodu girin", ur: "بہترین دستیاب قیمت کے لیے کوڈ درج کریں", ms: "Masukkan kod untuk mendapatkan harga terbaik", ru: "Введите код, чтобы получить лучшую цену" })}
			</p>}

			<div className={`flex items-center gap-2 `}>
				<Input
					value={code}
					onChange={(e) => setCode(e.target.value)}
					placeholder={mzPick(lang, { ar: "أدخل كود الخصم هنا", en: "Enter promo code here", fr: "Saisissez le code promo ici", tr: "Promosyon kodunu buraya girin", ur: "پرومو کوڈ یہاں درج کریں", ms: "Masukkan kod promo di sini", ru: "Введите промокод" })}
					className="h-11 flex-1 rounded-xl bg-[#fbfbfb] shadow-md"
				/>
				<Button
					type="button"
					className="h-11 px-6 rounded-xl bg-[#3c6652] hover:bg-[#2d4d3d] text-white"
					onClick={apply}
					disabled={loading || !code.trim()}
				>
					{loading ? (mzIsRtl(lang) ? "..." : "...") : mzPick(lang, { ar: "تطبيق", en: "Apply", fr: "Appliquer", tr: "Uygula", ur: "لاگو کریں", ms: "Guna", ru: "Применить" })}
				</Button>

				{/* {code && (
					<Button
						type="button"
						variant="outline"
						onClick={clearCode}
						className="h-11 rounded-xl"
					>
						{isAr ? "إزالة" : "Clear"}
					</Button>
				)} */}
			</div>

			{message && (
				<p className={`mt-2 text-sm ${ok ? "text-green-600" : "text-red-600"}`}>
					{message}
				</p>
			)}

			{/* benefits row */}
			{!compact && <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-2 text-[#364153] text-sm">
				<div className="flex items-center justify-center gap-2 bg-[#f7f6f2] rounded-xl py-2">
					<CheckCircle2 className="w-4 h-4 text-[#3c6652]" />
					<span>{mzPick(lang, { ar: "خصم معتمد من مزار", en: "Mzar verified discount", fr: "Réduction vérifiée par Mzar", tr: "Mzar onaylı indirim", ur: "مزار کی تصدیق شدہ رعایت", ms: "Diskaun disahkan Mzar", ru: "Скидка, подтверждённая Mzar" })}</span>
				</div>
				<div className="flex items-center justify-center gap-2 bg-[#f7f6f2] rounded-xl py-2">
					<Clock4 className="w-4 h-4 text-[#3c6652]" />
					<span>
						{mzPick(lang, { ar: "إلغاء مجاني خلال 24 ساعة", en: "Free cancel within 24h", fr: "Annulation gratuite sous 24 h", tr: "24 saat içinde ücretsiz iptal", ur: "24 گھنٹوں میں مفت منسوخی", ms: "Batal percuma dalam 24 jam", ru: "Бесплатная отмена в течение 24 ч" })}
					</span>
				</div>
				<div className="flex items-center justify-center gap-2 bg-[#f7f6f2] rounded-xl py-2">
					<RotateCcw className="w-4 h-4 text-[#3c6652]" />
					<span>{mzPick(lang, { ar: "استرداد آمن", en: "Secure refund", fr: "Remboursement sécurisé", tr: "Güvenli iade", ur: "محفوظ رقم کی واپسی", ms: "Bayaran balik terjamin", ru: "Гарантированный возврат" })}</span>
				</div>
			</div>}
		</div>
	);
}
