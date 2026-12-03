import { pick as mzPick, dirOf as mzDir, ogLocale as mzOg } from "@/i18n/locales";
import { getServerLocale } from "@/lib/localeServer";
import SanctuariesHero from "@/components/holy-sanctuaries/SanctuariesHero";
import SanctuaryLicenseCard from "@/components/holy-sanctuaries/SanctuaryLicenseCard";
import SanctuaryToursSection from "@/components/holy-sanctuaries/SanctuaryToursSection";
import SanctuaryExperienceSteps from "@/components/holy-sanctuaries/SanctuaryExperienceSteps";
import SanctuaryWhyMzarSection from "@/components/holy-sanctuaries/SanctuaryWhyMzarSection";
import SanctuaryDualCta from "@/components/holy-sanctuaries/SanctuaryDualCta";
import WhatsAppBookingRedirect from "@/components/common/WhatsAppBookingRedirect";

export const revalidate = 300;

export async function generateMetadata() {
  const lang = getServerLocale();
  const isAr = lang === "ar";
  const siteUrl = "https://www.mzarapp.com";

  const title = mzPick(lang, { ar: "جولات الحرمين الإثرائية | جولة المسجد الحرام وجولة المسجد النبوي - مزار", en: "Holy Sanctuaries Enriching Tours | Grand Mosque & Prophet's Mosque Guided Tours - Mzar", fr: "Visites enrichissantes des deux Saintes Mosquées | Visites guidées de la Grande Mosquée et de la Mosquée du Prophète - Mzar", tr: "İki Harem zenginleştirici turları | Mescid-i Haram ve Mescid-i Nebevî rehberli turları - Mzar", ur: "حرمین شریفین کے معلوماتی دورے | مسجد الحرام اور مسجد نبوی کے گائیڈڈ دورے - مزار", ms: "Lawatan Pengayaan Dua Tanah Suci | Lawatan Berpandu Masjidil Haram & Masjid Nabawi - Mzar", ru: "Познавательные экскурсии по двум Священным мечетям | Заповедная мечеть и Мечеть Пророка с гидом — Mzar" });

  const description = mzPick(lang, { ar: "تعرّف على جولتي المسجد الحرام والمسجد النبوي الإثرائيتين، واكتشف المعالم التاريخية برفقة مرشدين مرخصين من الهيئة العامة للعناية بالحرمين ومحتوى صوتي بـ 8 لغات.", en: "Discover guided enriching tours of the Grand Mosque in Makkah and the Prophet's Mosque in Madinah with certified guides and 7-language smart audio narration.", fr: "Découvrez les visites guidées enrichissantes de la Grande Mosquée à La Mecque et de la Mosquée du Prophète à Médine, avec des guides certifiés et une narration audio intelligente en 7 langues.", tr: "Mekke'deki Mescid-i Haram ve Medine'deki Mescid-i Nebevî'de sertifikalı rehberler ve 7 dilde akıllı sesli anlatımla zenginleştirici rehberli turları keşfedin.", ur: "مکہ مکرمہ میں مسجد الحرام اور مدینہ منورہ میں مسجد نبوی کے معلوماتی گائیڈڈ دورے دیکھیں، مصدقہ گائیڈز اور 7 زبانوں میں اسمارٹ آڈیو بیان کے ساتھ۔", ms: "Terokai lawatan berpandu pengayaan di Masjidil Haram, Makkah dan Masjid Nabawi, Madinah bersama pemandu bertauliah dan naratif audio pintar dalam 7 bahasa.", ru: "Познавательные экскурсии с гидом по Заповедной мечети в Мекке и Мечети Пророка в Медине — сертифицированные гиды и умный аудиорассказ на 7 языках." });

  return {
    title,
    description,
    alternates: {
      canonical: `${siteUrl}/${lang}/holy-sanctuaries-tours`,
      languages: {
        ar: `${siteUrl}/ar/holy-sanctuaries-tours`,
        en: `${siteUrl}/en/holy-sanctuaries-tours`, fr: `${siteUrl}/fr/holy-sanctuaries-tours`, tr: `${siteUrl}/tr/holy-sanctuaries-tours`, ur: `${siteUrl}/ur/holy-sanctuaries-tours`, ms: `${siteUrl}/ms/holy-sanctuaries-tours`, ru: `${siteUrl}/ru/holy-sanctuaries-tours`,
        "x-default": `${siteUrl}/ar/holy-sanctuaries-tours`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/${lang}/holy-sanctuaries-tours`,
      siteName: mzPick(lang, { ar: "تطبيق مزار", en: "MzarApp", fr: "MzarApp", tr: "MzarApp", ur: "MzarApp", ms: "MzarApp", ru: "MzarApp" }),
      images: [
        {
          url: `${siteUrl}/share.png`,
          width: 1200,
          height: 630,
          alt: mzPick(lang, { ar: "جولات الحرمين الإثرائية", en: "Holy Sanctuaries Enriching Tours", fr: "Visites enrichissantes des deux Saintes Mosquées", tr: "İki Harem zenginleştirici turları", ur: "حرمین شریفین کے معلوماتی دورے", ms: "Lawatan Pengayaan Dua Tanah Suci", ru: "Познавательные экскурсии по двум Священным мечетям" }),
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

export default function HolySanctuariesToursPage() {
  const resolvedLocale = getServerLocale();
  const lang = resolvedLocale;
  const isAr = lang === "ar";
  const siteUrl = "https://www.mzarapp.com";

  // Structured Data JSON-LD
  const toursSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: mzPick(lang, { ar: "جولات الحرمين الإثرائية", en: "Holy Sanctuaries Enriching Tours", fr: "Visites enrichissantes des deux Saintes Mosquées", tr: "İki Harem zenginleştirici turları", ur: "حرمین شریفین کے معلوماتی دورے", ms: "Lawatan Pengayaan Dua Tanah Suci", ru: "Познавательные экскурсии по двум Священным мечетям" }),
    description: mzPick(lang, { ar: "جولات إثرائية مصرحة في المسجد الحرام والمسجد النبوي.", en: "Authorized guided tours in the Grand Mosque and Prophet's Mosque.", fr: "Visites guidées autorisées dans la Grande Mosquée et la Mosquée du Prophète.", tr: "Mescid-i Haram ve Mescid-i Nebevî'de izinli rehberli turlar.", ur: "مسجد الحرام اور مسجد نبوی میں منظور شدہ گائیڈڈ دورے۔", ms: "Lawatan berpandu yang dibenarkan di Masjidil Haram dan Masjid Nabawi.", ru: "Разрешённые экскурсии с гидом по Заповедной мечети и Мечети Пророка." }),
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        item: {
          "@type": "TouristTrip",
          name: mzPick(lang, { ar: "جولة المسجد الحرام الإثرائية", en: "Grand Mosque Guided Heritage Tour", fr: "Visite guidée patrimoniale de la Grande Mosquée", tr: "Mescid-i Haram rehberli miras turu", ur: "مسجد الحرام کا گائیڈڈ ورثہ دورہ", ms: "Lawatan Warisan Berpandu Masjidil Haram", ru: "Экскурсия с гидом по Заповедной мечети" }),
          description: mzPick(lang, { ar: "جولة مسائية لمدة 90 دقيقة داخل المسجد الحرام برفقة مرشد سياحي مرخص للتعرف على تاريخ وعمارة ومعالم الحرم المكي.", en: "90-minute evening tour inside the Grand Mosque with a licensed guide to discover its history and architecture.", fr: "Visite du soir de 90 minutes à l'intérieur de la Grande Mosquée avec un guide agréé, pour découvrir son histoire et son architecture.", tr: "Lisanslı bir rehberle Mescid-i Haram içinde tarihini ve mimarisini keşfedeceğiniz 90 dakikalık akşam turu.", ur: "لائسنس یافتہ گائیڈ کے ساتھ مسجد الحرام کے اندر 90 منٹ کا شام کا دورہ، اس کی تاریخ اور فنِ تعمیر جاننے کے لیے۔", ms: "Lawatan petang 90 minit di dalam Masjidil Haram bersama pemandu berlesen untuk meneroka sejarah dan seni binanya.", ru: "90-минутная вечерняя экскурсия по Заповедной мечети с лицензированным гидом: история и архитектура." }),
          provider: {
            "@type": "Organization",
            name: "Mzar | مزار",
            url: siteUrl,
          },
        },
      },
      {
        "@type": "ListItem",
        position: 2,
        item: {
          "@type": "TouristTrip",
          name: mzPick(lang, { ar: "جولة المسجد النبوي الإثرائية", en: "Prophet's Mosque Guided Heritage Tour", fr: "Visite guidée patrimoniale de la Mosquée du Prophète", tr: "Mescid-i Nebevî rehberli miras turu", ur: "مسجد نبوی کا گائیڈڈ ورثہ دورہ", ms: "Lawatan Warisan Berpandu Masjid Nabawi", ru: "Экскурсия с гидом по Мечети Пророка" }),
          description: mzPick(lang, { ar: "جولة مسائية لمدة 90 دقيقة في رحاب المسجد النبوي الشريف برفقة مرشد مرخص للتعرف على معالم المسجد والروضة الشريفة.", en: "90-minute tour in the Prophet's Mosque with a certified guide exploring iconic landmarks and history.", fr: "Visite de 90 minutes dans la Mosquée du Prophète avec un guide certifié, à la découverte de ses sites emblématiques et de son histoire.", tr: "Sertifikalı bir rehberle Mescid-i Nebevî'nin simge mekânlarını ve tarihini keşfeden 90 dakikalık tur.", ur: "مصدقہ گائیڈ کے ساتھ مسجد نبوی میں 90 منٹ کا دورہ، اس کے نمایاں مقامات اور تاریخ جاننے کے لیے۔", ms: "Lawatan 90 minit di Masjid Nabawi bersama pemandu bertauliah meneroka mercu tanda ikonik dan sejarahnya.", ru: "90-минутная экскурсия по Мечети Пророка с сертифицированным гидом: знаковые места и история." }),
          provider: {
            "@type": "Organization",
            name: "Mzar | مزار",
            url: siteUrl,
          },
        },
      },
    ],
  };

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
        name: mzPick(lang, { ar: "جولات الحرمين", en: "Holy Sanctuaries Tours", fr: "Visites des deux Saintes Mosquées", tr: "İki Harem turları", ur: "حرمین شریفین کے دورے", ms: "Lawatan Dua Tanah Suci", ru: "Экскурсии по двум Священным мечетям" }),
        item: `${siteUrl}/${lang}/holy-sanctuaries-tours`,
      },
    ],
  };

  return (
    <div className={mzDir(lang)}>
      {/* Structured Data JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(toursSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <SanctuariesHero lang={lang} />
      <SanctuaryLicenseCard lang={lang} />
      <SanctuaryToursSection lang={lang} />
      <SanctuaryExperienceSteps lang={lang} />
      <SanctuaryWhyMzarSection lang={lang} />
      <SanctuaryDualCta lang={lang} />
      {/* <WhatsAppBookingRedirect /> */}
    </div>
  );
}
