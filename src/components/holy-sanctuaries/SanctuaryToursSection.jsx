"use client";

import { pick as mzPick } from "@/i18n/locales";
import { experiencePath } from "@/lib/experiences";
import styles from "./SanctuaryToursSection.module.css";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function SanctuaryToursSection({ lang = "ar" }) {
  const isAr = lang === "ar";

  return (
    <section className={styles.toursSection} id="tours">
      <div className={styles.container}>
        {/* Section Heading */}
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>
            {mzPick(lang, { ar: "اختر وجهتك", en: "Choose Your Destination", fr: "Choisissez votre destination", tr: "Gideceğiniz yeri seçin", ur: "اپنی منزل منتخب کریں", ms: "Pilih Destinasi Anda", ru: "Выберите направление" })}
          </span>
          <h2 className={styles.title}>
            {mzPick(lang, { ar: "تجربتان بروح مكانين", en: "Two Experiences in Two Holy Sanctuaries", fr: "Deux expériences dans les deux Saintes Mosquées", tr: "İki Harem'de iki deneyim", ur: "حرمین شریفین میں دو تجربات", ms: "Dua Pengalaman di Dua Tanah Suci", ru: "Две программы в двух Священных мечетях" })}
          </h2>
          <p className={styles.subtitle}>
            {mzPick(lang, { ar: "كل جولة صُممت لتكشف قصص المكان ومعالمه بلغة واضحة وتجربة منظمة.", en: "Each tour is designed to unveil sacred historical landmarks through clear storytelling and structured guidance.", fr: "Chaque visite est conçue pour dévoiler les sites historiques sacrés grâce à des récits clairs et un guidage structuré.", tr: "Her tur, kutsal tarihî mekânları açık anlatım ve planlı rehberlikle tanıtmak için tasarlanmıştır.", ur: "ہر دورہ واضح بیان اور منظم رہنمائی کے ذریعے مقدس تاریخی مقامات سے روشناس کرانے کے لیے تیار کیا گیا ہے۔", ms: "Setiap lawatan direka untuk menyingkap mercu tanda sejarah suci melalui penceritaan yang jelas dan panduan tersusun.", ru: "Каждая экскурсия раскрывает священные исторические места через понятный рассказ и продуманное сопровождение." })}
          </p>
        </div>

        {/* 2-Tour Cards Grid */}
        <div className={styles.tourGrid}>
          {/* Card 1: Grand Mosque (Al-Haram) */}
          <article className={styles.tourCard} id="haram-tour">
            <div className={`${styles.tourPhoto} ${styles.haramPhoto}`}>
              <span className={styles.cityBadge}>
                {mzPick(lang, { ar: "مكة المكرمة", en: "Makkah Al-Mukarramah", fr: "La Mecque", tr: "Mekke-i Mükerreme", ur: "مکہ مکرمہ", ms: "Makkah Al-Mukarramah", ru: "Мекка" })}
              </span>
              <span className={styles.tourNumber}>01</span>
            </div>

            <div className={styles.cardBody}>
              <span className={styles.cardEyebrow}>
                {mzPick(lang, { ar: "جولة الحرم المكي", en: "Grand Mosque Tour", fr: "Visite de la Grande Mosquée", tr: "Mescid-i Haram turu", ur: "مسجد الحرام کا دورہ", ms: "Lawatan Masjidil Haram", ru: "Экскурсия по Заповедной мечети" })}
              </span>
              <h3 className={styles.cardTitle}>
                {mzPick(lang, { ar: "جولة المسجد الحرام الإثرائية", en: "The Grand Mosque Enriching Tour", fr: "La visite enrichissante de la Grande Mosquée", tr: "Mescid-i Haram zenginleştirici turu", ur: "مسجد الحرام کا معلوماتی دورہ", ms: "Lawatan Pengayaan Masjidil Haram", ru: "Познавательная экскурсия по Заповедной мечети" })}
              </h3>
              <p className={styles.cardDescription}>
                {mzPick(lang, { ar: "رحلة معرفية تتتبع تاريخ أول بيت وعمارة المسجد الحرام، وتكشف للزائر تفاصيل المعالم التي يمر بها بعين مختلفة.", en: "A spiritual learning journey tracing the architectural history of the first House of Worship, revealing the deeper meaning of its sacred landmarks.", fr: "Un voyage spirituel d'apprentissage retraçant l'histoire architecturale de la première Maison de culte et révélant le sens profond de ses sites sacrés.", tr: "İlk ibadet evinin mimari tarihini izleyen ve kutsal mekânlarının derin anlamını ortaya koyan manevi bir öğrenme yolculuğu.", ur: "ایک روحانی تعلیمی سفر جو عبادت کے پہلے گھر کی تعمیراتی تاریخ بیان کرتا ہے اور اس کے مقدس مقامات کا گہرا مفہوم واضح کرتا ہے۔", ms: "Perjalanan pembelajaran rohani yang menjejaki sejarah seni bina Rumah Ibadah pertama, menyingkap makna mendalam mercu tanda sucinya.", ru: "Духовное познавательное путешествие по истории архитектуры первого Дома поклонения, раскрывающее глубокий смысл его священных мест." })}
              </p>

              {/* Highlights */}
              <div className={styles.highlightsRow}>
                <span className={styles.highlightChip}>
                  {mzPick(lang, { ar: "تاريخ وعمارة الحرم", en: "History & Architecture", fr: "Histoire et architecture", tr: "Tarih ve mimari", ur: "تاریخ اور فنِ تعمیر", ms: "Sejarah & Seni Bina", ru: "История и архитектура" })}
                </span>
                <span className={styles.highlightChip}>
                  {mzPick(lang, { ar: "الصفا والمروة", en: "Safa & Marwa", fr: "Safa et Marwa", tr: "Safa ve Merve", ur: "صفا اور مروہ", ms: "Safa & Marwah", ru: "Сафа и Марва" })}
                </span>
                <span className={styles.highlightChip}>
                  {mzPick(lang, { ar: "الساحات والمعالم", en: "Courtyards & Landmarks", fr: "Esplanades et sites", tr: "Avlular ve mekânlar", ur: "صحن اور مقامات", ms: "Perkarangan & Mercu Tanda", ru: "Дворы и места" })}
                </span>
              </div>

              {/* Facts Grid */}
              <div className={styles.factsGrid}>
                <div className={styles.factItem}>
                  <span className={styles.factLabel}>{mzPick(lang, { ar: "المدة", en: "Duration", fr: "Durée", tr: "Süre", ur: "دورانیہ", ms: "Tempoh", ru: "Длительность" })}</span>
                  <span className={styles.factValue}>{mzPick(lang, { ar: "90 دقيقة", en: "90 Minutes", fr: "90 minutes", tr: "90 dakika", ur: "90 منٹ", ms: "90 Minit", ru: "90 минут" })}</span>
                </div>
                <div className={styles.factItem}>
                  <span className={styles.factLabel}>{mzPick(lang, { ar: "اللغات", en: "Languages", fr: "Langues", tr: "Diller", ur: "زبانیں", ms: "Bahasa", ru: "Языки" })}</span>
                  <span className={styles.factValue}>{mzPick(lang, { ar: "8 لغات عالمية", en: "8 Languages", fr: "8 langues", tr: "8 dil", ur: "8 زبانیں", ms: "8 Bahasa", ru: "8 языков" })}</span>
                </div>
                <div className={styles.factItem}>
                  <span className={styles.factLabel}>{mzPick(lang, { ar: "النوع", en: "Type", fr: "Type", tr: "Tür", ur: "قسم", ms: "Jenis", ru: "Тип" })}</span>
                  <span className={styles.factValue}>{mzPick(lang, { ar: "إثرائية مع مرشد", en: "Guided Tour", fr: "Visite guidée", tr: "Rehberli tur", ur: "گائیڈڈ دورہ", ms: "Lawatan Berpandu", ru: "Экскурсия с гидом" })}</span>
                </div>
              </div>

              {/* Action Button linking to /trip-detail/88 */}
              <div className={styles.cardActions}>
                <a href={experiencePath(88)} className={styles.btnCardPrimary}>
                  <span>{mzPick(lang, { ar: "استكشف جولة المسجد الحرام", en: "Explore Grand Mosque Tour", fr: "Découvrir la visite de la Grande Mosquée", tr: "Mescid-i Haram turunu keşfedin", ur: "مسجد الحرام کا دورہ دیکھیں", ms: "Terokai Lawatan Masjidil Haram", ru: "Подробнее об экскурсии по Заповедной мечети" })}</span>
                  {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </a>
              </div>
            </div>
          </article>

          {/* Card 2: Prophet's Mosque (Al-Nabawi) */}
          <article className={styles.tourCard} id="nabawi-tour">
            <div className={`${styles.tourPhoto} ${styles.nabawiPhoto}`}>
              <span className={styles.cityBadge}>
                {mzPick(lang, { ar: "المدينة المنورة", en: "Madinah Al-Munawwarah", fr: "Médine", tr: "Medine-i Münevvere", ur: "مدینہ منورہ", ms: "Al-Madinah Al-Munawwarah", ru: "Медина" })}
              </span>
              <span className={styles.tourNumber}>02</span>
            </div>

            <div className={styles.cardBody}>
              <span className={styles.cardEyebrow}>
                {mzPick(lang, { ar: "جولة الحرم النبوي", en: "Prophet's Mosque Tour", fr: "Visite de la Mosquée du Prophète", tr: "Mescid-i Nebevî turu", ur: "مسجد نبوی کا دورہ", ms: "Lawatan Masjid Nabawi", ru: "Экскурсия по Мечети Пророка" })}
              </span>
              <h3 className={styles.cardTitle}>
                {mzPick(lang, { ar: "جولة المسجد النبوي الإثرائية", en: "The Prophet's Mosque Enriching Tour", fr: "La visite enrichissante de la Mosquée du Prophète", tr: "Mescid-i Nebevî zenginleştirici turu", ur: "مسجد نبوی کا معلوماتی دورہ", ms: "Lawatan Pengayaan Masjid Nabawi", ru: "Познавательная экскурсия по Мечети Пророка" })}
              </h3>
              <p className={styles.cardDescription}>
                {mzPick(lang, { ar: "تجربة تتناول تاريخ عمارة المسجد النبوي ومعالمه وقصصه، وتربط الزائر بالمكان وسيرته بأسلوب معرفي قريب.", en: "An insightful exploration of the Prophet's Mosque architecture and historic stories, connecting visitors with its sacred heritage.", fr: "Une découverte éclairante de l'architecture et des récits historiques de la Mosquée du Prophète, qui relie les visiteurs à son patrimoine sacré.", tr: "Mescid-i Nebevî'nin mimarisini ve tarihî hikâyelerini keşfederek ziyaretçileri kutsal mirasıyla buluşturan aydınlatıcı bir gezi.", ur: "مسجد نبوی کے فنِ تعمیر اور تاریخی واقعات کی بصیرت افروز سیر، جو زائرین کو اس کے مقدس ورثے سے جوڑتی ہے۔", ms: "Penerokaan bermakna tentang seni bina dan kisah sejarah Masjid Nabawi, menghubungkan pengunjung dengan warisan sucinya.", ru: "Содержательное знакомство с архитектурой и историей Мечети Пророка, связывающее гостей с её священным наследием." })}
              </p>

              {/* Highlights */}
              <div className={styles.highlightsRow}>
                <span className={styles.highlightChip}>
                  {mzPick(lang, { ar: "عمارة المسجد النبوي", en: "Prophet's Mosque Architecture", fr: "Architecture de la Mosquée du Prophète", tr: "Mescid-i Nebevî mimarisi", ur: "مسجد نبوی کا فنِ تعمیر", ms: "Seni Bina Masjid Nabawi", ru: "Архитектура Мечети Пророка" })}
                </span>
                <span className={styles.highlightChip}>
                  {mzPick(lang, { ar: "الساحات والقباب", en: "Courtyards & Domes", fr: "Esplanades et coupoles", tr: "Avlular ve kubbeler", ur: "صحن اور گنبد", ms: "Perkarangan & Kubah", ru: "Дворы и купола" })}
                </span>
                <span className={styles.highlightChip}>
                  {mzPick(lang, { ar: "المعالم التاريخية", en: "Historic Landmarks", fr: "Sites historiques", tr: "Tarihî mekânlar", ur: "تاریخی مقامات", ms: "Mercu Tanda Bersejarah", ru: "Исторические места" })}
                </span>
              </div>

              {/* Facts Grid */}
              <div className={styles.factsGrid}>
                <div className={styles.factItem}>
                  <span className={styles.factLabel}>{mzPick(lang, { ar: "المدة", en: "Duration", fr: "Durée", tr: "Süre", ur: "دورانیہ", ms: "Tempoh", ru: "Длительность" })}</span>
                  <span className={styles.factValue}>{mzPick(lang, { ar: "90 دقيقة", en: "90 Minutes", fr: "90 minutes", tr: "90 dakika", ur: "90 منٹ", ms: "90 Minit", ru: "90 минут" })}</span>
                </div>
                <div className={styles.factItem}>
                  <span className={styles.factLabel}>{mzPick(lang, { ar: "الإرشاد", en: "Guidance", fr: "Guidage", tr: "Rehberlik", ur: "رہنمائی", ms: "Panduan", ru: "Сопровождение" })}</span>
                  <span className={styles.factValue}>{mzPick(lang, { ar: "مرشد مرخص", en: "Licensed Guide", fr: "Guide agréé", tr: "Lisanslı rehber", ur: "لائسنس یافتہ گائیڈ", ms: "Pemandu Berlesen", ru: "Лицензированный гид" })}</span>
                </div>
                <div className={styles.factItem}>
                  <span className={styles.factLabel}>{mzPick(lang, { ar: "التوقيت", en: "Schedule", fr: "Horaires", tr: "Program", ur: "اوقات", ms: "Jadual", ru: "Расписание" })}</span>
                  <span className={styles.factValue}>{mzPick(lang, { ar: "مسائية", en: "Evening", fr: "Soir", tr: "Akşam", ur: "شام", ms: "Petang", ru: "Вечер" })}</span>
                </div>
              </div>

              {/* Action Button linking to /trip-detail/87 */}
              <div className={styles.cardActions}>
                <a
                  href={experiencePath(87)}
                  className={`${styles.btnCardPrimary} ${styles.btnNabawi}`}
                >
                  <span>{mzPick(lang, { ar: "استكشف جولة المسجد النبوي", en: "Explore Prophet's Mosque Tour", fr: "Découvrir la visite de la Mosquée du Prophète", tr: "Mescid-i Nebevî turunu keşfedin", ur: "مسجد نبوی کا دورہ دیکھیں", ms: "Terokai Lawatan Masjid Nabawi", ru: "Подробнее об экскурсии по Мечети Пророка" })}</span>
                  {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
