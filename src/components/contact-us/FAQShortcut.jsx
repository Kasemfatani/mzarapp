"use client";

import { pick as mzPick } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";
import { HelpCircle, ArrowLeft , ArrowRight } from 'lucide-react';

export default function FAQShortcut( { isAr }) {
	const __loc = useMzLocale();
  return (
    <section className="bg-[#f5f2ed] py-20 md:py-28" >
      <div className="container mx-auto max-w-4xl px-6 text-center lg:px-8">
        <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#0d5940]">
          <HelpCircle className="h-10 w-10 text-[#c9a961]" strokeWidth={2.5} />
        </div>

        <h2 className="mb-6 text-4xl text-[#0d5940] md:text-5xl">
          {mzPick(__loc, { ar: 'هل تحتاج مساعدة سريعة؟', en: 'Need Quick Help?', fr: "Besoin d'une aide rapide ?", tr: "Hızlı yardıma mı ihtiyacınız var?", ur: "فوری مدد چاہیے؟", ms: "Perlukan Bantuan Pantas?", ru: "Нужна быстрая помощь?" })}
        </h2>

        <p className="mb-10 text-xl leading-relaxed text-[#4a5568] md:text-2xl">
          {mzPick(__loc, { ar: 'اطّلع على الأسئلة الشائعة قبل التواصل معنا ــ فقد تجد إجابتك فوراً.', en: 'Check out the frequently asked questions before contacting us — you might find your answer instantly.', fr: "Consultez la foire aux questions avant de nous contacter : vous y trouverez peut-être votre réponse immédiatement.", tr: "Bizimle iletişime geçmeden önce sık sorulan sorulara göz atın; yanıtınızı hemen bulabilirsiniz.", ur: "ہم سے رابطہ کرنے سے پہلے عام سوالات دیکھ لیں — ہو سکتا ہے آپ کو فوراً جواب مل جائے۔", ms: "Semak soalan lazim sebelum menghubungi kami — anda mungkin menemui jawapan dengan segera.", ru: "Загляните в раздел вопросов и ответов — возможно, ответ уже там." })}
        </p>

        <a href="/faq" className="group inline-flex items-center gap-3 rounded-full bg-[#c9a961] px-10 py-5 text-xl text-white transition-all duration-300 hover:bg-[#e5d4a8] hover:shadow-lg">
          <span>{mzPick(__loc, { ar: 'تصفح الأسئلة الشائعة', en: 'Browse FAQs', fr: "Consulter la FAQ", tr: "SSS'ye göz atın", ur: "عام سوالات دیکھیں", ms: "Lihat Soalan Lazim", ru: "Смотреть вопросы и ответы" })}</span>
          {isAr ? <ArrowLeft className="h-6 w-6 transition-transform group-hover:-translate-x-1" />  : 
          <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />}
        </a>
      </div>
    </section>
  );
}
