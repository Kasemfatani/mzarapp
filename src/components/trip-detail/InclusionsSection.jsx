"use client";

import { pick as mzPick } from "@/i18n/locales";
import { CheckCircle2, XCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function InclusionsSection({ lang , data }) {
  
  const isAr = lang === "ar";

  const included = mzPick(lang, { ar: [
    'مرشد سياحي معتمد ومتحدث بلغات متعددة',
    'نقل مريح ومكيف من وإلى الفندق',
    'ضيافة خفيفة ومياه معدنية طوال الرحلة',
    'دخول جميع المواقع والأماكن المقدسة',
    'سماعات لاسلكية للاستماع للمرشد بوضوح',
    'تأمين شامل على المجموعة'
  ], en: [
    'Certified multilingual tour guide',
    'Comfortable air-conditioned transport to and from the hotel',
    'Light refreshments and mineral water throughout the trip',
    'Entry to all holy sites and places',
    'Wireless headsets for clear guide listening',
    'Comprehensive group insurance'
  ], fr: [
    "Guide touristique certifié multilingue",
    "Transport climatisé confortable depuis et vers l'hôtel",
    "Rafraîchissements légers et eau minérale tout au long du voyage",
    "Accès à tous les lieux et sites saints",
    "Casques sans fil pour bien entendre le guide",
    "Assurance de groupe complète"
  ], tr: [
    "Çok dilli sertifikalı tur rehberi",
    "Otelden gidiş-dönüş konforlu klimalı ulaşım",
    "Yolculuk boyunca hafif ikramlar ve maden suyu",
    "Tüm kutsal mekânlara ve yerlere giriş",
    "Rehberi net dinlemek için kablosuz kulaklıklar",
    "Kapsamlı grup sigortası"
  ], ur: [
    "کثیر لسانی مصدقہ ٹور گائیڈ",
    "ہوٹل سے آنے جانے کے لیے آرام دہ ایئر کنڈیشنڈ ٹرانسپورٹ",
    "پورے سفر میں ہلکی تواضع اور منرل واٹر",
    "تمام مقدس مقامات تک رسائی",
    "گائیڈ کو واضح سننے کے لیے وائرلیس ہیڈسیٹس",
    "جامع گروپ انشورنس"
  ], ms: [
    "Pemandu pelancong bertauliah pelbagai bahasa",
    "Pengangkutan berhawa dingin yang selesa ke dan dari hotel",
    "Minuman ringan dan air mineral sepanjang perjalanan",
    "Masuk ke semua tempat dan lokasi suci",
    "Set kepala tanpa wayar untuk mendengar pemandu dengan jelas",
    "Insurans kumpulan menyeluruh"
  ], ru: [
    "Сертифицированный гид, говорящий на нескольких языках",
    "Комфортный трансфер с кондиционером от отеля и обратно",
    "Лёгкие закуски и минеральная вода в пути",
    "Посещение всех священных мест",
    "Беспроводные наушники, чтобы хорошо слышать гида",
    "Полная групповая страховка"
  ] });

  const notIncluded = mzPick(lang, { ar: [
    'المشتريات والهدايا الشخصية',
    'وجبات إضافية غير مذكورة',
    'الإقامة الفندقية',
    'تذاكر الطيران'
  ], en: [
    'Personal purchases and gifts',
    'Additional meals not mentioned',
    'Hotel accommodation',
    'Air tickets'
  ], fr: [
    "Achats personnels et cadeaux",
    "Repas supplémentaires non mentionnés",
    "Hébergement à l'hôtel",
    "Billets d'avion"
  ], tr: [
    "Kişisel alışveriş ve hediyeler",
    "Belirtilmeyen ek yemekler",
    "Otel konaklaması",
    "Uçak biletleri"
  ], ur: [
    "ذاتی خریداری اور تحائف",
    "اضافی کھانا جو درج نہیں",
    "ہوٹل میں قیام",
    "ہوائی ٹکٹ"
  ], ms: [
    "Pembelian peribadi dan hadiah",
    "Makanan tambahan yang tidak dinyatakan",
    "Penginapan hotel",
    "Tiket penerbangan"
  ], ru: [
    "Личные покупки и подарки",
    "Дополнительное питание, не указанное в программе",
    "Проживание в отеле",
    "Авиабилеты"
  ] });

  return (
    <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
      {/* Included */}
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-br from-green-50 to-emerald-50/30 rounded-[20px] p-8 border-2 border-green-200/50"
      >
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 360 }}
            transition={{ duration: 0.5 }}
            className="w-14 h-14 rounded-[18px] bg-gradient-to-br from-green-600 to-emerald-600 flex items-center justify-center shadow-md"
          >
            <CheckCircle2 className="w-7 h-7 text-white" />
          </motion.div>
          <h3 className="text-[24px] leading-[1.3] text-[#0f3d2e]">{mzPick(lang, { ar: "يشمل", en: "Included", fr: "Inclus", tr: "Dahil", ur: "شامل", ms: "Termasuk", ru: "Включено" })}</h3>
        </div>

        {/* List */}
        <div className="space-y-4">
          {data.consists.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex items-start gap-4"
            >
              <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <span className="text-[16px] leading-[1.7] text-gray-700  flex-1">{item.title}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Not Included */}
      <motion.div 
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-br from-gray-50 to-slate-50/30 rounded-[20px] p-8 border-2 border-gray-200/50"
      >
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 360 }}
            transition={{ duration: 0.5 }}
            className="w-14 h-14 rounded-[18px] bg-gradient-to-br from-gray-500 to-slate-500 flex items-center justify-center shadow-md"
          >
            <XCircle className="w-7 h-7 text-white" />
          </motion.div>
          <h3 className="text-[24px] leading-[1.3] text-[#0f3d2e]">{mzPick(lang, { ar: "لا يشمل", en: "Not Included", fr: "Non inclus", tr: "Dahil değil", ur: "شامل نہیں", ms: "Tidak Termasuk", ru: "Не включено" })}</h3>
        </div>

        {/* List */}
        <div className="space-y-4">
          {data.unconsists.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex items-start gap-4"
            >
              <XCircle className="w-6 h-6 text-gray-500 flex-shrink-0 mt-0.5" />
              <span className="text-[16px] leading-[1.7] text-gray-600  flex-1">{item.title}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}