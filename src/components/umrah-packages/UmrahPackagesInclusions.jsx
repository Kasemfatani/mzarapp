"use client";

import { pick as mzPick } from "@/i18n/locales";
import styles from "./UmrahPackagesInclusions.module.css";
import { CheckCircle2, XCircle } from "lucide-react";

export default function UmrahPackagesInclusions({ lang = "ar" }) {
  const isAr = lang === "ar";

  const inclusions = mzPick(lang, { ar: [
        "خدمات النقل المحددة لكل باقة والنقل بين مكة المكرمة والمدينة المنورة",
        "جميع الجولات الإثرائية الموضحة داخل البرنامج",
        "جولة المسجد الحرام وجولة المسجد النبوي المعرفية",
        "مرافق متمرس خلال المسارات الخارجية ومرشد سياحي مرخص",
        "الإرشاد الرقمي الصوتي والنصي عبر تطبيق مزار بـ 8 لغات",
        "دعم مباشر عبر واتساب على مدار الساعة، مياه وضيافة، وضريبة القيمة المضافة",
        "في باقات بلس: إقامة في فندق 4 نجوم مع نقل ترددي للحرم حسب الفندق",
      ], en: [
        "Dedicated transportation for each package and intercity transfer between Makkah & Madinah",
        "All cultural and historical tours specified in the program",
        "Insightful guided tours inside Masjid Al-Haram and the Prophet's Mosque",
        "Licensed tour guide and accompanying team during external historical trails",
        "Multilingual smart audio guidance via Mzar app in 8 languages",
        "24/7 direct WhatsApp support, complimentary water & hospitality, and 15% VAT included",
        "In Plus packages: 4-star hotel accommodation with shuttle service to the Haram",
      ], fr: [
        "Transport dédié pour chaque forfait et transfert entre La Mecque et Médine",
        "Toutes les visites culturelles et historiques prévues au programme",
        "Des visites guidées instructives à l'intérieur de la Grande Mosquée et de la Mosquée du Prophète",
        "Guide agréé et équipe d'accompagnement lors des parcours historiques extérieurs",
        "Guidage audio intelligent multilingue via l'application Mzar en 8 langues",
        "Assistance WhatsApp directe 24 h/24, 7 j/7, eau et hospitalité offertes, et TVA de 15 % incluse",
        "Dans les forfaits Plus : hébergement en hôtel 4 étoiles avec navette vers le Haram",
      ], tr: [
        "Her paket için özel ulaşım ve Mekke ile Medine arası şehirlerarası transfer",
        "Programda belirtilen tüm kültürel ve tarihî turlar",
        "Mescid-i Haram ve Mescid-i Nebevî içinde bilgilendirici rehberli turlar",
        "Dış tarihî rotalarda lisanslı tur rehberi ve eşlik eden ekip",
        "Mzar uygulamasıyla 8 dilde çok dilli akıllı sesli rehberlik",
        "7/24 doğrudan WhatsApp desteği, ücretsiz su ve ikram, %15 KDV dahil",
        "Plus paketlerde: Harem'e servisli 4 yıldızlı otel konaklaması",
      ], ur: [
        "ہر پیکج کے لیے مخصوص ٹرانسپورٹ اور مکہ و مدینہ کے درمیان ٹرانسفر",
        "پروگرام میں درج تمام ثقافتی اور تاریخی دورے",
        "مسجد الحرام اور مسجد نبوی کے اندر معلوماتی گائیڈڈ دورے",
        "بیرونی تاریخی راستوں پر لائسنس یافتہ گائیڈ اور ساتھ رہنے والی ٹیم",
        "مزار ایپ کے ذریعے 8 زبانوں میں کثیر لسانی اسمارٹ آڈیو رہنمائی",
        "24/7 براہِ راست واٹس ایپ سپورٹ، مفت پانی اور مہمان نوازی، اور 15٪ VAT شامل",
        "پلس پیکجز میں: حرم تک شٹل سروس کے ساتھ 4 اسٹار ہوٹل میں قیام",
      ], ms: [
        "Pengangkutan khas untuk setiap pakej dan pemindahan antara Makkah & Madinah",
        "Semua lawatan budaya dan sejarah yang dinyatakan dalam program",
        "Lawatan berpandu bermaklumat di dalam Masjidil Haram dan Masjid Nabawi",
        "Pemandu pelancong berlesen dan pasukan pengiring semasa laluan sejarah luar",
        "Panduan audio pintar pelbagai bahasa melalui aplikasi Mzar dalam 8 bahasa",
        "Sokongan WhatsApp langsung 24/7, air dan layanan percuma, dan termasuk VAT 15%",
        "Dalam pakej Plus: penginapan hotel 4 bintang dengan perkhidmatan ulang-alik ke Tanah Haram",
      ], ru: [
        "Отдельный транспорт для каждого пакета и трансфер между Меккой и Мединой",
        "Все культурные и исторические экскурсии по программе",
        "Познавательные экскурсии с гидом внутри Заповедной мечети и Мечети Пророка",
        "Лицензированный гид и сопровождающая команда на внешних исторических маршрутах",
        "Многоязычный умный аудиогид в приложении Mzar на 8 языках",
        "Прямая поддержка в WhatsApp 24/7, бесплатная вода и угощение, НДС 15 % включён",
        "В пакетах Plus: проживание в отеле 4* с трансфером к Хараму",
      ] });

  const exclusions = mzPick(lang, { ar: [
        "تذاكر الطيران الدولية والمحلية، رسوم التأشيرة، والتأمين الطبي",
        "شرائح الاتصال والبيانات، والوجبات اليومية غير المحددة",
        "تذاكر دخول المتاحف والمعارض غير المذكورة في البرنامج",
        "المصروفات الشخصية والمشتريات الخاصة",
        "أي خدمة أو جولة إضافية غير مدرجة صراحة في تفاصيل الباقة",
      ], en: [
        "International & domestic flight tickets, visa fees, and medical insurance",
        "SIM cards, data plans, and daily meals not explicitly specified",
        "Entry tickets to museums or exhibitions not mentioned in the itinerary",
        "Personal expenses and personal shopping",
        "Any additional service or optional tour not explicitly listed in the package details",
      ], fr: [
        "Billets d'avion internationaux et intérieurs, frais de visa et assurance médicale",
        "Cartes SIM, forfaits de données et repas quotidiens non explicitement mentionnés",
        "Billets d'entrée aux musées ou expositions non mentionnés dans le programme",
        "Dépenses et achats personnels",
        "Tout service supplémentaire ou visite optionnelle non explicitement mentionné dans le détail du forfait",
      ], tr: [
        "Uluslararası ve iç hat uçak biletleri, vize ücretleri ve sağlık sigortası",
        "SIM kartlar, veri paketleri ve açıkça belirtilmeyen günlük yemekler",
        "Programda belirtilmeyen müze veya sergi giriş biletleri",
        "Kişisel harcamalar ve alışveriş",
        "Paket ayrıntılarında açıkça belirtilmeyen ek hizmet veya isteğe bağlı turlar",
      ], ur: [
        "بین الاقوامی اور اندرونِ ملک ہوائی ٹکٹ، ویزا فیس اور میڈیکل انشورنس",
        "سم کارڈز، ڈیٹا پلانز اور روزانہ کا کھانا جو واضح طور پر درج نہیں",
        "پروگرام میں درج نہ کیے گئے عجائب گھروں یا نمائشوں کے ٹکٹ",
        "ذاتی اخراجات اور خریداری",
        "کوئی بھی اضافی سروس یا اختیاری دورہ جو پیکج کی تفصیل میں واضح طور پر درج نہ ہو",
      ], ms: [
        "Tiket penerbangan antarabangsa & domestik, yuran visa dan insurans perubatan",
        "Kad SIM, pelan data dan makanan harian yang tidak dinyatakan",
        "Tiket masuk ke muzium atau pameran yang tidak dinyatakan dalam jadual",
        "Perbelanjaan dan pembelian peribadi",
        "Sebarang perkhidmatan tambahan atau lawatan pilihan yang tidak dinyatakan dalam butiran pakej",
      ], ru: [
        "Международные и внутренние авиабилеты, визовые сборы и медицинская страховка",
        "SIM-карты, мобильный интернет и питание, не указанное явно",
        "Билеты в музеи и на выставки, не указанные в программе",
        "Личные расходы и покупки",
        "Любые дополнительные услуги и экскурсии, не указанные в описании пакета",
      ] });

  return (
    <section className={styles.inclusionsSection}>
      <div className={styles.container}>
        {/* Section Heading */}
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>
            {mzPick(lang, { ar: "وضوح قبل الدفع", en: "Clarity Before Booking", fr: "La clarté avant la réservation", tr: "Rezervasyondan önce netlik", ur: "بُکنگ سے پہلے وضاحت", ms: "Kejelasan Sebelum Tempahan", ru: "Ясность до бронирования" })}
          </span>
          <h2 className={styles.title}>
            {mzPick(lang, { ar: "ما تشمله جميع الباقات", en: "What All Packages Include", fr: "Ce que comprennent tous les forfaits", tr: "Tüm paketlere dahil olanlar", ur: "تمام پیکجز میں کیا شامل ہے", ms: "Apa yang Termasuk dalam Semua Pakej", ru: "Что входит во все пакеты" })}
          </h2>
        </div>

        {/* 2-Card Inclusions Grid */}
        <div className={styles.includedGrid}>
          {/* Inclusions Card */}
          <article className={`${styles.includedCard} ${styles.cardInclude}`}>
            <div className={styles.cardHeader}>
              <span className={styles.headerIcon}>
                <CheckCircle2 className="w-5 h-5" />
              </span>
              <h3>{mzPick(lang, { ar: "مشمول في الباقة", en: "Included", fr: "Inclus", tr: "Dahil", ur: "شامل", ms: "Termasuk", ru: "Включено" })}</h3>
            </div>
            <ul className={styles.list}>
              {inclusions.map((item, index) => (
                <li key={index} className={styles.listItem}>
                  <CheckCircle2 className={`w-4 h-4 ${styles.checkIcon}`} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Exclusions Card */}
          <article className={`${styles.includedCard} ${styles.cardExclude}`}>
            <div className={styles.cardHeader}>
              <span className={styles.headerIcon}>
                <XCircle className="w-5 h-5" />
              </span>
              <h3>{mzPick(lang, { ar: "غير مشمول", en: "Not Included", fr: "Non inclus", tr: "Dahil değil", ur: "شامل نہیں", ms: "Tidak Termasuk", ru: "Не включено" })}</h3>
            </div>
            <ul className={styles.list}>
              {exclusions.map((item, index) => (
                <li key={index} className={styles.listItem}>
                  <XCircle className={`w-4 h-4 ${styles.xIcon}`} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
