"use client";

import { pick as mzPick } from "@/i18n/locales";
import styles from "./UmrahPackagesDiffExplainer.module.css";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function UmrahPackagesDiffExplainer({ lang = "ar" }) {
  const isAr = lang === "ar";

  return (
    <section className={styles.explainerSection}>
      <div className={styles.container}>
        {/* Section Heading */}
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>
            {mzPick(lang, { ar: "الفرق ببساطة", en: "Simply the Difference", fr: "La différence, simplement", tr: "Fark, kısaca", ur: "فرق، آسان الفاظ میں", ms: "Perbezaannya", ru: "В чём разница" })}
          </span>
          <h2 className={styles.title}>
            {mzPick(lang, { ar: "الأساسية أم بلس؟", en: "Standard or Plus?", fr: "Standard ou Plus ?", tr: "Standart mı, Plus mı?", ur: "اسٹینڈرڈ یا پلس؟", ms: "Standard atau Plus?", ru: "Standard или Plus?" })}
          </h2>
        </div>

        {/* 2-Card Explainer Grid */}
        <div className={styles.versionExplainer}>
          {/* Card 1: Standard */}
          <article className={styles.explainerCard}>
            <span className={styles.versionIcon}>01</span>
            <h3>{mzPick(lang, { ar: "الباقة الأساسية", en: "Standard Package", fr: "Forfait Standard", tr: "Standart paket", ur: "اسٹینڈرڈ پیکج", ms: "Pakej Standard", ru: "Пакет Standard" })}</h3>
            <p>
              {mzPick(lang, { ar: "تشمل النقل والجولات والإرشاد والخدمات المشتركة في البرنامج، ولا تشمل الإقامة.", en: "Includes comprehensive transfers, guided tours, audio guidance, and hospitality; hotel accommodation is not included.", fr: "Comprend les transferts complets, les visites guidées, le guidage audio et l'hospitalité ; l'hébergement à l'hôtel n'est pas inclus.", tr: "Kapsamlı transferler, rehberli turlar, sesli rehberlik ve ikram dahildir; otel konaklaması dahil değildir.", ur: "اس میں مکمل ٹرانسفر، گائیڈڈ دورے، آڈیو رہنمائی اور مہمان نوازی شامل ہیں؛ ہوٹل میں قیام شامل نہیں۔", ms: "Termasuk pemindahan lengkap, lawatan berpandu, panduan audio dan layanan mesra; penginapan hotel tidak termasuk.", ru: "Включает все трансферы, экскурсии с гидом, аудиогид и гостеприимство; проживание в отеле не входит." })}
            </p>
            <a href="#packages" className={styles.explainerLink}>
              <span>{mzPick(lang, { ar: "اختر المدة المناسبة", en: "Choose Your Duration", fr: "Choisissez la durée", tr: "Sürenizi seçin", ur: "مدت منتخب کریں", ms: "Pilih Tempoh Anda", ru: "Выберите длительность" })}</span>
              {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </a>
          </article>

          {/* Card 2: Plus */}
          <article className={`${styles.explainerCard} ${styles.explainerCardPlus}`}>
            <span className={styles.versionIcon}>+</span>
            <h3>{mzPick(lang, { ar: "باقة بلس", en: "Plus Package", fr: "Forfait Plus", tr: "Plus paket", ur: "پلس پیکج", ms: "Pakej Plus", ru: "Пакет Plus" })}</h3>
            <p>
              {mzPick(lang, { ar: "كل خدمات الباقة الأساسية، بالإضافة إلى الإقامة في فندق 4 نجوم وتوزيع غرفة ثلاثية.", en: "All benefits of the Standard package, plus 4-star hotel lodging in triple room occupancy.", fr: "Tous les avantages du forfait Standard, plus l'hébergement en hôtel 4 étoiles en chambre triple.", tr: "Standart paketin tüm avantajları ve ayrıca üç kişilik odada 4 yıldızlı otel konaklaması.", ur: "اسٹینڈرڈ پیکج کی تمام سہولیات کے ساتھ ٹرپل کمرے میں 4 اسٹار ہوٹل میں قیام۔", ms: "Semua manfaat pakej Standard, ditambah penginapan hotel 4 bintang dalam bilik bertiga.", ru: "Всё, что в пакете Standard, плюс проживание в отеле 4* в трёхместном номере." })}
            </p>
            <a href="#packages" className={styles.explainerLink}>
              <span>{mzPick(lang, { ar: "قارن خيارات بلس", en: "Compare Plus Options", fr: "Comparer les options Plus", tr: "Plus seçeneklerini karşılaştırın", ur: "پلس کے انتخاب کا موازنہ کریں", ms: "Bandingkan Pilihan Plus", ru: "Сравнить варианты Plus" })}</span>
              {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
