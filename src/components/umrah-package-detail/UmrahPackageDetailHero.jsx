"use client";

import { pick as mzPick } from "@/i18n/locales";
import styles from "./UmrahPackageDetailHero.module.css";
import { MessageCircle, Calendar, MapPin, Users, Sparkles } from "lucide-react";

export default function UmrahPackageDetailHero({ lang = "ar", packageData = {} }) {
  const isAr = lang === "ar";
  const WHATSAPP_NUMBER = "966580121025";

  const {
    name = mzPick(lang, { ar: "باقة العمرة", en: "Umrah Package", fr: "Forfait Omra", tr: "Umre paketi", ur: "عمرہ پیکج", ms: "Pakej Umrah", ru: "Пакет умры" }),
    nameEn = "Umrah Package",
    kicker = "",
    kickerEn = "",
    description = "",
    descriptionEn = "",
    duration = "",
    durationEn = "",
    makkahNights = "",
    makkahNightsEn = "",
    madinahNights = "",
    madinahNightsEn = "",
    pricingBase = "",
    pricingBaseEn = "",
    pricing = {},
  } = packageData;

  const pkgTitle = isAr ? name : nameEn;
  const pkgKicker = isAr ? kicker : kickerEn;
  const pkgDesc = isAr ? description : descriptionEn;

  const startMadinahStandard = pricing.madinah?.standard?.toLocaleString() || "—";
  const startMadinahPlus = pricing.madinah?.plus?.toLocaleString() || "—";
  const startJeddahStandard = pricing.jeddah?.standard?.toLocaleString() || "—";
  const startJeddahPlus = pricing.jeddah?.plus?.toLocaleString() || "—";

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    isAr
      ? `السلام عليكم، أود حجز ${name} (${duration}) والاستفسار عن توفر المقاعد والأسعار`
      : `Hello, I would like to book ${nameEn} (${durationEn}) and confirm availability and rates`
  )}`;

  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        {/* Breadcrumbs */}
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <a href="/">{mzPick(lang, { ar: "الرئيسية", en: "Home", fr: "Accueil", tr: "Ana sayfa", ur: "ہوم", ms: "Utama", ru: "Главная" })}</a>
          <span>/</span>
          <a href="/umrah-packages">{mzPick(lang, { ar: "باقات العمرة", en: "Umrah Packages", fr: "Forfaits Omra", tr: "Umre paketleri", ur: "عمرہ پیکجز", ms: "Pakej Umrah", ru: "Пакеты умры" })}</a>
          <span>/</span>
          <span className={styles.currentBreadcrumb}>{pkgTitle}</span>
        </nav>

        <div className={styles.heroGrid}>
          {/* Main Content */}
          <div className={styles.heroContent}>
            {pkgKicker && (
              <span className={styles.eyebrow}>
                <Sparkles className="w-3.5 h-3.5 inline-block me-1.5 text-[#aa9256]" />
                {pkgKicker}
              </span>
            )}

            <h1 className={styles.title}>{pkgTitle}</h1>

            {pkgDesc && <p className={styles.description}>{pkgDesc}</p>}

            {/* Feature Chips */}
            <div className={styles.detailChips}>
              <span className={styles.chip}>
                <Calendar className="w-3.5 h-3.5 inline-block me-1 text-[#315f4c]" />
                {isAr ? duration : durationEn}
              </span>
              <span className={styles.chip}>
                <MapPin className="w-3.5 h-3.5 inline-block me-1 text-[#315f4c]" />
                {isAr ? makkahNights : makkahNightsEn}
              </span>
              <span className={styles.chip}>
                <MapPin className="w-3.5 h-3.5 inline-block me-1 text-[#315f4c]" />
                {isAr ? madinahNights : madinahNightsEn}
              </span>
              <span className={styles.chip}>
                <Users className="w-3.5 h-3.5 inline-block me-1 text-[#315f4c]" />
                {isAr ? pricingBase : pricingBaseEn}
              </span>
            </div>

            {/* Hero CTA */}
            <div className={styles.heroActions}>
              <a
                href={whatsappUrl}
                className={styles.btnWhatsapp}
              >
                <MessageCircle className="w-5 h-5 text-[#25D366]" />
                <span>{mzPick(lang, { ar: "احجز واستفسر عبر واتساب", en: "Inquire & Book via WhatsApp", fr: "Se renseigner et réserver via WhatsApp", tr: "WhatsApp'tan bilgi al ve rezervasyon yap", ur: "واٹس ایپ کے ذریعے معلومات اور بُکنگ", ms: "Tanya & Tempah melalui WhatsApp", ru: "Узнать и забронировать в WhatsApp" })}</span>
              </a>
            </div>
          </div>

          {/* Pricing Overview Card */}
          <aside className={styles.priceCard}>
            <span className={styles.priceCardKicker}>
              {mzPick(lang, { ar: "الأسعار للفرد (شامل الضريبة)", en: "Rate Per Person (VAT Included)", fr: "Tarif par personne (TVA incluse)", tr: "Kişi başı fiyat (KDV dahil)", ur: "فی فرد قیمت (VAT شامل)", ms: "Kadar Seorang (Termasuk VAT)", ru: "Цена за человека (с НДС)" })}
            </span>

            <div className={styles.mainStartingPrice}>
              <small>{mzPick(lang, { ar: "يبدأ من", en: "Starting from", fr: "À partir de", tr: "Başlangıç", ur: "شروع از", ms: "Bermula dari", ru: "От" })}</small>
              <strong className={styles.priceAmount}>
                {startMadinahStandard}
                <em>{mzPick(lang, { ar: "ر.س", en: "SAR", fr: "SAR", tr: "SAR", ur: "ریال", ms: "SAR", ru: "SAR" })}</em>
              </strong>
            </div>

            <div className={styles.airportBreakdown}>
              <div className={styles.airportRow}>
                <span className={styles.airportName}>
                  {mzPick(lang, { ar: "المغادرة من مطار المدينة:", en: "Departure from Madinah Airport:", fr: "Départ de l'aéroport de Médine :", tr: "Medine Havalimanı'ndan dönüş:", ur: "مدینہ ایئرپورٹ سے روانگی:", ms: "Berlepas dari Lapangan Terbang Madinah:", ru: "Вылет из аэропорта Медины:" })}
                </span>
                <div className={styles.airportRates}>
                  <span>{mzPick(lang, { ar: "الأساسية: ", en: "Standard: ", fr: "Standard : ", tr: "Standart: ", ur: "اسٹینڈرڈ: ", ms: "Standard: ", ru: "Standard: " })}<b>{startMadinahStandard} {mzPick(lang, { ar: "ر.س", en: "SAR", fr: "SAR", tr: "SAR", ur: "ریال", ms: "SAR", ru: "SAR" })}</b></span>
                  <span>{mzPick(lang, { ar: "بلس: ", en: "Plus: ", fr: "Plus : ", tr: "Plus: ", ur: "پلس: ", ms: "Plus: ", ru: "Plus: " })}<b>{startMadinahPlus} {mzPick(lang, { ar: "ر.س", en: "SAR", fr: "SAR", tr: "SAR", ur: "ریال", ms: "SAR", ru: "SAR" })}</b></span>
                </div>
              </div>

              <div className={styles.airportRow}>
                <span className={styles.airportName}>
                  {mzPick(lang, { ar: "المغادرة من مطار جدة:", en: "Departure from Jeddah Airport:", fr: "Départ de l'aéroport de Djeddah :", tr: "Cidde Havalimanı'ndan dönüş:", ur: "جدہ ایئرپورٹ سے روانگی:", ms: "Berlepas dari Lapangan Terbang Jeddah:", ru: "Вылет из аэропорта Джидды:" })}
                </span>
                <div className={styles.airportRates}>
                  <span>{mzPick(lang, { ar: "الأساسية: ", en: "Standard: ", fr: "Standard : ", tr: "Standart: ", ur: "اسٹینڈرڈ: ", ms: "Standard: ", ru: "Standard: " })}<b>{startJeddahStandard} {mzPick(lang, { ar: "ر.س", en: "SAR", fr: "SAR", tr: "SAR", ur: "ریال", ms: "SAR", ru: "SAR" })}</b></span>
                  <span>{mzPick(lang, { ar: "بلس: ", en: "Plus: ", fr: "Plus : ", tr: "Plus: ", ur: "پلس: ", ms: "Plus: ", ru: "Plus: " })}<b>{startJeddahPlus} {mzPick(lang, { ar: "ر.س", en: "SAR", fr: "SAR", tr: "SAR", ur: "ریال", ms: "SAR", ru: "SAR" })}</b></span>
                </div>
              </div>
            </div>

            <small className={styles.priceFooterNote}>
              {mzPick(lang, { ar: "الأسعار مقدّرة على أساس 3 أشخاص بغرفة ثلاثية وتخضع لتوفر المقاعد.", en: "Prices based on 3 persons triple occupancy, subject to availability.", fr: "Prix basés sur 3 personnes en chambre triple, sous réserve de disponibilité.", tr: "Fiyatlar 3 kişilik üç yataklı oda esasına göredir, müsaitliğe bağlıdır.", ur: "قیمتیں 3 افراد کے ٹرپل کمرے کی بنیاد پر ہیں، دستیابی سے مشروط۔", ms: "Harga berdasarkan 3 orang sebilik (triple), tertakluk kepada ketersediaan.", ru: "Цены указаны при размещении 3 человек в трёхместном номере, при наличии мест." })}
            </small>
          </aside>
        </div>
      </div>
    </section>
  );
}
