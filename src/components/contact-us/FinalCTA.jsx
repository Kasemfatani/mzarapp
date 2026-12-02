"use client";

import { pick as mzPick } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";
import { ArrowLeft, Calendar , ArrowRight } from 'lucide-react';

export default function FinalCTA( { isAr }) {
	const __loc = useMzLocale();
  return (
    <section className="bg-gradient-to-br from-[#0d5940] to-[#116149] py-20 md:py-28" >
      <div className="container mx-auto max-w-4xl px-6 text-center lg:px-8">
        <h2 className="mb-6 text-4xl text-white md:text-5xl">
          {mzPick(__loc, { ar: 'جاهزون لمرافقتك في رحلتك خطوة بخطوة', en: 'We are ready to accompany you step by step on your journey ', fr: "Nous sommes prêts à vous accompagner pas à pas dans votre voyage ", tr: "Yolculuğunuzda size adım adım eşlik etmeye hazırız ", ur: "ہم آپ کے سفر میں قدم قدم پر ساتھ دینے کے لیے تیار ہیں ", ms: "Kami sedia menemani anda langkah demi langkah dalam perjalanan anda ", ru: "Мы готовы сопровождать вас на каждом шаге поездки " })}
        </h2>

        <p className="mb-10 text-xl text-white/90 md:text-2xl">
          {mzPick(__loc, { ar: 'اكتشف تجربة تاريخية لا تُنسى', en: 'Discover an unforgettable historical experience', fr: "Vivez une expérience historique inoubliable", tr: "Unutulmaz bir tarih deneyimi keşfedin", ur: "ایک ناقابلِ فراموش تاریخی تجربہ دیکھیں", ms: "Terokai pengalaman sejarah yang tidak dapat dilupakan", ru: "Откройте незабываемую историческую программу" })}
        </p>

        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <a href="/all-trips" className="group flex items-center justify-center gap-3 rounded-full bg-[#c9a961] px-10 py-5 transition-all duration-300 hover:bg-[#e5d4a8] hover:shadow-lg">
            <span className="text-xl text-[#0d5940]">{mzPick(__loc, { ar: 'استعرض التجارب', en: 'Browse Experiences', fr: "Voir les expériences", tr: "Deneyimlere göz atın", ur: "تجربات دیکھیں", ms: "Lihat Pengalaman", ru: "Смотреть программы" })}</span>
            {isAr ?
            <ArrowLeft className="h-6 w-6 text-[#0d5940] transition-transform group-hover:-translate-x-1" /> :
            <ArrowRight className="h-6 w-6 text-[#0d5940] transition-transform group-hover:translate-x-1" />}
          </a>

          <a href="/all-trips" className="flex items-center justify-center gap-3 rounded-full border-2 border-white bg-white/10 px-10 py-5 backdrop-blur-sm transition-all duration-300 hover:bg-white/20">
            <span className="text-xl text-white">{mzPick(__loc, { ar: 'احجز الآن', en: 'Book Now', fr: "Réserver", tr: "Hemen rezervasyon yap", ur: "ابھی بُک کریں", ms: "Tempah Sekarang", ru: "Забронировать" })}</span>
            <Calendar className="h-6 w-6 text-white" />
          </a>
        </div>
      </div>
    </section>
  );
}
