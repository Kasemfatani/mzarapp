"use client";

import { pick as mzPick } from "@/i18n/locales";
import styles from "./SanctuaryWhyMzarSection.module.css";
import { Sparkles, BadgeCheck, Globe, Clock, Users, MessageCircle } from "lucide-react";

export default function SanctuaryWhyMzarSection({ lang = "ar" }) {
  const isAr = lang === "ar";

  const features = [
    {
      featured: true,
      icon: <Sparkles className="w-6 h-6" />,
      title: mzPick(lang, { ar: "محتوى موثوق", en: "Authentic Content", fr: "Un contenu authentique", tr: "Sahih içerik", ur: "مستند مواد", ms: "Kandungan Sahih", ru: "Достоверный контент" }),
      desc: mzPick(lang, { ar: "مادة تاريخية وثقافية مصممة لتقديم المعلومة بوضوح وعمق دون إطالة.", en: "Curated historical and religious insights designed to deliver depth and spiritual clarity.", fr: "Des éclairages historiques et religieux soigneusement choisis pour offrir profondeur et clarté spirituelle.", tr: "Derinlik ve manevi berraklık sağlamak için özenle seçilmiş tarihî ve dinî bilgiler.", ur: "احتیاط سے منتخب تاریخی اور دینی معلومات جو گہرائی اور روحانی وضاحت فراہم کرتی ہیں۔", ms: "Pandangan sejarah dan keagamaan yang dipilih teliti untuk memberi kedalaman dan kejelasan rohani.", ru: "Тщательно отобранные исторические и религиозные сведения для глубины и духовной ясности." }),
    },
    {
      featured: false,
      icon: <BadgeCheck className="w-6 h-6" />,
      title: mzPick(lang, { ar: "مرشدون مرخصون", en: "Licensed Guides", fr: "Guides agréés", tr: "Lisanslı rehberler", ur: "لائسنس یافتہ گائیڈز", ms: "Pemandu Berlesen", ru: "Лицензированные гиды" }),
      desc: mzPick(lang, { ar: "مرشدون سياحيون مؤهلون ومعتمدون لقيادة التجربة والإجابة عن أسئلة الزوار.", en: "Officially certified tour guides qualified to lead the journey and engage with guests.", fr: "Des guides officiellement certifiés, qualifiés pour mener le voyage et échanger avec les visiteurs.", tr: "Yolculuğu yönetmek ve misafirlerle etkileşim kurmak için yetkin, resmî sertifikalı tur rehberleri.", ur: "سرکاری طور پر مصدقہ گائیڈز جو سفر کی قیادت اور مہمانوں سے بات چیت کی اہلیت رکھتے ہیں۔", ms: "Pemandu pelancong bertauliah rasmi yang berkelayakan memimpin perjalanan dan berinteraksi dengan tetamu.", ru: "Официально сертифицированные гиды, умеющие вести группу и общаться с гостями." }),
    },
    {
      featured: false,
      icon: <Globe className="w-6 h-6" />,
      title: mzPick(lang, { ar: "ثماني لغات عالمية", en: "8 Global Languages", fr: "8 langues internationales", tr: "8 dünya dili", ur: "8 عالمی زبانیں", ms: "8 Bahasa Global", ru: "8 мировых языков" }),
      desc: mzPick(lang, { ar: "محتوى رقمي صوتي ونصي ذكي يساعد أفراد العائلة على الاستماع بلغتهم المفضلة.", en: "Smart digital audio and text guide enabling international visitors to listen in their native tongue.", fr: "Un guide numérique intelligent audio et texte permettant aux visiteurs internationaux d'écouter dans leur langue maternelle.", tr: "Uluslararası ziyaretçilerin kendi ana dillerinde dinlemesini sağlayan akıllı dijital sesli ve yazılı rehber.", ur: "اسمارٹ ڈیجیٹل آڈیو اور تحریری گائیڈ جو غیر ملکی زائرین کو اپنی مادری زبان میں سننے کی سہولت دیتا ہے۔", ms: "Panduan audio dan teks digital pintar yang membolehkan pengunjung antarabangsa mendengar dalam bahasa ibunda mereka.", ru: "Умный цифровой аудио- и текстовый гид, позволяющий иностранным гостям слушать на родном языке." }),
    },
    {
      featured: false,
      icon: <Clock className="w-6 h-6" />,
      title: mzPick(lang, { ar: "تنظيم دقيق وواضح", en: "Seamless Organization", fr: "Une organisation sans accroc", tr: "Kusursuz organizasyon", ur: "بہترین انتظام", ms: "Organisasi Lancar", ru: "Чёткая организация" }),
      desc: mzPick(lang, { ar: "نقاط لقاء واضحة وجداول زمنية محددة لتبدأ الجولة وتنتهي بأعلى درجات الراحة.", en: "Defined meeting spots and punctual schedules ensuring a smooth, stress-free experience.", fr: "Des points de rendez-vous définis et des horaires ponctuels pour une expérience fluide et sereine.", tr: "Belirli buluşma noktaları ve dakik saatlerle sorunsuz, stressiz bir deneyim.", ur: "طے شدہ ملاقات کے مقامات اور وقت کی پابندی، تاکہ تجربہ آسان اور بے فکر رہے۔", ms: "Tempat pertemuan yang ditetapkan dan jadual yang tepat untuk pengalaman yang lancar dan tenang.", ru: "Определённые места встречи и точное расписание для спокойной поездки без хлопот." }),
    },
    {
      featured: false,
      icon: <Users className="w-6 h-6" />,
      title: mzPick(lang, { ar: "مناسبة للجميع", en: "Suitable for All", fr: "Adapté à tous", tr: "Herkes için uygun", ur: "سب کے لیے موزوں", ms: "Sesuai untuk Semua", ru: "Подходит всем" }),
      desc: mzPick(lang, { ar: "تجربة ملائمة للأفراد والعائلات والمجموعات من مختلف الأعمار والاهتمامات.", en: "Comfortably tailored for individuals, families, and tour groups of all backgrounds.", fr: "Conçu pour le confort des individus, des familles et des groupes de tous horizons.", tr: "Her kesimden bireyler, aileler ve tur grupları için rahatça uyarlanmış.", ur: "ہر پس منظر کے افراد، خاندانوں اور گروپس کے لیے آرام سے ترتیب دیا گیا۔", ms: "Disesuaikan dengan selesa untuk individu, keluarga dan kumpulan pelancong dari pelbagai latar belakang.", ru: "Удобно для индивидуальных гостей, семей и групп любого происхождения." }),
    },
    {
      featured: false,
      icon: <MessageCircle className="w-6 h-6" />,
      title: mzPick(lang, { ar: "دعم مباشر على مدار الساعة", en: "24/7 Direct Support", fr: "Assistance directe 24 h/24, 7 j/7", tr: "7/24 doğrudan destek", ur: "24/7 براہِ راست معاونت", ms: "Sokongan Langsung 24/7", ru: "Прямая поддержка 24/7" }),
      desc: mzPick(lang, { ar: "فريق مزار متاح عبر واتساب لمساعدتك والإجابة عن كافة استفساراتك قبل وأثناء الجولة.", en: "Mzar's dedicated team is readily available via WhatsApp before, during, and after your tour.", fr: "L'équipe dédiée de Mzar est disponible sur WhatsApp avant, pendant et après votre visite.", tr: "Mzar'ın özel ekibi turunuzdan önce, tur sırasında ve sonrasında WhatsApp'tan ulaşılabilir.", ur: "مزار کی مخصوص ٹیم دورے سے پہلے، دوران اور بعد میں واٹس ایپ پر دستیاب ہے۔", ms: "Pasukan khas Mzar sedia dihubungi melalui WhatsApp sebelum, semasa dan selepas lawatan anda.", ru: "Команда Mzar на связи в WhatsApp до, во время и после экскурсии." }),
    },
  ];

  return (
    <section className={styles.whySection}>
      <div className={styles.container}>
        {/* Section Heading */}
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>
            {mzPick(lang, { ar: "لماذا مزار؟", en: "Why Mzar?", fr: "Pourquoi Mzar ?", tr: "Neden Mzar?", ur: "مزار کیوں؟", ms: "Mengapa Mzar?", ru: "Почему Mzar?" })}
          </span>
          <h2 className={styles.title}>
            {mzPick(lang, { ar: "ليست زيارة عابرة، بل تجربة تبقى معك", en: "More Than a Visit — A Lasting Spiritual Memory", fr: "Plus qu'une visite — un souvenir spirituel durable", tr: "Bir ziyaretten fazlası — kalıcı manevi bir hatıra", ur: "صرف ایک زیارت نہیں — ایک دیرپا روحانی یاد", ms: "Lebih Daripada Lawatan — Kenangan Rohani yang Kekal", ru: "Больше чем визит — духовная память на всю жизнь" })}
          </h2>
          <p className={styles.subtitle}>
            {mzPick(lang, { ar: "نصمم رحلة معرفية موثوقة تحترم قدسية المكان ووقت الزائر واحتياجاته.", en: "We craft an authentic educational journey honoring the sanctity of the Holy Sanctuaries and the needs of our guests.", fr: "Nous concevons un voyage éducatif authentique qui respecte la sacralité des deux Saintes Mosquées et les besoins de nos visiteurs.", tr: "Harem-i Şerif'in kutsallığını ve misafirlerimizin ihtiyaçlarını gözeten özgün bir eğitici yolculuk tasarlıyoruz.", ur: "ہم ایک مستند تعلیمی سفر ترتیب دیتے ہیں جو حرمین شریفین کی حرمت اور مہمانوں کی ضروریات کا احترام کرتا ہے۔", ms: "Kami menghasilkan perjalanan pendidikan yang autentik, menghormati kesucian Dua Tanah Suci dan keperluan tetamu kami.", ru: "Мы создаём подлинное познавательное путешествие, уважающее святость двух Священных мечетей и потребности гостей." })}
          </p>
        </div>

        {/* Feature Grid */}
        <div className={styles.featureGrid}>
          {features.map((item, index) => (
            <article
              key={index}
              className={`${styles.featureCard} ${
                item.featured ? styles.featuredCard : ""
              }`}
            >
              <span className={styles.featureIcon}>{item.icon}</span>
              <h3 className={styles.featureTitle}>{item.title}</h3>
              <p className={styles.featureDescription}>{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
