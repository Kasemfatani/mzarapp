"use client";

import { pick as mzPick } from "@/i18n/locales";
import styles from "./SanctuaryLicenseCard.module.css";
import { Check } from "lucide-react";

export default function SanctuaryLicenseCard({ lang = "ar" }) {
  const isAr = lang === "ar";

  return (
    <section className={styles.licenseSection}>
      <div className={styles.container}>
        <div className={styles.licenseCard}>
          {/* Official Logo SVG */}
          <div className={styles.authorityLogoWrapper}>
            <img
              src="/partners/al-haramain.svg"
              alt={
                mzPick(lang, { ar: "شعار الهيئة العامة للعناية بشؤون المسجد الحرام والمسجد النبوي", en: "General Authority for the Care of the Two Holy Mosques Logo", fr: "Logo de l'Autorité générale pour les affaires des deux Saintes Mosquées", tr: "Mescid-i Haram ve Mescid-i Nebevî İşleri Genel Kurumu logosu", ur: "حرمین شریفین کے امور کی جنرل اتھارٹی کا لوگو", ms: "Logo Pihak Berkuasa Am bagi Hal Ehwal Dua Masjid Suci", ru: "Логотип Главного управления по делам двух Священных мечетей" })
              }
              className={styles.authorityLogo}
              loading="lazy"
            />
          </div>

          {/* License Information */}
          <div className={styles.licenseInfo}>
            <span className={styles.eyebrow}>
              {mzPick(lang, { ar: "اعتماد رسمي", en: "Official Accreditation", fr: "Accréditation officielle", tr: "Resmî akreditasyon", ur: "سرکاری منظوری", ms: "Akreditasi Rasmi", ru: "Официальная аккредитация" })}
            </span>
            <h2 className={styles.title}>
              {mzPick(lang, { ar: "جولات مرخّصة للعناية بالحرمين", en: "Licensed Tours for the Care of the Two Holy Mosques", fr: "Visites agréées par l'Autorité des deux Saintes Mosquées", tr: "İki Harem İşleri tarafından lisanslı turlar", ur: "حرمین شریفین کی اتھارٹی سے منظور شدہ دورے", ms: "Lawatan Berlesen oleh Pihak Berkuasa Dua Masjid Suci", ru: "Экскурсии с лицензией управления двух Священных мечетей" })}
            </h2>
            <p className={styles.description}>
              {mzPick(lang, { ar: "هذه الجولة مرخّصة من الهيئة العامة للعناية بشؤون المسجد الحرام والمسجد النبوي، ومزار شريك مرخّص لتقديم تجربة معرفية منظمة لضيوف الحرمين.", en: "This tour is officially accredited by the General Authority for the Care of the Grand Mosque and the Prophet's Mosque, with Mzar as a certified partner providing structured educational experiences.", fr: "Cette visite est officiellement accréditée par l'Autorité générale pour les affaires de la Grande Mosquée et de la Mosquée du Prophète ; Mzar en est un partenaire certifié proposant des expériences éducatives structurées.", tr: "Bu tur, Mescid-i Haram ve Mescid-i Nebevî İşleri Genel Kurumu tarafından resmî olarak akredite edilmiştir; Mzar, planlı eğitici deneyimler sunan sertifikalı bir ortaktır.", ur: "یہ دورہ مسجد الحرام اور مسجد نبوی کے امور کی جنرل اتھارٹی سے سرکاری طور پر منظور شدہ ہے، اور مزار منظم تعلیمی تجربات فراہم کرنے والا مصدقہ شراکت دار ہے۔", ms: "Lawatan ini diakreditasi secara rasmi oleh Pihak Berkuasa Am bagi Hal Ehwal Masjidil Haram dan Masjid Nabawi, dengan Mzar sebagai rakan bertauliah yang menyediakan pengalaman pendidikan tersusun.", ru: "Экскурсия официально аккредитована Главным управлением по делам Заповедной мечети и Мечети Пророка; Mzar — сертифицированный партнёр, проводящий продуманные познавательные программы." })}
            </p>
          </div>

          {/* Verification Badge */}
          <div className={styles.licenseMark}>
            <Check className="w-5 h-5 text-[#315f4c]" />
            <small>{mzPick(lang, { ar: "شريك مرخّص", en: "Certified", fr: "Certifié", tr: "Sertifikalı", ur: "مصدقہ", ms: "Bertauliah", ru: "Сертифицировано" })}</small>
          </div>
        </div>
      </div>
    </section>
  );
}
