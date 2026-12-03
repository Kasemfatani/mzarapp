import { pick as mzPick } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";
import { MessageCircle, Mail } from 'lucide-react';

export default function SupportCTA({isAr}) {
	const __loc = useMzLocale();

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container mx-auto max-w-4xl px-6 text-center lg:px-8">
        <h2 className="mb-6 text-4xl text-[#0d5940] md:text-5xl">
           {mzPick(__loc, { ar: "لم تجد إجابتك؟", en: "Didn't find your answer?", fr: "Vous n'avez pas trouvé votre réponse ?", tr: "Yanıtınızı bulamadınız mı?", ur: "جواب نہیں ملا؟", ms: "Tidak menemui jawapan anda?", ru: "Не нашли ответ?" })}
        </h2>

        <p className="mb-12 text-2xl leading-relaxed text-[#4a5568]">
          {mzPick(__loc, { ar: "فريقنا جاهز لمساعدتك في أي وقت.", en: "Our team is ready to assist you at any time.", fr: "Notre équipe est prête à vous aider à tout moment.", tr: "Ekibimiz her an yardıma hazır.", ur: "ہماری ٹیم ہر وقت آپ کی مدد کے لیے تیار ہے۔", ms: "Pasukan kami sedia membantu anda pada bila-bila masa.", ru: "Наша команда готова помочь в любое время." })}
        </p>

        <div className="flex flex-col justify-center gap-5 sm:flex-row">
          <a href="/contact-us#contact-us-form" className="group flex items-center justify-center gap-3 rounded-full bg-[#0d5940] px-10 py-5 text-xl text-white transition-all duration-300 hover:bg-[#116149] hover:shadow-xl">
            <span>{mzPick(__loc, { ar: "تواصل معنا", en: "Contact Us", fr: "Nous contacter", tr: "Bize ulaşın", ur: "ہم سے رابطہ کریں", ms: "Hubungi Kami", ru: "Связаться с нами" })}</span>
            <Mail className="h-6 w-6 transition-transform group-hover:translate-x-1" />
          </a>

          <a href="https://wa.me/+966580121025" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 rounded-full border-2 border-[#0d5940] bg-transparent px-10 py-5 text-xl text-[#0d5940] transition-all duration-300 hover:bg-[#0d5940] hover:text-white hover:shadow-xl">
            <span>{mzPick(__loc, { ar: "الدردشة المباشرة", en: "Live Chat", fr: "Chat en direct", tr: "Canlı sohbet", ur: "لائیو چیٹ", ms: "Sembang Langsung", ru: "Онлайн-чат" })}</span>
            <MessageCircle className="h-6 w-6" />
          </a>
        </div>
      </div>
    </section>
  );
}
