"use client";

import { pick as mzPick } from "@/i18n/locales";
import { useState } from "react";
import styles from "./HomeFaqSection.module.css";
import { ChevronDown, HelpCircle, ArrowLeft, ArrowRight } from "lucide-react";

export default function HomeFaqSection({ lang = "ar" }) {
  const isAr = lang === "ar";
  const [openIndexes, setOpenIndexes] = useState([0]); // first item open by default

  const faqs = [
    {
      question: mzPick(lang, { ar: "هل يمكن تخصيص الباقة أو الجولة؟", en: "Can packages or tours be customized?", fr: "Les forfaits ou les visites peuvent-ils être personnalisés ?", tr: "Paketler veya turlar kişiselleştirilebilir mi?", ur: "کیا پیکجز یا دوروں کو اپنی ضرورت کے مطابق بنایا جا سکتا ہے؟", ms: "Bolehkah pakej atau lawatan disesuaikan?", ru: "Можно ли настроить пакет или экскурсию под себя?" }),
      answer: mzPick(lang, { ar: "نعم، يمكن تعديل النقل والجولات وعدد الضيوف وبعض الخدمات الإضافية بحسب توفرها بالتواصل المباشر مع فريق الدعم.", en: "Yes, transportation, guided tours, group sizes, and optional add-ons can be customized based on availability by contacting our support team.", fr: "Oui, le transport, les visites guidées, la taille des groupes et les options supplémentaires peuvent être personnalisés selon les disponibilités en contactant notre équipe d'assistance.", tr: "Evet, destek ekibimizle iletişime geçerek ulaşım, rehberli turlar, grup büyüklüğü ve ek seçenekler müsaitliğe göre kişiselleştirilebilir.", ur: "جی ہاں، ہماری سپورٹ ٹیم سے رابطہ کر کے دستیابی کے مطابق ٹرانسپورٹ، گائیڈڈ دورے، گروپ کا سائز اور اضافی سہولیات اپنی ضرورت کے مطابق ترتیب دی جا سکتی ہیں۔", ms: "Ya, pengangkutan, lawatan berpandu, saiz kumpulan dan pilihan tambahan boleh disesuaikan mengikut ketersediaan dengan menghubungi pasukan sokongan kami.", ru: "Да, транспорт, экскурсии, размер группы и дополнительные услуги можно настроить в зависимости от наличия, связавшись с нашей службой поддержки." }),
    },
    {
      question: mzPick(lang, { ar: "ما هي سياسة الإلغاء والاسترجاع؟", en: "What is the cancellation and refund policy?", fr: "Quelle est la politique d'annulation et de remboursement ?", tr: "İptal ve iade politikası nedir?", ur: "منسوخی اور رقم کی واپسی کی پالیسی کیا ہے؟", ms: "Apakah polisi pembatalan dan bayaran balik?", ru: "Каковы условия отмены и возврата?" }),
      answer: mzPick(lang, { ar: "تختلف حسب التجربة المختارة، وتظهر السياسة بوضوح كامل قبل تأكيد الحجز. معظم الجولات تتيح الإلغاء المجاني حتى 24 ساعة قبل الموعد.", en: "Cancellation policies vary by experience and are clearly displayed before booking. Most tours offer free cancellation up to 24 hours prior.", fr: "Les conditions d'annulation varient selon l'expérience et sont clairement indiquées avant la réservation. La plupart des visites offrent une annulation gratuite jusqu'à 24 heures à l'avance.", tr: "İptal koşulları deneyime göre değişir ve rezervasyondan önce açıkça gösterilir. Çoğu tur 24 saat öncesine kadar ücretsiz iptal imkânı sunar.", ur: "منسوخی کی پالیسیاں ہر تجربے کے لحاظ سے مختلف ہیں اور بُکنگ سے پہلے واضح طور پر دکھائی جاتی ہیں۔ زیادہ تر دوروں میں 24 گھنٹے پہلے تک مفت منسوخی کی سہولت ہے۔", ms: "Polisi pembatalan berbeza mengikut pengalaman dan dipaparkan dengan jelas sebelum tempahan. Kebanyakan lawatan menawarkan pembatalan percuma sehingga 24 jam sebelumnya.", ru: "Условия отмены зависят от программы и чётко указаны до бронирования. Большинство экскурсий можно бесплатно отменить не позднее чем за 24 часа." }),
    },
    {
      question: mzPick(lang, { ar: "هل المرشد الصوتي متاح بعدة لغات؟", en: "Is the audio guide available in multiple languages?", fr: "Le guide audio est-il disponible en plusieurs langues ?", tr: "Sesli rehber birden fazla dilde mevcut mu?", ur: "کیا آڈیو گائیڈ کئی زبانوں میں دستیاب ہے؟", ms: "Adakah panduan audio tersedia dalam pelbagai bahasa?", ru: "Доступен ли аудиогид на нескольких языках?" }),
      answer: mzPick(lang, { ar: "نعم، يتوفر المحتوى بثماني لغات: العربية، والإنجليزية، والفرنسية، والتركية، والأردية، والملايوية، والروسية، والصومالية.", en: "Yes, our audio guide content is available in 8 languages: Arabic, English, French, Turkish, Urdu, Malay, Russian and Somali.", fr: "Oui, le contenu de notre guide audio est disponible en 8 langues : arabe, anglais, français, turc, ourdou, malais, russe et somali.", tr: "Evet, sesli rehber içeriğimiz 8 dilde mevcuttur: Arapça, İngilizce, Fransızca, Türkçe, Urduca, Malayca, Rusça ve Somalice.", ur: "جی ہاں، ہمارے آڈیو گائیڈ کا مواد 8 زبانوں میں دستیاب ہے: عربی، انگریزی، فرانسیسی، ترکی، اردو، مالے، روسی اور صومالی۔", ms: "Ya, kandungan panduan audio kami tersedia dalam 8 bahasa: Arab, Inggeris, Perancis, Turki, Urdu, Melayu, Rusia dan Somali.", ru: "Да, аудиогид доступен на 8 языках: арабском, английском, французском, турецком, урду, малайском, русском и сомалийском." }),
    },
    {
      question: mzPick(lang, { ar: "كيف أحصل على تأكيد الحجز وتفاصيل النقطة؟", en: "How do I receive my booking confirmation and meeting details?", fr: "Comment recevoir la confirmation de réservation et les informations de rendez-vous ?", tr: "Rezervasyon onayını ve buluşma bilgilerini nasıl alırım?", ur: "مجھے بُکنگ کی تصدیق اور ملاقات کی تفصیلات کیسے ملیں گی؟", ms: "Bagaimana saya menerima pengesahan tempahan dan butiran pertemuan?", ru: "Как я получу подтверждение и информацию о встрече?" }),
      answer: mzPick(lang, { ar: "يصلك التأكيد فورًا عبر البريد الإلكتروني ورسائل الواتساب، وتظهر جميع تفاصيل الرحلة ونقطة اللقاء داخل تطبيق مزار.", en: "You will receive an instant confirmation via email and WhatsApp, with complete meeting points and trip details stored directly in the Mzar app.", fr: "Vous recevez une confirmation immédiate par e-mail et WhatsApp, et tous les points de rendez-vous et détails du voyage sont enregistrés directement dans l'application Mzar.", tr: "E-posta ve WhatsApp ile anında onay alırsınız; buluşma noktaları ve tüm yolculuk ayrıntıları doğrudan Mzar uygulamasında saklanır.", ur: "آپ کو ای میل اور واٹس ایپ پر فوری تصدیق ملے گی، اور ملاقات کے مقامات اور سفر کی مکمل تفصیلات براہِ راست مزار ایپ میں محفوظ ہوں گی۔", ms: "Anda akan menerima pengesahan segera melalui e-mel dan WhatsApp, dengan tempat pertemuan dan butiran perjalanan lengkap disimpan terus dalam aplikasi Mzar.", ru: "Вы сразу получите подтверждение по электронной почте и в WhatsApp, а места встречи и все детали поездки сохранятся в приложении Mzar." }),
    },
  ];

  const toggleIndex = (index) => {
    setOpenIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <section className={styles.faqSection} id="faq">
      <div className={styles.container}>
        {/* Section Heading */}
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>
            {mzPick(lang, { ar: "الأسئلة الشائعة", en: "Frequently Asked Questions", fr: "Questions fréquentes", tr: "Sıkça sorulan sorular", ur: "عام سوالات", ms: "Soalan Lazim", ru: "Частые вопросы" })}
          </span>
          <h2 className={styles.title}>
            {mzPick(lang, { ar: "كل ما تحتاج معرفته قبل الحجز", en: "Everything You Need to Know Before Booking", fr: "Tout ce qu'il faut savoir avant de réserver", tr: "Rezervasyondan önce bilmeniz gereken her şey", ur: "بُکنگ سے پہلے جاننے کی تمام باتیں", ms: "Semua yang Perlu Diketahui Sebelum Menempah", ru: "Всё, что нужно знать перед бронированием" })}
          </h2>
        </div>

        {/* FAQ Accordion List */}
        <div className={styles.faqList}>
          {faqs.map((faq, index) => {
            const isOpen = openIndexes.includes(index);
            return (
              <div
                key={index}
                className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ""}`}
              >
                <button
                  type="button"
                  className={styles.faqQuestion}
                  onClick={() => toggleIndex(index)}
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>
                  <span
                    className={`${styles.faqToggleIcon} ${
                      isOpen ? styles.faqToggleIconOpen : ""
                    }`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </span>
                </button>
                {isOpen && (
                  <div className={styles.faqAnswer}>
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Link below FAQ to /faq page */}
        <div className={styles.faqAction}>
          <a href="/faq" className={styles.btnFaqLink}>
            <HelpCircle className="w-5 h-5" />
            <span>{mzPick(lang, { ar: "عرض جميع الأسئلة الشائعة", en: "View All FAQs", fr: "Voir toute la FAQ", tr: "Tüm SSS'yi görün", ur: "تمام عام سوالات دیکھیں", ms: "Lihat Semua Soalan Lazim", ru: "Все вопросы и ответы" })}</span>
            {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </a>
        </div>
      </div>
    </section>
  );
}
