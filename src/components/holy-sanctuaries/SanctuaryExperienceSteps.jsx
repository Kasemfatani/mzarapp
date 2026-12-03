"use client";

import { pick as mzPick } from "@/i18n/locales";
import styles from "./SanctuaryExperienceSteps.module.css";

export default function SanctuaryExperienceSteps({ lang = "ar" }) {
  const isAr = lang === "ar";

  const steps = [
    {
      num: "01",
      title: mzPick(lang, { ar: "لقاء وترحيب", en: "Meet & Welcome", fr: "Accueil", tr: "Karşılama", ur: "استقبال", ms: "Sambutan", ru: "Встреча" }),
      desc: mzPick(lang, { ar: "تعريف بالمرشد وطبيعة الجولة وتجهيز وسائل الاستماع الحديثة.", en: "Introduction by the certified guide and setup of smart audio receiver equipment.", fr: "Présentation par le guide certifié et installation des récepteurs audio intelligents.", tr: "Sertifikalı rehberin tanıtımı ve akıllı ses alıcılarının kurulumu.", ur: "مصدقہ گائیڈ کا تعارف اور اسمارٹ آڈیو ریسیور کی تیاری۔", ms: "Pengenalan oleh pemandu bertauliah dan pemasangan alat penerima audio pintar.", ru: "Знакомство с сертифицированным гидом и настройка аудиоприёмников." }),
    },
    {
      num: "02",
      title: mzPick(lang, { ar: "مدخل تاريخي", en: "Historical Context", fr: "Contexte historique", tr: "Tarihî bağlam", ur: "تاریخی پس منظر", ms: "Konteks Sejarah", ru: "Исторический контекст" }),
      desc: mzPick(lang, { ar: "سياق تاريخي موجز يساعدك على فهم المكان قبل اكتشاف تفاصيله.", en: "Brief historical introduction providing key background before exploring the landmarks.", fr: "Une brève introduction historique pour poser les bases avant de découvrir les sites.", tr: "Mekânları keşfetmeden önce temel arka planı sunan kısa bir tarihî giriş.", ur: "مقامات دیکھنے سے پہلے اہم پس منظر کے ساتھ مختصر تاریخی تعارف۔", ms: "Pengenalan sejarah ringkas yang memberi latar belakang penting sebelum meneroka mercu tanda.", ru: "Краткое историческое введение перед знакомством с местами." }),
    },
    {
      num: "03",
      title: mzPick(lang, { ar: "اكتشاف المعالم", en: "Landmark Exploration", fr: "Découverte des sites", tr: "Mekânları keşif", ur: "مقامات کی سیر", ms: "Penerokaan Mercu Tanda", ru: "Знакомство с местами" }),
      desc: mzPick(lang, { ar: "محطات منتقاة تروي قصص العمارة والأحداث المرتبطة بقدسية المكان.", en: "Curated stops unveiling architectural history and sacred stories of the sanctuary.", fr: "Des haltes choisies qui dévoilent l'histoire architecturale et les récits sacrés du sanctuaire.", tr: "Haremin mimari tarihini ve kutsal hikâyelerini ortaya koyan özenle seçilmiş duraklar.", ur: "منتخب پڑاؤ جو حرم کی تعمیراتی تاریخ اور مقدس واقعات سے پردہ اٹھاتے ہیں۔", ms: "Hentian terpilih yang menyingkap sejarah seni bina dan kisah suci tanah haram.", ru: "Тщательно выбранные остановки, раскрывающие историю архитектуры и священные истории." }),
    },
    {
      num: "04",
      title: mzPick(lang, { ar: "محتوى يرافقك", en: "Ongoing Digital Content", fr: "Contenu numérique continu", tr: "Sürekli dijital içerik", ur: "مسلسل ڈیجیٹل مواد", ms: "Kandungan Digital Berterusan", ru: "Цифровой контент после экскурсии" }),
      desc: mzPick(lang, { ar: "استكمل المعرفة عبر المحتوى الصوتي والنصي الثري في تطبيق مزار.", en: "Continue exploring in-depth audio and text stories anytime via the Mzar app.", fr: "Continuez à explorer à tout moment des récits audio et texte approfondis via l'application Mzar.", tr: "Mzar uygulamasıyla ayrıntılı sesli ve yazılı hikâyeleri dilediğiniz zaman keşfetmeye devam edin.", ur: "مزار ایپ کے ذریعے کسی بھی وقت تفصیلی آڈیو اور تحریری کہانیاں دیکھتے رہیں۔", ms: "Teruskan meneroka kisah audio dan teks yang mendalam pada bila-bila masa melalui aplikasi Mzar.", ru: "Продолжайте слушать и читать подробные истории в приложении Mzar в любое время." }),
    },
  ];

  return (
    <section className={styles.stepsSection}>
      <div className={styles.container}>
        {/* Section Heading */}
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>
            {mzPick(lang, { ar: "رحلة منظمة", en: "Structured Journey", fr: "Un parcours structuré", tr: "Planlı yolculuk", ur: "منظم سفر", ms: "Perjalanan Tersusun", ru: "Продуманный маршрут" })}
          </span>
          <h2 className={styles.title}>
            {mzPick(lang, { ar: "ما الذي ستعيشه في الجولة؟", en: "What You Will Experience on the Tour", fr: "Ce que vous vivrez pendant la visite", tr: "Turda neler yaşayacaksınız", ur: "دورے میں آپ کیا تجربہ کریں گے", ms: "Apa yang Akan Anda Alami Semasa Lawatan", ru: "Что вас ждёт на экскурсии" })}
          </h2>
          <p className={styles.subtitle}>
            {mzPick(lang, { ar: "تجربة متوازنة تجمع حضور المرشد بالمحتوى الرقمي، من لحظة اللقاء حتى نهاية الجولة.", en: "A balanced spiritual journey combining personal guide expertise with digital narration from start to finish.", fr: "Un voyage spirituel équilibré, alliant l'expertise d'un guide et une narration numérique du début à la fin.", tr: "Baştan sona rehber uzmanlığını dijital anlatımla birleştiren dengeli bir manevi yolculuk.", ur: "ایک متوازن روحانی سفر جو شروع سے آخر تک گائیڈ کی مہارت اور ڈیجیٹل بیان کو یکجا کرتا ہے۔", ms: "Perjalanan rohani yang seimbang menggabungkan kepakaran pemandu dan naratif digital dari awal hingga akhir.", ru: "Гармоничное духовное путешествие: опыт гида и цифровой рассказ от начала до конца." })}
          </p>
        </div>

        {/* Steps Grid */}
        <div className={styles.stepsGrid}>
          {steps.map((step, index) => (
            <article key={index} className={styles.stepCard}>
              <span className={styles.stepNumber}>{step.num}</span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDescription}>{step.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
