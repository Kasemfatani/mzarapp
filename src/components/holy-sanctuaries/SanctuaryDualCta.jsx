"use client";

import { pick as mzPick } from "@/i18n/locales";
import { experiencePath } from "@/lib/experiences";
import styles from "./SanctuaryDualCta.module.css";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";

export default function SanctuaryDualCta({ lang = "ar" }) {
  const isAr = lang === "ar";
  const WHATSAPP_NUMBER = "966580121025";
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    mzPick(lang, { ar: "السلام عليكم، أرغب بالمساعدة في اختيار إحدى جولات الحرمين الإثرائية", en: "Hello, I would like assistance choosing one of the Holy Sanctuaries enriching tours", fr: "Bonjour, j'aimerais de l'aide pour choisir l'une des visites enrichissantes des deux Saintes Mosquées", tr: "Merhaba, İki Harem zenginleştirici turlarından birini seçmek için yardım almak istiyorum", ur: "السلام علیکم، مجھے حرمین شریفین کے معلوماتی دوروں میں سے ایک منتخب کرنے میں مدد چاہیے", ms: "Assalamualaikum, saya perlukan bantuan memilih salah satu lawatan pengayaan Dua Tanah Suci", ru: "Здравствуйте, помогите выбрать экскурсию по двум Священным мечетям" })
  )}`;

  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <div className={styles.dualCtaCard}>
          {/* Left / Copy */}
          <div className={styles.ctaCopy}>
            <span className={styles.eyebrow}>
              {mzPick(lang, { ar: "ابدأ رحلة المعرفة", en: "Begin Your Sacred Journey", fr: "Commencez votre voyage sacré", tr: "Kutsal yolculuğunuza başlayın", ur: "اپنا مقدس سفر شروع کریں", ms: "Mulakan Perjalanan Suci Anda", ru: "Начните священное путешествие" })}
            </span>
            <h2 className={styles.title}>
              {mzPick(lang, { ar: "أي الحرمين ستكتشف أولًا؟", en: "Which Holy Mosque Will You Explore First?", fr: "Quelle Sainte Mosquée découvrirez-vous en premier ?", tr: "Önce hangi Harem'i keşfedeceksiniz?", ur: "آپ پہلے کس حرم کی سیر کریں گے؟", ms: "Masjid Suci yang manakah akan anda terokai dahulu?", ru: "С какой Священной мечети начнёте?" })}
            </h2>
            <p className={styles.subtitle}>
              {mzPick(lang, { ar: "اختر جولتك، وسيساعدك فريق مزار في معرفة المواعيد والتوفر وطريقة الحجز.", en: "Select your preferred tour, and our team will guide you with schedules, availability, and instant confirmation.", fr: "Choisissez votre visite et notre équipe vous guidera pour les horaires, les disponibilités et la confirmation immédiate.", tr: "Tercih ettiğiniz turu seçin; ekibimiz saatler, müsaitlik ve anında onay konusunda size yol gösterecektir.", ur: "اپنا پسندیدہ دورہ منتخب کریں، ہماری ٹیم اوقات، دستیابی اور فوری تصدیق میں آپ کی رہنمائی کرے گی۔", ms: "Pilih lawatan pilihan anda dan pasukan kami akan membimbing anda tentang jadual, ketersediaan dan pengesahan segera.", ru: "Выберите экскурсию, а мы подскажем расписание, наличие мест и сразу подтвердим бронирование." })}
            </p>
          </div>

          {/* Right / Actions */}
          <div className={styles.ctaActions}>
            <a href={experiencePath(88)} className={styles.btnPrimary}>
              <span>{mzPick(lang, { ar: "جولة المسجد الحرام", en: "Grand Mosque Tour", fr: "Visite de la Grande Mosquée", tr: "Mescid-i Haram turu", ur: "مسجد الحرام کا دورہ", ms: "Lawatan Masjidil Haram", ru: "Экскурсия по Заповедной мечети" })}</span>
              {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </a>

            <a
              href={experiencePath(87)}
              className={`${styles.btnPrimary} ${styles.btnNabawi}`}
            >
              <span>{mzPick(lang, { ar: "جولة المسجد النبوي", en: "Prophet's Mosque Tour", fr: "Visite de la Mosquée du Prophète", tr: "Mescid-i Nebevî turu", ur: "مسجد نبوی کا دورہ", ms: "Lawatan Masjid Nabawi", ru: "Экскурсия по Мечети Пророка" })}</span>
              {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </a>

            <a
              href={whatsappUrl}
              className={styles.textLink}
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>{mzPick(lang, { ar: "أحتاج مساعدة في الاختيار ←", en: "Need help choosing? →", fr: "Besoin d'aide pour choisir ? →", tr: "Seçmek için yardım mı lazım? →", ur: "انتخاب میں مدد چاہیے؟ ←", ms: "Perlukan bantuan memilih? →", ru: "Нужна помощь с выбором? →" })}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
