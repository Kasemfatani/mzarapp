import { pick as mzPick, dirOf as mzDir, ogLocale as mzOg } from "@/i18n/locales";
import { getServerLocale } from "@/lib/localeServer";
import { getAllUmrahPackages } from "@/data/umrahPackagesData";
import UmrahPackagesHero from "@/components/umrah-packages/UmrahPackagesHero";
import UmrahPackagesGrid from "@/components/umrah-packages/UmrahPackagesGrid";
import UmrahPackagesDiffExplainer from "@/components/umrah-packages/UmrahPackagesDiffExplainer";
import UmrahPackagesInclusions from "@/components/umrah-packages/UmrahPackagesInclusions";
import UmrahPackagesCta from "@/components/umrah-packages/UmrahPackagesCta";
import WhatsAppBookingRedirect from "@/components/common/WhatsAppBookingRedirect";

export const revalidate = 3600;

export async function generateMetadata() {
  const lang = getServerLocale();
  const isAr = lang === "ar";
  const siteUrl = "https://www.mzarapp.com";

  const title = mzPick(lang, { ar: "باقات عمرة مزار المتكاملة | باقات 7 و10 و14 ليلة مع جولات الحرمين", en: "Mzar Comprehensive Umrah Packages | 7, 10 & 14 Nights with Heritage Tours", fr: "Forfaits Omra complets Mzar | 7, 10 et 14 nuits avec visites patrimoniales", tr: "Mzar kapsamlı Umre paketleri | Miras turlarıyla 7, 10 ve 14 gece", ur: "مزار کے جامع عمرہ پیکجز | ورثہ دوروں کے ساتھ 7، 10 اور 14 راتیں", ms: "Pakej Umrah Lengkap Mzar | 7, 10 & 14 Malam dengan Lawatan Warisan", ru: "Комплексные пакеты умры Mzar | 7, 10 и 14 ночей с экскурсиями" });

  const description = mzPick(lang, { ar: "قارن باقات السيرة والمشاعر والنور الأساسية وبلس، واطّلع على جداول الرحلات والأسعار والخدمات المشمولة في مكة والمدينة وجدة والطائف.", en: "Compare Al-Seerah, Al-Mashaer, and Al-Noor Standard and Plus packages with comprehensive pricing, itineraries, and instant booking.", fr: "Comparez les forfaits Al-Seerah, Al-Mashaer et Al-Noor, en versions Standard et Plus, avec tarifs détaillés, programmes et réservation immédiate.", tr: "Al-Seerah, Al-Mashaer ve Al-Noor paketlerinin Standart ve Plus sürümlerini ayrıntılı fiyatlar, programlar ve anında rezervasyonla karşılaştırın.", ur: "السیرہ، المشاعر اور النور پیکجز کے اسٹینڈرڈ اور پلس ورژنز کا مکمل قیمتوں، پروگراموں اور فوری بُکنگ کے ساتھ موازنہ کریں۔", ms: "Bandingkan pakej Al-Seerah, Al-Mashaer dan Al-Noor versi Standard dan Plus dengan harga lengkap, jadual perjalanan dan tempahan segera.", ru: "Сравните пакеты Al-Seerah, Al-Mashaer и Al-Noor в версиях Standard и Plus: цены, программы и мгновенное бронирование." });

  return {
    title,
    description,
    alternates: {
      canonical: `${siteUrl}/${lang}/umrah-packages`,
      languages: {
        ar: `${siteUrl}/ar/umrah-packages`,
        en: `${siteUrl}/en/umrah-packages`, fr: `${siteUrl}/fr/umrah-packages`, tr: `${siteUrl}/tr/umrah-packages`, ur: `${siteUrl}/ur/umrah-packages`, ms: `${siteUrl}/ms/umrah-packages`, ru: `${siteUrl}/ru/umrah-packages`,
        "x-default": `${siteUrl}/ar/umrah-packages`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/${lang}/umrah-packages`,
      siteName: mzPick(lang, { ar: "تطبيق مزار", en: "MzarApp", fr: "MzarApp", tr: "MzarApp", ur: "MzarApp", ms: "MzarApp", ru: "MzarApp" }),
      images: [
        {
          url: `${siteUrl}/share.png`,
          width: 1200,
          height: 630,
          alt: mzPick(lang, { ar: "باقات عمرة مزار المتكاملة", en: "Mzar Comprehensive Umrah Packages", fr: "Forfaits Omra complets Mzar", tr: "Mzar kapsamlı Umre paketleri", ur: "مزار کے جامع عمرہ پیکجز", ms: "Pakej Umrah Lengkap Mzar", ru: "Комплексные пакеты умры Mzar" }),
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

export default async function UmrahPackagesPage() {
  const resolvedLocale = getServerLocale();
  const lang = resolvedLocale;
  const isAr = lang === "ar";
  const siteUrl = "https://www.mzarapp.com";
  const packages = getAllUmrahPackages(getServerLocale());

  // JSON-LD ItemList Schema
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: mzPick(lang, { ar: "باقات عمرة مزار المتكاملة", en: "Mzar Comprehensive Umrah Packages", fr: "Forfaits Omra complets Mzar", tr: "Mzar kapsamlı Umre paketleri", ur: "مزار کے جامع عمرہ پیکجز", ms: "Pakej Umrah Lengkap Mzar", ru: "Комплексные пакеты умры Mzar" }),
    description: mzPick(lang, { ar: "قائمة باقات العمرة الإثرائية في مكة المكرمة والمدينة المنورة.", en: "List of enriching Umrah packages in Makkah and Madinah.", fr: "Liste des forfaits Omra enrichissants à La Mecque et à Médine.", tr: "Mekke ve Medine'deki zenginleştirici Umre paketlerinin listesi.", ur: "مکہ مکرمہ اور مدینہ منورہ میں معلوماتی عمرہ پیکجز کی فہرست۔", ms: "Senarai pakej Umrah pengayaan di Makkah dan Madinah.", ru: "Список познавательных пакетов умры в Мекке и Медине." }),
    itemListElement: packages.map((pkg, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: isAr ? pkg.name : pkg.nameEn,
        description: isAr ? pkg.description : pkg.descriptionEn,
        url: `${siteUrl}/${lang}/umrah-package/${pkg.slug}`,
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "SAR",
          lowPrice: pkg.pricing?.madinah?.standard || 1579,
          highPrice: pkg.pricing?.jeddah?.plus || 4582,
          offerCount: "4",
          availability: "https://schema.org/InStock",
        },
      },
    })),
  };

  // BreadcrumbList Schema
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
        name: mzPick(lang, { ar: "باقات العمرة", en: "Umrah Packages", fr: "Forfaits Omra", tr: "Umre paketleri", ur: "عمرہ پیکجز", ms: "Pakej Umrah", ru: "Пакеты умры" }),
        item: `${siteUrl}/${lang}/umrah-packages`,
      },
    ],
  };

  return (
    <div className={mzDir(lang)}>
      {/* Structured Data JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <UmrahPackagesHero lang={lang} />
      <UmrahPackagesGrid lang={lang} packages={packages} />
      <UmrahPackagesDiffExplainer lang={lang} />
      <UmrahPackagesInclusions lang={lang} />
      <UmrahPackagesCta lang={lang} />
      {/* <WhatsAppBookingRedirect /> */}
    </div>
  );
}
