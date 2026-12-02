"use client";

import { pick as mzPick } from "@/i18n/locales";
import styles from "./UmrahPackageMobileBottomBar.module.css";
import { MessageCircle } from "lucide-react";

export default function UmrahPackageMobileBottomBar({ lang = "ar", packageData = {} }) {
  const isAr = lang === "ar";
  const WHATSAPP_NUMBER = "966580121025";

  const {
    name = "",
    nameEn = "",
    duration = "",
    durationEn = "",
    pricing = {},
  } = packageData;

  const pkgTitle = isAr ? name : nameEn;
  const startPrice = pricing.madinah?.standard?.toLocaleString() || "—";

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    isAr
      ? `السلام عليكم، أود حجز ${name} (${duration}) والاستفسار عن الأسعار`
      : `Hello, I would like to book ${nameEn} (${durationEn}) and inquire about rates`
  )}`;

  return (
    <div className={styles.mobileBar}>
      <div className={styles.priceInfo}>
        <small>{mzPick(lang, { ar: "سعر الفرد يبدأ من", en: "Rate per person from", fr: "Tarif par personne à partir de", tr: "Kişi başı fiyat", ur: "فی فرد قیمت شروع از", ms: "Kadar seorang dari", ru: "Цена за человека от" })}</small>
        <strong>
          {startPrice}
          <em>{mzPick(lang, { ar: "ر.س", en: "SAR", fr: "SAR", tr: "SAR", ur: "ریال", ms: "SAR", ru: "SAR" })}</em>
        </strong>
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.btnMobileWhatsapp}
      >
        <MessageCircle className="w-4 h-4 text-[#25D366]" />
        <span>{mzPick(lang, { ar: "احجز عبر واتساب", en: "Book via WhatsApp", fr: "Réserver via WhatsApp", tr: "WhatsApp'tan rezervasyon", ur: "واٹس ایپ کے ذریعے بُک کریں", ms: "Tempah melalui WhatsApp", ru: "Забронировать в WhatsApp" })}</span>
      </a>
    </div>
  );
}
