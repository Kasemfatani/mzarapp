"use client";

import { pick as mzPick } from "@/i18n/locales";
import styles from "./TransportAddonsSection.module.css";
import { Baby, Accessibility, LayoutTemplate, MapPin } from "lucide-react";

export default function TransportAddonsSection({ lang = "ar" }) {
  const isAr = lang === "ar";

  const addons = [
    {
      icon: <Baby className="w-5 h-5" />,
      title: mzPick(lang, { ar: "كرسي أطفال", en: "Child Safety Seat", fr: "Siège auto pour enfant", tr: "Çocuk güvenlik koltuğu", ur: "بچوں کی حفاظتی سیٹ", ms: "Tempat Duduk Keselamatan Kanak-kanak", ru: "Детское автокресло" }),
      desc: mzPick(lang, { ar: "حسب الفئة العمرية والتوفر", en: "Available upon request by age", fr: "Disponible sur demande selon l'âge", tr: "Yaşa göre talep üzerine mevcuttur", ur: "عمر کے مطابق درخواست پر دستیاب", ms: "Disediakan atas permintaan mengikut umur", ru: "Доступно по запросу в зависимости от возраста" }),
    },
    {
      icon: <Accessibility className="w-5 h-5" />,
      title: mzPick(lang, { ar: "كرسي متحرك", en: "Wheelchair Assistance", fr: "Assistance fauteuil roulant", tr: "Tekerlekli sandalye desteği", ur: "وہیل چیئر معاونت", ms: "Bantuan Kerusi Roda", ru: "Помощь с инвалидной коляской" }),
      desc: mzPick(lang, { ar: "مساعدة إضافية لكبار السن", en: "Extra mobility support on demand", fr: "Aide supplémentaire à la mobilité sur demande", tr: "Talep üzerine ek hareket desteği", ur: "درخواست پر نقل و حرکت میں اضافی مدد", ms: "Sokongan mobiliti tambahan atas permintaan", ru: "Дополнительная помощь в передвижении по запросу" }),
    },
    {
      icon: <LayoutTemplate className="w-5 h-5" />,
      title: mzPick(lang, { ar: "لوحة استقبال خاصة", en: "Personalized Signboard", fr: "Pancarte personnalisée", tr: "Kişiye özel tabela", ur: "ذاتی نام والا بورڈ", ms: "Papan Tanda Peribadi", ru: "Именная табличка" }),
      desc: mzPick(lang, { ar: "باسم الضيف أو المجموعة", en: "With guest or group name", fr: "Au nom du client ou du groupe", tr: "Misafir veya grup adıyla", ur: "مہمان یا گروپ کے نام کے ساتھ", ms: "Dengan nama tetamu atau kumpulan", ru: "С именем гостя или названием группы" }),
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: mzPick(lang, { ar: "توقف إضافي مجدول", en: "Additional Stopover", fr: "Arrêt supplémentaire", tr: "Ek durak", ur: "اضافی پڑاؤ", ms: "Hentian Tambahan", ru: "Дополнительная остановка" }),
      desc: mzPick(lang, { ar: "إضافة محطة خاصة إلى مسارك", en: "Add custom stops along your route", fr: "Ajoutez des arrêts personnalisés sur votre trajet", tr: "Güzergâhınıza özel duraklar ekleyin", ur: "اپنے راستے میں اپنی پسند کے پڑاؤ شامل کریں", ms: "Tambah hentian pilihan sepanjang laluan anda", ru: "Добавьте остановки по пути" }),
    },
  ];

  return (
    <section className={styles.addonsSection}>
      <div className={styles.container}>
        {/* Section Heading */}
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>
            {mzPick(lang, { ar: "تجهيزات حسب الاحتياج", en: "Customizable Add-Ons", fr: "Options personnalisables", tr: "Özelleştirilebilir ekler", ur: "حسبِ ضرورت اضافی سہولیات", ms: "Tambahan Boleh Disesuaikan", ru: "Дополнительные опции" })}
          </span>
          <h2 className={styles.title}>
            {mzPick(lang, { ar: "تفاصيل صغيرة تجعل الطريق أسهل وأكثر راحة", en: "Thoughtful Details Making Your Journey Smoother", fr: "Des attentions qui facilitent votre voyage", tr: "Yolculuğunuzu kolaylaştıran özenli ayrıntılar", ur: "ایسی تفصیلات جو آپ کے سفر کو آسان بناتی ہیں", ms: "Perincian Teliti untuk Perjalanan Lebih Lancar", ru: "Детали, которые делают поездку удобнее" })}
          </h2>
        </div>

        {/* Addons Grid */}
        <div className={styles.addonsGrid}>
          {addons.map((item, index) => (
            <article key={index} className={styles.addonCard}>
              <div className={styles.addonIcon}>{item.icon}</div>
              <div className={styles.addonInfo}>
                <b>{item.title}</b>
                <small>{item.desc}</small>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
