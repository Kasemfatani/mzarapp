"use client";

import { pick as mzPick } from "@/i18n/locales";
import styles from "./TransportServicesSection.module.css";
import { Plane, ArrowLeftRight, MapPin, Clock, Users, Compass } from "lucide-react";

export default function TransportServicesSection({ lang = "ar" }) {
  const isAr = lang === "ar";

  const services = [
    {
      icon: <Plane className="w-5 h-5" />,
      title: mzPick(lang, { ar: "استقبال وتوديع المطارات", en: "Airport Transfers", fr: "Transferts aéroport", tr: "Havalimanı transferleri", ur: "ایئرپورٹ ٹرانسفر", ms: "Pemindahan Lapangan Terbang", ru: "Трансферы из аэропорта" }),
      desc: mzPick(lang, { ar: "خدمة مباشرة من وإلى مطار جدة ومطار المدينة مع متابعة حية لمواعيد الرحلات.", en: "Direct transfers to and from Jeddah and Madinah airports with real-time flight tracking.", fr: "Transferts directs depuis et vers les aéroports de Djeddah et de Médine, avec suivi des vols en temps réel.", tr: "Gerçek zamanlı uçuş takibiyle Cidde ve Medine havalimanlarına doğrudan transferler.", ur: "جدہ اور مدینہ ایئرپورٹس سے آنے جانے کے براہِ راست ٹرانسفر، پرواز کی لائیو نگرانی کے ساتھ۔", ms: "Pemindahan terus ke dan dari lapangan terbang Jeddah dan Madinah dengan pemantauan penerbangan masa nyata.", ru: "Прямые трансферы в аэропорты Джидды и Медины и обратно с отслеживанием рейса в реальном времени." }),
    },
    {
      icon: <ArrowLeftRight className="w-5 h-5" />,
      title: mzPick(lang, { ar: "بين مكة والمدينة", en: "Makkah - Madinah Intercity", fr: "La Mecque - Médine", tr: "Mekke - Medine şehirlerarası", ur: "مکہ - مدینہ بین الشہری", ms: "Antara Bandar Makkah - Madinah", ru: "Мекка — Медина" }),
      desc: mzPick(lang, { ar: "تنقل خاص مباشر ومريح يربط بين العاصمتين المقدستين بأعلى معايير السلامة.", en: "Direct private intercity transport between Makkah and Madinah with total comfort.", fr: "Transport privé direct entre La Mecque et Médine, en tout confort.", tr: "Mekke ile Medine arasında tam konforlu doğrudan özel ulaşım.", ur: "مکہ اور مدینہ کے درمیان مکمل آرام کے ساتھ براہِ راست نجی ٹرانسپورٹ۔", ms: "Pengangkutan persendirian terus antara Makkah dan Madinah dengan keselesaan sepenuhnya.", ru: "Прямой частный трансфер между Меккой и Мединой с полным комфортом." }),
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: mzPick(lang, { ar: "داخل المدن", en: "Intra-City Rides", fr: "Trajets en ville", tr: "Şehir içi yolculuklar", ur: "شہر کے اندر سفر", ms: "Perjalanan Dalam Bandar", ru: "Поездки по городу" }),
      desc: mzPick(lang, { ar: "تنقلات مرنة ومجدولة داخل مكة المكرمة والمدينة المنورة وجدة.", en: "Flexible scheduled transfers within Makkah, Madinah, and Jeddah.", fr: "Des transferts planifiés et flexibles à La Mecque, Médine et Djeddah.", tr: "Mekke, Medine ve Cidde içinde esnek planlı transferler.", ur: "مکہ، مدینہ اور جدہ کے اندر لچکدار شیڈول کے مطابق ٹرانسفر۔", ms: "Pemindahan berjadual yang fleksibel di Makkah, Madinah dan Jeddah.", ru: "Гибкие запланированные поездки по Мекке, Медине и Джидде." }),
    },
    {
      icon: <Clock className="w-5 h-5" />,
      title: mzPick(lang, { ar: "مركبة بالساعة", en: "Hourly Private Chauffeur", fr: "Chauffeur privé à l'heure", tr: "Saatlik özel şoför", ur: "گھنٹے کے حساب سے نجی ڈرائیور", ms: "Pemandu Peribadi Mengikut Jam", ru: "Личный водитель с почасовой оплатой" }),
      desc: mzPick(lang, { ar: "سائق محترف ومركبة خاصة تحت تصرفك لمساراتك المخصصة ومحطاتك المتعددة.", en: "Dedicated vehicle and professional chauffeur at your disposal by the hour.", fr: "Un véhicule dédié et un chauffeur professionnel à votre disposition à l'heure.", tr: "Saatlik olarak emrinizde özel araç ve profesyonel şoför.", ur: "گھنٹے کے حساب سے آپ کے لیے مخصوص گاڑی اور پیشہ ور ڈرائیور۔", ms: "Kenderaan khas dan pemandu profesional untuk anda mengikut jam.", ru: "Отдельный автомобиль и профессиональный водитель в вашем распоряжении по часам." }),
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: mzPick(lang, { ar: "نقل المجموعات والحملات", en: "Group & Delegation Transit", fr: "Transport de groupes et délégations", tr: "Grup ve heyet ulaşımı", ur: "گروپس اور وفود کی ٹرانسپورٹ", ms: "Transit Kumpulan & Delegasi", ru: "Перевозка групп и делегаций" }),
      desc: mzPick(lang, { ar: "تنسيق أسطول كامل لنقل حملات العمرة والعائلات الكبيرة والوفود الرسمية.", en: "Full fleet coordination for Umrah campaigns, large family gatherings, and delegations.", fr: "Coordination complète de la flotte pour les groupes d'Omra, les grandes réunions familiales et les délégations.", tr: "Umre kafileleri, büyük aile toplulukları ve heyetler için tam filo koordinasyonu.", ur: "عمرہ قافلوں، بڑے خاندانی اجتماعات اور وفود کے لیے مکمل بیڑے کا انتظام۔", ms: "Penyelarasan armada penuh untuk rombongan Umrah, perhimpunan keluarga besar dan delegasi.", ru: "Полная координация автопарка для групп паломников, больших семей и делегаций." }),
    },
    {
      icon: <Compass className="w-5 h-5" />,
      title: mzPick(lang, { ar: "نقل الجولات الإثرائية", en: "Tour Excursions Transport", fr: "Transport pour excursions", tr: "Tur gezileri ulaşımı", ur: "سیاحتی دوروں کی ٹرانسپورٹ", ms: "Pengangkutan Lawatan", ru: "Транспорт для экскурсий" }),
      desc: mzPick(lang, { ar: "مركبات مجهزة ترافقك في المسارات والمعالم التاريخية بكل يسر وسلاسة.", en: "Dedicated transportation accompanying historical trails and cultural excursions.", fr: "Un transport dédié accompagnant les parcours historiques et les excursions culturelles.", tr: "Tarihî rotalara ve kültürel gezilere eşlik eden özel ulaşım.", ur: "تاریخی راستوں اور ثقافتی دوروں کے ساتھ مخصوص ٹرانسپورٹ۔", ms: "Pengangkutan khas mengiringi laluan sejarah dan lawatan budaya.", ru: "Отдельный транспорт для исторических маршрутов и культурных экскурсий." }),
    },
  ];

  return (
    <section className={styles.servicesSection} id="transport-services">
      <div className={styles.container}>
        {/* Section Heading */}
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>
            {mzPick(lang, { ar: "خدمات لكل مسار", en: "Services for Every Route", fr: "Des services pour chaque trajet", tr: "Her rota için hizmetler", ur: "ہر راستے کے لیے خدمات", ms: "Perkhidmatan untuk setiap laluan", ru: "Услуги для любого маршрута" })}
          </span>
          <h2 className={styles.title}>
            {mzPick(lang, { ar: "أكثر من مجرد توصيلة", en: "More Than Just a Ride", fr: "Bien plus qu'un trajet", tr: "Sıradan bir yolculuktan fazlası", ur: "صرف ایک سواری سے بڑھ کر", ms: "Lebih Daripada Sekadar Perjalanan", ru: "Больше, чем просто поездка" })}
          </h2>
        </div>

        {/* 6-Service Cards Grid */}
        <div className={styles.serviceGrid}>
          {services.map((srv, index) => (
            <article key={index} className={styles.serviceCard}>
              <div className={styles.serviceIcon}>{srv.icon}</div>
              <h3 className={styles.serviceTitle}>{srv.title}</h3>
              <p className={styles.serviceDescription}>{srv.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
