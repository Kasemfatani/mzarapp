"use client";

import { pick as mzPick } from "@/i18n/locales";
import Link from "next/link";
import styles from "./UmrahPackagesGrid.module.css";
import { Check, ArrowLeft, ArrowRight, MapPin, Sparkles, Info } from "lucide-react";

export default function UmrahPackagesGrid({ lang = "ar", packages = [] }) {
  const isAr = lang === "ar";
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <section className={styles.packagesSection} id="packages">
      <div className={styles.container}>
        {/* Section Heading */}
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>
            {mzPick(lang, { ar: "باقات عمرة مزار", en: "Mzar Umrah Packages", fr: "Forfaits Omra Mzar", tr: "Mzar Umre paketleri", ur: "مزار عمرہ پیکجز", ms: "Pakej Umrah Mzar", ru: "Пакеты умры Mzar" })}
          </span>
          <h2 className={styles.title}>
            {mzPick(lang, { ar: "ابدأ بالمدة المناسبة لرحلتك", en: "Choose the Ideal Duration for Your Journey", fr: "Choisissez la durée idéale pour votre voyage", tr: "Yolculuğunuz için ideal süreyi seçin", ur: "اپنے سفر کے لیے مثالی مدت منتخب کریں", ms: "Pilih Tempoh Ideal untuk Perjalanan Anda", ru: "Выберите оптимальную длительность поездки" })}
          </h2>
          <p className={styles.subtitle}>
            {mzPick(lang, { ar: "ثلاث باقات متكاملة تجمع مكة والمدينة مع تجارب إثرائية مختارة. اختر المدة واطّلع على تفاصيل الباقة الأساسية وبلس.", en: "Three comprehensive packages combining Makkah & Madinah with curated heritage experiences. Explore full details for Standard & Plus tiers.", fr: "Trois forfaits complets réunissant La Mecque et Médine avec des expériences patrimoniales choisies. Découvrez tous les détails des formules Standard et Plus.", tr: "Mekke ve Medine'yi seçkin miras deneyimleriyle birleştiren üç kapsamlı paket. Standart ve Plus paketlerin tüm ayrıntılarını keşfedin.", ur: "تین جامع پیکجز جو مکہ اور مدینہ کو منتخب ورثہ تجربات کے ساتھ یکجا کرتے ہیں۔ اسٹینڈرڈ اور پلس درجات کی مکمل تفصیلات دیکھیں۔", ms: "Tiga pakej lengkap yang menggabungkan Makkah & Madinah dengan pengalaman warisan pilihan. Terokai butiran penuh tier Standard & Plus.", ru: "Три комплексных пакета: Мекка и Медина с подобранными экскурсиями. Полные условия вариантов Standard и Plus." })}
          </p>
        </div>

        {/* Packages Grid */}
        <div className={styles.packagesGrid}>
          {packages.map((pkg) => {
            const startStandard = pkg.pricing?.madinah?.standard?.toLocaleString() || "—";
            const startPlus = pkg.pricing?.madinah?.plus?.toLocaleString() || "—";
            const href = `/umrah-package/${pkg.slug}`;

            return (
              <article key={pkg.id || pkg.slug} className={styles.packageCard}>
                {/* Card Top */}
                <div className={styles.packageTop}>
                  <div className={styles.durationBadge}>
                    <b>{pkg.daysCount || pkg.nightsCount}</b>
                    <span>{isAr ? (pkg.daysCount > 10 ? " يوم" : "أيام") : (pkg.daysCount > 1 ? "days" : "day")}</span>
                  </div>

                  <div className={styles.packageHeader}>
                    {pkg.tag && (
                      <span className={styles.packageTag}>
                        <Sparkles className="w-3 h-3 inline-block me-1" />
                        {isAr ? pkg.tag : pkg.tagEn}
                      </span>
                    )}
                    <h3 className={styles.packageTitle}>
                      {isAr ? pkg.name : pkg.nameEn}
                    </h3>
                    <p className={styles.packageDurationDesc}>
                      {isAr ? pkg.duration : pkg.durationEn}
                    </p>
                  </div>
                </div>

                {/* Route Line Summary */}
                <div className={styles.routeSummary}>
                  <MapPin className="w-4 h-4 text-[#aa9256] shrink-0" />
                  <span>
                    {isAr ? pkg.makkahNights : pkg.makkahNightsEn} · {isAr ? pkg.madinahNights : pkg.madinahNightsEn}
                  </span>
                </div>

                {/* Description */}
                <p className={styles.packageDescription}>
                  {isAr ? pkg.description : pkg.descriptionEn}
                </p>

                {/* Features / Highlights Preview */}
                <div className={styles.featuresList}>
                  <span className={styles.featuresHeading}>
                    {mzPick(lang, { ar: "أبرز الجولات والمحطات:", en: "Key Highlights & Stops:", fr: "Points forts et étapes :", tr: "Öne çıkanlar ve duraklar:", ur: "اہم خصوصیات اور پڑاؤ:", ms: "Sorotan & Hentian Utama:", ru: "Главное и остановки:" })}
                  </span>
                  {((isAr ? pkg.highlights : pkg.highlightsEn) || []).map((highlight, fIndex) => (
                    <div key={fIndex} className={styles.featureItem}>
                      <span className={styles.featureIcon}>
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* Dual Pricing Preview Box */}
                <div className={styles.pricingPreviewBox}>
                  <div className={styles.priceRow}>
                    <div className={styles.priceMeta}>
                      <span className={styles.tierName}>{mzPick(lang, { ar: "الباقة الأساسية", en: "Standard Tier", fr: "Formule Standard", tr: "Standart paket", ur: "اسٹینڈرڈ درجہ", ms: "Tier Standard", ru: "Вариант Standard" })}</span>
                      <small className={styles.tierHint}>{mzPick(lang, { ar: "نقل وجولات", en: "Transfers & Tours", fr: "Transferts et visites", tr: "Transferler ve turlar", ur: "ٹرانسفر اور دورے", ms: "Pemindahan & Lawatan", ru: "Трансферы и экскурсии" })}</small>
                    </div>
                    <div className={styles.priceValue}>
                      <small>{mzPick(lang, { ar: "تبدأ من", en: "From", fr: "À partir de", tr: "Başlangıç", ur: "شروع از", ms: "Dari", ru: "От" })}</small>
                      <strong>{startStandard} <abbr title="Saudi Riyal">{mzPick(lang, { ar: "ر.س", en: "SAR", fr: "SAR", tr: "SAR", ur: "ریال", ms: "SAR", ru: "SAR" })}</abbr></strong>
                    </div>
                  </div>

                  <div className={`${styles.priceRow} ${styles.priceRowPlus}`}>
                    <div className={styles.priceMeta}>
                      <span className={styles.tierNamePlus}>{mzPick(lang, { ar: "باقة بلس", en: "Plus Tier", fr: "Formule Plus", tr: "Plus paket", ur: "پلس درجہ", ms: "Tier Plus", ru: "Вариант Plus" })}</span>
                      <small className={styles.tierHintPlus}>{mzPick(lang, { ar: "مع إقامة 4 نجوم", en: "With 4-Star Hotel", fr: "Avec hôtel 4 étoiles", tr: "4 yıldızlı otelle", ur: "4 اسٹار ہوٹل کے ساتھ", ms: "Dengan Hotel 4 Bintang", ru: "С отелем 4*" })}</small>
                    </div>
                    <div className={styles.priceValuePlus}>
                      <small>{mzPick(lang, { ar: "تبدأ من", en: "From", fr: "À partir de", tr: "Başlangıç", ur: "شروع از", ms: "Dari", ru: "От" })}</small>
                      <strong>{startPlus} <abbr title="Saudi Riyal">{mzPick(lang, { ar: "ر.س", en: "SAR", fr: "SAR", tr: "SAR", ur: "ریال", ms: "SAR", ru: "SAR" })}</abbr></strong>
                    </div>
                  </div>
                </div>

                {/* Single Primary Action Button */}
                <div className={styles.cardActions}>
                  <Link href={href} className={styles.btnViewDetails}>
                    <span>{mzPick(lang, { ar: "عرض تفاصيل الباقة والأسعار", en: "View Package Details & Pricing", fr: "Voir les détails et tarifs du forfait", tr: "Paket ayrıntılarını ve fiyatlarını gör", ur: "پیکج کی تفصیلات اور قیمتیں دیکھیں", ms: "Lihat Butiran & Harga Pakej", ru: "Подробности и цены пакета" })}</span>
                    <ArrowIcon className={`w-5 h-5 ${styles.btnArrow}`} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Price Note Notice */}
        <div className={styles.catalogNote}>
          <span className={styles.noteBadge}>
            <Info className="w-4 h-4 inline-block me-1" />
            {mzPick(lang, { ar: "معلومة السعر", en: "Pricing Note", fr: "Note sur les tarifs", tr: "Fiyat notu", ur: "قیمتوں کے بارے میں نوٹ", ms: "Nota Harga", ru: "О ценах" })}
          </span>
          <span>
            {mzPick(lang, { ar: "الأسعار للفرد الواحد، مقدّرة على 3 أشخاص، وتشمل الضريبة. تختلف باختلاف العدد ومطار المغادرة، وتخضع للتوفر.", en: "Prices are per person, based on 3 people sharing, and include tax. They vary depending on the group size and departure airport, and are subject to availability.", fr: "Les prix sont par personne, sur la base de 3 personnes partageant la chambre, taxes incluses. Ils varient selon la taille du groupe et l'aéroport de départ, et sont soumis à disponibilité.", tr: "Fiyatlar kişi başıdır, 3 kişinin paylaşımına göre hesaplanır ve vergi dahildir. Grup büyüklüğüne ve dönüş havalimanına göre değişir; müsaitliğe bağlıdır.", ur: "قیمتیں فی فرد ہیں، 3 افراد کے اشتراک کی بنیاد پر، ٹیکس سمیت۔ یہ گروپ کے سائز اور روانگی کے ایئرپورٹ کے مطابق مختلف ہوتی ہیں اور دستیابی سے مشروط ہیں۔", ms: "Harga adalah seorang, berdasarkan 3 orang berkongsi, dan termasuk cukai. Ia berbeza mengikut saiz kumpulan dan lapangan terbang berlepas, serta tertakluk kepada ketersediaan.", ru: "Цены указаны за человека при размещении втроём, с налогом. Они зависят от размера группы и аэропорта вылета и действуют при наличии мест." })}
          </span>
        </div>
      </div>
    </section>
  );
}
