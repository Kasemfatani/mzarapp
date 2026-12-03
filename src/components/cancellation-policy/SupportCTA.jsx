import { pick as mzPick } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";
import { MessageCircle, HelpCircle } from 'lucide-react';

export default function SupportCTA({ isAr }) {
	const __loc = useMzLocale();

  return (
    <section className="bg-gradient-to-br from-[#0d5940] to-[#116149] py-20 md:py-32" >
      <div className="container mx-auto max-w-4xl px-6 text-center lg:px-8">
        <div className="mb-6">
          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-[#c9a961]">
            <MessageCircle className="h-10 w-10 text-white" strokeWidth={2.5} />
          </div>
        </div>

        <h2 className="mb-6 text-4xl text-white md:text-5xl">
          {mzPick(__loc, { ar: "هل تحتاج مساعدة في الحجز أو الإلغاء؟ ", en: "Need help with booking or cancellation?", fr: "Besoin d'aide pour une réservation ou une annulation ?", tr: "Rezervasyon veya iptal için yardıma mı ihtiyacınız var?", ur: "بُکنگ یا منسوخی میں مدد چاہیے؟", ms: "Perlukan bantuan dengan tempahan atau pembatalan?", ru: "Нужна помощь с бронированием или отменой?" })}
        </h2>

        <p className="mb-12 text-2xl leading-relaxed text-white/90">
          {mzPick(__loc, { ar: "فريقنا جاهز لمساعدتك في أي وقت", en: "Our team is here to help 24/7 ", fr: "Notre équipe est là pour vous aider 24 h/24, 7 j/7 ", tr: "Ekibimiz 7/24 yardıma hazır ", ur: "ہماری ٹیم 24/7 مدد کے لیے موجود ہے ", ms: "Pasukan kami sedia membantu 24/7 ", ru: "Наша команда на связи круглосуточно " })}
        </p>

        <div className="flex flex-col justify-center gap-5 sm:flex-row">
          <a  href="/contact-us#contact-us-form" className="group flex items-center justify-center gap-3 rounded-full bg-white px-10 py-5 text-xl text-[#0d5940] transition-all duration-300 hover:bg-[#c9a961] hover:text-white hover:shadow-2xl">
            <span>{mzPick(__loc, { ar: "تواصل مع الدعم", en: "Contact Support", fr: "Contacter l'assistance", tr: "Destekle iletişime geç", ur: "سپورٹ سے رابطہ کریں", ms: "Hubungi Sokongan", ru: "Связаться с поддержкой" })}</span>
            <MessageCircle className="h-6 w-6 transition-transform group-hover:scale-110" />
          </a>

          <a href="/faq" className="flex items-center justify-center gap-3 rounded-full border-2 border-white bg-transparent px-10 py-5 text-xl text-white transition-all duration-300 hover:bg-white hover:text-[#0d5940] hover:shadow-2xl">
            <span>{mzPick(__loc, { ar: "الأسئلة الشائعة", en: "FAQ", fr: "FAQ", tr: "SSS", ur: "عام سوالات", ms: "Soalan Lazim", ru: "Вопросы и ответы" })}</span>
            <HelpCircle className="h-6 w-6" />
          </a>
        </div>

        {/* Contact Info */}
        {/* <div className="mt-16 grid gap-8 border-t border-white/20 pt-12 md:grid-cols-2">
          <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
            <p className="mb-2 text-lg text-white/70">{isAr ? "البريد الإلكتروني" : "Email"}</p>
            <p className="text-xl text-white">info@mzarapp.com</p>
          </div>
          <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
            <p className="mb-2 text-lg text-white/70">{isAr ? "رقم الهاتف" : "Phone Number"}</p>
            <p className="text-xl text-white">920005785</p>
          </div>
        </div> */}
      </div>
    </section>
  );
}
