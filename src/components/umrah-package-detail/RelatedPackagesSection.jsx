"use client";

import { pick as mzPick } from "@/i18n/locales";
import Link from "next/link";
import styles from "./RelatedPackagesSection.module.css";
import { ArrowLeft, ArrowRight, MapPin, Sparkles } from "lucide-react";

export default function RelatedPackagesSection({
  lang = "ar",
  currentPackageSlug = null,
  packagesList = [],
}) {
  const isAr = lang === "ar";
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  // Filter out current package
  const otherPackages = packagesList.filter(
    (pkg) => pkg.slug !== currentPackageSlug
  );

  if (otherPackages.length === 0) return null;

  return (
    <section className={styles.relatedSection}>
      <div className={styles.container}>
        {/* Section Heading */}
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>
            {mzPick(lang, { ar: "خيارات أخرى", en: "Other Options", fr: "Autres options", tr: "Diğer seçenekler", ur: "دیگر انتخاب", ms: "Pilihan Lain", ru: "Другие варианты" })}
          </span>
          <h2 className={styles.title}>
            {mzPick(lang, { ar: "قارن بباقات مزار الأخرى", en: "Compare with Other Mzar Packages", fr: "Comparer avec les autres forfaits Mzar", tr: "Diğer Mzar paketleriyle karşılaştırın", ur: "مزار کے دیگر پیکجز سے موازنہ کریں", ms: "Bandingkan dengan Pakej Mzar Lain", ru: "Сравнить с другими пакетами Mzar" })}
          </h2>
        </div>

        {/* Compact Related Packages Grid */}
        <div className={styles.relatedGrid}>
          {otherPackages.map((pkg) => {
            const startStandard = pkg.pricing?.madinah?.standard?.toLocaleString() || "—";
            const startPlus = pkg.pricing?.madinah?.plus?.toLocaleString() || "—";

            return (
              <Link
                key={pkg.slug}
                href={`/umrah-package/${pkg.slug}`}
                className={styles.relatedCard}
              >
                {/* Top Meta */}
                <div className={styles.cardTop}>
                  <span className={styles.cardDurationBadge}>
                    {isAr ? pkg.duration : pkg.durationEn}
                  </span>
                  {pkg.tag && (
                    <span className={styles.cardTag}>
                      <Sparkles className="w-3 h-3 inline-block me-1" />
                      {isAr ? pkg.tag : pkg.tagEn}
                    </span>
                  )}
                </div>

                <h3 className={styles.cardTitle}>{isAr ? pkg.name : pkg.nameEn}</h3>

                <p className={styles.cardStay}>
                  <MapPin className="w-3.5 h-3.5 text-[#aa9256] shrink-0" />
                  <span>
                    {isAr ? pkg.makkahNights : pkg.makkahNightsEn} · {isAr ? pkg.madinahNights : pkg.madinahNightsEn}
                  </span>
                </p>

                {/* Compact Dual Pricing */}
                <div className={styles.cardPriceBox}>
                  <div className={styles.priceCol}>
                    <small>{mzPick(lang, { ar: "الأساسية", en: "Standard", fr: "Standard", tr: "Standart", ur: "اسٹینڈرڈ", ms: "Standard", ru: "Standard" })}</small>
                    <strong>{startStandard} <em>{mzPick(lang, { ar: "ر.س", en: "SAR", fr: "SAR", tr: "SAR", ur: "ریال", ms: "SAR", ru: "SAR" })}</em></strong>
                  </div>
                  <div className={styles.priceDivider} />
                  <div className={`${styles.priceCol} ${styles.priceColPlus}`}>
                    <small>{mzPick(lang, { ar: "بلس (مع إقامة)", en: "Plus (With Hotel)", fr: "Plus (avec hôtel)", tr: "Plus (otelli)", ur: "پلس (ہوٹل کے ساتھ)", ms: "Plus (Dengan Hotel)", ru: "Plus (с отелем)" })}</small>
                    <strong>{startPlus} <em>{mzPick(lang, { ar: "ر.س", en: "SAR", fr: "SAR", tr: "SAR", ur: "ریال", ms: "SAR", ru: "SAR" })}</em></strong>
                  </div>
                </div>

                {/* Action Link */}
                <div className={styles.cardAction}>
                  <span>{mzPick(lang, { ar: "عرض التفاصيل والأسعار", en: "View Details & Pricing", fr: "Voir les détails et tarifs", tr: "Ayrıntıları ve fiyatları gör", ur: "تفصیلات اور قیمتیں دیکھیں", ms: "Lihat Butiran & Harga", ru: "Подробности и цены" })}</span>
                  <ArrowIcon className={`w-4 h-4 ${styles.cardArrow}`} />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
