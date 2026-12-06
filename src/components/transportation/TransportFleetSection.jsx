"use client";

import { pick as mzPick } from "@/i18n/locales";
import styles from "./TransportFleetSection.module.css";
import { Users, Briefcase, Wind, MessageCircle } from "lucide-react";

export default function TransportFleetSection({ lang = "ar" }) {
  const isAr = lang === "ar";
  const WHATSAPP_NUMBER = "966580121025";

  const vehicles = [
    {
      id: "sedan",
      category: mzPick(lang, { ar: "اقتصادية", en: "Economy", fr: "Économique", tr: "Ekonomik", ur: "اکانومی", ms: "Ekonomi", ru: "Эконом" }),
      title: mzPick(lang, { ar: "سيدان اقتصادية", en: "Economy Sedan", fr: "Berline économique", tr: "Ekonomik sedan", ur: "اکانومی سیڈان", ms: "Sedan Ekonomi", ru: "Седан эконом-класса" }),
      description: mzPick(lang, { ar: "خيار عملي للأفراد والأزواج والتنقلات الخفيفة والمريحة.", en: "Practical and reliable choice for solo travelers, couples, and light airport transfers.", fr: "Un choix pratique et fiable pour les voyageurs seuls, les couples et les transferts aéroport légers.", tr: "Tek başına seyahat edenler, çiftler ve hafif havalimanı transferleri için pratik ve güvenilir seçim.", ur: "اکیلے مسافروں، جوڑوں اور ہلکے ایئرپورٹ ٹرانسفر کے لیے عملی اور قابلِ اعتماد انتخاب۔", ms: "Pilihan praktikal dan boleh dipercayai untuk pengembara solo, pasangan dan pemindahan lapangan terbang ringan.", ru: "Практичный и надёжный вариант для одиночных путешественников, пар и простых трансферов из аэропорта." }),
      image:
        "/transportation/sedan.png",
      recommended: false,
      specs: [
        { icon: <Users className="w-3.5 h-3.5" />, text: mzPick(lang, { ar: "3 مسافرين", en: "3 Passengers", fr: "3 passagers", tr: "3 yolcu", ur: "3 مسافر", ms: "3 Penumpang", ru: "3 пассажира" }) },
        { icon: <Briefcase className="w-3.5 h-3.5" />, text: mzPick(lang, { ar: "2 حقيبتان", en: "2 Bags", fr: "2 bagages", tr: "2 bavul", ur: "2 بیگ", ms: "2 Beg", ru: "2 места багажа" }) },
        { icon: <Wind className="w-3.5 h-3.5" />, text: mzPick(lang, { ar: "مكيّفة بالكامل", en: "Air-Conditioned", fr: "Climatisé", tr: "Klimalı", ur: "ایئر کنڈیشنڈ", ms: "Berhawa Dingin", ru: "С кондиционером" }) },
      ],
    },
    {
      id: "family",
      category: mzPick(lang, { ar: "عائلية", en: "Family SUV", fr: "SUV familial", tr: "Aile SUV'si", ur: "فیملی SUV", ms: "SUV Keluarga", ru: "Семейный внедорожник" }),
      title: mzPick(lang, { ar: "مركبة عائلية", en: "Family SUV", fr: "SUV familial", tr: "Aile SUV'si", ur: "فیملی SUV", ms: "SUV Keluarga", ru: "Семейный внедорожник" }),
      description: mzPick(lang, { ar: "مساحة مريحة وفارهة للعائلة مع مرونة وسعة أكبر للحقائب.", en: "Spacious, comfortable ride designed for families with generous luggage room.", fr: "Un trajet spacieux et confortable conçu pour les familles, avec un grand espace pour les bagages.", tr: "Geniş bagaj alanıyla aileler için tasarlanmış ferah ve konforlu yolculuk.", ur: "خاندانوں کے لیے کشادہ اور آرام دہ سواری، سامان کی بھرپور جگہ کے ساتھ۔", ms: "Perjalanan luas dan selesa yang direka untuk keluarga dengan ruang bagasi yang besar.", ru: "Просторный и удобный автомобиль для семей с вместительным багажником." }),
      image:
        "/transportation/family.png",
      recommended: true,
      ribbon: mzPick(lang, { ar: "الأنسب للعائلات", en: "Best for Families", fr: "Idéal pour les familles", tr: "Aileler için en iyisi", ur: "خاندانوں کے لیے بہترین", ms: "Terbaik untuk Keluarga", ru: "Лучше всего для семей" }),
      specs: [
        { icon: <Users className="w-3.5 h-3.5" />, text: mzPick(lang, { ar: "7 مسافرين", en: "7 Passengers", fr: "7 passagers", tr: "7 yolcu", ur: "7 مسافر", ms: "7 Penumpang", ru: "7 пассажиров" }) },
        { icon: <Briefcase className="w-3.5 h-3.5" />, text: mzPick(lang, { ar: "6 حقائب", en: "6 Bags", fr: "6 bagages", tr: "6 bavul", ur: "6 بیگ", ms: "6 Beg", ru: "6 мест багажа" }) },
        { icon: <Wind className="w-3.5 h-3.5" />, text: mzPick(lang, { ar: "مساحة واسعة", en: "Spacious Cabin", fr: "Habitacle spacieux", tr: "Geniş kabin", ur: "کشادہ کیبن", ms: "Kabin Luas", ru: "Просторный салон" }) },
      ],
    },
    {
      id: "minibus",
      category: mzPick(lang, { ar: "مجموعة صغيرة", en: "Small Group", fr: "Petit groupe", tr: "Küçük grup", ur: "چھوٹا گروپ", ms: "Kumpulan Kecil", ru: "Небольшая группа" }),
      title: mzPick(lang, { ar: "حافلة صغيرة", en: "Minibus", fr: "Minibus", tr: "Minibüs", ur: "منی بس", ms: "Bas Mini", ru: "Микроавтобус" }),
      description: mzPick(lang, { ar: "مناسبة للعائلات الممتدة والمجموعات الصغيرة والرحلات المشتركة.", en: "Ideal for extended families, small tour groups, and shared group transfers.", fr: "Idéal pour les grandes familles, les petits groupes de visite et les transferts de groupe partagés.", tr: "Geniş aileler, küçük tur grupları ve ortak grup transferleri için ideal.", ur: "بڑے خاندانوں، چھوٹے ٹور گروپس اور مشترکہ گروپ ٹرانسفر کے لیے مثالی۔", ms: "Sesuai untuk keluarga besar, kumpulan pelancong kecil dan pemindahan berkumpulan.", ru: "Идеально для больших семей, небольших туристических групп и совместных трансферов." }),
      image:
        "/transportation/small-bus.png",
      recommended: false,
      specs: [
        { icon: <Users className="w-3.5 h-3.5" />, text: mzPick(lang, { ar: "18 مسافرًا", en: "18 Passengers", fr: "18 passagers", tr: "18 yolcu", ur: "18 مسافر", ms: "18 Penumpang", ru: "18 пассажиров" }) },
        { icon: <Briefcase className="w-3.5 h-3.5" />, text: mzPick(lang, { ar: "15 حقيبة", en: "15 Bags", fr: "15 bagages", tr: "15 bavul", ur: "15 بیگ", ms: "15 Beg", ru: "15 мест багажа" }) },
        { icon: <Wind className="w-3.5 h-3.5" />, text: mzPick(lang, { ar: "مقاعد مريحة", en: "Reclining Seats", fr: "Sièges inclinables", tr: "Yatar koltuklar", ur: "پیچھے جھکنے والی نشستیں", ms: "Tempat Duduk Boleh Laras", ru: "Откидные сиденья" }) },
      ],
    },
    {
      id: "coach",
      category: mzPick(lang, { ar: "مجموعات", en: "Tour Coach", fr: "Autocar de tourisme", tr: "Tur otobüsü", ur: "ٹور کوچ", ms: "Bas Pelancongan", ru: "Туристический автобус" }),
      title: mzPick(lang, { ar: "حافلة سياحية", en: "Luxury Tour Coach", fr: "Autocar touristique de luxe", tr: "Lüks tur otobüsü", ur: "لگژری ٹور کوچ", ms: "Bas pelancongan mewah", ru: "Комфортабельный туристический автобус" }),
      description: mzPick(lang, { ar: "حل متكامل ومريح للحملات والمجموعات الكبيرة والبرامج السياحية.", en: "Full-sized luxury coach solution for large groups, delegations, and Umrah delegations.", fr: "Un autocar de luxe grand format pour les grands groupes, les délégations et les groupes d'Omra.", tr: "Büyük gruplar, heyetler ve Umre kafileleri için tam boy lüks otobüs çözümü.", ur: "بڑے گروپس، وفود اور عمرہ قافلوں کے لیے مکمل سائز کی لگژری کوچ۔", ms: "Penyelesaian bas mewah bersaiz penuh untuk kumpulan besar, delegasi dan rombongan Umrah.", ru: "Полноразмерный комфортабельный автобус для больших групп, делегаций и групп паломников." }),
      image:
        "/transportation/big-bus.jpg",
      recommended: false,
      specs: [
        { icon: <Users className="w-3.5 h-3.5" />, text: mzPick(lang, { ar: "49 مسافرًا", en: "49 Passengers", fr: "49 passagers", tr: "49 yolcu", ur: "49 مسافر", ms: "49 Penumpang", ru: "49 пассажиров" }) },
        { icon: <Briefcase className="w-3.5 h-3.5" />, text: mzPick(lang, { ar: "40 حقيبة", en: "40 Bags", fr: "40 bagages", tr: "40 bavul", ur: "40 بیگ", ms: "40 Beg", ru: "40 мест багажа" }) },
        { icon: <Wind className="w-3.5 h-3.5" />, text: mzPick(lang, { ar: "تخزين سفلي", en: "Underfloor Luggage", fr: "Soute à bagages", tr: "Alt bagaj bölmesi", ur: "فرش کے نیچے سامان کی جگہ", ms: "Ruang Bagasi Bawah", ru: "Багажное отделение" }) },
      ],
    },
  ];

  const getWhatsappUrl = (vehicleTitle) => {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      mzPick(lang, { ar: `السلام عليكم، أود الاستفسار وحجز ${vehicleTitle} لخدمة النقل`, en: `Hello, I would like to inquire about booking the ${vehicleTitle} for transportation`, fr: `Bonjour, je souhaite me renseigner sur la réservation du ${vehicleTitle} pour un transport`, tr: `Merhaba, ulaşım için ${vehicleTitle} rezervasyonu hakkında bilgi almak istiyorum`, ur: `السلام علیکم، میں ٹرانسپورٹ کے لیے ${vehicleTitle} کی بُکنگ کے بارے میں پوچھنا چاہتا ہوں`, ms: `Assalamualaikum, saya ingin bertanya tentang menempah ${vehicleTitle} untuk pengangkutan`, ru: `Здравствуйте, хочу узнать о бронировании «${vehicleTitle}» для поездки` })
    )}`;
  };

  return (
    <section className={styles.fleetSection} id="fleet">
      <div className={styles.container}>
        {/* Section Heading */}
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>
            {mzPick(lang, { ar: "أسطول يناسب رحلتك", en: "Fleet Tailored for You", fr: "Une flotte adaptée à vos besoins", tr: "Size göre bir filo", ur: "آپ کے لیے موزوں بیڑا", ms: "Armada Disesuaikan untuk Anda", ru: "Автопарк под ваши задачи" })}
          </span>
          <h2 className={styles.title}>
            {mzPick(lang, { ar: "مركبات بمساحات وتجهيزات متنوعة", en: "Vehicles with Diverse Capacities & Amenities", fr: "Des véhicules de capacités et d'équipements variés", tr: "Farklı kapasite ve donanımda araçlar", ur: "مختلف گنجائش اور سہولیات والی گاڑیاں", ms: "Kenderaan dengan Pelbagai Kapasiti & Kemudahan", ru: "Автомобили разной вместимости и оснащения" })}
          </h2>
          <p className={styles.subtitle}>
            {mzPick(lang, { ar: "استعرض الفئات المتاحة واختر السعة المناسبة لعدد المسافرين والحقائب.", en: "Browse available categories and select the ideal capacity for your passengers and luggage.", fr: "Parcourez les catégories disponibles et choisissez la capacité idéale pour vos passagers et vos bagages.", tr: "Mevcut kategorilere göz atın ve yolcularınız ile bagajlarınız için ideal kapasiteyi seçin.", ur: "دستیاب زمرے دیکھیں اور اپنے مسافروں اور سامان کے لیے مناسب گنجائش منتخب کریں۔", ms: "Lihat kategori yang tersedia dan pilih kapasiti yang sesuai untuk penumpang dan bagasi anda.", ru: "Выберите категорию и вместимость под число пассажиров и багаж." })}
          </p>
        </div>

        {/* 4-Vehicle Grid */}
        <div className={styles.fleetGrid}>
          {vehicles.map((v) => (
            <article
              key={v.id}
              className={`${styles.vehicleCard} ${
                v.recommended ? styles.cardRecommended : ""
              }`}
            >
              {v.ribbon && <span className={styles.recommendedRibbon}>{v.ribbon}</span>}

              {/* Photo Box */}
              <div className={styles.vehicleImageBox}>
                <img
                  src={v.image}
                  alt={v.title}
                  className={styles.vehicleImg}
                  loading="lazy"
                />
                <span className={styles.categoryTag}>{v.category}</span>
              </div>

              {/* Title & Desc */}
              <h3 className={styles.vehicleTitle}>{v.title}</h3>
              <p className={styles.vehicleDescription}>{v.description}</p>

              {/* Specs Badges */}
              <div className={styles.specsRow}>
                {v.specs.map((spec, sIdx) => (
                  <span key={sIdx} className={styles.specBadge}>
                    <span className={styles.specIcon}>{spec.icon}</span>
                    <span>{spec.text}</span>
                  </span>
                ))}
              </div>

              {/* Action Button */}
              <div className={styles.cardAction}>
                <a
                  href={getWhatsappUrl(v.title)}
                  className={styles.btnBookVehicle}
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>{mzPick(lang, { ar: "طلب هذه الفئة", en: "Request This Class", fr: "Demander cette catégorie", tr: "Bu sınıfı talep edin", ur: "یہ کلاس طلب کریں", ms: "Minta Kelas Ini", ru: "Заказать этот класс" })}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
