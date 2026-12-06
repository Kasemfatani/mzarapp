"use client";

import { pick as mzPick } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";
import { Headphones, MessageCircle, Phone } from 'lucide-react';



export function ContactOptions( { isAr }) {
	const __loc = useMzLocale();

  const contactOptions = [
  // {
  //   icon: Headphones,
  //   title: isAr ? 'الدعم الفوري' : 'Instant Support',
  //   description: isAr ? 'تواصل مباشرة مع فريق الدعم عبر القنوات الرسمية.' : 'Direct contact with the support team through official channels.',
  //   buttonText: isAr ? 'الدردشة الآن' : 'Chat Now',
  //   color: 'green',
  //   action: () => console.log('Open live chat'),
  // },
  {
    icon: MessageCircle,
    title: mzPick(__loc, { ar: 'واتساب', en: 'WhatsApp' }),
    description: mzPick(__loc, { ar: 'احصل على رد سريع على استفسارك عبر واتساب.', en: 'Get quick responses to your inquiries via WhatsApp.', fr: "Obtenez des réponses rapides à vos questions via WhatsApp.", tr: "Sorularınıza WhatsApp üzerinden hızlı yanıt alın.", ur: "واٹس ایپ کے ذریعے اپنے سوالات کے فوری جوابات حاصل کریں۔", ms: "Dapatkan jawapan pantas untuk pertanyaan anda melalui WhatsApp.", ru: "Быстрые ответы на вопросы в WhatsApp." }),
    buttonText: mzPick(__loc, { ar: 'راسلنا على واتساب', en: 'Message Us on WhatsApp', fr: "Écrivez-nous sur WhatsApp", tr: "WhatsApp'tan bize yazın", ur: "واٹس ایپ پر پیغام بھیجیں", ms: "Hantar Mesej di WhatsApp", ru: "Написать в WhatsApp" }),
    color: 'gold',
    action: () => window.open('https://wa.me/+966580121025', '_blank'),
  },
  {
    icon: Phone,
    title: mzPick(__loc, { ar: 'اتصال هاتفي', en: 'Phone Call', fr: "Appel téléphonique", tr: "Telefonla arama", ur: "فون کال", ms: "Panggilan Telefon", ru: "Звонок" }),
    description: '+966580121025 ',
    caption: mzPick(__loc, { ar: 'يومياً من 9:00 صباحاً حتى 11:00 مساءً. ', en: 'Daily from 9:00 AM to 11:00 PM ', fr: "Tous les jours de 9 h à 23 h ", tr: "Her gün 09:00 - 23:00 ", ur: "روزانہ صبح 9 بجے سے رات 11 بجے تک ", ms: "Setiap hari dari 9:00 pagi hingga 11:00 malam ", ru: "Ежедневно с 9:00 до 23:00 " }),
    buttonText: mzPick(__loc, { ar: 'اتصل الآن', en: 'Call Now', fr: "Appeler", tr: "Hemen ara", ur: "ابھی کال کریں", ms: "Hubungi Sekarang", ru: "Позвонить" }),
    color: 'green',
    action: () => window.location.href = 'tel:+966580121025',
  },
];

  return (
    <section className="bg-white py-20 md:py-28" >
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 ">
          {contactOptions.map((option, index) => {
            const Icon = option.icon;
            const bgColor = option.color === 'green' ? 'bg-[#0d5940]' : 'bg-[#c9a961]';
            const hoverBg = option.color === 'green' ? 'hover:bg-[#116149]' : 'hover:bg-[#e5d4a8]';
            const iconBg = option.color === 'green' ? 'bg-[#f5f2ed]' : 'bg-[#0d5940]/10';
            const iconColor = option.color === 'green' ? 'text-[#c9a961]' : 'text-[#c9a961]';
            
            return (
              <div
                key={index}
                className="group flex cursor-pointer flex-col items-center rounded-3xl border-2 border-[#e2e8f0] bg-white p-10 text-center transition-all duration-300 hover:-translate-y-2 hover:border-[#c9a961] hover:shadow-2xl"
                onClick={option.action}
              >
                <div className={`mb-6 flex h-20 w-20 items-center justify-center rounded-2xl ${iconBg}`}>
                  <Icon className={`h-10 w-10 ${iconColor}`} strokeWidth={2.5} />
                </div>
                
                <h3 className="mb-3 text-3xl text-[#0d5940]">
                  {option.title}
                </h3>
                
                <p className="mb-2 text-xl text-[#4a5568]">
                  {option.description}
                </p>
                
                {option.caption && (
                  <p className="mb-6 text-lg text-[#718096]">
                    {option.caption}
                  </p>
                )}
                
                <button
                  className={`mt-auto w-full rounded-full ${bgColor} px-8 py-4 text-xl text-white transition-all duration-300 ${hoverBg}`}
                >
                  {option.buttonText}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
