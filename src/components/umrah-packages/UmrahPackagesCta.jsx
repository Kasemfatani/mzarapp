"use client";

import { pick as mzPick } from "@/i18n/locales";
import styles from "./UmrahPackagesCta.module.css";
import { MessageCircle, ArrowLeft, ArrowRight } from "lucide-react";

export default function UmrahPackagesCta({ lang = "ar" }) {
  const isAr = lang === "ar";
  const WHATSAPP_NUMBER = "966580121025";
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    mzPick(lang, { ar: "السلام عليكم، أرغب بالمساعدة في اختيار باقة عمرة مزار وتفاصيل البرامج", en: "Hello, I need assistance choosing the right Mzar Umrah package and program details", fr: "Bonjour, j'ai besoin d'aide pour choisir le bon forfait Omra Mzar et connaître le programme", tr: "Merhaba, doğru Mzar Umre paketini seçmek ve program ayrıntıları için yardıma ihtiyacım var", ur: "السلام علیکم، مجھے مزار کے مناسب عمرہ پیکج کے انتخاب اور پروگرام کی تفصیلات میں مدد چاہیے", ms: "Assalamualaikum, saya perlukan bantuan memilih pakej Umrah Mzar yang sesuai dan butiran programnya", ru: "Здравствуйте, помогите выбрать подходящий пакет умры Mzar и рассказать о программе" })
  )}`;

  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <div className={styles.ctaPanel}>
          <div className={styles.ctaCopy}>
            <span className={styles.eyebrow}>
              {mzPick(lang, { ar: "هل تحتاج مساعدة؟", en: "Need Assistance?", fr: "Besoin d'aide ?", tr: "Yardıma mı ihtiyacınız var?", ur: "مدد چاہیے؟", ms: "Perlukan Bantuan?", ru: "Нужна помощь?" })}
            </span>
            <h2>
              {mzPick(lang, { ar: "نساعدك على اختيار الباقة الأنسب", en: "We Help You Select the Perfect Package", fr: "Nous vous aidons à choisir le forfait idéal", tr: "Mükemmel paketi seçmenize yardımcı oluyoruz", ur: "ہم بہترین پیکج کے انتخاب میں آپ کی مدد کرتے ہیں", ms: "Kami Bantu Anda Memilih Pakej Terbaik", ru: "Поможем выбрать идеальный пакет" })}
            </h2>
            <p>
              {mzPick(lang, { ar: "شاركنا موعد السفر وعدد الضيوف ومطار الوصول، وسيقترح فريق مزار الخيار الأقرب لرحلتك.", en: "Share your travel dates, number of guests, and arrival airport, and our team will recommend the ideal option tailored to your journey.", fr: "Indiquez vos dates de voyage, le nombre de personnes et l'aéroport d'arrivée, et notre équipe vous recommandera l'option idéale pour votre voyage.", tr: "Seyahat tarihlerinizi, misafir sayınızı ve varış havalimanınızı paylaşın; ekibimiz yolculuğunuza en uygun seçeneği önersin.", ur: "اپنے سفر کی تاریخیں، مہمانوں کی تعداد اور آمد کا ایئرپورٹ بتائیں، ہماری ٹیم آپ کے سفر کے لیے بہترین انتخاب تجویز کرے گی۔", ms: "Kongsi tarikh perjalanan, bilangan tetamu dan lapangan terbang ketibaan, dan pasukan kami akan mengesyorkan pilihan terbaik untuk perjalanan anda.", ru: "Укажите даты поездки, число гостей и аэропорт прилёта — мы предложим лучший вариант." })}
            </p>
          </div>

          <div className={styles.ctaAction}>
            <a
              href={whatsappUrl}
              className={styles.btnPrimary}
            >
              <MessageCircle className="w-5 h-5 text-[#25D366]" />
              <span>{mzPick(lang, { ar: "تحدث مع مستشار مزار", en: "Chat with Mzar Advisor", fr: "Discuter avec un conseiller Mzar", tr: "Mzar danışmanıyla konuşun", ur: "مزار کے مشیر سے بات کریں", ms: "Bersembang dengan Penasihat Mzar", ru: "Написать консультанту Mzar" })}</span>
              {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
