"use client";

import { pick as mzPick } from "@/i18n/locales";
import styles from "./AirportMeetGreetSection.module.css";
import { Check } from "lucide-react";

export default function AirportMeetGreetSection({ lang = "ar" }) {
  const isAr = lang === "ar";

  const benefits = mzPick(lang, { ar: [
        "متابعة موعد الوصول والتأخير",
        "لوحة استقبال باسم الضيف عند الطلب",
        "مساعدة في تحميل الحقائب",
        "بيانات السائق والمركبة قبل الموعد",
        "نقطة لقاء واضحة ودعم عبر واتساب",
      ], en: [
        "Flight arrival & delay tracking",
        "Welcome signboard with guest name",
        "Luggage loading assistance",
        "Driver & vehicle info sent in advance",
        "Clear meeting point & WhatsApp support",
      ], fr: [
        "Suivi des arrivées et des retards de vol",
        "Pancarte d'accueil au nom du client",
        "Aide au chargement des bagages",
        "Informations sur le chauffeur et le véhicule envoyées à l'avance",
        "Point de rendez-vous clair et assistance WhatsApp",
      ], tr: [
        "Uçuş varış ve gecikme takibi",
        "Misafir adıyla karşılama tabelası",
        "Bagaj yükleme yardımı",
        "Sürücü ve araç bilgileri önceden gönderilir",
        "Net buluşma noktası ve WhatsApp desteği",
      ], ur: [
        "پرواز کی آمد اور تاخیر کی نگرانی",
        "مہمان کے نام کے ساتھ استقبالیہ بورڈ",
        "سامان رکھنے میں مدد",
        "ڈرائیور اور گاڑی کی معلومات پہلے سے بھیجی جاتی ہیں",
        "واضح ملاقات کی جگہ اور واٹس ایپ سپورٹ",
      ], ms: [
        "Pemantauan ketibaan & kelewatan penerbangan",
        "Papan tanda sambutan dengan nama tetamu",
        "Bantuan memuatkan bagasi",
        "Maklumat pemandu & kenderaan dihantar lebih awal",
        "Tempat pertemuan jelas & sokongan WhatsApp",
      ], ru: [
        "Отслеживание прилёта и задержек рейса",
        "Табличка с именем гостя",
        "Помощь с багажом",
        "Данные водителя и автомобиля заранее",
        "Понятное место встречи и поддержка в WhatsApp",
      ] });

  return (
    <section className={styles.airportSection}>
      <div className={styles.container}>
        {/* Single Enclosed Card */}
        <div className={styles.airportServiceCard}>
          {/* Content (First in DOM / RTL Start) */}
          <div className={styles.airportContent}>
            <span className={styles.eyebrow}>
              {mzPick(lang, { ar: "استقبال المطار دون قلق", en: "Hassle-Free Airport Reception", fr: "Un accueil à l'aéroport sans tracas", tr: "Zahmetsiz havalimanı karşılama", ur: "بے فکر ایئرپورٹ استقبال", ms: "Sambutan Lapangan Terbang Tanpa Kerumitan", ru: "Встреча в аэропорту без хлопот" })}
            </span>

            <h2 className={styles.title}>
              {mzPick(lang, { ar: "من بوابة الوصول إلى مركبتك بوضوح", en: "From Arrival Gate to Your Vehicle Seamlessly", fr: "De la porte d'arrivée à votre véhicule, en toute fluidité", tr: "Geliş kapısından aracınıza sorunsuzca", ur: "آمد کے دروازے سے آپ کی گاڑی تک آسانی سے", ms: "Dari Pintu Ketibaan ke Kenderaan Anda dengan Lancar", ru: "От выхода из зоны прилёта до автомобиля — без забот" })}
            </h2>

            <p className={styles.description}>
              {mzPick(lang, { ar: "نتابع موعد وصول الرحلة ونرسل بيانات السائق ونقطة اللقاء مسبقًا، لتبدأ رحلتك بهدوء.", en: "We track flight arrival times and share driver and meeting point details in advance, so you start your journey with ease.", fr: "Nous suivons l'heure d'arrivée des vols et communiquons à l'avance les informations sur le chauffeur et le point de rendez-vous, pour que votre voyage commence sereinement.", tr: "Uçuş varış saatlerini takip ediyor, sürücü ve buluşma noktası bilgilerini önceden paylaşıyoruz; böylece yolculuğunuza rahatça başlarsınız.", ur: "ہم پرواز کی آمد کے اوقات پر نظر رکھتے ہیں اور ڈرائیور اور ملاقات کی جگہ کی تفصیل پہلے سے بتا دیتے ہیں، تاکہ آپ کا سفر آسانی سے شروع ہو۔", ms: "Kami memantau masa ketibaan penerbangan dan berkongsi butiran pemandu serta tempat pertemuan lebih awal, supaya anda memulakan perjalanan dengan mudah.", ru: "Мы отслеживаем прилёт рейса и заранее сообщаем данные водителя и место встречи, чтобы поездка началась спокойно." })}
            </p>

            {/* 2-Column Benefits Grid */}
            <ul className={styles.benefitsGrid}>
              {benefits.map((benefit, index) => (
                <li key={index} className={styles.benefitPill}>
                  <Check className={`w-4 h-4 ${styles.checkIcon}`} />
                  <span>{benefit}</span>
                  
                </li>
              ))}
            </ul>
          </div>

          {/* Visual with Airplane Wing in Clouds (Second in DOM) */}
          <div className={styles.airportVisual}>
            <span className={styles.flightBadge}>
              {mzPick(lang, { ar: "SV 1048 · في الموعد", en: "SV 1048 · On Time", fr: "SV 1048 · À l'heure", tr: "SV 1048 · Zamanında", ur: "SV 1048 · بروقت", ms: "SV 1048 · Tepat Masa", ru: "SV 1048 · по расписанию" })}
            </span>

            <div className={styles.meetingSign}>
              <small>{mzPick(lang, { ar: "مرحبًا بكم", en: "Welcome", fr: "Bienvenue", tr: "Hoş geldiniz", ur: "خوش آمدید", ms: "Selamat datang", ru: "Добро пожаловать" })}</small>
              <strong>{mzPick(lang, { ar: "ضيف مزار", en: "Mzar Guest", fr: "Invité Mzar", tr: "Mzar misafiri", ur: "مزار کے مہمان", ms: "Tetamu Mzar", ru: "Гость Mzar" })}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
