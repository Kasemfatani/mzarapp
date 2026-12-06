import { pick as mzPick } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";
import { ArrowLeft , ArrowRight } from 'lucide-react';

export default function FinalCTA({isAr}) {
	const __loc = useMzLocale();

  return (
    <section className="bg-gradient-to-br from-[#0d5940] to-[#116149] py-20 md:py-28">
      <div className="container mx-auto max-w-4xl px-6 text-center lg:px-8">
        <h2 className="mb-8 text-4xl text-white md:text-5xl">
           {mzPick(__loc, { ar: "جاهز تبدأ تجربتك؟ ", en: "Ready to start your Experience?", fr: "Prêt à commencer votre expérience ?", tr: "Deneyiminize başlamaya hazır mısınız?", ur: "کیا آپ اپنا تجربہ شروع کرنے کے لیے تیار ہیں؟", ms: "Bersedia untuk memulakan pengalaman anda?", ru: "Готовы начать?" })}
        </h2>

        <p className="mb-10 text-xl text-white/90 md:text-2xl">
          {mzPick(__loc, { ar: "استكشف تجارب سياحية تاريخية لا تُنسى في مكة والمدينة.", en: "Discover unforgettable historical tourism experiences in Makkah and Madinah. ", fr: "Découvrez des expériences de tourisme historique inoubliables à La Mecque et à Médine. ", tr: "Mekke ve Medine'de unutulmaz tarih turizmi deneyimlerini keşfedin. ", ur: "مکہ مکرمہ اور مدینہ منورہ میں ناقابلِ فراموش تاریخی سیاحتی تجربات دیکھیں۔ ", ms: "Terokai pengalaman pelancongan sejarah yang tidak dapat dilupakan di Makkah dan Madinah. ", ru: "Незабываемые исторические программы в Мекке и Медине. " })}
        </p>

        <a href="/all-trips" className="group inline-flex items-center gap-3 rounded-full bg-[#c9a961] px-12 py-6 text-sm md:text-xl text-white transition-all duration-300 hover:bg-[#e5d4a8] hover:shadow-xl">
          <span>{mzPick(__loc, { ar: "استعرض جميع التجارب", en: "Browse All Experiences", fr: "Voir toutes les expériences", tr: "Tüm deneyimlere göz atın", ur: "تمام تجربات دیکھیں", ms: "Lihat Semua Pengalaman", ru: "Все программы" })}</span>
          {isAr ? <ArrowLeft className="h-6 w-6 transition-transform group-hover:translate-x-1" /> : <ArrowRight  className="h-6 w-6 transition-transform group-hover:-translate-x-1" />}
        </a>
      </div>
    </section>
  );
}
