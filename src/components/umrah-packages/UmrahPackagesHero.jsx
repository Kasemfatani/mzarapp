"use client";

import { pick as mzPick } from "@/i18n/locales";
import styles from "./UmrahPackagesHero.module.css";
import { Check, MessageCircle, ArrowDown } from "lucide-react";

export default function UmrahPackagesHero({ lang = "ar" }) {
  const isAr = lang === "ar";
  const WHATSAPP_NUMBER = "966580121025";
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    mzPick(lang, { ar: "السلام عليكم، أرغب بالمساعدة في اختيار باقة عمرة مزار الأنسب لي", en: "Hello, I would like assistance choosing the most suitable Mzar Umrah package", fr: "Bonjour, j'aimerais de l'aide pour choisir le forfait Omra Mzar le plus adapté", tr: "Merhaba, en uygun Mzar Umre paketini seçmek için yardım almak istiyorum", ur: "السلام علیکم، مجھے مزار کے موزوں ترین عمرہ پیکج کے انتخاب میں مدد چاہیے", ms: "Assalamualaikum, saya perlukan bantuan memilih pakej Umrah Mzar yang paling sesuai", ru: "Здравствуйте, помогите выбрать подходящий пакет умры Mzar" })
  )}`;

  const trustItems = mzPick(lang, { ar: ["الأسعار للفرد", "شاملة ضريبة القيمة المضافة", "دعم واتساب 24/7", "حجز أون لاين "], en: ["Prices per Person", "VAT Included", "WhatsApp Support", "Online Booking"], fr: ["Prix par personne", "TVA incluse", "Assistance WhatsApp", "Réservation en ligne"], tr: ["Kişi başı fiyatlar", "KDV dahil", "WhatsApp desteği", "Çevrimiçi rezervasyon"], ur: ["فی فرد قیمتیں", "VAT شامل", "واٹس ایپ سپورٹ", "آن لائن بُکنگ"], ms: ["Harga Seorang", "Termasuk VAT", "Sokongan WhatsApp", "Tempahan Dalam Talian"], ru: ["Цены за человека", "С НДС", "Поддержка в WhatsApp", "Онлайн-бронирование"] });

  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        {/* Breadcrumbs */}
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <a href="/">{mzPick(lang, { ar: "الرئيسية", en: "Home", fr: "Accueil", tr: "Ana sayfa", ur: "ہوم", ms: "Utama", ru: "Главная" })}</a>
          <span className={styles.breadcrumbSeparator}>/</span>
          <span>{mzPick(lang, { ar: "باقات العمرة", en: "Umrah Packages", fr: "Forfaits Omra", tr: "Umre paketleri", ur: "عمرہ پیکجز", ms: "Pakej Umrah", ru: "Пакеты умры" })}</span>
        </nav>

        {/* Eyebrow */}
        <span className={styles.eyebrow}>
          {mzPick(lang, { ar: "باقات واضحة. رحلة مطمئنة.", en: "Clear Packages. A Serene Journey.", fr: "Des forfaits clairs. Un voyage serein.", tr: "Net paketler. Huzurlu bir yolculuk.", ur: "واضح پیکجز۔ پُرسکون سفر۔", ms: "Pakej Jelas. Perjalanan Tenang.", ru: "Понятные пакеты. Спокойная поездка." })}
        </span>

        {/* Heading */}
        <h1 className={styles.title}>
          {mzPick(lang, { ar: "اختر رحلة العمرة الأقرب لوقتك واحتياجك", en: "Choose the Umrah Journey Tailored to Your Time & Needs", fr: "Choisissez le voyage d'Omra adapté à votre temps et à vos besoins", tr: "Zamanınıza ve ihtiyaçlarınıza uygun Umre yolculuğunu seçin", ur: "اپنے وقت اور ضروریات کے مطابق عمرہ کا سفر منتخب کریں", ms: "Pilih Perjalanan Umrah yang Sesuai dengan Masa & Keperluan Anda", ru: "Выберите поездку на умру под ваше время и задачи" })}
        </h1>

        {/* Subtitle */}
        <p className={styles.subtitle}>
          {mzPick(lang, { ar: "برامج متكاملة تجمع مكة والمدينة مع تجارب إثرائية مختارة. اختر المدة، ثم قارن بين الباقة الأساسية وبلس.", en: "Comprehensive programs combining Makkah and Madinah with curated spiritual experiences. Select your duration, then choose between Standard and Plus.", fr: "Des programmes complets réunissant La Mecque et Médine avec des expériences spirituelles choisies. Choisissez votre durée, puis la formule Standard ou Plus.", tr: "Mekke ve Medine'yi seçkin manevi deneyimlerle birleştiren kapsamlı programlar. Sürenizi seçin, ardından Standart veya Plus arasında karar verin.", ur: "جامع پروگرام جو مکہ اور مدینہ کو منتخب روحانی تجربات کے ساتھ یکجا کرتے ہیں۔ اپنی مدت منتخب کریں، پھر اسٹینڈرڈ یا پلس میں سے انتخاب کریں۔", ms: "Program lengkap yang menggabungkan Makkah dan Madinah dengan pengalaman rohani pilihan. Pilih tempoh anda, kemudian pilih antara Standard dan Plus.", ru: "Комплексные программы: Мекка и Медина с подобранными духовными программами. Выберите длительность, затем вариант Standard или Plus." })}
        </p>

        {/* Hero Actions */}
        <div className={styles.heroActions}>
          <a href="#packages" className={styles.btnPrimary}>
            <span>{mzPick(lang, { ar: "استعرض الباقات", en: "Explore Packages", fr: "Découvrir les forfaits", tr: "Paketleri keşfedin", ur: "پیکجز دیکھیں", ms: "Terokai Pakej", ru: "Смотреть пакеты" })}</span>
            <ArrowDown className="w-4 h-4" />
          </a>
          <a
            href={whatsappUrl}
            className={styles.btnSecondary}
          >
            <MessageCircle className="w-5 h-5 text-[#25D366]" />
            <span>{mzPick(lang, { ar: "ساعدني في الاختيار", en: "Help Me Choose", fr: "Aidez-moi à choisir", tr: "Seçmeme yardım edin", ur: "انتخاب میں میری مدد کریں", ms: "Bantu Saya Memilih", ru: "Помогите выбрать" })}</span>
          </a>
        </div>

        {/* Trust Row */}
        <div className={styles.trustRow}>
          {trustItems.map((item, index) => (
            <div key={index} className={styles.trustItem}>
              <Check className={`w-4 h-4 ${styles.checkIcon}`} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
