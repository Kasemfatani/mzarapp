"use client";

import { pick as mzPick } from "@/i18n/locales";
import styles from "./TransportHero.module.css";
import { Check, Sparkles, ArrowDown } from "lucide-react";

export default function TransportHero({ lang = "ar" }) {
  const isAr = lang === "ar";

  const trustBadges = mzPick(lang, { ar: ["تتبع موعد الرحلة", "سائقون محترفون", "دعم مباشر", "مركبات مكيفة"], en: ["Flight Tracking", "Professional Drivers", "Direct Support", "Air-Conditioned"], fr: ["Suivi des vols", "Chauffeurs professionnels", "Assistance directe", "Climatisé"], tr: ["Uçuş takibi", "Profesyonel sürücüler", "Doğrudan destek", "Klimalı"], ur: ["پرواز کی نگرانی", "پیشہ ور ڈرائیورز", "براہِ راست معاونت", "ایئر کنڈیشنڈ"], ms: ["Pemantauan Penerbangan", "Pemandu Profesional", "Sokongan Langsung", "Berhawa Dingin"], ru: ["Отслеживание рейса", "Профессиональные водители", "Прямая поддержка", "С кондиционером"] });

  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        <div className={styles.heroGrid}>
          {/* Main Hero Copy */}
          <div className={styles.heroCopy}>
            <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
              <a href="/">{mzPick(lang, { ar: "الرئيسية", en: "Home", fr: "Accueil", tr: "Ana sayfa", ur: "ہوم", ms: "Utama", ru: "Главная" })}</a>
              <span>/</span>
              <span>{mzPick(lang, { ar: "خدمات التنقل", en: "Transportation Services", fr: "Services de transport", tr: "Ulaşım hizmetleri", ur: "ٹرانسپورٹ خدمات", ms: "Perkhidmatan Pengangkutan", ru: "Транспортные услуги" })}</span>
            </nav>

            <span className={styles.eyebrow}>
              {mzPick(lang, { ar: "من الوصول حتى المغادرة", en: "From Arrival to Departure", fr: "De l'arrivée au départ", tr: "Varıştan ayrılışa", ur: "آمد سے روانگی تک", ms: "Dari Ketibaan hingga Berlepas", ru: "От прилёта до вылета" })}
            </span>

            <h1 className={styles.title}>
              {isAr ? (
                <>
                  تنقّل براحة،
                  <br />
                  ونحن نهتم بالطريق
                </>
              ) : (
                "Travel in Comfort, We Care for the Journey"
              )}
            </h1>

            <p className={styles.subtitle}>
              {mzPick(lang, { ar: "استقبال من المطار وتنقل خاص بين مكة والمدينة وجدة، بمركبات تناسب الأفراد والعائلات والمجموعات.", en: "Airport reception and private transfers between Makkah, Madinah, and Jeddah with premium vehicles tailored for individuals, families, and groups.", fr: "Accueil à l'aéroport et transferts privés entre La Mecque, Médine et Djeddah, avec des véhicules haut de gamme adaptés aux individus, aux familles et aux groupes.", tr: "Bireyler, aileler ve gruplar için seçkin araçlarla havalimanı karşılama ve Mekke, Medine ve Cidde arasında özel transferler.", ur: "ایئرپورٹ استقبال اور مکہ، مدینہ اور جدہ کے درمیان نجی ٹرانسفر، افراد، خاندانوں اور گروپس کے لیے بہترین گاڑیوں کے ساتھ۔", ms: "Sambutan lapangan terbang dan pemindahan persendirian antara Makkah, Madinah dan Jeddah dengan kenderaan premium untuk individu, keluarga dan kumpulan.", ru: "Встреча в аэропорту и частные трансферы между Меккой, Мединой и Джиддой на комфортных автомобилях для индивидуальных гостей, семей и групп." })}
            </p>

            {/* Action Buttons */}
            <div className={styles.heroActions}>
              <a href="#fleet" className={styles.btnPrimary}>
                <span>{mzPick(lang, { ar: "استعرض المركبات", en: "Explore Fleet", fr: "Découvrir la flotte", tr: "Filoyu keşfedin", ur: "بیڑا دیکھیں", ms: "Terokai Armada", ru: "Смотреть автопарк" })}</span>
                <ArrowDown className="w-4 h-4" />
              </a>
              <a href="#transport-services" className={styles.btnLight}>
                <span>{mzPick(lang, { ar: "تعرّف على خدماتنا", en: "Our Services", fr: "Nos services", tr: "Hizmetlerimiz", ur: "ہماری خدمات", ms: "Perkhidmatan Kami", ru: "Наши услуги" })}</span>
              </a>
            </div>

            {/* Trust Strip */}
            <div className={styles.trustRow}>
              {trustBadges.map((badge, index) => (
                <div key={index} className={styles.trustItem}>
                  <Check className="w-4 h-4 text-[#ead494]" />
                  <span>{badge}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Arrival Card */}
          <aside className={styles.arrivalCard}>
            <div className={styles.arrivalIcon}>
              <Sparkles className="w-6 h-6" />
            </div>
            <small>{mzPick(lang, { ar: "خدمة متكاملة", en: "Complete Service", fr: "Un service complet", tr: "Eksiksiz hizmet", ur: "مکمل خدمت", ms: "Perkhidmatan Lengkap", ru: "Полный сервис" })}</small>
            <strong>{mzPick(lang, { ar: "من المطار إلى وجهتك", en: "From Airport to Destination", fr: "De l'aéroport à destination", tr: "Havalimanından varış noktasına", ur: "ایئرپورٹ سے منزل تک", ms: "Dari Lapangan Terbang ke Destinasi", ru: "Из аэропорта до места назначения" })}</strong>

            <div className={styles.arrivalRoute}>
              <span>{mzPick(lang, { ar: "وصول", en: "Arrival", fr: "Arrivée", tr: "Varış", ur: "آمد", ms: "Ketibaan", ru: "Прилёт" })}</span>
              <div className={styles.routeLine} />
              <span>{mzPick(lang, { ar: "استقبال", en: "Reception", fr: "Accueil", tr: "Karşılama", ur: "استقبال", ms: "Sambutan", ru: "Встреча" })}</span>
              <div className={styles.routeLine} />
              <span>{mzPick(lang, { ar: "انطلاق", en: "Departure", fr: "Départ", tr: "Hareket", ur: "روانگی", ms: "Berlepas", ru: "Отъезд" })}</span>
            </div>

            <p className={styles.arrivalDesc}>
              {mzPick(lang, { ar: "بيانات السائق ورقم اللوحة ونقطة اللقاء تصلك قبل الموعد بوقت كافٍ.", en: "Driver contact, vehicle plate details, and meeting point are shared well in advance.", fr: "Le contact du chauffeur, la plaque du véhicule et le point de rendez-vous sont communiqués bien à l'avance.", tr: "Sürücü iletişim bilgisi, araç plakası ve buluşma noktası önceden paylaşılır.", ur: "ڈرائیور کا رابطہ، گاڑی کی نمبر پلیٹ اور ملاقات کی جگہ پہلے ہی بتا دی جاتی ہے۔", ms: "Nombor pemandu, butiran plat kenderaan dan tempat pertemuan dikongsi lebih awal.", ru: "Контакт водителя, номер автомобиля и место встречи сообщаются заранее." })}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
