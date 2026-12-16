"use client";

// Booking box for private vehicle routes (Dhi Tuwa, Hira, the evening route, Al-Abidiyah,
// Uhud, the Hijrah trails), inside the experience page, like the holy-sites route.
// The customer still pays for the vehicle; the headline shows the per-person price for 4 people.

import "@/components/private-tour/reference.css";
import { pick as mzPick, isRtl as mzIsRtl, dirOf as mzDir } from "@/i18n/locales";
import { useEffect, useMemo, useState } from "react";
import { parsePhoneNumberFromString } from "libphonenumber-js";
import { API_BASE_URL_NEW } from "@/lib/apiConfig";
import { getAttributionPayload } from "@/lib/attribution";
import { trackBeginCheckout } from "@/lib/analytics";
import { getAddonUnitPrice } from "@/lib/addonPricing";
import { getPartnerId } from "@/lib/partnerAttribution";
import { copy } from "@/components/private-tour/private-tour-copy";
import { formatPrivateTourMoney } from "@/components/private-tour/privateTourFaqData";
import { experiencePath, perPersonPrice } from "@/lib/experiences";

const STORAGE_KEY = "path.selection";
// Same rule as the holy-sites tour: no online discount; paying cash adds 5 SAR (VAT included).
const CASH_FEE = 5;

const localDate = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Riyadh", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

const L = {
	book: { ar: "احجز جولتك الخاصة", en: "Book your private tour", fr: "Réservez votre visite privée", tr: "Özel turunuzu rezerve edin", ur: "اپنا نجی دورہ بُک کریں", ms: "Tempah lawatan persendirian anda", ru: "Забронируйте частную экскурсию" },
	perPerson: { ar: "للفرد", en: "per person", fr: "par personne", tr: "kişi başı", ur: "فی فرد", ms: "seorang", ru: "с человека" },
	basis: {
		ar: (v) => `على أساس 4 أشخاص. الحجز لمركبة خاصة كاملة يبدأ من ${v} شامل الضريبة.`,
		en: (v) => `Based on 4 people. A whole private vehicle starts at ${v}, VAT included.`,
		fr: (v) => `Sur la base de 4 personnes. Un véhicule privé entier à partir de ${v}, TVA incluse.`,
		tr: (v) => `4 kişi esas alınmıştır. Özel aracın tamamı ${v} itibarıyla, KDV dahil.`,
		ur: (v) => `4 افراد کی بنیاد پر۔ پوری نجی گاڑی ${v} سے، VAT سمیت۔`,
		ms: (v) => `Berdasarkan 4 orang. Sebuah kenderaan persendirian penuh bermula ${v}, termasuk VAT.`,
		ru: (v) => `Из расчёта на 4 человек. Целый частный автомобиль — от ${v}, с НДС.`,
	},
	vehicle: { ar: "المركبة", en: "Vehicle", fr: "Véhicule", tr: "Araç", ur: "گاڑی", ms: "Kenderaan", ru: "Автомобиль" },
	addons: { ar: "إضافات اختيارية", en: "Optional add-ons", fr: "Options", tr: "İsteğe bağlı eklemeler", ur: "اختیاری اضافے", ms: "Tambahan pilihan", ru: "Дополнительно" },
	vehicleLine: { ar: "سعر المركبة", en: "Vehicle", fr: "Véhicule", tr: "Araç", ur: "گاڑی", ms: "Kenderaan", ru: "Автомобиль" },
	addonsLine: { ar: "الإضافات", en: "Add-ons", fr: "Options", tr: "Eklemeler", ur: "اضافے", ms: "Tambahan", ru: "Дополнительно" },
	cashFee: { ar: "رسوم الدفع النقدي", en: "Cash payment fee", fr: "Frais de paiement en espèces", tr: "Nakit ödeme ücreti", ur: "نقد ادائیگی کی فیس", ms: "Caj bayaran tunai", ru: "Сбор за оплату наличными" },
	noFee: { ar: "دون رسوم إضافية", en: "No additional fee", fr: "Sans frais supplémentaires", tr: "Ek ücret yok", ur: "کوئی اضافی فیس نہیں", ms: "Tiada caj tambahan", ru: "Без доплат" },
	perBooking: { ar: "لكل حجز", en: "per booking", fr: "par réservation", tr: "rezervasyon başına", ur: "فی بُکنگ", ms: "setiap tempahan", ru: "за бронирование" },
	promoOff: { ar: "خصم الرمز الترويجي", en: "Promo discount", fr: "Réduction promotionnelle", tr: "Promosyon indirimi", ur: "پرومو رعایت", ms: "Diskaun promo", ru: "Скидка по промокоду" },
	vatNote: { ar: "شامل ضريبة القيمة المضافة", en: "VAT included", fr: "TVA incluse", tr: "KDV dahil", ur: "VAT شامل", ms: "Termasuk VAT", ru: "С НДС" },
	pickup: {
		1: { ar: "الاستقبال والعودة من مقر إقامتكم في مكة المكرمة.", en: "Pickup and return at your accommodation in Makkah.", fr: "Prise en charge et retour à votre hébergement à La Mecque.", tr: "Mekke'deki konaklama yerinizden alınış ve dönüş.", ur: "مکہ مکرمہ میں آپ کی رہائش گاہ سے پک اپ اور واپسی۔", ms: "Pengambilan dan penghantaran di penginapan anda di Makkah.", ru: "Трансфер от и до вашего жилья в Мекке." },
		2: { ar: "الاستقبال والعودة من مقر إقامتكم في المدينة المنورة.", en: "Pickup and return at your accommodation in Madinah.", fr: "Prise en charge et retour à votre hébergement à Médine.", tr: "Medine'deki konaklama yerinizden alınış ve dönüş.", ur: "مدینہ منورہ میں آپ کی رہائش گاہ سے پک اپ اور واپسی۔", ms: "Pengambilan dan penghantaran di penginapan anda di Madinah.", ru: "Трансфер от и до вашего жилья в Медине." },
	},
	waAsk: { ar: "اسأل واحجز عبر واتساب", en: "Ask and book on WhatsApp", fr: "Demander et réserver sur WhatsApp", tr: "WhatsApp'tan sorun ve ayırtın", ur: "واٹس ایپ پر پوچھیں اور بک کریں", ms: "Tanya dan tempah di WhatsApp", ru: "Спросить и забронировать в WhatsApp" },
	// Ready message for the team: the route, and the date when one is chosen.
	waText: {
		ar: (name, d) => `السلام عليكم، أرغب في حجز جولة «${name}»${d ? ` بتاريخ ${d}` : ""}. هل الموعد متاح؟`,
		en: (name, d) => `Hello, I'd like to book the "${name}" tour${d ? ` on ${d}` : ""}. Is it available?`,
		fr: (name, d) => `Bonjour, je souhaite réserver la visite « ${name} »${d ? ` le ${d}` : ""}. Est-ce disponible ?`,
		tr: (name, d) => `Merhaba, "${name}" turunu${d ? ` ${d} tarihinde` : ""} ayırtmak istiyorum. Müsait mi?`,
		ur: (name, d) => `السلام علیکم، میں «${name}» ٹور${d ? ` ${d} کو` : ""} بک کرنا چاہتا ہوں۔ کیا دستیاب ہے؟`,
		ms: (name, d) => `Assalamualaikum, saya ingin menempah lawatan "${name}"${d ? ` pada ${d}` : ""}. Adakah ia tersedia?`,
		ru: (name, d) => `Здравствуйте, хочу забронировать тур «${name}»${d ? ` на ${d}` : ""}. Есть ли места?`,
	},
	makkahTime: { ar: "جميع المواعيد بتوقيت مكة المكرمة.", en: "All times are Makkah time.", fr: "Toutes les heures sont à l'heure de La Mecque.", tr: "Tüm saatler Mekke saatidir.", ur: "تمام اوقات مکہ کے وقت کے مطابق ہیں۔", ms: "Semua waktu mengikut waktu Makkah.", ru: "Время указано по Мекке." },
};

export default function PathBookingPanel({ lang = "ar", trip, bookingData: initialData }) {
	const t = copy[lang] || copy.en;
	const p = (o) => mzPick(lang, o);
	const money = (v) => formatPrivateTourMoney(v, lang);

	const [data, setData] = useState(initialData);
	const [date, setDate] = useState("");
	const [timeId, setTimeId] = useState("");
	const minGuests = Math.max(1, Number(trip?.min_people_count) || 1);
	const maxGuests = Math.max(minGuests, Number(trip?.max_people_count) || 7);
	const [people, setPeople] = useState(minGuests);
	const [vehicleId, setVehicleId] = useState(null);
	const [addons, setAddons] = useState([]);
	const [name, setName] = useState("");
	const [phone, setPhone] = useState("");
	const [payment, setPayment] = useState("online");
	const [promoCode, setPromoCode] = useState("");
	const [promo, setPromo] = useState(null);
	const [promoMessage, setPromoMessage] = useState("");
	const [availability, setAvailability] = useState("idle");
	const [busy, setBusy] = useState(false);
	const [error, setError] = useState("");

	const tax = Number(data?.tax ?? 0.15);
	const withVat = (v) => Number((Number(v || 0) * (1 + tax)).toFixed(2));
	const minDate = data?.min_date && data.min_date > localDate() ? data.min_date : localDate();
	const maxDate = data?.max_date || undefined;
	const time = (data?.times || []).find((s) => String(s.id) === String(timeId));

	// Prices change on weekends: reload the vehicles for the chosen date.
	useEffect(() => {
		if (!date || !trip?.id) return;
		const ctl = new AbortController();
		const q = new URLSearchParams({ package_id: String(trip.id), date });
		fetch(`${API_BASE_URL_NEW}/landing/trip/booking-data?${q}`, { headers: { lang }, signal: ctl.signal })
			.then((r) => r.json())
			.then((j) => { if (j?.data) setData(j.data); })
			.catch(() => {});
		return () => ctl.abort();
	}, [date, trip?.id, lang]);

	// Promo code from a partner link.
	useEffect(() => {
		try {
			const q = new URLSearchParams(window.location.search).get("promo_code")?.trim();
			const saved = localStorage.getItem("partnerPromoCode");
			const expiry = Number.parseInt(localStorage.getItem("partnerPromoCodeExpiry") || "0", 10);
			if (q) setPromoCode(q);
			else if (saved && (!expiry || Date.now() <= expiry)) setPromoCode(saved);
		} catch {}
	}, []);

	useEffect(() => {
		if (!date || !timeId) { setAvailability("idle"); return; }
		const ctl = new AbortController();
		const q = new URLSearchParams({ package_id: String(trip.id), date, time_id: String(timeId) });
		setAvailability("checking");
		fetch(`${API_BASE_URL_NEW}/landing/trip/check-availability?${q}`, { headers: { lang }, signal: ctl.signal })
			.then(async (r) => { const j = await r.json(); if (!r.ok || j.status !== true) throw new Error(); setAvailability("available"); })
			.catch(() => { if (!ctl.signal.aborted) setAvailability("unavailable"); });
		return () => ctl.abort();
	}, [date, timeId, trip?.id, lang]);

	// Vehicles that fit the group, smallest and cheapest first.
	const vehicles = useMemo(
		() => (data?.cars || [])
			.filter((c) => c.is_enabled && Number(c.number_of_seats) >= people)
			.sort((a, b) => Number(a.number_of_seats) - Number(b.number_of_seats) || Number(a.total_amount) - Number(b.total_amount)),
		[data, people],
	);
	const vehicle = vehicles.find((c) => String(c.id) === String(vehicleId)) || vehicles[0];
	useEffect(() => {
		if (vehicleId && !vehicles.some((c) => String(c.id) === String(vehicleId))) setVehicleId(null);
	}, [vehicles, vehicleId]);

	const addonList = (data?.add_ons || []).filter((a) => a && a.id);
	const addonUnit = (a) => getAddonUnitPrice(a, vehicle?.id);
	const addonQty = (a) => (a.allow_multiple ? people : 1);

	// Same arithmetic as the booking API: vehicle + add-ons, promo on the vehicle, VAT; cash adds 5 SAR.
	const pricing = useMemo(() => {
		const base = Number(vehicle?.total_amount ?? vehicle?.web_price ?? 0);
		const addonsTotal = addons.reduce((sum, id) => {
			const a = addonList.find((x) => x.id === id);
			return a ? sum + addonUnit(a) * addonQty(a) : sum;
		}, 0);
		const promoOff = Number(((Number(promo?.discountPercent || 0) / 100) * base).toFixed(2));
		const taxable = Number((base + addonsTotal - promoOff).toFixed(2));
		const vat = Number((taxable * tax).toFixed(2));
		const beforeFee = Number((taxable + vat).toFixed(2));
		const fee = payment === "cash" && beforeFee > 0 ? CASH_FEE : 0;
		return { base, addonsTotal, promoOff, fee, vat, total: Number((beforeFee + fee).toFixed(2)) };
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [vehicle, addons, promo, payment, people, tax, data]);

	const headline = perPersonPrice(trip);
	const fromVehicle = Number(trip?.start_price) || withVat(vehicles[0]?.total_amount);

	async function applyPromo() {
		if (!promoCode.trim()) return;
		setPromo(null); setPromoMessage("");
		try {
			const r = await fetch(`${API_BASE_URL_NEW}/landing/coupons/check?promo_code=${encodeURIComponent(promoCode.trim())}&promo_type=trip`, { headers: { lang } });
			const j = await r.json();
			if (!r.ok || !j.status || !j.data) throw new Error(j.message || t.promoInvalid);
			setPromo({ code: promoCode.trim(), discountPercent: Number(j.data.discount_value || 0) });
			setPromoMessage(t.promoApplied);
		} catch (e) { setPromoMessage(e.message || t.promoInvalid); }
	}

	async function submit(e) {
		e.preventDefault(); setError("");
		if (!data || availability !== "available" || !vehicle || !time || people < minGuests || people > maxGuests) { setError(t.minDate); return; }
		const normalized = phone.replace(/[\s()-]/g, "");
		const parsed = parsePhoneNumberFromString(normalized, "SA");
		const whatsapp = (parsed?.nationalNumber || normalized).replace(/^0+/, "");
		const cc = parsed?.countryCallingCode || "966";
		if (name.trim().length < 2 || !/^\d{7,12}$/.test(whatsapp)) { setError(t.error); return; }
		setBusy(true);
		try {
			const partnerId = getPartnerId();
			const selection = { date, time, vehicle, tour_id: trip.id, people, is_express: false, add_ons: addons, ...(partnerId ? { partner_id: partnerId } : {}) };
			const payload = {
				name: name.trim(), phone: null, whatsapp, phone_country_code: null, whatsapp_country_code: cc,
				package_id: trip.id, date, time_id: time.id, transportation_type_id: vehicle.id, people_count: people,
				payment_type: payment === "cash" ? "cash" : "online", promo_code: promo?.code || null,
				add_ons: addons, is_express: false, ...(partnerId ? { partner_id: partnerId } : {}),
			};
			const res = await fetch(`${API_BASE_URL_NEW}/landing/trip/booking`, {
				method: "POST",
				headers: { "Content-Type": "application/json", Accept: "application/json", lang },
				body: JSON.stringify({ ...payload, attribution: getAttributionPayload() }),
			});
			const j = await res.json();
			if (!res.ok || !j.status || !j.data?.trip_id || !j.data?.ref_no) throw new Error(j.message || t.error);
			const { trip_id, customer_id, ref_no } = j.data;

			// The booking API decides the total (the cash fee is included when paying cash).
			const apiTotal = Number(j.data.grand_total);
			const amount = Number.isFinite(apiTotal) && apiTotal >= 0 && j.data.grand_total !== undefined && j.data.grand_total !== null ? Number(apiTotal.toFixed(2)) : pricing.total;
			const cartId = `${ref_no}_${Date.now()}`;
			localStorage.setItem(STORAGE_KEY, JSON.stringify({
				...selection, trip_id, customer_id, ref_no, cart_id: cartId, customer_name: name.trim(), customer_whatsapp: cc + whatsapp,
				bus_id: trip.id, bus_name: data?.name || trip.name, bus_type: trip.type, finalTotal: amount, promoCode: promo?.code || "", tax: Number(j.data.tax_amount || 0),
			}));
			try { trackBeginCheckout({ busData: { id: trip.id, name: data?.name || trip.name, type: trip.type }, finalTotal: amount, promoCode: promo?.code || "", quantity: people, currency: "SAR" }); } catch {}

			if (amount <= 0) { window.location.href = `/book-path-success?status=success&tranRef=free`; return; }
			if (payment === "cash") { window.location.href = `/book-path-success?status=success&tranRef=cash`; return; }

			const pay = await fetch("/api/pay/clickpay/init", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					amount, lang, cart_id: cartId,
					customer_details: { name: name.trim(), email: "customer@gmail.com", whatsapp: cc + whatsapp },
					successPath: "/book-path-success",
					failPath: `${experiencePath(trip.id, lang)}#booking`,
				}),
			});
			const pj = await pay.json();
			if (!pay.ok || !pj?.paymentUrl) throw new Error(pj?.error || t.error);
			window.location.href = pj.paymentUrl;
		} catch (err) {
			setError(err.message || t.error);
			setBusy(false);
		}
	}

	const ready = data && (data.cars || []).some((c) => c.is_enabled) && (data.times || []).length > 0;

	return (
		<div lang={lang} dir={mzDir(lang)} className={`private-tour-page${mzIsRtl(lang) ? "" : " english"}`}>
			<aside id="booking">
				<div className="book-head">
					<h2>{p(L.book)}</h2>
					{headline > 0 && (
						<div className="price"><small>{t.from}</small><strong>{money(headline)} <span>/ {p(L.perPerson)}</span></strong></div>
					)}
					{fromVehicle > 0 && <p className="muted compact">{p(L.basis)(money(fromVehicle))}</p>}
					{lang !== "ar" && <p className="note">{t.usdNote}</p>}
				</div>
				{ready ? (
					<form onSubmit={submit}>
						<fieldset disabled={busy}>
							<div className="date-time">
								<label>{t.chooseDate}<input type="date" required min={minDate} max={maxDate} value={date} onChange={(e) => setDate(e.target.value)} /></label>
								<label>{t.chooseTime}<select required value={timeId} onChange={(e) => setTimeId(e.target.value)}><option value="">{t.select}</option>{(data.times || []).map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
							</div>
							<p className="min-note">{p(L.makkahTime)}</p>
							<div className="availability" role="status">{date && timeId ? (availability === "checking" ? t.checking : availability === "available" ? t.available : t.unavailable) : ""}</div>

							<div className="count-row">
								<label htmlFor="pb-count">{t.guests}</label>
								<div className="counter">
									<button type="button" aria-label="−" disabled={people <= minGuests} onClick={() => setPeople((n) => n - 1)}>−</button>
									<input id="pb-count" type="number" min={minGuests} max={maxGuests} value={people} onChange={(e) => setPeople(Math.min(maxGuests, Math.max(minGuests, Number(e.target.value) || minGuests)))} />
									<button type="button" aria-label="+" disabled={people >= maxGuests} onClick={() => setPeople((n) => n + 1)}>+</button>
								</div>
							</div>

							<span className="field">{p(L.vehicle)}</span>
							{vehicles.length ? (
								<div className="payment pb-vehicles">
									{vehicles.map((c) => (
										<label key={c.id} className={String(c.id) === String(vehicle?.id) ? "selected" : ""}>
											<input type="radio" name="pb-vehicle" checked={String(c.id) === String(vehicle?.id)} onChange={() => setVehicleId(c.id)} />
											<span><b>{c.name}</b><small>{c.number_of_seats} {t.seats} · {money(withVat(c.total_amount))}</small></span>
										</label>
									))}
								</div>
							) : <p className="min-note">{t.noVehicles}</p>}

							{addonList.length > 0 && (
								<>
									<span className="field">{p(L.addons)}</span>
									<div className="pb-addons">
										{addonList.map((a) => {
											const on = addons.includes(a.id);
											const unit = withVat(addonUnit(a));
											return (
												<label key={a.id} className={on ? "selected" : ""}>
													<input type="checkbox" checked={on} onChange={() => setAddons((xs) => (on ? xs.filter((x) => x !== a.id) : [...xs, a.id]))} />
													<span>{a.name}</span>
													<small>{money(unit)}{a.allow_multiple ? ` × ${people}` : ""}</small>
												</label>
											);
										})}
									</div>
								</>
							)}

							<label className="field" htmlFor="pb-name">{t.name}</label>
							<input id="pb-name" required autoComplete="name" minLength={2} maxLength={100} value={name} onChange={(e) => setName(e.target.value)} />
							<label className="field" htmlFor="pb-phone">{t.phone}</label>
							<input id="pb-phone" required type="tel" autoComplete="tel" dir="ltr" placeholder="+966 5X XXX XXXX" value={phone} onChange={(e) => setPhone(e.target.value)} />

							<details className="promo-details">
								<summary>{t.promo}</summary>
								<div className="promo">
									<input value={promoCode} onChange={(e) => { setPromoCode(e.target.value); setPromo(null); setPromoMessage(""); }} autoCapitalize="characters" maxLength={40} />
									<button type="button" onClick={applyPromo}>{t.apply}</button>
								</div>
							</details>
							<div className="promo-message" role="status">{promoMessage}</div>

							<div className="payment">
								<label className={payment === "online" ? "selected" : ""}>
									<input type="radio" name="pb-payment" checked={payment === "online"} onChange={() => setPayment("online")} />
									<span><b>{t.online}</b><small>{p(L.noFee)}</small></span>
								</label>
								<label className={payment === "cash" ? "selected" : ""}>
									<input type="radio" name="pb-payment" checked={payment === "cash"} onChange={() => setPayment("cash")} />
									<span><b>{t.cash}</b><small>+{money(CASH_FEE)} {p(L.perBooking)}</small></span>
								</label>
							</div>

							<div className="bill" aria-live="polite">
								<div><span>{p(L.vehicleLine)}{vehicle ? ` · ${vehicle.name}` : ""}</span><span>{money(withVat(pricing.base))}</span></div>
								{pricing.addonsTotal > 0 && <div><span>{p(L.addonsLine)}</span><span>{money(withVat(pricing.addonsTotal))}</span></div>}
								{pricing.promoOff > 0 && <div className="discount"><span>{p(L.promoOff)}</span><span>−{money(withVat(pricing.promoOff))}</span></div>}
								{pricing.fee > 0 && <div><span>{p(L.cashFee)}</span><span>{money(pricing.fee)}</span></div>}
								<div className="total"><div>{t.total}<small>{p(L.vatNote)}</small></div><strong>{money(pricing.total)}</strong></div>
							</div>
							<p className="booking-detail">⌖ {p(L.pickup[Number(trip?.city_id) === 2 ? 2 : 1])}</p>
							{error && <p className="error" role="alert">{error}</p>}
							<button className="btn submit" type="submit" disabled={busy || availability !== "available" || !vehicle}>
								{busy ? t.checking : payment === "online" ? t.pay : t.payCash} {mzIsRtl(lang) ? "←" : "→"}
							</button>
							<a
								className="pb-whatsapp"
								href={`https://wa.me/966580121025?text=${encodeURIComponent(p(L.waText)(trip?.name || "", date))}`}
								target="_blank"
								rel="noopener noreferrer"
								data-cta="path-whatsapp"
								data-service-id={trip?.id}
							>
								{p(L.waAsk)}
							</a>
							<p className="note">
								<a href={`/${lang}/terms-and-conditions`}>{p({ ar: "شروط الحجز", en: "Booking terms", fr: "Conditions de réservation", tr: "Rezervasyon koşulları", ur: "بُکنگ کی شرائط", ms: "Terma tempahan", ru: "Условия бронирования" })}</a>
								{" · "}
								<a href={`/${lang}/cancellation-policy`}>{p({ ar: "سياسة الإلغاء", en: "Cancellation policy", fr: "Politique d'annulation", tr: "İptal politikası", ur: "منسوخی کی پالیسی", ms: "Polisi pembatalan", ru: "Правила отмены" })}</a>
							</p>
						</fieldset>
						<style>{`
							.private-tour-page .pb-vehicles{grid-template-columns:1fr}
							.private-tour-page .pb-whatsapp{display:flex;justify-content:center;align-items:center;gap:8px;margin:10px 0 4px;padding:11px 14px;border:1px solid #25a35a;border-radius:12px;color:#1c7a44;font-weight:600;text-decoration:none;font-size:14px}
							.private-tour-page .pb-whatsapp:hover{background:#f0faf4}
							.private-tour-page .pb-addons{display:grid;gap:8px;margin:6px 0 12px}
							.private-tour-page .pb-addons label{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:10px;border:1px solid #e6dfcf;border-radius:12px;padding:10px 12px;cursor:pointer;font-size:14px}
							.private-tour-page .pb-addons label.selected{border-color:#3c6652;background:#f3f7f4}
							.private-tour-page .pb-addons small{color:#6b7280;white-space:nowrap}
						`}</style>
					</form>
				) : (
					<p className="error">{t.unavailableBooking}</p>
				)}
			</aside>
		</div>
	);
}
