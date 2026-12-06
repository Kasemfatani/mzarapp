"use client";

import { pick as mzPick } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";
import { MapPin, Mail, Phone, Clock } from 'lucide-react';


export default function CompanyInfo( { isAr }) {
	const __loc = useMzLocale();

  
const infoBlocks = [
  {
    icon: MapPin,
    title:  mzPick(__loc, { ar: 'العنوان', en: 'Address', fr: "Adresse", tr: "Adres", ur: "پتہ", ms: "Alamat", ru: "Адрес" }),
    content: mzPick(__loc, { ar: 'المملكة العربية السعودية - مكة المكرمة', en: 'Kingdom of Saudi Arabia – Makkah Al-Mukarramah ', fr: "Royaume d'Arabie saoudite – La Mecque ", tr: "Suudi Arabistan Krallığı – Mekke-i Mükerreme ", ur: "مملکتِ سعودی عرب – مکہ مکرمہ ", ms: "Kerajaan Arab Saudi – Makkah Al-Mukarramah ", ru: "Королевство Саудовская Аравия — Мекка " }),
  },
  {
    icon: Mail,
    title: mzPick(__loc, { ar: 'البريد الإلكتروني', en: 'Email', fr: "E-mail", tr: "E-posta", ur: "ای میل", ms: "E-mel", ru: "Эл. почта" }),
    content: 'contact@mzarapp.com',
    link: 'mailto:contact@mzarapp.com',
  },
  {
    icon: Phone,
    title: mzPick(__loc, { ar: 'الهاتف', en: 'Phone', fr: "Téléphone", tr: "Telefon", ur: "فون", ms: "Telefon", ru: "Телефон" }),
    content: '+966580121025',
    link: 'tel:+966580121025',
  },
  {
    icon: Clock,
    title: mzPick(__loc, { ar: 'ساعات العمل', en: 'Working Hours', fr: "Horaires", tr: "Çalışma saatleri", ur: "اوقاتِ کار", ms: "Waktu Operasi", ru: "Часы работы" }),
    content: mzPick(__loc, { ar: 'يوميًا من 9:00 صباحًا إلى 11:00 مساءً', en: 'Daily from 9:00 AM to 11:00 PM', fr: "Tous les jours de 9 h à 23 h", tr: "Her gün 09:00 - 23:00", ur: "روزانہ صبح 9 بجے سے رات 11 بجے تک", ms: "Setiap hari dari 9:00 pagi hingga 11:00 malam", ru: "Ежедневно с 9:00 до 23:00" }),
  },
];

  return (
    <section className="bg-[#f8f5f0] py-20 md:py-28" >
      <div className="container mx-auto max-w-6xl px-6 lg:px-8">
        <h2 className="mb-12 text-center text-4xl text-[#0d5940] md:text-5xl">
          {mzPick(__loc, { ar: 'معلومات التواصل', en: 'Contact Information', fr: "Coordonnées", tr: "İletişim bilgileri", ur: "رابطے کی معلومات", ms: "Maklumat Hubungan", ru: "Контактная информация" })}
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {infoBlocks.map((block, index) => {
            const Icon = block.icon;
            const content = block.link ? (
              <a
                href={block.link}
                className="text-xl text-[#4a5568] transition-colors hover:text-[#c9a961]"
              >
                {block.content}
              </a>
            ) : (
              <p className="text-xl text-[#4a5568]">{block.content}</p>
            );

            return (
              <div
                key={index}
                className="rounded-3xl bg-white p-8 text-center shadow-md transition-shadow duration-300 hover:shadow-lg"
              >
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0d5940]">
                  <Icon className="h-8 w-8 text-[#c9a961]" strokeWidth={2.5} />
                </div>
                <h3 className="mb-3 text-2xl text-[#0d5940]">
                  {block.title}
                </h3>
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
