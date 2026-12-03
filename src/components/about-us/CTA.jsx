import { pick as mzPick } from "@/i18n/locales";
import { ArrowLeft, MessageCircle , ArrowRight} from 'lucide-react';

export default function CTA({ lang }) {
  const isAr = lang === 'ar';
  return (
    <section className="bg-white py-20 md:py-28" >
      <div className="container mx-auto max-w-4xl px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#0d5940] to-[#116149] p-12 text-center shadow-2xl md:p-16">
          {/* Title */}
          <h2 className="mb-4 text-4xl text-white md:text-5xl">
          {mzPick(lang, { ar: 'ابدأ رحلتك بثقة', en: 'Start Your Journey with Confidence', fr: "Commencez votre voyage en toute confiance", tr: "Yolculuğunuza güvenle başlayın", ur: "اعتماد کے ساتھ اپنا سفر شروع کریں", ms: "Mulakan Perjalanan Anda dengan Yakin", ru: "Начните путешествие с уверенностью" })}
          </h2>

          {/* Subtitle */}
          <p className="mb-10 text-xl text-white/90 md:text-2xl">
            {mzPick(lang, { ar: 'نحن هنا لنجعل تجربتك أسهل، أوضح، وأقرب للقلب.', en: 'We are here to make your experience easier, clearer, and closer to the heart.', fr: "Nous sommes là pour rendre votre expérience plus simple, plus claire et plus proche du cœur.", tr: "Deneyiminizi daha kolay, daha anlaşılır ve gönlünüze daha yakın kılmak için buradayız.", ur: "ہم آپ کے تجربے کو آسان، واضح اور دل کے قریب بنانے کے لیے یہاں ہیں۔", ms: "Kami di sini untuk menjadikan pengalaman anda lebih mudah, lebih jelas dan lebih dekat di hati.", ru: "Мы здесь, чтобы сделать вашу поездку проще, понятнее и ближе к сердцу." })}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <a href='/all-trips' className="group flex items-center justify-center gap-3 rounded-full bg-[#c9a961] px-10 py-5 transition-all duration-300 hover:bg-[#e5d4a8] hover:shadow-lg">
              <span className="text-xl text-[#0d5940]">{mzPick(lang, { ar: 'استعرض التجارب', en: 'Browse Experiences', fr: "Voir les expériences", tr: "Deneyimlere göz atın", ur: "تجربات دیکھیں", ms: "Lihat Pengalaman", ru: "Смотреть программы" })}</span>
              {isAr ? <ArrowLeft className="h-6 w-6 text-[#0d5940] transition-transform group-hover:-translate-x-1" /> : <ArrowRight className="h-6 w-6 text-[#0d5940] transition-transform group-hover:translate-x-1" />}
            </a>

            <a href="/contact-us#contact-us-form" className="flex items-center justify-center gap-3 rounded-full border-2 border-white bg-white/10 px-10 py-5 backdrop-blur-sm transition-all duration-300 hover:bg-white/20">
              <span className="text-xl text-white">{mzPick(lang, { ar: 'تواصل معنا', en: 'Contact Us', fr: "Nous contacter", tr: "Bize ulaşın", ur: "ہم سے رابطہ کریں", ms: "Hubungi Kami", ru: "Связаться с нами" })}</span>
              <MessageCircle className="h-6 w-6 text-white" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
