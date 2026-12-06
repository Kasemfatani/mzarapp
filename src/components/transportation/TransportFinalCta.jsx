"use client";

import { pick as mzPick } from "@/i18n/locales";
import styles from "./TransportFinalCta.module.css";
import { MessageCircle, ArrowDown } from "lucide-react";

export default function TransportFinalCta({ lang = "ar" }) {
  const isAr = lang === "ar";
  const WHATSAPP_NUMBER = "966580121025";
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    mzPick(lang, { ar: "السلام عليكم، أرغب بترتيب خدمة نقل خاصة مع مزار", en: "Hello, I would like to arrange private transportation services with Mzar", fr: "Bonjour, je souhaite organiser un transport privé avec Mzar", tr: "Merhaba, Mzar ile özel ulaşım ayarlamak istiyorum", ur: "السلام علیکم، میں مزار کے ساتھ نجی ٹرانسپورٹ کا انتظام کرنا چاہتا ہوں", ms: "Assalamualaikum, saya ingin mengatur perkhidmatan pengangkutan persendirian dengan Mzar", ru: "Здравствуйте, хочу заказать частный транспорт в Mzar" })
  )}`;

  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <div className={styles.ctaPanel}>
          {/* Left Copy */}
          <div className={styles.ctaCopy}>
            <span className={styles.eyebrow}>
              {mzPick(lang, { ar: "هل خط سيرك جاهز؟", en: "Is Your Itinerary Ready?", fr: "Votre itinéraire est prêt ?", tr: "Güzergâhınız hazır mı?", ur: "کیا آپ کا سفری پروگرام تیار ہے؟", ms: "Jadual Perjalanan Anda Sudah Sedia?", ru: "Маршрут уже готов?" })}
            </span>
            <h2 className={styles.title}>
              {mzPick(lang, { ar: "دعنا نرتّب تنقلك براحة ووضوح", en: "Let Us Coordinate Your Journey with Ease & Clarity", fr: "Laissez-nous organiser votre trajet simplement et clairement", tr: "Yolculuğunuzu kolay ve net bir şekilde düzenleyelim", ur: "ہمیں آپ کے سفر کو آسانی اور وضاحت سے ترتیب دینے دیں", ms: "Biar Kami Selaraskan Perjalanan Anda dengan Mudah & Jelas", ru: "Мы организуем поездку просто и понятно" })}
            </h2>
            <p className={styles.subtitle}>
              {mzPick(lang, { ar: "أرسل لنا وجهتك وموعد الوصول وعدد الضيوف، وسيساعدك فريق مزار في اختيار المركبة والخدمة الأنسب.", en: "Share your arrival date, destination, and passenger count, and our team will recommend the perfect vehicle class.", fr: "Indiquez votre date d'arrivée, votre destination et le nombre de passagers, et notre équipe vous recommandera la catégorie de véhicule idéale.", tr: "Varış tarihinizi, varış noktanızı ve yolcu sayınızı paylaşın; ekibimiz en uygun araç sınıfını önersin.", ur: "اپنی آمد کی تاریخ، منزل اور مسافروں کی تعداد بتائیں، ہماری ٹیم بہترین گاڑی تجویز کرے گی۔", ms: "Kongsi tarikh ketibaan, destinasi dan bilangan penumpang, dan pasukan kami akan mengesyorkan kelas kenderaan yang sesuai.", ru: "Укажите дату прилёта, пункт назначения и число пассажиров — мы подберём подходящий класс автомобиля." })}
            </p>
          </div>

          {/* Right Actions */}
          <div className={styles.ctaActions}>
            <a
              href={whatsappUrl}
              className={styles.btnPrimary}
            >
              <MessageCircle className="w-5 h-5 text-[#25D366]" />
              <span>{mzPick(lang, { ar: "اطلب خدمة النقل عبر واتساب", en: "Request Transport on WhatsApp", fr: "Demander un transport sur WhatsApp", tr: "WhatsApp'tan ulaşım talep edin", ur: "واٹس ایپ پر ٹرانسپورٹ کی درخواست کریں", ms: "Minta Pengangkutan di WhatsApp", ru: "Заказать транспорт в WhatsApp" })}</span>
            </a>
            <a href="#fleet" className={styles.btnLight}>
              <span>{mzPick(lang, { ar: "استعرض أسطول المركبات", en: "View Fleet Options", fr: "Voir les véhicules", tr: "Araç seçeneklerini görün", ur: "گاڑیوں کے انتخاب دیکھیں", ms: "Lihat Pilihan Armada", ru: "Смотреть автопарк" })}</span>
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
