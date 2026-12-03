import { pick as mzPick, dirOf as mzDir, ogLocale as mzOg } from "@/i18n/locales";
import { getServerLocale } from "@/lib/localeServer";
import TransportHero from "@/components/transportation/TransportHero";
import TransportFleetSection from "@/components/transportation/TransportFleetSection";
import AirportMeetGreetSection from "@/components/transportation/AirportMeetGreetSection";
import TransportServicesSection from "@/components/transportation/TransportServicesSection";
import TransportAddonsSection from "@/components/transportation/TransportAddonsSection";
import TransportFinalCta from "@/components/transportation/TransportFinalCta";
import TransportFaqSection from "@/components/transportation/TransportFaqSection";
import WhatsAppBookingRedirect from "@/components/common/WhatsAppBookingRedirect";

export const revalidate = 300;

export async function generateMetadata() {
  const lang = getServerLocale();
  const isAr = lang === "ar";
  const siteUrl = "https://www.mzarapp.com";

  const title = mzPick(lang, { ar: "خدمات التنقل والمطارات | مكة والمدينة وجدة - أسطول مركبات مزار", en: "Transportation & Airport Transfers | Makkah, Madinah & Jeddah - Mzar Fleet", fr: "Transport et transferts aéroport | La Mecque, Médine et Djeddah - Flotte Mzar", tr: "Ulaşım ve havalimanı transferi | Mekke, Medine ve Cidde - Mzar Filosu", ur: "ٹرانسپورٹ اور ایئرپورٹ ٹرانسفر | مکہ مکرمہ، مدینہ منورہ اور جدہ - مزار فلیٹ", ms: "Pengangkutan & Pemindahan Lapangan Terbang | Makkah, Madinah & Jeddah - Armada Mzar", ru: "Транспорт и трансфер из аэропорта | Мекка, Медина и Джидда — автопарк Mzar" });

  const description = mzPick(lang, { ar: "خدمات الاستقبال من مطار جدة والمدينة والتنقل الخاص بين مكة والمدينة وجدة، مع أسطول مركبات حديث ومكيف وسائقين محترفين للأفراد والعائلات والمجموعات.", en: "Private airport transfers from Jeddah and Madinah airports, intercity holy cities transfers with modern air-conditioned sedans, GMCs, and buses.", fr: "Transferts privés depuis les aéroports de Djeddah et de Médine et trajets entre les villes saintes en berlines modernes climatisées, GMC et bus.", tr: "Cidde ve Medine havalimanlarından özel transferler; modern klimalı sedanlar, GMC'ler ve otobüslerle kutsal şehirler arası ulaşım.", ur: "جدہ اور مدینہ منورہ کے ایئرپورٹس سے نجی ٹرانسفر، اور جدید ایئر کنڈیشنڈ سیڈان، GMC اور بسوں کے ذریعے مقدس شہروں کے درمیان سفر۔", ms: "Pemindahan persendirian dari lapangan terbang Jeddah dan Madinah, serta perjalanan antara kota suci dengan sedan moden berhawa dingin, GMC dan bas.", ru: "Частные трансферы из аэропортов Джидды и Медины и поездки между священными городами на современных седанах с кондиционером, GMC и автобусах." });

  return {
    title,
    description,
    alternates: {
      canonical: `${siteUrl}/${lang}/transportation`,
      languages: {
        ar: `${siteUrl}/ar/transportation`,
        en: `${siteUrl}/en/transportation`, fr: `${siteUrl}/fr/transportation`, tr: `${siteUrl}/tr/transportation`, ur: `${siteUrl}/ur/transportation`, ms: `${siteUrl}/ms/transportation`, ru: `${siteUrl}/ru/transportation`,
        "x-default": `${siteUrl}/ar/transportation`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/${lang}/transportation`,
      siteName: mzPick(lang, { ar: "تطبيق مزار", en: "MzarApp", fr: "MzarApp", tr: "MzarApp", ur: "MzarApp", ms: "MzarApp", ru: "MzarApp" }),
      images: [
        {
          url: `${siteUrl}/share.png`,
          width: 1200,
          height: 630,
          alt: mzPick(lang, { ar: "خدمات التنقل والمطارات من مزار", en: "Mzar Transportation and Airport Transfers", fr: "Transport et transferts aéroport Mzar", tr: "Mzar ulaşım ve havalimanı transferleri", ur: "مزار ٹرانسپورٹ اور ایئرپورٹ ٹرانسفر", ms: "Pengangkutan & Pemindahan Lapangan Terbang Mzar", ru: "Транспорт и трансферы из аэропорта Mzar" }),
        },
      ],
      locale: mzOg(lang),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteUrl}/share.png`],
    },
  };
}

export default function TransportationPage() {
  const resolvedLocale = getServerLocale();
  const lang = resolvedLocale;
  const isAr = lang === "ar";
  const siteUrl = "https://www.mzarapp.com";

  // TaxiService / Transport Service Schema
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    name: mzPick(lang, { ar: "خدمات مزار للتنقل والاستقبال بالمطارات", en: "Mzar Transportation & Airport Meet & Greet", fr: "Transport Mzar et accueil à l'aéroport", tr: "Mzar ulaşım ve havalimanı karşılama", ur: "مزار ٹرانسپورٹ اور ایئرپورٹ استقبال", ms: "Pengangkutan Mzar & Sambutan Lapangan Terbang", ru: "Транспорт Mzar и встреча в аэропорту" }),
    description: mzPick(lang, { ar: "خدمات نقل واستقبال خاص من مطارات جدة والمدينة والتنقل بين مكة المكرمة والمدينة المنورة.", en: "Private airport transfers and intercity transportation across Makkah, Madinah, and Jeddah.", fr: "Transferts privés depuis l'aéroport et transport entre La Mecque, Médine et Djeddah.", tr: "Mekke, Medine ve Cidde genelinde özel havalimanı transferleri ve şehirlerarası ulaşım.", ur: "مکہ مکرمہ، مدینہ منورہ اور جدہ میں نجی ایئرپورٹ ٹرانسفر اور شہروں کے درمیان ٹرانسپورٹ۔", ms: "Pemindahan lapangan terbang persendirian dan pengangkutan antara bandar di Makkah, Madinah dan Jeddah.", ru: "Частные трансферы из аэропорта и поездки между Меккой, Мединой и Джиддой." }),
    provider: {
      "@type": "Organization",
      name: "Mzar | مزار",
      url: siteUrl,
      telephone: "+966920005785",
    },
    areaServed: ["Makkah", "Madinah", "Jeddah"],
    serviceType: ["Airport Transfer", "Intercity Holy Cities Transportation", "Private Chauffeur"],
  };

  // FAQ Schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: mzPick(lang, { ar: "ماذا يحدث عند تأخر وصول الطائرة عن الموعد المحدد؟", en: "What happens if our flight arrival is delayed?", fr: "Que se passe-t-il si notre vol arrive en retard ?", tr: "Uçuşumuz gecikirse ne olur?", ur: "اگر ہماری پرواز تاخیر سے پہنچے تو کیا ہوگا؟", ms: "Bagaimana jika ketibaan penerbangan kami lewat?", ru: "Что будет, если наш рейс задержится?" }),
        acceptedAnswer: {
          "@type": "Answer",
          text: mzPick(lang, { ar: "يتابع فريق العمليات رحلتكم بدقة عبر نظام تتبع الرحلات المباشر، ويتم تحديث وقت حضور السائق تلقائيًا ليتطابق مع موعد هبوط الطائرة الفعلي دون أي قلق.", en: "Our operations team monitors your flight live and adjusts the driver's pickup schedule automatically according to your actual touchdown time.", fr: "Notre équipe d'exploitation suit votre vol en temps réel et ajuste automatiquement l'heure de prise en charge du chauffeur selon votre heure d'atterrissage réelle.", tr: "Operasyon ekibimiz uçuşunuzu canlı takip eder ve sürücünün karşılama saatini gerçek iniş saatinize göre otomatik olarak ayarlar.", ur: "ہماری آپریشنز ٹیم آپ کی پرواز کو براہِ راست مانیٹر کرتی ہے اور اصل لینڈنگ کے وقت کے مطابق ڈرائیور کے پک اپ کا وقت خود بخود تبدیل کر دیتی ہے۔", ms: "Pasukan operasi kami memantau penerbangan anda secara langsung dan melaraskan jadual pengambilan pemandu secara automatik mengikut masa mendarat sebenar.", ru: "Наша команда следит за вашим рейсом в реальном времени и автоматически подстраивает время встречи под фактическое время посадки." }),
        },
      },
      {
        "@type": "Question",
        name: mzPick(lang, { ar: "أين وكيف ألتقي بالسائق عند الخروج من صالة المطار؟", en: "Where and how do I meet the driver at the airport?", fr: "Où et comment retrouver le chauffeur à l'aéroport ?", tr: "Havalimanında sürücüyle nerede ve nasıl buluşurum?", ur: "ایئرپورٹ پر ڈرائیور سے کہاں اور کیسے ملوں؟", ms: "Di mana dan bagaimana saya bertemu pemandu di lapangan terbang?", ru: "Где и как встретиться с водителем в аэропорту?" }),
        acceptedAnswer: {
          "@type": "Answer",
          text: mzPick(lang, { ar: "تصلك رسالة عبر واتساب مسبقًا تتضمن اسم ورقم هاتف السائق ورقم لوحة المركبة بالإضافة إلى تحديد دقيق لنقطة الالتقاء داخل صالة الوصول أو عند البوابة المحددة.", en: "You will receive a WhatsApp notification in advance with the driver's contact, vehicle details, and the designated meeting point inside the arrival hall.", fr: "Vous recevez à l'avance une notification WhatsApp avec le contact du chauffeur, les détails du véhicule et le point de rendez-vous dans le hall d'arrivée.", tr: "Sürücünün iletişim bilgileri, araç ayrıntıları ve geliş salonundaki buluşma noktasıyla birlikte önceden bir WhatsApp bildirimi alırsınız.", ur: "آپ کو پہلے سے واٹس ایپ پر اطلاع ملے گی جس میں ڈرائیور کا رابطہ نمبر، گاڑی کی تفصیلات اور آمد ہال میں ملاقات کی جگہ درج ہوگی۔", ms: "Anda akan menerima pemberitahuan WhatsApp lebih awal dengan nombor pemandu, butiran kenderaan dan tempat pertemuan di dewan ketibaan.", ru: "Заранее вы получите сообщение в WhatsApp с контактом водителя, данными автомобиля и местом встречи в зале прилёта." }),
        },
      },
      {
        "@type": "Question",
        name: mzPick(lang, { ar: "هل تتوفر لديكم مركبات تتسع للمجموعات الكبيرة وحملات العمرة؟", en: "Are there vehicles suitable for large groups and Umrah campaigns?", fr: "Existe-t-il des véhicules adaptés aux grands groupes et aux groupes d'Omra ?", tr: "Büyük gruplar ve Umre kafileleri için uygun araçlar var mı?", ur: "کیا بڑے گروپس اور عمرہ قافلوں کے لیے موزوں گاڑیاں موجود ہیں؟", ms: "Adakah kenderaan yang sesuai untuk kumpulan besar dan rombongan Umrah?", ru: "Есть ли транспорт для больших групп и групп паломников?" }),
        acceptedAnswer: {
          "@type": "Answer",
          text: mzPick(lang, { ar: "نعم، يتضمن أسطول مزار حافلات صغيرة تتسع لـ 18 راكبًا وحافلات سياحية VIP تتسع لـ 49 راكبًا مجهزة بمساحات تخزين سفلية واسعة لتلبية احتياجات كافة المجموعات.", en: "Yes, our fleet includes 18-passenger minibuses and 49-seater VIP luxury coaches equipped with ample luggage compartments.", fr: "Oui, notre flotte comprend des minibus de 18 places et des autocars VIP de luxe de 49 places dotés de grandes soutes à bagages.", tr: "Evet, filomuzda 18 kişilik minibüsler ve geniş bagaj bölmeli 49 koltuklu VIP lüks otobüsler bulunur.", ur: "جی ہاں، ہمارے بیڑے میں 18 مسافروں والی منی بسیں اور سامان کے کشادہ خانوں والی 49 نشستوں کی VIP لگژری کوچز شامل ہیں۔", ms: "Ya, armada kami termasuk bas mini 18 penumpang dan bas mewah VIP 49 tempat duduk dengan ruang bagasi yang luas.", ru: "Да, в нашем автопарке есть 18-местные микроавтобусы и 49-местные VIP-автобусы с вместительными багажными отделениями." }),
        },
      },
      {
        "@type": "Question",
        name: mzPick(lang, { ar: "هل يمكن طلب تجهيزات خاصة مثل كراسي الأطفال أو كراسي ذوي الإعاقة؟", en: "Can we request special amenities like child seats or wheelchairs?", fr: "Pouvons-nous demander des équipements spéciaux comme des sièges enfants ou des fauteuils roulants ?", tr: "Çocuk koltuğu veya tekerlekli sandalye gibi özel talepte bulunabilir miyiz?", ur: "کیا ہم بچوں کی سیٹ یا وہیل چیئر جیسی خصوصی سہولیات کی درخواست کر سکتے ہیں؟", ms: "Bolehkah kami meminta kemudahan khas seperti tempat duduk kanak-kanak atau kerusi roda?", ru: "Можно ли заказать детские кресла или инвалидную коляску?" }),
        acceptedAnswer: {
          "@type": "Answer",
          text: mzPick(lang, { ar: "بكل تأكيد، يمكنكم طلب كراسي الأطفال، كراسي كبار السن وذوي الإعاقة، أو لوحات الاستقبال الخاصة عند التواصل مع فريق الدعم أثناء ترتيب الحجز.", en: "Certainly, child safety seats, wheelchair assistance, or personalized signboards can be easily arranged upon request during booking.", fr: "Bien sûr, des sièges enfants, une assistance en fauteuil roulant ou des pancartes personnalisées peuvent être facilement organisés sur demande lors de la réservation.", tr: "Elbette, rezervasyon sırasında talep ederek çocuk güvenlik koltuğu, tekerlekli sandalye desteği veya kişiye özel karşılama tabelası kolayca ayarlanabilir.", ur: "یقیناً، بُکنگ کے وقت درخواست پر بچوں کی حفاظتی سیٹ، وہیل چیئر کی معاونت یا نام والے استقبالیہ بورڈ کا آسانی سے انتظام کیا جا سکتا ہے۔", ms: "Sudah tentu, tempat duduk keselamatan kanak-kanak, bantuan kerusi roda atau papan tanda nama boleh diatur dengan mudah atas permintaan semasa tempahan.", ru: "Конечно, детские автокресла, помощь с инвалидной коляской или табличку с именем можно легко заказать при бронировании." }),
        },
      },
    ],
  };

  // Breadcrumb Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: mzPick(lang, { ar: "الرئيسية", en: "Home", fr: "Accueil", tr: "Ana sayfa", ur: "ہوم", ms: "Utama", ru: "Главная" }),
        item: `${siteUrl}/${lang}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: mzPick(lang, { ar: "خدمات التنقل", en: "Transportation", fr: "Transport", tr: "Ulaşım", ur: "ٹرانسپورٹ", ms: "Pengangkutan", ru: "Транспорт" }),
        item: `${siteUrl}/${lang}/transportation`,
      },
    ],
  };

  return (
    <div className={mzDir(lang)}>
      {/* Structured Data JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <TransportHero lang={lang} />
      <TransportFleetSection lang={lang} />
      <AirportMeetGreetSection lang={lang} />
      <TransportServicesSection lang={lang} />
      <TransportAddonsSection lang={lang} />
      <TransportFinalCta lang={lang} />
      <TransportFaqSection lang={lang} />
      {/* <WhatsAppBookingRedirect /> */}
    </div>
  );
}
