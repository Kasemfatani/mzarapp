"use client";

import { pick as mzPick } from "@/i18n/locales";
import { useState } from "react";
import styles from "./UmrahPackageDetailMainLayout.module.css";
import { commonInclusions as commonInclusionsSource } from "@/data/umrahPackagesData";
import { localizeUmrah } from "@/data/umrahPackagesI18n";
import { 
  Check, 
  X, 
  MessageCircle, 
  MapPin, 
  Sparkles, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  ChevronDown, 
  Building2, 
  Plane 
} from "lucide-react";

export default function UmrahPackageDetailMainLayout({ lang = "ar", packageData = {} }) {
  const isAr = lang === "ar";
  const WHATSAPP_NUMBER = "966580121025";

  const {
    name = "",
    nameEn = "",
    duration = "",
    durationEn = "",
    pricing = {},
    routeStops = [],
    comparison = [],
    itinerary = [],
    experiences = [],
    transfers = [],
  } = packageData;

  // Selected state for the sticky sidebar calculation
  const [selectedTier, setSelectedTier] = useState("standard"); // 'standard' | 'plus'
  const [selectedAirport, setSelectedAirport] = useState("madinah"); // 'madinah' | 'jeddah'

  // Calculate current price
  const currentPrice = pricing[selectedAirport]?.[selectedTier] || 0;
  const tierLabel = isAr
    ? selectedTier === "plus" ? `${name} بلس` : `${name} (الأساسية)`
    : selectedTier === "plus" ? `${nameEn} (Plus)` : `${nameEn} (Standard)`;

  const airportLabel = mzPick(lang, { ar: selectedAirport === "madinah" ? "مطار المدينة" : "مطار جدة", en: selectedAirport === "madinah" ? "Madinah Airport" : "Jeddah Airport", fr: selectedAirport === "madinah" ? "Aéroport de Médine" : "Aéroport de Djeddah", tr: selectedAirport === "madinah" ? "Medine Havalimanı" : "Cidde Havalimanı", ur: selectedAirport === "madinah" ? "مدینہ ایئرپورٹ" : "جدہ ایئرپورٹ", ms: selectedAirport === "madinah" ? "Lapangan Terbang Madinah" : "Lapangan Terbang Jeddah", ru: selectedAirport === "madinah" ? "Аэропорт Медины" : "Аэропорт Джидды" });

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    mzPick(lang, { ar: `السلام عليكم، أود حجز ${tierLabel} - المغادرة من (${airportLabel}). أرجو تأكيد التوفر والمواعيد.`, en: `Hello, I would like to book ${tierLabel} - Departure from (${airportLabel}). Please confirm availability and dates.`, fr: `Bonjour, je souhaite réserver ${tierLabel} - départ de (${airportLabel}). Merci de confirmer la disponibilité et les dates.`, tr: `Merhaba, ${tierLabel} rezervasyonu yapmak istiyorum - dönüş (${airportLabel}). Lütfen müsaitliği ve tarihleri teyit edin.`, ur: `السلام علیکم، میں ${tierLabel} بُک کرنا چاہتا ہوں - روانگی (${airportLabel}) سے۔ براہ کرم دستیابی اور تاریخوں کی تصدیق کریں۔`, ms: `Assalamualaikum, saya ingin menempah ${tierLabel} - berlepas dari (${airportLabel}). Sila sahkan ketersediaan dan tarikh.`, ru: `Здравствуйте, хочу забронировать ${tierLabel} — вылет из (${airportLabel}). Подтвердите, пожалуйста, наличие мест и даты.` })
  )}`;

  const commonInclusions = localizeUmrah(commonInclusionsSource, lang);
  const standardInclusions = isAr ? commonInclusions.standard : commonInclusions.standardEn;
  const plusBonus = isAr ? commonInclusions.plusBonus : commonInclusions.plusBonusEn;
  const excludedItems = isAr ? commonInclusions.excluded : commonInclusions.excludedEn;
  const bookingPolicyText = commonInclusions.bookingPolicy[lang] || commonInclusions.bookingPolicy.en;

  return (
    <section className={styles.mainSection}>
      <div className={styles.container}>
        <div className={styles.detailLayout}>
          {/* Left Column: Comprehensive Content */}
          <div className={styles.contentColumn}>
            
            {/* 1. Journey Route Map */}
            {routeStops.length > 0 && (
              <div className={styles.detailBlock}>
                <div className={styles.blockHeading}>
                  <span className={styles.blockEyebrow}>
                    {mzPick(lang, { ar: "ملخص الرحلة", en: "Journey Summary", fr: "Résumé du voyage", tr: "Yolculuk özeti", ur: "سفر کا خلاصہ", ms: "Ringkasan Perjalanan", ru: "Кратко о поездке" })}
                  </span>
                  <h2 className={styles.blockTitle}>
                    {mzPick(lang, { ar: "مسار متكامل من الوصول حتى التوديع", en: "Complete Route from Arrival to Departure", fr: "L'itinéraire complet, de l'arrivée au départ", tr: "Varıştan ayrılışa eksiksiz güzergâh", ur: "آمد سے روانگی تک مکمل راستہ", ms: "Laluan Lengkap dari Ketibaan hingga Berlepas", ru: "Полный маршрут — от прилёта до вылета" })}
                  </h2>
                </div>

                <div className={styles.journeyRouteBox}>
                  {routeStops.map((stop, index) => (
                    <div key={index} className={styles.routeItem}>
                      <div className={`${styles.routePoint} ${stop.isMajor ? styles.routePointMajor : ""}`}>
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{isAr ? stop.name : stop.nameEn}</span>
                      </div>
                      {index < routeStops.length - 1 && (
                        <div className={styles.routeConnector}>
                          <span className={styles.routeLine} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 2. Package Comparison & Pricing Table */}
            <div className={styles.detailBlock}>
              <div className={styles.blockHeading}>
                <span className={styles.blockEyebrow}>
                  {mzPick(lang, { ar: "مقارنة الفئات والأسعار", en: "Tiers & Pricing Comparison", fr: "Comparaison des formules et des tarifs", tr: "Paketler ve fiyat karşılaştırması", ur: "درجات اور قیمتوں کا موازنہ", ms: "Perbandingan Tier & Harga", ru: "Сравнение вариантов и цен" })}
                </span>
                <h2 className={styles.blockTitle}>
                  {isAr
                    ? `${name} و${name} بلس — مقارنة الخدمات والأسعار`
                    : `${nameEn} Standard vs Plus — Inclusions & Rates`}
                </h2>
              </div>

              {/* Comparison Matrix Table */}
              <div className={styles.comparisonTableWrapper}>
                <table className={styles.comparisonTable}>
                  <thead>
                    <tr>
                      <th>{mzPick(lang, { ar: "الخدمة / الميزة", en: "Feature / Service", fr: "Prestation / Service", tr: "Özellik / Hizmet", ur: "سہولت / خدمت", ms: "Ciri / Perkhidmatan", ru: "Услуга" })}</th>
                      <th className={styles.thStandard}>{mzPick(lang, { ar: "الباقة الأساسية", en: "Standard Tier", fr: "Formule Standard", tr: "Standart paket", ur: "اسٹینڈرڈ درجہ", ms: "Tier Standard", ru: "Вариант Standard" })}</th>
                      <th className={styles.thPlus}>{mzPick(lang, { ar: "باقة بلس (+)", en: "Plus Tier (+)", fr: "Formule Plus (+)", tr: "Plus paket (+)", ur: "پلس درجہ (+)", ms: "Tier Plus (+)", ru: "Вариант Plus (+)" })}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.map((row, index) => (
                      <tr key={index}>
                        <td className={styles.featureCell}>
                          <strong>{isAr ? row.feature : row.featureEn}</strong>
                        </td>
                        <td className={styles.standardCell}>
                          <span>{isAr ? row.standard : row.standardEn}</span>
                        </td>
                        <td className={styles.plusCell}>
                          <span>{isAr ? row.plus : row.plusEn}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Dual Airport Pricing Matrix , comment out for now*/}
              {/* <div className={styles.pricingMatrixBox}>
                <h3 className={styles.matrixHeading}>
                  {isAr ? "الأسعار للفرد الواحد بحسب مطار المغادرة (شامل الضريبة)" : "Rate Per Person by Departure Airport (VAT Included)"}
                </h3>

                <div className={styles.matrixGrid}>
                  
                  <div className={styles.matrixCard}>
                    <div className={styles.matrixCardHeader}>
                      <Plane className="w-4 h-4 text-[#315f4c]" />
                      <h4>{isAr ? "المغادرة من مطار المدينة المنورة" : "Departure: Madinah Airport"}</h4>
                    </div>
                    <div className={styles.matrixCardBody}>
                      <div className={styles.matrixPriceItem}>
                        <span>{isAr ? "الأساسية:" : "Standard:"}</span>
                        <strong>{pricing.madinah?.standard?.toLocaleString()} {isAr ? "ر.س" : "SAR"}</strong>
                      </div>
                      <div className={`${styles.matrixPriceItem} ${styles.matrixPriceItemPlus}`}>
                        <span>{isAr ? "بلس (مع إقامة):" : "Plus (With Hotel):"}</span>
                        <strong>{pricing.madinah?.plus?.toLocaleString()} {isAr ? "ر.س" : "SAR"}</strong>
                      </div>
                    </div>
                  </div>

                  
                  <div className={styles.matrixCard}>
                    <div className={styles.matrixCardHeader}>
                      <Plane className="w-4 h-4 text-[#7f2637]" />
                      <h4>{isAr ? "المغادرة من مطار جدة" : "Departure: Jeddah Airport"}</h4>
                    </div>
                    <div className={styles.matrixCardBody}>
                      <div className={styles.matrixPriceItem}>
                        <span>{isAr ? "الأساسية:" : "Standard:"}</span>
                        <strong>{pricing.jeddah?.standard?.toLocaleString()} {isAr ? "ر.س" : "SAR"}</strong>
                      </div>
                      <div className={`${styles.matrixPriceItem} ${styles.matrixPriceItemPlus}`}>
                        <span>{isAr ? "بلس (مع إقامة):" : "Plus (With Hotel):"}</span>
                        <strong>{pricing.jeddah?.plus?.toLocaleString()} {isAr ? "ر.س" : "SAR"}</strong>
                      </div>
                    </div>
                  </div>
                </div>

                <small className={styles.matrixNotice}>
                  {isAr
                    ? "الأسعار مقدّرة على أساس 3 أشخاص بغرفة ثلاثية، وتختلف بحسب التواريخ وتوفر المقاعد والغرف."
                    : "Prices calculated on 3 persons triple occupancy basis, subject to dates and availability."}
                </small>
              </div> */}
            </div>

            {/* 3. Daily Itinerary (البرنامج اليومي من الكتيب) */}
            {/* Note: Kept modular so it can be easily commented out if requested */}
            {/* {itinerary.length > 0 && (
              <div className={styles.detailBlock}>
                <div className={styles.blockHeading}>
                  <span className={styles.blockEyebrow}>
                    {isAr ? "الجدول الزمني" : "Schedule"}
                  </span>
                  <h2 className={styles.blockTitle}>
                    {isAr ? "البرنامج اليومي للرحلة" : "Daily Journey Itinerary"}
                  </h2>
                </div>

                <div className={styles.itineraryTimeline}>
                  {itinerary.map((item, index) => (
                    <div key={index} className={styles.timelineItem}>
                      <div className={styles.timelineDayBadge}>
                        <small>{isAr ? "اليوم" : "Day"}</small>
                        <b>{isAr ? item.day : item.dayEn}</b>
                      </div>
                      <div className={styles.timelineContent}>
                        <h4 className={styles.timelineTitle}>{isAr ? item.title : item.titleEn}</h4>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )} */}

            {/* 4. Included Experiences & Tours */}
            {experiences.length > 0 && (
              <div className={styles.detailBlock}>
                <div className={styles.blockHeading}>
                  <span className={styles.blockEyebrow}>
                    {mzPick(lang, { ar: "الجولات المشمولة", en: "Included Tours", fr: "Visites incluses", tr: "Dahil turlar", ur: "شامل دورے", ms: "Lawatan Termasuk", ru: "Включённые экскурсии" })}
                  </span>
                  <h2 className={styles.blockTitle}>
                    {mzPick(lang, { ar: "التجارب والجولات الإثرائية المشمولة", en: "Included Experiences & Heritage Tours", fr: "Expériences et visites patrimoniales incluses", tr: "Dahil deneyimler ve miras turları", ur: "شامل تجربات اور ورثہ دورے", ms: "Pengalaman & Lawatan Warisan Termasuk", ru: "Включённые программы и экскурсии" })}
                  </h2>
                </div>

                <div className={styles.experienceGrid}>
                  {experiences.map((exp, index) => (
                    <article key={index} className={styles.experienceCard}>
                      <div className={styles.experienceCardTop}>
                        <span className={styles.experienceNumber}>
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {exp.badge && (
                          <span className={styles.experienceBadge}>
                            <Clock className="w-3 h-3 inline-block me-1" />
                            {isAr ? exp.badge : exp.badgeEn}
                          </span>
                        )}
                      </div>
                      <h3 className={styles.experienceName}>{isAr ? exp.title : exp.titleEn}</h3>
                      <p className={styles.experienceDesc}>{isAr ? exp.desc : exp.descEn}</p>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* 5. Inclusions & Exclusions Checklist */}
            <div className={styles.detailBlock}>
              <div className={styles.blockHeading}>
                <span className={styles.blockEyebrow}>
                  {mzPick(lang, { ar: "الوضوح والشفافية", en: "Clarity & Inclusions", fr: "Clarté et prestations", tr: "Netlik ve kapsam", ur: "وضاحت اور شمولیت", ms: "Kejelasan & Perkara Termasuk", ru: "Прозрачность и состав" })}
                </span>
                <h2 className={styles.blockTitle}>
                  {mzPick(lang, { ar: "ما تشمله الباقة وما لا تشمله", en: "What is Included & Excluded", fr: "Ce qui est inclus et exclu", tr: "Dahil olanlar ve olmayanlar", ur: "کیا شامل ہے اور کیا نہیں", ms: "Apa yang Termasuk & Dikecualikan", ru: "Что включено и что нет" })}
                </h2>
              </div>

              <div className={styles.inclusionsGrid}>
                {/* Inclusions Card */}
                <div className={styles.inclusionCard}>
                  <div className={styles.inclusionCardHeader}>
                    <Check className="w-5 h-5 text-[#315f4c]" />
                    <h3>{mzPick(lang, { ar: "الخدمات المشمولة في الباقة", en: "Included Services", fr: "Services inclus", tr: "Dahil hizmetler", ur: "شامل خدمات", ms: "Perkhidmatan Termasuk", ru: "Включённые услуги" })}</h3>
                  </div>
                  <ul className={styles.inclusionList}>
                    {standardInclusions.map((item, idx) => (
                      <li key={idx}>
                        <Check className="w-4 h-4 text-[#315f4c] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                    {plusBonus.map((item, idx) => (
                      <li key={`plus-${idx}`} className={styles.plusInclusionItem}>
                        <Sparkles className="w-4 h-4 text-[#7f2637] shrink-0 mt-1" />
                        <span><b>{mzPick(lang, { ar: "في باقة بلس فقط: ", en: "Plus Tier Only: ", fr: "Formule Plus uniquement : ", tr: "Yalnızca Plus pakette: ", ur: "صرف پلس درجہ: ", ms: "Tier Plus Sahaja: ", ru: "Только в варианте Plus: " })}</b>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Exclusions Card */}
                <div className={`${styles.inclusionCard} ${styles.exclusionCard}`}>
                  <div className={styles.inclusionCardHeader}>
                    <X className="w-5 h-5 text-[#884242]" />
                    <h3>{mzPick(lang, { ar: "الخدمات غير المشمولة", en: "Excluded Services", fr: "Services non inclus", tr: "Dahil olmayan hizmetler", ur: "غیر شامل خدمات", ms: "Perkhidmatan Dikecualikan", ru: "Не включено" })}</h3>
                  </div>
                  <ul className={styles.inclusionList}>
                    {excludedItems.map((item, idx) => (
                      <li key={idx}>
                        <X className="w-4 h-4 text-[#a34444] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* 6. Booking Policy */}
            <div className={styles.policyBox}>
              <div className={styles.policyHeader}>
                <ShieldCheck className="w-5 h-5 text-[#315f4c]" />
                <b>{mzPick(lang, { ar: "سياسة وشروط الحجز", en: "Booking Policy & Terms", fr: "Politique et conditions de réservation", tr: "Rezervasyon politikası ve koşulları", ur: "بُکنگ کی پالیسی اور شرائط", ms: "Polisi & Terma Tempahan", ru: "Правила и условия бронирования" })}</b>
              </div>
              <p>{bookingPolicyText}</p>
            </div>

          </div>

          {/* Right Column: Sticky Interactive Booking Sidebar (Desktop) */}
          <div className={styles.sidebarColumn}>
            <aside className={styles.purchasePanel} id="purchase">
              <span className={styles.purchaseEyebrow}>
                {mzPick(lang, { ar: "أكمل حجزك مع مزار", en: "Complete Your Booking", fr: "Finalisez votre réservation", tr: "Rezervasyonunuzu tamamlayın", ur: "اپنی بُکنگ مکمل کریں", ms: "Lengkapkan Tempahan Anda", ru: "Завершите бронирование" })}
              </span>
              <h3 className={styles.purchaseTitle}>{isAr ? name : nameEn}</h3>

              {/* Tier Selector Buttons */}
              <div className={styles.selectorSection}>
                <label className={styles.selectorLabel}>
                  {mzPick(lang, { ar: "اختر فئة الباقة:", en: "Select Package Tier:", fr: "Choisissez la formule :", tr: "Paket seçin:", ur: "پیکج کا درجہ منتخب کریں:", ms: "Pilih Tier Pakej:", ru: "Выберите вариант:" })}
                </label>
                <div className={styles.tierButtonGroup}>
                  <button
                    type="button"
                    onClick={() => setSelectedTier("standard")}
                    className={`${styles.btnTier} ${selectedTier === "standard" ? styles.btnTierActive : ""}`}
                  >
                    <b>{mzPick(lang, { ar: "الأساسية", en: "Standard", fr: "Standard", tr: "Standart", ur: "اسٹینڈرڈ", ms: "Standard", ru: "Standard" })}</b>
                    <small>{mzPick(lang, { ar: "نقل وجولات", en: "Tours & Transfers", fr: "Visites et transferts", tr: "Turlar ve transferler", ur: "دورے اور ٹرانسفر", ms: "Lawatan & Pemindahan", ru: "Экскурсии и трансферы" })}</small>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedTier("plus")}
                    className={`${styles.btnTier} ${styles.btnTierPlus} ${selectedTier === "plus" ? styles.btnTierPlusActive : ""}`}
                  >
                    <b>{mzPick(lang, { ar: "بلس (+)", en: "Plus (+)", fr: "Plus (+)", tr: "Plus (+)", ur: "پلس (+)", ms: "Plus (+)", ru: "Plus (+)" })}</b>
                    <small>{mzPick(lang, { ar: "مع إقامة 4 نجوم", en: "With 4-Star Hotel", fr: "Avec hôtel 4 étoiles", tr: "4 yıldızlı otelle", ur: "4 اسٹار ہوٹل کے ساتھ", ms: "Dengan Hotel 4 Bintang", ru: "С отелем 4*" })}</small>
                  </button>
                </div>
              </div>

              {/* Airport Selector */}
              <div className={styles.selectorSection}>
                <label className={styles.selectorLabel}>
                  {mzPick(lang, { ar: "مطار المغادرة:", en: "Departure Airport:", fr: "Aéroport de départ :", tr: "Dönüş havalimanı:", ur: "روانگی کا ایئرپورٹ:", ms: "Lapangan Terbang Berlepas:", ru: "Аэропорт вылета:" })}
                </label>
                <div className={styles.airportButtonGroup}>
                  <button
                    type="button"
                    onClick={() => setSelectedAirport("madinah")}
                    className={`${styles.btnAirport} ${selectedAirport === "madinah" ? styles.btnAirportActive : ""}`}
                  >
                    {mzPick(lang, { ar: "مطار المدينة المنورة", en: "Madinah Airport", fr: "Aéroport de Médine", tr: "Medine Havalimanı", ur: "مدینہ ایئرپورٹ", ms: "Lapangan Terbang Madinah", ru: "Аэропорт Медины" })}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedAirport("jeddah")}
                    className={`${styles.btnAirport} ${selectedAirport === "jeddah" ? styles.btnAirportActive : ""}`}
                  >
                    {mzPick(lang, { ar: "مطار جدة", en: "Jeddah Airport", fr: "Aéroport de Djeddah", tr: "Cidde Havalimanı", ur: "جدہ ایئرپورٹ", ms: "Lapangan Terbang Jeddah", ru: "Аэропорт Джидды" })}
                  </button>
                </div>
              </div>

              {/* Price Summary */}
              <div className={styles.purchaseSummary}>
                <div className={styles.summaryRow}>
                  <span>{mzPick(lang, { ar: "المدة", en: "Duration", fr: "Durée", tr: "Süre", ur: "دورانیہ", ms: "Tempoh", ru: "Длительность" })}:</span>
                  <strong>{isAr ? duration : durationEn}</strong>
                </div>
                <div className={styles.summaryRow}>
                  <span>{mzPick(lang, { ar: "الفئة المختارة", en: "Selected Tier", fr: "Formule choisie", tr: "Seçilen paket", ur: "منتخب درجہ", ms: "Tier Dipilih", ru: "Выбранный вариант" })}:</span>
                  <strong>{tierLabel}</strong>
                </div>
                <div className={styles.summaryRow}>
                  <span>{mzPick(lang, { ar: "السعر للفرد", en: "Rate Per Person", fr: "Tarif par personne", tr: "Kişi başı fiyat", ur: "فی فرد قیمت", ms: "Kadar Seorang", ru: "Цена за человека" })}:</span>
                  <em className={selectedTier === "plus" ? styles.pricePlusColor : ""}>
                    {currentPrice.toLocaleString()} {mzPick(lang, { ar: "ر.س", en: "SAR", fr: "SAR", tr: "SAR", ur: "ریال", ms: "SAR", ru: "SAR" })}
                  </em>
                </div>
              </div>

              {/* Single WhatsApp Action Button */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnPurchaseWhatsapp}
              >
                <MessageCircle className="w-5 h-5 text-[#25D366]" />
                <span>{mzPick(lang, { ar: "الشراء والتأكيد عبر واتساب", en: "Book & Confirm via WhatsApp", fr: "Réserver et confirmer via WhatsApp", tr: "WhatsApp'tan rezervasyon yap ve onayla", ur: "واٹس ایپ کے ذریعے بُک اور تصدیق کریں", ms: "Tempah & Sahkan melalui WhatsApp", ru: "Забронировать и подтвердить в WhatsApp" })}</span>
              </a>

              <small className={styles.purchaseNote}>
                {mzPick(lang, { ar: "سيقوم مستشار مزار بتأكيد التوفر وتنسيق المواعيد وتفاصيل الفندق قبل السداد.", en: "Mzar travel consultant will verify availability, dates, and hotel details before payment.", fr: "Un conseiller voyage Mzar vérifiera la disponibilité, les dates et les détails de l'hôtel avant le paiement.", tr: "Mzar seyahat danışmanı ödemeden önce müsaitliği, tarihleri ve otel ayrıntılarını teyit eder.", ur: "مزار کا ٹریول کنسلٹنٹ ادائیگی سے پہلے دستیابی، تاریخوں اور ہوٹل کی تفصیلات کی تصدیق کرے گا۔", ms: "Perunding perjalanan Mzar akan mengesahkan ketersediaan, tarikh dan butiran hotel sebelum pembayaran.", ru: "Консультант Mzar проверит наличие мест, даты и данные отеля до оплаты." })}
              </small>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
