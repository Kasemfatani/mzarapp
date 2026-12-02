"use client";

import { pick as mzPick } from "@/i18n/locales";
import styles from "./SanctuariesHero.module.css";
import { ArrowDown, Check } from "lucide-react";

export default function SanctuariesHero({ lang = "ar" }) {
  const isAr = lang === "ar";

  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        <div className={styles.heroLayout}>
          {/* Left / Main Hero Copy */}
          <div className={styles.heroCopy}>
            {/* Breadcrumbs */}
            <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
              <a href="/">{mzPick(lang, { ar: "الرئيسية", en: "Home", fr: "Accueil", tr: "Ana sayfa", ur: "ہوم", ms: "Utama", ru: "Главная" })}</a>
              <span>/</span>
              <span>{mzPick(lang, { ar: "جولات الحرمين", en: "Holy Sanctuaries Tours", fr: "Visites des deux Saintes Mosquées", tr: "İki Harem turları", ur: "حرمین شریفین کے دورے", ms: "Lawatan Dua Tanah Suci", ru: "Экскурсии по двум Священным мечетям" })}</span>
            </nav>

            <span className={styles.eyebrow}>
              {mzPick(lang, { ar: "معرفة تلامس القلب", en: "Knowledge That Touches the Heart", fr: "Un savoir qui touche le cœur", tr: "Kalbe dokunan bilgi", ur: "ایسا علم جو دل کو چھو لے", ms: "Ilmu yang Menyentuh Hati", ru: "Знания, которые трогают сердце" })}
            </span>

            <h1 className={styles.title}>
              {isAr ? (
                <>
                  جولتان إثرائيتان
                  <br />
                  لاكتشاف قصص الحرمين
                </>
              ) : (
                mzPick(lang, {
                  en: "Two Enriching Tours to Discover the Stories of the Two Holy Mosques",
                  fr: "Deux visites enrichissantes pour découvrir les récits des deux Saintes Mosquées",
                  tr: "İki Harem'in hikâyelerini keşfetmek için iki zenginleştirici tur",
                  ur: "حرمین شریفین کی کہانیاں جاننے کے لیے دو معلوماتی دورے",
                  ms: "Dua Lawatan Pengayaan untuk Meneroka Kisah Dua Tanah Suci",
                  ru: "Две познавательные экскурсии об истории двух Священных мечетей",
                })
              )}
            </h1>

            <p className={styles.subtitle}>
              {mzPick(lang, { ar: "شاهد المسجد الحرام والمسجد النبوي بمنظور أعمق، عبر محتوى تاريخي موثوق يقدمه مرشدون سياحيون مرخصون وتدعمه تجربة رقمية متعددة اللغات.", en: "Experience the Grand Mosque and the Prophet's Mosque from a deeper perspective, with authentic historical insights led by licensed guides and multilingual audio narration.", fr: "Vivez la Grande Mosquée et la Mosquée du Prophète sous un angle plus profond, avec des éclairages historiques authentiques apportés par des guides agréés et une narration audio multilingue.", tr: "Mescid-i Haram'ı ve Mescid-i Nebevî'yi lisanslı rehberlerin aktardığı sahih tarihî bilgiler ve çok dilli sesli anlatımla daha derin bir bakışla deneyimleyin.", ur: "مسجد الحرام اور مسجد نبوی کو ایک گہرے زاویے سے دیکھیں، لائسنس یافتہ گائیڈز کی مستند تاریخی معلومات اور کثیر لسانی آڈیو بیان کے ساتھ۔", ms: "Hayati Masjidil Haram dan Masjid Nabawi dari perspektif yang lebih mendalam, dengan pandangan sejarah yang sahih oleh pemandu berlesen dan naratif audio pelbagai bahasa.", ru: "Откройте Заповедную мечеть и Мечеть Пророка глубже — с достоверными историческими сведениями от лицензированных гидов и аудиорассказом на многих языках." })}
            </p>

            {/* Action Buttons */}
            <div className={styles.heroActions}>
              <a href="#haram-tour" className={styles.btnPrimary}>
                <span>{mzPick(lang, { ar: "المسجد الحرام", en: "Grand Mosque", fr: "Grande Mosquée", tr: "Mescid-i Haram", ur: "مسجد الحرام", ms: "Masjidil Haram", ru: "Заповедная мечеть" })}</span>
                <ArrowDown className="w-4 h-4" />
              </a>
              <a href="#nabawi-tour" className={styles.btnSecondary}>
                <span>{mzPick(lang, { ar: "المسجد النبوي", en: "Prophet's Mosque", fr: "Mosquée du Prophète", tr: "Mescid-i Nebevî", ur: "مسجد نبوی", ms: "Masjid Nabawi", ru: "Мечеть Пророка" })}</span>
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>

            {/* Proof Badges */}
            <div className={styles.proofBadges}>
              <div className={styles.proofItem}>
                <span className={styles.proofHighlight}>90</span>
                <span>{mzPick(lang, { ar: "دقيقة لكل جولة", en: "Minutes per tour", fr: "Minutes par visite", tr: "Tur başına dakika", ur: "فی دورہ منٹ", ms: "Minit setiap lawatan", ru: "Минут на экскурсию" })}</span>
              </div>
              <div className={styles.proofItem}>
                <span className={styles.proofHighlight}>7</span>
                <span>{mzPick(lang, { ar: "لغات عالمية", en: "Languages", fr: "Langues", tr: "Dil", ur: "زبانیں", ms: "Bahasa", ru: "Языков" })}</span>
              </div>
              <div className={styles.proofItem}>
                <Check className="w-4 h-4 text-[#ead494]" />
                <span>{mzPick(lang, { ar: "مرشدون مرخصون", en: "Licensed Guides", fr: "Guides agréés", tr: "Lisanslı rehberler", ur: "لائسنس یافتہ گائیڈز", ms: "Pemandu Berlesen", ru: "Лицензированные гиды" })}</span>
              </div>
            </div>
          </div>

          {/* Right Layered Visual Preview */}
          <aside className={styles.heroArt} aria-hidden="true">
            <div className={styles.artCardMakkah}>
              <small>{mzPick(lang, { ar: "المسجد الحرام", en: "Masjid Al-Haram", fr: "Grande Mosquée", tr: "Mescid-i Haram", ur: "مسجد الحرام", ms: "Masjidil Haram", ru: "Заповедная мечеть" })}</small>
              <b>{mzPick(lang, { ar: "قصص ومعالم", en: "Stories & Landmarks", fr: "Récits et sites", tr: "Hikâyeler ve mekânlar", ur: "کہانیاں اور مقامات", ms: "Kisah & Mercu Tanda", ru: "Истории и места" })}</b>
            </div>

            <div className={styles.artCardMadinah}>
              <small>{mzPick(lang, { ar: "المسجد النبوي", en: "Prophet's Mosque", fr: "Mosquée du Prophète", tr: "Mescid-i Nebevî", ur: "مسجد نبوی", ms: "Masjid Nabawi", ru: "Мечеть Пророка" })}</small>
              <b>{mzPick(lang, { ar: "معرفة تلامس القلب", en: "Enriching Insight", fr: "Un éclairage enrichissant", tr: "Zenginleştirici bakış", ur: "معلوماتی بصیرت", ms: "Pandangan yang Memperkaya", ru: "Познавательный взгляд" })}</b>
            </div>

            <div className={styles.artBadge}>
              <span>90</span>
              <small>{mzPick(lang, { ar: "دقيقة", en: "Min", fr: "min", tr: "dk", ur: "منٹ", ms: "min", ru: "мин" })}</small>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
