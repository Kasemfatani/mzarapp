"use client";

import { pick as mzPick } from "@/i18n/locales";
import styles from "./TransportFaqSection.module.css";
import { ChevronDown } from "lucide-react";

export default function TransportFaqSection({ lang = "ar" }) {
  const isAr = lang === "ar";

  const faqs = [
    {
      q: mzPick(lang, { ar: "ماذا يحدث عند تأخر وصول الطائرة عن الموعد المحدد؟", en: "What happens if our flight arrival is delayed?", fr: "Que se passe-t-il si notre vol arrive en retard ?", tr: "Uçuşumuz gecikirse ne olur?", ur: "اگر ہماری پرواز تاخیر سے پہنچے تو کیا ہوگا؟", ms: "Bagaimana jika ketibaan penerbangan kami lewat?", ru: "Что будет, если наш рейс задержится?" }),
      a: mzPick(lang, { ar: "يتابع فريق العمليات رحلتكم بدقة عبر نظام تتبع الرحلات المباشر، ويتم تحديث وقت حضور السائق تلقائيًا ليتطابق مع موعد هبوط الطائرة الفعلي دون أي قلق.", en: "Our operations team monitors your flight live and adjusts the driver's pickup schedule automatically according to your actual touchdown time.", fr: "Notre équipe d'exploitation suit votre vol en temps réel et ajuste automatiquement l'heure de prise en charge du chauffeur selon votre heure d'atterrissage réelle.", tr: "Operasyon ekibimiz uçuşunuzu canlı takip eder ve sürücünün karşılama saatini gerçek iniş saatinize göre otomatik olarak ayarlar.", ur: "ہماری آپریشنز ٹیم آپ کی پرواز کو براہِ راست مانیٹر کرتی ہے اور اصل لینڈنگ کے وقت کے مطابق ڈرائیور کے پک اپ کا وقت خود بخود تبدیل کر دیتی ہے۔", ms: "Pasukan operasi kami memantau penerbangan anda secara langsung dan melaraskan jadual pengambilan pemandu secara automatik mengikut masa mendarat sebenar.", ru: "Наша команда следит за вашим рейсом в реальном времени и автоматически подстраивает время встречи под фактическое время посадки." }),
    },
    {
      q: mzPick(lang, { ar: "أين وكيف ألتقي بالسائق عند الخروج من صالة المطار؟", en: "Where and how do I meet the driver at the airport?", fr: "Où et comment retrouver le chauffeur à l'aéroport ?", tr: "Havalimanında sürücüyle nerede ve nasıl buluşurum?", ur: "ایئرپورٹ پر ڈرائیور سے کہاں اور کیسے ملوں؟", ms: "Di mana dan bagaimana saya bertemu pemandu di lapangan terbang?", ru: "Где и как встретиться с водителем в аэропорту?" }),
      a: mzPick(lang, { ar: "تصلك رسالة عبر واتساب مسبقًا تتضمن اسم ورقم هاتف السائق ورقم لوحة المركبة بالإضافة إلى تحديد دقيق لنقطة الالتقاء داخل صالة الوصول أو عند البوابة المحددة.", en: "You will receive a WhatsApp notification in advance with the driver's contact, vehicle details, and the designated meeting point inside the arrival hall.", fr: "Vous recevez à l'avance une notification WhatsApp avec le contact du chauffeur, les détails du véhicule et le point de rendez-vous dans le hall d'arrivée.", tr: "Sürücünün iletişim bilgileri, araç ayrıntıları ve geliş salonundaki buluşma noktasıyla birlikte önceden bir WhatsApp bildirimi alırsınız.", ur: "آپ کو پہلے سے واٹس ایپ پر اطلاع ملے گی جس میں ڈرائیور کا رابطہ نمبر، گاڑی کی تفصیلات اور آمد ہال میں ملاقات کی جگہ درج ہوگی۔", ms: "Anda akan menerima pemberitahuan WhatsApp lebih awal dengan nombor pemandu, butiran kenderaan dan tempat pertemuan di dewan ketibaan.", ru: "Заранее вы получите сообщение в WhatsApp с контактом водителя, данными автомобиля и местом встречи в зале прилёта." }),
    },
    {
      q: mzPick(lang, { ar: "هل تتوفر لديكم مركبات تتسع للمجموعات الكبيرة وحملات العمرة؟", en: "Are there vehicles suitable for large groups and Umrah campaigns?", fr: "Existe-t-il des véhicules adaptés aux grands groupes et aux groupes d'Omra ?", tr: "Büyük gruplar ve Umre kafileleri için uygun araçlar var mı?", ur: "کیا بڑے گروپس اور عمرہ قافلوں کے لیے موزوں گاڑیاں موجود ہیں؟", ms: "Adakah kenderaan yang sesuai untuk kumpulan besar dan rombongan Umrah?", ru: "Есть ли транспорт для больших групп и групп паломников?" }),
      a: mzPick(lang, { ar: "نعم، يتضمن أسطول مزار حافلات صغيرة تتسع لـ 18 راكبًا وحافلات سياحية VIP تتسع لـ 49 راكبًا مجهزة بمساحات تخزين سفلية واسعة لتلبية احتياجات كافة المجموعات.", en: "Yes, our fleet includes 18-passenger minibuses and 49-seater VIP luxury coaches equipped with ample luggage compartments.", fr: "Oui, notre flotte comprend des minibus de 18 places et des autocars VIP de luxe de 49 places dotés de grandes soutes à bagages.", tr: "Evet, filomuzda 18 kişilik minibüsler ve geniş bagaj bölmeli 49 koltuklu VIP lüks otobüsler bulunur.", ur: "جی ہاں، ہمارے بیڑے میں 18 مسافروں والی منی بسیں اور سامان کے کشادہ خانوں والی 49 نشستوں کی VIP لگژری کوچز شامل ہیں۔", ms: "Ya, armada kami termasuk bas mini 18 penumpang dan bas mewah VIP 49 tempat duduk dengan ruang bagasi yang luas.", ru: "Да, в нашем автопарке есть 18-местные микроавтобусы и 49-местные VIP-автобусы с вместительными багажными отделениями." }),
    },
    {
      q: mzPick(lang, { ar: "هل يمكن طلب تجهيزات خاصة مثل كراسي الأطفال أو كراسي ذوي الإعاقة؟", en: "Can we request special amenities like child seats or wheelchairs?", fr: "Pouvons-nous demander des équipements spéciaux comme des sièges enfants ou des fauteuils roulants ?", tr: "Çocuk koltuğu veya tekerlekli sandalye gibi özel talepte bulunabilir miyiz?", ur: "کیا ہم بچوں کی سیٹ یا وہیل چیئر جیسی خصوصی سہولیات کی درخواست کر سکتے ہیں؟", ms: "Bolehkah kami meminta kemudahan khas seperti tempat duduk kanak-kanak atau kerusi roda?", ru: "Можно ли заказать детские кресла или инвалидную коляску?" }),
      a: mzPick(lang, { ar: "بكل تأكيد، يمكنكم طلب كراسي الأطفال، كراسي كبار السن وذوي الإعاقة، أو لوحات الاستقبال الخاصة عند التواصل مع فريق الدعم أثناء ترتيب الحجز.", en: "Certainly, child safety seats, wheelchair assistance, or personalized signboards can be easily arranged upon request during booking.", fr: "Bien sûr, des sièges enfants, une assistance en fauteuil roulant ou des pancartes personnalisées peuvent être facilement organisés sur demande lors de la réservation.", tr: "Elbette, rezervasyon sırasında talep ederek çocuk güvenlik koltuğu, tekerlekli sandalye desteği veya kişiye özel karşılama tabelası kolayca ayarlanabilir.", ur: "یقیناً، بُکنگ کے وقت درخواست پر بچوں کی حفاظتی سیٹ، وہیل چیئر کی معاونت یا نام والے استقبالیہ بورڈ کا آسانی سے انتظام کیا جا سکتا ہے۔", ms: "Sudah tentu, tempat duduk keselamatan kanak-kanak, bantuan kerusi roda atau papan tanda nama boleh diatur dengan mudah atas permintaan semasa tempahan.", ru: "Конечно, детские автокресла, помощь с инвалидной коляской или табличку с именем можно легко заказать при бронировании." }),
    },
  ];

  return (
    <section className={styles.faqSection}>
      <div className={styles.container}>
        {/* Section Heading */}
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>
            {mzPick(lang, { ar: "أسئلة عن الخدمة", en: "Frequently Asked Questions", fr: "Questions fréquentes", tr: "Sıkça sorulan sorular", ur: "عام سوالات", ms: "Soalan Lazim", ru: "Частые вопросы" })}
          </span>
          <h2 className={styles.title}>
            {mzPick(lang, { ar: "كل ما تحتاج معرفته عن التنقل", en: "Everything You Need to Know", fr: "Tout ce que vous devez savoir", tr: "Bilmeniz gereken her şey", ur: "وہ سب جو آپ کو جاننا چاہیے", ms: "Semua yang Perlu Anda Tahu", ru: "Всё, что нужно знать" })}
          </h2>
        </div>

        {/* FAQ List */}
        <div className={styles.faqList}>
          {faqs.map((faq, index) => (
            <details key={index} className={styles.faqItem}>
              <summary className={styles.faqQuestion}>
                <span>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 ${styles.chevronIcon}`} />
              </summary>
              <p className={styles.faqAnswer}>{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
