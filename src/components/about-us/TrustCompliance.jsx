import { pick as mzPick } from "@/i18n/locales";
import { BadgeCheck, FileCheck, CreditCard } from 'lucide-react';



export default function TrustCompliance({ lang }) {

  const isAr = lang === 'ar';

  const trustBadges = [
  {
    icon: BadgeCheck,
    label: mzPick(lang, { ar: 'مرخص من الجهات الرسمية', en: 'Licensed by Official Authorities', fr: "Agréé par les autorités officielles", tr: "Resmî makamlarca lisanslı", ur: "سرکاری اداروں سے لائسنس یافتہ", ms: "Dilesenkan oleh Pihak Berkuasa Rasmi", ru: "Лицензия официальных органов" }),
  },
  {
    icon: FileCheck,
    label: mzPick(lang, { ar: 'ملتزم بمعايير السياحة السعودية', en: 'Compliant with Saudi Tourism Standards', fr: "Conforme aux normes touristiques saoudiennes", tr: "Suudi turizm standartlarına uygun", ur: "سعودی سیاحتی معیارات کے مطابق", ms: "Mematuhi Piawaian Pelancongan Saudi", ru: "Соответствует туристическим стандартам Саудовской Аравии" }),
  },
  {
    icon: CreditCard,
    label: mzPick(lang, { ar: 'دفع إلكتروني آمن 100%', en: '100% Secure Electronic Payment', fr: "Paiement électronique 100 % sécurisé", tr: "%100 güvenli elektronik ödeme", ur: "100٪ محفوظ الیکٹرانک ادائیگی", ms: "Pembayaran Elektronik 100% Selamat", ru: "100 % безопасная электронная оплата" }),
  },
];


  return (
    <section className="bg-[#f5f2ed] py-20 md:py-28">
      <div className="container mx-auto max-w-5xl px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#0d5940] to-[#116149] p-10 shadow-xl md:p-14">
          {/* Title */}
          <h2 className="mb-10 text-center text-3xl text-white md:text-4xl">
            {mzPick(lang, { ar: 'الثقة والامتثال', en: 'Trust and Compliance', fr: "Confiance et conformité", tr: "Güven ve uyum", ur: "اعتماد اور قانونی تقاضوں کی پابندی", ms: "Kepercayaan & Pematuhan", ru: "Доверие и соответствие" })}
          </h2>

          {/* Trust Badges */}
          <div className="mb-8 grid gap-6 md:grid-cols-3">
            {trustBadges.map((badge, index) => {
              const Icon = badge.icon;
              return (
                <div
                  key={index}
                  className="flex flex-col items-center rounded-2xl bg-white/10 p-6 backdrop-blur-sm"
                >
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#c9a961]">
                    <Icon className="h-7 w-7 text-[#0d5940]" strokeWidth={2.5} />
                  </div>
                  <p className="text-center text-lg text-white">
                    {badge.label}
                  </p>
                </div>
              );
            })}
          </div>

          {/* License Number */}
          <div className="rounded-2xl bg-white/10 p-6 text-center backdrop-blur-sm">
            <p className="text-lg text-white/90">
               {mzPick(lang, { ar: 'مرخصة من وزارة السياحة رقم الترخيص:', en: 'Licensed by the Ministry of Tourism, License Number:', fr: "Agréé par le ministère du Tourisme, licence n° :", tr: "Turizm Bakanlığı lisanslı, lisans numarası:", ur: "وزارتِ سیاحت سے لائسنس یافتہ، لائسنس نمبر:", ms: "Dilesenkan oleh Kementerian Pelancongan, Nombor Lesen:", ru: "Лицензия Министерства туризма, номер:" })} <span className="text-[#c9a961]">73104705</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
