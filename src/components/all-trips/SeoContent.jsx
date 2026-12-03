"use client";

import { pick as mzPick } from "@/i18n/locales";
import { MapPin, Star, Users } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export function SeoContent({ lang }) {
  const isAr = lang === "ar";

  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100">
      <div className="container mx-auto">
        <div
          ref={sectionRef}
          className={`
            relative overflow-hidden rounded-[24px] px-8 sm:px-12 lg:px-16 py-12 sm:py-14 lg:py-16
            transition-all duration-1000 ease-out
            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
          `}
          style={{
            backgroundColor: 'rgba(231, 211, 175, 0.12)',
          }}
        >
          {/* Decorative Background Icons */}
          <div className="absolute top-8 right-12 opacity-[0.05]">
            <MapPin className="w-24 h-24 text-[#867957]" strokeWidth={1} />
          </div>
          <div className="absolute bottom-12 left-16 opacity-[0.05]">
            <Star className="w-28 h-28 text-[#3C6652]" strokeWidth={1} />
          </div>
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 opacity-[0.04]">
            <Users className="w-32 h-32 text-[#867957]" strokeWidth={1} />
          </div>

          {/* Content */}
          <div className="relative z-10">
            {/* Title */}
            <h2
              className="text-3xl sm:text-4xl text-[#3C6652] mb-6 leading-relaxed"
              style={{
                
                fontWeight: 700,
                letterSpacing: '0.01em',
              }}
            >
              {mzPick(lang, { ar: 'أفضل الجولات السياحية في مكة والمدينة', en: 'Best Tours in Mecca and Medina', fr: "Les meilleures visites à La Mecque et à Médine", tr: "Mekke ve Medine'deki en iyi turlar", ur: "مکہ مکرمہ اور مدینہ منورہ کے بہترین دورے", ms: "Lawatan Terbaik di Makkah dan Madinah", ru: "Лучшие экскурсии по Мекке и Медине" })}
            </h2>

            {/* SEO Paragraph */}
            <p
              className="text-base sm:text-lg text-[#867957] leading-[170%]  max-w-4xl mx-auto sm:mx-0"
              style={{
                
                fontWeight: 400,
              }}
            >
              {mzPick(lang, { ar: `استكشف مجموعة واسعة من الجولات السياحية في مكة المكرمة والمدينة المنورة مع مرشدين معتمدين وتجارب
              ثقافية وروحانية فريدة. نقدم لك رحلات مصممة بعناية لتناسب جميع الزوار، سواء للزيارات الدينية أو الجولات
              التاريخية. احجز جولتك بسهولة وثقة مع Mzar وتمتع بتجربة لا تُنسى.`, en: `Explore a wide range of tours in Mecca and Medina with certified guides and unique cultural and spiritual experiences. We offer carefully designed trips to suit all visitors, whether for religious visits or historical tours. Book your tour easily and confidently with Mzar and enjoy an unforgettable experience.`, fr: `Découvrez un large choix de visites à La Mecque et à Médine avec des guides certifiés et des expériences culturelles et spirituelles uniques. Nos voyages sont soigneusement conçus pour tous les visiteurs, qu'il s'agisse de visites religieuses ou de circuits historiques. Réservez facilement et en toute confiance avec Mzar et vivez une expérience inoubliable.`, tr: `Sertifikalı rehberler ve eşsiz kültürel ve manevi deneyimlerle Mekke ve Medine'de geniş bir tur yelpazesini keşfedin. Dinî ziyaretler veya tarihî turlar için tüm ziyaretçilere uygun, özenle tasarlanmış geziler sunuyoruz. Turunuzu Mzar ile kolayca ve güvenle rezerve edin ve unutulmaz bir deneyim yaşayın.`, ur: `مصدقہ گائیڈز اور منفرد ثقافتی و روحانی تجربات کے ساتھ مکہ مکرمہ اور مدینہ منورہ میں دوروں کی وسیع رینج دیکھیں۔ ہم ہر زائر کے لیے احتیاط سے تیار کیے گئے سفر پیش کرتے ہیں، چاہے دینی زیارت ہو یا تاریخی دورہ۔ مزار کے ساتھ آسانی اور اعتماد سے اپنا دورہ بُک کریں اور ایک یادگار تجربہ حاصل کریں۔`, ms: `Terokai pelbagai lawatan di Makkah dan Madinah bersama pemandu bertauliah serta pengalaman budaya dan kerohanian yang unik. Kami menawarkan perjalanan yang direka teliti untuk semua pengunjung, sama ada lawatan keagamaan atau sejarah. Tempah lawatan anda dengan mudah dan yakin bersama Mzar dan nikmati pengalaman yang tidak dapat dilupakan.`, ru: `Широкий выбор экскурсий по Мекке и Медине с сертифицированными гидами и уникальными культурными и духовными впечатлениями. Мы продумали поездки для всех гостей — будь то религиозное посещение или исторический тур. Бронируйте легко и уверенно с Mzar и получите незабываемые впечатления.` })}
            </p>

            {/* Optional: Trust Indicators */}
            <div className="mt-8 flex flex-wrap justify-start gap-6 text-sm">
              <div className="flex items-center gap-2 text-[#3C6652]">
                <div className="w-8 h-8 rounded-full bg-[#3C6652]/10 flex items-center justify-center">
                  <Star className="w-4 h-4 text-[#3C6652]" />
                </div>
                <span >
                  {mzPick(lang, { ar: 'مرشدين معتمدين', en: 'Certified Guides', fr: "Guides certifiés", tr: "Sertifikalı rehberler", ur: "مصدقہ گائیڈز", ms: "Pemandu Bertauliah", ru: "Сертифицированные гиды" })}
                </span>
              </div>

              <div className="flex items-center gap-2 text-[#3C6652]">
                <div className="w-8 h-8 rounded-full bg-[#3C6652]/10 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-[#3C6652]" />
                </div>
                <span >
                  {mzPick(lang, { ar: 'جولات متنوعة', en: 'Diverse Tours', fr: "Des visites variées", tr: "Çeşitli turlar", ur: "مختلف دورے", ms: "Lawatan Pelbagai", ru: "Разнообразные экскурсии" })}
                </span>
              </div>

              <div className="flex items-center gap-2 text-[#3C6652]">
                <div className="w-8 h-8 rounded-full bg-[#3C6652]/10 flex items-center justify-center">
                  <Users className="w-4 h-4 text-[#3C6652]" />
                </div>
                <span >
                  {mzPick(lang, { ar: 'حجز سهل وآمن', en: 'Easy and Secure Booking', fr: "Réservation simple et sécurisée", tr: "Kolay ve güvenli rezervasyon", ur: "آسان اور محفوظ بُکنگ", ms: "Tempahan Mudah & Selamat", ru: "Простое и безопасное бронирование" })}
                </span>
              </div>
            </div>
          </div>

          {/* Decorative Corner Accent */}
          <div className="absolute top-0 left-0 w-20 h-20 opacity-20">
            <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-[#867957] rounded-tl-[12px]" />
          </div>
          <div className="absolute bottom-0 right-0 w-20 h-20 opacity-20">
            <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-[#867957] rounded-br-[12px]" />
          </div>
        </div>
      </div>
    </section>
  );
}