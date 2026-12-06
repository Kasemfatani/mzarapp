"use client";
import { pick as mzPick } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";
import { Compass, CalendarCheck, Sparkles } from 'lucide-react';

export default function ConversionCTA({ isAr }) {
	const __loc = useMzLocale();
  return (
    <section className="bg-gradient-to-br from-[#3C6652] via-[#2d4d3d] to-[#3C6652] py-20 md:py-32" >
      <div className="container mx-auto max-w-5xl px-6 lg:px-8">
        {/* Decorative Icon */}
        <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-[#867957] shadow-2xl">
          <Sparkles className="h-10 w-10 text-white" strokeWidth={2.5} />
        </div>

        {/* Title */}
        <h2 className="mb-6 text-center text-4xl text-white md:text-5xl">
           {mzPick(__loc, { ar: "انضم إلى آلاف الزوّار الذين وثقوا بمزار", en: "Join thousands of visitors who trusted Mzar", fr: "Rejoignez les milliers de visiteurs qui ont fait confiance à Mzar", tr: "Mzar'a güvenen binlerce ziyaretçiye katılın", ur: "ان ہزاروں زائرین میں شامل ہوں جنہوں نے مزار پر اعتماد کیا", ms: "Sertai ribuan pengunjung yang mempercayai Mzar", ru: "Присоединяйтесь к тысячам гостей, доверившихся Mzar" })}
        </h2>

        {/* Description */}
        <p className="mb-12 text-center text-2xl leading-relaxed text-white/95">
          {mzPick(__loc, { ar: "احجز جولتك القادمة مع مرشدين معتمدين وتجربة موثوقة. اجعل رحلتك القادمة لا تُنسى مع أفضل الخدمات السياحية في المملكة.", en: "Book your next tour with certified guides and a trusted experience. Make your next trip unforgettable with the best tourist services in the Kingdom.", fr: "Réservez votre prochaine visite avec des guides certifiés et une expérience de confiance. Rendez votre prochain voyage inoubliable avec les meilleurs services touristiques du Royaume.", tr: "Bir sonraki turunuzu sertifikalı rehberler ve güvenilir bir deneyimle rezerve edin. Krallığın en iyi turizm hizmetleriyle bir sonraki seyahatinizi unutulmaz kılın.", ur: "اگلا دورہ مصدقہ گائیڈز اور قابلِ اعتماد تجربے کے ساتھ بُک کریں۔ مملکت کی بہترین سیاحتی خدمات کے ساتھ اپنا اگلا سفر یادگار بنائیں۔", ms: "Tempah lawatan seterusnya bersama pemandu bertauliah dan pengalaman yang dipercayai. Jadikan perjalanan anda yang seterusnya tidak dapat dilupakan dengan perkhidmatan pelancongan terbaik di Kerajaan.", ru: "Бронируйте следующую экскурсию с сертифицированными гидами и надёжным сервисом. Сделайте поездку незабываемой с лучшими туристическими услугами Королевства." })}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <a href="/all-trips" className="group flex items-center justify-center gap-3 rounded-full bg-[#867957] px-10 py-5 text-2xl text-white shadow-2xl transition-all duration-300 hover:bg-[#E7D3AF] hover:text-[#3C6652] hover:shadow-[0_20px_60px_rgba(134,121,87,0.4)]">
            <span>{mzPick(__loc, { ar: "استعرض الجولات", en: "Browse Tours", fr: "Voir les visites", tr: "Turlara göz atın", ur: "دورے دیکھیں", ms: "Lihat Lawatan", ru: "Смотреть экскурсии" })}</span>
            <Compass className="h-6 w-6 transition-transform duration-300 group-hover:rotate-45" />
          </a>
          <a href="/all-trips" className="flex items-center justify-center gap-3 rounded-full border-2 border-white bg-transparent px-10 py-5 text-2xl text-white transition-all duration-300 hover:bg-white hover:text-[#3C6652] hover:shadow-2xl">
            <span>{mzPick(__loc, { ar: "احجز الآن", en: "Book Now", fr: "Réserver", tr: "Hemen rezervasyon yap", ur: "ابھی بُک کریں", ms: "Tempah Sekarang", ru: "Забронировать" })}</span>
            <CalendarCheck className="h-6 w-6" />
          </a>
        </div>

        {/* Trust Stats */}
        <div className="mt-20 grid gap-8 border-t border-white/20 pt-16 md:grid-cols-3">
          <div className="text-center">
            <div className="mb-3 text-5xl text-[#E7D3AF]">4.9⭐</div>
            <p className="text-xl text-white/80">{mzPick(__loc, { ar: "متوسط التقييم", en: "Average Rating", fr: "Note moyenne", tr: "Ortalama puan", ur: "اوسط ریٹنگ", ms: "Purata Penilaian", ru: "Средняя оценка" })}</p>
          </div>
          <div className="text-center">
            <div className="mb-3 text-5xl text-[#E7D3AF]">1,200+</div>
            <p className="text-xl text-white/80">{mzPick(__loc, { ar: "تقييم موثق", en: "Verified Reviews", fr: "Avis vérifiés", tr: "Doğrulanmış değerlendirmeler", ur: "تصدیق شدہ جائزے", ms: "Ulasan Disahkan", ru: "Проверенные отзывы" })}</p>
          </div>
          <div className="text-center">
            <div className="mb-3 text-5xl text-[#E7D3AF]">50,000+</div>
            <p className="text-xl text-white/80">{mzPick(__loc, { ar: "مستفيد", en: "Beneficiaries", fr: "Bénéficiaires", tr: "Yararlanan", ur: "مستفیدین", ms: "Penerima Manfaat", ru: "Гостей" })}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
