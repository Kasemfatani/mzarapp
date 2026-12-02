import { pick as mzPick } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";
import { Home, MessageCircle, FileText } from 'lucide-react';

export default function FinalCTA( { isAr }) {
	const __loc = useMzLocale();
  return (
    <section className="bg-gradient-to-br from-[#0d5940] to-[#116149] py-20 md:py-32" >
      <div className="container mx-auto max-w-4xl px-6 text-center lg:px-8">
        <div className="mb-12">
          <h2 className="mb-6 text-4xl text-white md:text-5xl">
             {mzPick(__loc, { ar: "شكراً لقراءتك الشروط", en: "Thank you for reading the terms", fr: "Merci d'avoir lu les conditions", tr: "Şartları okuduğunuz için teşekkür ederiz", ur: "شرائط پڑھنے کا شکریہ", ms: "Terima kasih kerana membaca terma", ru: "Спасибо, что ознакомились с условиями" })}
          </h2>
          <p className="mx-auto max-w-2xl text-2xl leading-relaxed text-white/90">
            {mzPick(__loc, { ar: "نحن ملتزمون بتوفير خدمة عادلة وشفافة لجميع مستخدمينا", en: "We are committed to providing a fair and transparent service to all our users", fr: "Nous nous engageons à offrir un service juste et transparent à tous nos utilisateurs", tr: "Tüm kullanıcılarımıza adil ve şeffaf bir hizmet sunmayı taahhüt ediyoruz", ur: "ہم اپنے تمام صارفین کو منصفانہ اور شفاف خدمت فراہم کرنے کے پابند ہیں", ms: "Kami komited menyediakan perkhidmatan yang adil dan telus kepada semua pengguna", ru: "Мы обеспечиваем честный и прозрачный сервис для всех пользователей" })}
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="mb-16 flex flex-col justify-center gap-5 sm:flex-row">
          <a href='/' className="group flex items-center justify-center gap-3 rounded-full bg-white px-10 py-5 text-xl text-[#0d5940] transition-all duration-300 hover:bg-[#c9a961] hover:text-white hover:shadow-2xl">
            <span>{mzPick(__loc, { ar: "العودة إلى الصفحة الرئيسية", en: "Back to Home", fr: "Retour à l'accueil", tr: "Ana sayfaya dön", ur: "ہوم پر واپس جائیں", ms: "Kembali ke Utama", ru: "На главную" })}</span>
            <Home className="h-6 w-6 transition-transform group-hover:scale-110" />
          </a>

          <a href="/contact-us#contact-us-form" className="flex items-center justify-center gap-3 rounded-full border-2 border-white bg-transparent px-10 py-5 text-xl text-white transition-all duration-300 hover:bg-white hover:text-[#0d5940] hover:shadow-2xl">
            <span>{mzPick(__loc, { ar: "تواصل معنا ", en: "Contact US", fr: "Nous contacter", tr: "Bize ulaşın", ur: "ہم سے رابطہ کریں", ms: "Hubungi Kami", ru: "Связаться с нами" })}</span>
            <MessageCircle className="h-6 w-6" />
          </a>
        </div>

        {/* Additional Links */}
        <div className="grid gap-6 border-t border-white/20 pt-12 md:grid-cols-3">
          <a href='/privacy-policy' className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm transition-all hover:bg-white/20">
            <FileText className="mx-auto mb-3 h-8 w-8 text-[#c9a961]" strokeWidth={2.5} />
            <p className="text-lg text-white">{mzPick(__loc, { ar: "سياسة الخصوصية", en: "Privacy Policy", fr: "Politique de confidentialité", tr: "Gizlilik politikası", ur: "رازداری کی پالیسی", ms: "Dasar Privasi", ru: "Политика конфиденциальности" })}</p>
          </a>
          <a href='/cancellation-policy' className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm transition-all hover:bg-white/20">
            <FileText className="mx-auto mb-3 h-8 w-8 text-[#c9a961]" strokeWidth={2.5} />
            <p className="text-lg text-white">{mzPick(__loc, { ar: "سياسة الإلغاء", en: "Cancellation Policy", fr: "Politique d'annulation", tr: "İptal politikası", ur: "منسوخی کی پالیسی", ms: "Polisi Pembatalan", ru: "Правила отмены" })}</p>
          </a>
          <a href='/faq' className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm transition-all hover:bg-white/20">
            <FileText className="mx-auto mb-3 h-8 w-8 text-[#c9a961]" strokeWidth={2.5} />
            <p className="text-lg text-white">{mzPick(__loc, { ar: "الأسئلة الشائعة", en: "FAQ", fr: "FAQ", tr: "SSS", ur: "عام سوالات", ms: "Soalan Lazim", ru: "Вопросы и ответы" })}</p>
          </a>
        </div>
      </div>
    </section>
  );
}
