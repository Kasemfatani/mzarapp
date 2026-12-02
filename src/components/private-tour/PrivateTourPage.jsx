"use client";

import { pick as mzPick, isRtl as mzIsRtl, dirOf as mzDir } from "@/i18n/locales";
import { getAttributionPayload } from "@/lib/attribution";
import { useEffect, useMemo, useState } from "react";
import { API_BASE_URL_NEW } from "@/lib/apiConfig";
import { trackViewItem, trackBeginCheckout } from "@/lib/analytics";
import { parsePhoneNumberFromString } from "libphonenumber-js";
import PrivateTourLayout from "./PrivateTourLayout";
import { copy } from "./private-tour-copy";
import { formatPrivateTourMoney, getPrivateTourFaqItems } from "./privateTourFaqData";
import { getPartnerId } from "@/lib/partnerAttribution";

const STORAGE_KEY = "path.selection";

const localDate = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Riyadh", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

export default function PrivateTourPage({ lang = "en", trip, bookingData, bookingOnly = false }) {
  const t = copy[(lang)];
  const isAr = lang === "ar";
  const [date, setDate] = useState("");
  const [timeId, setTimeId] = useState("");
  const [people, setPeople] = useState(Number(trip.min_people_count) || 4);
  const addons = [143];
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [payment, setPayment] = useState("online");
  const [promoCode, setPromoCode] = useState("");
  const [promo, setPromo] = useState(null);
  const [promoMessage, setPromoMessage] = useState("");
  const [availability, setAvailability] = useState("idle");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const minGuests = Number(trip.min_people_count) || 4;
  const maxGuests = Number(trip.max_people_count) || 7;
  const priceWithTicket = Number(bookingData?.price_per_person ?? trip.price_with_ticket);
  const cars = useMemo(() => (bookingData?.cars || []).filter(car => car.is_enabled && Number(car.number_of_seats) >= people && Number(car.number_of_seats) <= maxGuests).sort((a, b) => Number(a.number_of_seats) - Number(b.number_of_seats)), [bookingData, people, maxGuests]);
  const vehicle = cars[0];
  const vehicleOptions = useMemo(() => (bookingData?.cars || []).filter(car => car.is_enabled && Number(car.number_of_seats) <= maxGuests && Number(car.number_of_seats) >= minGuests).sort((a, b) => Number(a.number_of_seats) - Number(b.number_of_seats)).filter((car, index, all) => all.findIndex(item => Number(item.number_of_seats) === Number(car.number_of_seats)) === index).map(car => ({ id: car.id, capacity: car.number_of_seats, name: [Number(car.number_of_seats) === 4 ? "سيدان" : car.name, Number(car.number_of_seats) === 4 ? "Sedan" : car.name] })), [bookingData, maxGuests, minGuests]);
  const ticketAddon = (bookingData?.add_ons || []).find(addon => Number(addon.id) === 143);
  const time = (bookingData?.times || []).find(slot => String(slot.id) === String(timeId));
  const minDate = bookingData?.min_date && bookingData.min_date > localDate() ? bookingData.min_date : localDate();
  const maxDate = bookingData?.max_date || undefined;

  useEffect(() => {
    if (!bookingOnly) trackViewItem({ id: trip.id, type: trip.type, city: trip.city, name: trip.name, rating: trip.rating, start_price: trip.start_price, currency: "SAR" });
  }, [trip.id]);

  useEffect(() => {
    try {
      const queryCode = new URLSearchParams(window.location.search).get("promo_code")?.trim();
      const savedCode = localStorage.getItem("partnerPromoCode");
      const expiry = Number.parseInt(localStorage.getItem("partnerPromoCodeExpiry") || "0", 10);

      if (queryCode) {
        localStorage.setItem("partnerPromoCode", queryCode);
        localStorage.setItem("partnerPromoCodeExpiry", String(Date.now() + 24 * 60 * 60 * 1000));
        setPromoCode(queryCode);
      } else if (savedCode && expiry && Date.now() <= expiry) {
        setPromoCode(savedCode);
      } else if (savedCode) {
        localStorage.removeItem("partnerPromoCode");
        localStorage.removeItem("partnerPromoCodeExpiry");
      }
    } catch {
      // Keep the booking form usable when local storage is unavailable.
    }
  }, []);

  useEffect(() => {
    if (!date || !timeId) { setAvailability("idle"); return; }
    const controller = new AbortController();
    const params = new URLSearchParams({ package_id: "45", date, time_id: timeId });
    setAvailability("checking");
    fetch(`${API_BASE_URL_NEW}/landing/trip/check-availability?${params}`, { headers: { lang }, signal: controller.signal })
      .then(async response => {
        const json = await response.json();
        if (!response.ok || json.status !== true) throw new Error(json.message || "Unavailable");
        setAvailability("available");
      })
      .catch(() => { if (!controller.signal.aborted) setAvailability("unavailable"); });
    return () => controller.abort();
  }, [date, timeId, lang]);

  const pricing = useMemo(() => {
    const subtotal = Number((priceWithTicket * people).toFixed(2));
    const discount = Number(((Number(promo?.discountPercent || 0) / 100) * subtotal).toFixed(2));
    const fee = payment === "cash" ? 5 : 0;
    return { subtotal, discount, fee, total: Number((subtotal - discount + fee).toFixed(2)), tax: 0 };
  }, [priceWithTicket, people, promo, payment]);
  const displayMoney = value => formatPrivateTourMoney(value, lang);
  const startingPrice = Number.isFinite(priceWithTicket) && priceWithTicket > 0 ? priceWithTicket : 0;

  async function applyPromo() {
    if (!promoCode.trim()) return;
    setPromo(null); setPromoMessage("");
    try {
      const url = `${API_BASE_URL_NEW}/landing/coupons/check?promo_code=${encodeURIComponent(promoCode.trim())}&promo_type=trip`;
      const response = await fetch(url, { headers: { lang } });
      const json = await response.json();
      if (!response.ok || !json.status || !json.data) throw new Error(json.message || t.promoInvalid);
      setPromo({ code: promoCode.trim(), discountPercent: Number(json.data.discount_value || 0) });
      setPromoMessage(t.promoApplied);
    } catch (cause) { setPromoMessage(cause.message || t.promoInvalid); }
  }

  async function submit(event) {
    event.preventDefault(); setError("");
    if (!bookingData || availability !== "available" || !vehicle || !time || !Number.isInteger(people) || people < minGuests || people > maxGuests || date < minDate || (maxDate && date > maxDate)) { setError(t.minDate); return; }
    const normalized = phone.replace(/[\s()-]/g, "");
    const parsed = parsePhoneNumberFromString(normalized, "SA");
    const whatsapp = parsed?.nationalNumber || normalized.replace(/^0/, "");
    const countryCode = parsed?.countryCallingCode || "966";
    if (name.trim().length < 2 || !/^\d{7,12}$/.test(whatsapp)) { setError(t.error); return; }
    setBusy(true);
    try {
      const partnerId = getPartnerId();
      const selection = { date, time, vehicle, tour_id: 45, people, add_ons: addons, is_express: false, ...(partnerId ? { partner_id: partnerId } : {}) };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(selection));
      const payload = { name: name.trim(), phone: null, whatsapp, phone_country_code: null, whatsapp_country_code: countryCode, package_id: 45, date, time_id: time.id, transportation_type_id: vehicle.id, people_count: people, payment_type: payment === "cash" ? "cash" : "online", promo_code: promo?.code || null, add_ons: addons, is_express: false, ...(partnerId ? { partner_id: partnerId } : {}) };
      const response = await fetch(`${API_BASE_URL_NEW}/landing/trip/booking`, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json", lang }, body: JSON.stringify({ ...payload, attribution: getAttributionPayload() }) });
      const json = await response.json();
      if (!response.ok || !json.status || !json.data?.trip_id || !json.data?.customer_id || !json.data?.ref_no) throw new Error(json.message || t.error);
      const { trip_id, customer_id, ref_no } = json.data;
      const bookedTotal = Number(json.data.grand_total);
      if (!Number.isFinite(bookedTotal) || Math.abs(bookedTotal - pricing.total) > 0.01) {
        throw new Error(mzPick(lang, { ar: "تغير السعر أثناء الحجز. يرجى تحديث الصفحة والمحاولة مجددًا.", en: "The booking price changed. Please refresh and try again.", fr: "Le prix de la réservation a changé. Veuillez actualiser et réessayer.", tr: "Rezervasyon fiyatı değişti. Lütfen sayfayı yenileyip tekrar deneyin.", ur: "بُکنگ کی قیمت تبدیل ہو گئی ہے۔ براہ کرم صفحہ ریفریش کر کے دوبارہ کوشش کریں۔", ms: "Harga tempahan telah berubah. Sila muat semula dan cuba lagi.", ru: "Цена изменилась. Обновите страницу и попробуйте ещё раз." }));
      }
      const cartId = `${ref_no}_${Date.now()}`;
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...selection, trip_id, customer_id, ref_no, cart_id: cartId, customer_name: name.trim(), customer_whatsapp: countryCode + whatsapp, bus_id: 45, bus_name: bookingData.name, finalTotal: bookedTotal, promoCode: promo?.code || "", tax: Number(json.data.tax_amount || 0) }));
      try { trackBeginCheckout({ busData: { ...bookingData, id: bookingData?.id ?? trip.id, name: bookingData?.name ?? trip.name, type: bookingData?.type ?? trip.type }, finalTotal: pricing.total, promoCode: promo?.code || "", quantity: people, currency: "SAR" }); } catch {}
      if (pricing.total === 0 || payment === "cash") {
        window.location.assign(`/book-path-success?status=success&tranRef=${pricing.total === 0 ? "free" : "cash"}`);
        return;
      }
      const payResponse = await fetch("/api/pay/clickpay/init", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ amount: bookedTotal, lang, cart_id: cartId, customer_details: { name: name.trim(), email: "customer@gmail.com", whatsapp: countryCode + whatsapp }, successPath: "/book-path-success", failPath: `/${lang}/trip-detail/45#booking` }) });
      const payJson = await payResponse.json();
      if (!payResponse.ok || !payJson.paymentUrl) throw new Error(payJson.error || t.error);
      window.location.assign(payJson.paymentUrl);
    } catch (cause) { setError(cause.message || t.error); setBusy(false); }
  }

  const faqItems = getPrivateTourFaqItems({ lang, minGuests, maxGuests, price: startingPrice });
  const booking = <>
    <div className="book-head">
      <span className="eyebrow">{mzPick(lang, { ar: "تجربتك تبدأ هنا", en: "YOUR EXPERIENCE STARTS HERE", fr: "VOTRE EXPÉRIENCE COMMENCE ICI", tr: "DENEYİMİNİZ BURADA BAŞLIYOR", ur: "آپ کا تجربہ یہاں سے شروع ہوتا ہے", ms: "PENGALAMAN ANDA BERMULA DI SINI", ru: "ВАШЕ ПУТЕШЕСТВИЕ НАЧИНАЕТСЯ ЗДЕСЬ" })}</span>
      <h2>{t.book}</h2>
      <div className="price"><small>{t.from}</small><strong>{displayMoney(startingPrice)} <span>{mzPick(lang, { ar: "/ للفرد", en: "/ person", fr: "/ personne", tr: "/ kişi", ur: "/ فرد", ms: "/ orang", ru: "/ чел." })}</span></strong></div>
      <div className="ticket-line">✦ {mzPick(lang, { ar: "تذكرة معرض الوحي مشمولة لكل مشارك", en: "Revelation Exhibition ticket for every guest", fr: "Un billet pour l'exposition de la Révélation pour chaque participant", tr: "Her misafir için Vahiy Sergisi bileti", ur: "ہر مہمان کے لیے نمائشِ وحی کا ٹکٹ", ms: "Tiket Pameran Wahyu untuk setiap tetamu", ru: "Билет на выставку Откровения для каждого гостя" })}</div>
      <p className="muted compact">{mzPick(lang, { ar: `الحجز من ${minGuests} إلى ${maxGuests} أشخاص. الأسعار تشمل ضريبة القيمة المضافة.`, en: `${minGuests}–${maxGuests} guests. Prices include VAT.`, fr: `${minGuests} à ${maxGuests} personnes. Prix TVA incluse.`, tr: `${minGuests}–${maxGuests} misafir. Fiyatlara KDV dahildir.`, ur: `${minGuests} سے ${maxGuests} مہمان۔ قیمتوں میں VAT شامل ہے۔`, ms: `${minGuests}–${maxGuests} tetamu. Harga termasuk VAT.`, ru: `${minGuests}–${maxGuests} гостей. Цены включают НДС.` })}</p>
      {!isAr && <p className="note">{t.usdNote}</p>}
    </div>
    {bookingData && startingPrice > 0 && ticketAddon ? <form onSubmit={submit}>
      <fieldset disabled={busy}>
        <div className="date-time">
          <label>{t.chooseDate}<input id="date" type="date" required min={minDate} max={maxDate} value={date} onChange={event => setDate(event.target.value)} /></label>
          <label>{t.chooseTime}<select id="time" required value={timeId} onChange={event => setTimeId(event.target.value)}><option value="">{t.select}</option>{(bookingData.times || []).map(slot => <option key={slot.id} value={slot.id}>{slot.name}</option>)}</select></label>
        </div>
        <p className="min-note">{mzPick(lang, { ar: "جميع المواعيد بتوقيت مكة المكرمة (UTC+3).", en: "All departures use Makkah time (UTC+3).", fr: "Tous les départs sont à l'heure de La Mecque (UTC+3).", tr: "Tüm hareket saatleri Mekke saatidir (UTC+3).", ur: "تمام روانگیاں مکہ کے وقت (UTC+3) کے مطابق ہیں۔", ms: "Semua waktu bertolak mengikut waktu Makkah (UTC+3).", ru: "Время отправления — по Мекке (UTC+3)." })}</p>
        <div className="availability" role="status">{date && timeId ? availability === "checking" ? t.checking : availability === "available" ? t.available : t.unavailable : ""}</div>
        <label className="field" htmlFor="name">{t.name}</label>
        <input id="name" required autoComplete="name" minLength={2} maxLength={100} value={name} onChange={event => setName(event.target.value)} placeholder={mzPick(lang, { ar: "اسم صاحب الحجز", en: "Booking name", fr: "Nom de la réservation", tr: "Rezervasyon adı", ur: "بُکنگ کا نام", ms: "Nama tempahan", ru: "Имя для бронирования" })} />
        <label className="field" htmlFor="phone">{t.phone}</label>
        <input id="phone" required type="tel" autoComplete="tel" dir="ltr" placeholder="+966 5X XXX XXXX" value={phone} onChange={event => setPhone(event.target.value)} />
        <div className="count-row"><label htmlFor="count">{t.guests}</label><div className="counter"><button type="button" aria-label={mzPick(lang, { ar: "تقليل عدد الأشخاص", en: "Fewer guests", fr: "Moins de personnes", tr: "Daha az misafir", ur: "کم مہمان", ms: "Kurangkan tetamu", ru: "Меньше гостей" })} disabled={people <= minGuests} onClick={() => setPeople(current => current - 1)}>−</button><input id="count" required type="number" min={minGuests} max={maxGuests} step="1" value={people} onChange={event => setPeople(Number(event.target.value))} /><button type="button" aria-label={mzPick(lang, { ar: "زيادة عدد الأشخاص", en: "More guests", fr: "Plus de personnes", tr: "Daha fazla misafir", ur: "زیادہ مہمان", ms: "Tambah tetamu", ru: "Больше гостей" })} disabled={people >= maxGuests} onClick={() => setPeople(current => current + 1)}>+</button></div></div>
        <p className="min-note">{vehicle ? `${vehicle.name} · ${vehicle.number_of_seats} ${t.seats}` : t.noVehicles}</p>
        <details className="promo-details"><summary>{mzPick(lang, { ar: "هل لديك رمز خصم؟", en: "Have a promo code?", fr: "Vous avez un code promo ?", tr: "Promosyon kodunuz var mı?", ur: "کیا آپ کے پاس پرومو کوڈ ہے؟", ms: "Ada kod promo?", ru: "Есть промокод?" })}</summary><label className="field" htmlFor="promo">{t.promo}</label><div className="promo"><input id="promo" value={promoCode} onChange={event => { setPromoCode(event.target.value); setPromo(null); setPromoMessage(""); }} autoCapitalize="characters" maxLength={40} /><button type="button" onClick={applyPromo}>{t.apply}</button></div></details>
        <div className="promo-message" role="status">{promoMessage}</div>
        <div className="payment"><span className="field">{mzPick(lang, { ar: "طريقة الدفع", en: "Payment method", fr: "Mode de paiement", tr: "Ödeme yöntemi", ur: "ادائیگی کا طریقہ", ms: "Kaedah pembayaran", ru: "Способ оплаты" })}</span><label className={payment === "online" ? "selected" : ""}><input type="radio" name="payment" checked={payment === "online"} onChange={() => setPayment("online")} /><span><b>{t.online}</b><small>{mzPick(lang, { ar: "دون رسوم إضافية", en: "No additional fee", fr: "Sans frais supplémentaires", tr: "Ek ücret yok", ur: "کوئی اضافی فیس نہیں", ms: "Tiada caj tambahan", ru: "Без доплат" })}</small></span></label><label className={payment === "cash" ? "selected" : ""}><input type="radio" name="payment" checked={payment === "cash"} onChange={() => setPayment("cash")} /><span><b>{t.cash}</b><small>+{displayMoney(5)} {mzPick(lang, { ar: "لكل حجز", en: "per booking", fr: "par réservation", tr: "rezervasyon başına", ur: "فی بُکنگ", ms: "setiap tempahan", ru: "за бронирование" })}</small></span></label></div>
        <div className="bill" aria-live="polite"><div><span>{people} × {displayMoney(startingPrice)}</span><span>{displayMoney(pricing.subtotal)}</span></div>{promo && <div className="discount"><span>{mzPick(lang, { ar: "خصم الرمز الترويجي", en: "Promo discount", fr: "Réduction promotionnelle", tr: "Promosyon indirimi", ur: "پرومو رعایت", ms: "Diskaun promo", ru: "Скидка по промокоду" })}</span><span>−{displayMoney(pricing.discount)}</span></div>}<div><span>{mzPick(lang, { ar: "رسوم الدفع النقدي", en: "Cash payment fee", fr: "Frais de paiement en espèces", tr: "Nakit ödeme ücreti", ur: "نقد ادائیگی کی فیس", ms: "Caj bayaran tunai", ru: "Сбор за оплату наличными" })}</span><span>{displayMoney(pricing.fee)}</span></div><div className="total"><div>{t.total}<small>{mzPick(lang, { ar: "يشمل الضريبة وتذاكر المعرض", en: "Includes VAT & exhibition tickets", fr: "TVA et billets d'exposition inclus", tr: "KDV ve sergi biletleri dahil", ur: "VAT اور نمائش کے ٹکٹ شامل", ms: "Termasuk VAT & tiket pameran", ru: "Включая НДС и билеты на выставку" })}</small></div><strong>{displayMoney(pricing.total)}</strong></div></div>
        <p className="booking-detail">⌖ {mzPick(lang, { ar: "الاستقبال والعودة من مقر إقامتكم المتفق عليه في مكة.", en: "Pickup and return at your agreed accommodation in Makkah.", fr: "Prise en charge et retour à l'hébergement convenu à La Mecque.", tr: "Mekke'de kararlaştırılan konaklama yerinizden alınış ve dönüş.", ur: "مکہ میں طے شدہ رہائش گاہ سے پک اپ اور واپسی۔", ms: "Pengambilan dan penghantaran di penginapan yang dipersetujui di Makkah.", ru: "Трансфер от и до согласованного места проживания в Мекке." })}</p>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn submit" type="submit" disabled={busy || availability !== "available" || !vehicle}>{busy ? t.checking : payment === "online" ? t.pay : t.payCash} {mzIsRtl(lang) ? "←" : "→"}</button>
        <p className="trust">{mzPick(lang, { ar: "إلغاء مجاني حتى ٢٤ ساعة قبل الجولة · تأكيد فوري", en: "Free cancellation up to 24 hours · Instant confirmation", fr: "Annulation gratuite jusqu'à 24 heures · Confirmation instantanée", tr: "24 saate kadar ücretsiz iptal · Anında onay", ur: "24 گھنٹے تک مفت منسوخی · فوری تصدیق", ms: "Pembatalan percuma sehingga 24 jam · Pengesahan segera", ru: "Бесплатная отмена за 24 часа · Мгновенное подтверждение" })}</p>
        <p className="note">{mzPick(lang, { ar: "بالمتابعة، توافق على", en: "By continuing, you agree to the", fr: "En continuant, vous acceptez les", tr: "Devam ederek şunları kabul edersiniz:", ur: "جاری رکھ کر آپ اتفاق کرتے ہیں", ms: "Dengan meneruskan, anda bersetuju dengan", ru: "Продолжая, вы соглашаетесь с" })} <a href={`/${lang}/terms-and-conditions`}>{mzPick(lang, { ar: "شروط الحجز", en: "booking terms", fr: "conditions de réservation", tr: "rezervasyon koşulları", ur: "بُکنگ کی شرائط", ms: "terma tempahan", ru: "условиями бронирования" })}</a> {mzPick(lang, { ar: "و", en: "and", fr: "et la", tr: "ve", ur: "اور", ms: "dan", ru: "и" })} <a href={`/${lang}/cancellation-policy`}>{mzPick(lang, { ar: "سياسة الإلغاء", en: "cancellation policy", fr: "politique d'annulation", tr: "iptal politikası", ur: "منسوخی کی پالیسی", ms: "polisi pembatalan", ru: "правилами отмены" })}</a>.</p>
      </fieldset>
    </form> : <p className="error">{t.unavailableBooking}</p>}
  </>;
  if (bookingOnly) {
    // Booking form only, inside the unified experience page.
    return <div lang={lang} dir={mzDir(lang)} className={`private-tour-page${mzIsRtl(lang) ? "" : " english"}`}><aside id="booking">{booking}</aside></div>;
  }
  return <PrivateTourLayout locale={lang} vehicle={vehicle} vehicleOptions={vehicleOptions} faqItems={faqItems} booking={booking} priceWithTicket={startingPrice} people={people} total={pricing.total} />;
}
