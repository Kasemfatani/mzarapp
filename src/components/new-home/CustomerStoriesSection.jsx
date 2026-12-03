"use client";

import { pick as mzPick } from "@/i18n/locales";
import { experiencePath } from "@/lib/experiences";
import { useState, useRef } from "react";
import styles from "./CustomerStoriesSection.module.css";
import { 
  Check, 
  MessageCircle, 
  ArrowLeft, 
  ArrowRight,
  Star,
  Users,
  Globe,
  Heart
} from "lucide-react";

export default function CustomerStoriesSection({ lang = "ar" }) {
  const isAr = lang === "ar";
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const featuredStoryRef = useRef(null);

  const handleSelectStory = (originalIndex) => {
    setActiveStoryIndex(originalIndex);
    if (featuredStoryRef.current) {
      featuredStoryRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const WHATSAPP_NUMBER = "966580121025";
  const whatsappShareUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    mzPick(lang, { ar: "مرحبًا مزار، أرغب في مشاركة تجربتي معكم", en: "Hello Mzar, I would like to share my experience with you", fr: "Bonjour Mzar, je souhaite partager mon expérience avec vous", tr: "Merhaba Mzar, deneyimimi sizinle paylaşmak istiyorum", ur: "السلام علیکم مزار، میں اپنا تجربہ آپ کے ساتھ شیئر کرنا چاہتا ہوں", ms: "Assalamualaikum Mzar, saya ingin berkongsi pengalaman saya dengan anda", ru: "Здравствуйте, Mzar! Хочу поделиться впечатлениями" })
  )}`;

  const filters = [
    { id: "all", label: mzPick(lang, { ar: "جميع القصص", en: "All Stories", fr: "Toutes les histoires", tr: "Tüm hikâyeler", ur: "تمام کہانیاں", ms: "Semua Kisah", ru: "Все истории" }) },
    { id: "umrah", label: mzPick(lang, { ar: "باقات العمرة", en: "Umrah Packages", fr: "Forfaits Omra", tr: "Umre paketleri", ur: "عمرہ پیکجز", ms: "Pakej Umrah", ru: "Пакеты умры" }) },
    { id: "tours", label: mzPick(lang, { ar: "جولات الحرمين", en: "Two Holy Mosques", fr: "Deux Saintes Mosquées", tr: "İki Harem", ur: "حرمین شریفین", ms: "Dua Tanah Suci", ru: "Две Священные мечети" }) },
    { id: "family", label: mzPick(lang, { ar: "العائلات", en: "Families", fr: "Familles", tr: "Aileler", ur: "خاندان", ms: "Keluarga", ru: "Семьи" }) },
    { id: "international", label: mzPick(lang, { ar: "الزوار الدوليون", en: "International", fr: "International", tr: "Uluslararası", ur: "بین الاقوامی", ms: "Antarabangsa", ru: "Иностранные гости" }) },
    { id: "transport", label: mzPick(lang, { ar: "النقل", en: "Transportation", fr: "Transport", tr: "Ulaşım", ur: "ٹرانسپورٹ", ms: "Pengangkutan", ru: "Транспорт" }) },
  ];

  const PLACEHOLDER_YOUTUBE_URL = "https://www.youtube.com/embed/frw4Z53HxGc";

  const getYouTubeEmbedUrl = (url) => {
    if (!url) return "";
    if (url.includes("/embed/")) return url;
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
    if (match && match[1]) {
      return `https://www.youtube.com/embed/${match[1]}`;
    }
    return url;
  };

  const storiesData = [
    {
      id: "ahmed",
      categories: ["tours", "family"],
      name: mzPick(lang, { ar: "أحمد وعائلته", en: "Ahmed & Family" }),
      origin: mzPick(lang, { ar: "السعودية · أغسطس 2026", en: "Saudi Arabia · Aug 2026" }),
      avatar: mzPick(lang, { ar: "أح", en: "AH" }),
      image: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=1200&q=86",
      youtubeUrl: PLACEHOLDER_YOUTUBE_URL,
      quote: mzPick(lang, { ar: "“كانت الجولة مع مزار مختلفة تمامًا. أبنائي استمعوا إلى القصص أثناء المشي، وشعرنا جميعًا بقيمة كل مكان زرناه.”", en: "“The tour with Mzar was truly exceptional. My children listened to the stories while walking, and we all felt the deep value of every holy site.”" }),
      tags: mzPick(lang, { ar: ["عائلة من 5 ضيوف", "اللغة العربية", "مكة المكرمة"], en: ["Family of 5", "Arabic Language", "Makkah"], fr: ["Famille de 5", "Langue arabe", "La Mecque"], tr: ["5 kişilik aile", "Arapça", "Mekke"], ur: ["5 افراد کا خاندان", "عربی زبان", "مکہ مکرمہ"], ms: ["Keluarga 5 orang", "Bahasa Arab", "Makkah"], ru: ["Семья из 5 человек", "Арабский язык", "Мекка"] }),
      experienceName: mzPick(lang, { ar: "تجربة زيارة المشاعر المقدسة", en: "Holy Sites Visit Experience", fr: "Expérience de visite des lieux saints", tr: "Kutsal mekânları ziyaret deneyimi", ur: "مقدس مقامات کی زیارت کا تجربہ", ms: "Pengalaman Lawatan Tempat Suci", ru: "Программа посещения священных мест" }),
      experienceLink: experiencePath(45),
    },
    {
      id: "fatima",
      categories: ["tours", "international"],
      name: mzPick(lang, { ar: "فاطمة وعائلتها", en: "Fatima & Family" }),
      origin: mzPick(lang, { ar: "ماليزيا · يوليو 2026", en: "Malaysia · Jul 2026" }),
      avatar: mzPick(lang, { ar: "فا", en: "FA" }),
      image: "https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=1200&q=86",
      youtubeUrl: PLACEHOLDER_YOUTUBE_URL,
      quote: mzPick(lang, { ar: "“استخدمت والدتي المرشد الصوتي بالملايو، بينما استمعت أنا بالإنجليزية. أكملنا الجولة معًا دون أن يفوتنا أي تفصيل تاريخي.”", en: "“My mother used the Malay audio guide while I listened in English. We completed the tour together without missing any historical detail.”" }),
      tags: mzPick(lang, { ar: ["عائلة من 4 ضيوف", "الملايو والإنجليزية", "الحرم المكي"], en: ["Family of 4", "Malay & English", "Masjid Al-Haram"], fr: ["Famille de 4", "Malais et anglais", "Grande Mosquée"], tr: ["4 kişilik aile", "Malayca ve İngilizce", "Mescid-i Haram"], ur: ["4 افراد کا خاندان", "مالے اور انگریزی", "مسجد الحرام"], ms: ["Keluarga 4 orang", "Bahasa Melayu & Inggeris", "Masjidil Haram"], ru: ["Семья из 4 человек", "Малайский и английский", "Заповедная мечеть"] }),
      experienceName: mzPick(lang, { ar: "جولة المسجد الحرام الإثرائية", en: "Masjid Al-Haram Enriching Tour", fr: "Visite enrichissante de la Grande Mosquée", tr: "Mescid-i Haram zenginleştirici turu", ur: "مسجد الحرام کا معلوماتی دورہ", ms: "Lawatan Pengayaan Masjidil Haram", ru: "Познавательная экскурсия по Заповедной мечети" }),
      experienceLink: "/holy-sanctuaries-tours",
    },
    {
      id: "yousef",
      categories: ["umrah", "family"],
      name: mzPick(lang, { ar: "يوسف ووالداه", en: "Yousef & Parents" }),
      origin: mzPick(lang, { ar: "الإمارات · يونيو 2026", en: "UAE · Jun 2026" }),
      avatar: mzPick(lang, { ar: "يو", en: "YO" }),
      image: "https://images.unsplash.com/photo-1580418827493-f2b22c0a76cb?auto=format&fit=crop&w=1200&q=86",
      youtubeUrl: PLACEHOLDER_YOUTUBE_URL,
      quote: mzPick(lang, { ar: "“كان برنامج العمرة منظمًا من الاستقبال حتى نهاية الرحلة، وناسب والديّ دون إرهاق أو انتظار طويل.”", en: "“The Umrah program was well-organized from airport pickup to departure, perfectly suitable for my elderly parents without fatigue.”" }),
      tags: mzPick(lang, { ar: ["3 ضيوف", "باقة متكاملة", "مكة والمدينة"], en: ["3 Guests", "Full Package", "Makkah & Madinah"], fr: ["3 personnes", "Forfait complet", "La Mecque et Médine"], tr: ["3 misafir", "Tam paket", "Mekke ve Medine"], ur: ["3 مہمان", "مکمل پیکج", "مکہ اور مدینہ"], ms: ["3 Tetamu", "Pakej Lengkap", "Makkah & Madinah"], ru: ["3 гостя", "Полный пакет", "Мекка и Медина"] }),
      experienceName: mzPick(lang, { ar: "باقة عمرة السيرة", en: "Seerah Umrah Package", fr: "Forfait Omra Al-Seerah", tr: "Al-Seerah Umre paketi", ur: "السیرہ عمرہ پیکج", ms: "Pakej Umrah Al-Seerah", ru: "Пакет умры Al-Seerah" }),
      experienceLink: "/umrah-packages",
    },
    {
      id: "omar",
      categories: ["transport", "international"],
      name: mzPick(lang, { ar: "عمر خان", en: "Omar Khan" }),
      origin: mzPick(lang, { ar: "باكستان · مايو 2026", en: "Pakistan · May 2026" }),
      avatar: mzPick(lang, { ar: "عم", en: "OK" }),
      image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=86",
      youtubeUrl: PLACEHOLDER_YOUTUBE_URL,
      quote: mzPick(lang, { ar: "“وصل السائق في الوقت المحدد، وكانت المركبة مناسبة للعائلة والأمتعة. انتقلنا بين مكة والمدينة براحة كاملة.”", en: "“The driver arrived right on time, vehicle was immaculate and spacious for our luggage. Smooth, comfortable intercity transfer.”" }),
      tags: mzPick(lang, { ar: ["عائلة من 6 ضيوف", "اللغة الأردية", "نقل بين المدن"], en: ["Family of 6", "Urdu Language", "Intercity Transfer"], fr: ["Famille de 6", "Langue ourdou", "Transfert entre villes"], tr: ["6 kişilik aile", "Urduca", "Şehirlerarası transfer"], ur: ["6 افراد کا خاندان", "اردو زبان", "شہروں کے درمیان ٹرانسفر"], ms: ["Keluarga 6 orang", "Bahasa Urdu", "Pemindahan Antara Bandar"], ru: ["Семья из 6 человек", "Язык урду", "Трансфер между городами"] }),
      experienceName: mzPick(lang, { ar: "النقل الخاص بين الحرمين", en: "Private Intercity Transfer", fr: "Transfert privé entre villes", tr: "Özel şehirlerarası transfer", ur: "نجی بین الشہری ٹرانسفر", ms: "Pemindahan Persendirian Antara Bandar", ru: "Частный трансфер между городами" }),
      experienceLink: "/transportation",
    },
  ];

  const currentStory = storiesData[activeStoryIndex] || storiesData[0];

  const filteredReviews = storiesData.slice(1).filter((item) => {
    if (selectedFilter === "all") return true;
    return item.categories.includes(selectedFilter);
  });

  const guestPhotos = [
    {
      image: "https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=950&q=84",
      title: mzPick(lang, { ar: "لحظة الوصول إلى الحرم", en: "Arrival at the Holy Mosque", fr: "Arrivée à la Grande Mosquée", tr: "Mescid-i Haram'a varış", ur: "مسجد الحرام آمد", ms: "Ketibaan di Masjidil Haram", ru: "Прибытие к Заповедной мечети" }),
      author: mzPick(lang, { ar: "بعدسة أحمد", en: "By Ahmed" }),
    },
    {
      image: "https://images.unsplash.com/photo-1580418827493-f2b22c0a76cb?auto=format&fit=crop&w=800&q=84",
      title: mzPick(lang, { ar: "جولة المساء الإثرائية", en: "Evening Tour", fr: "Visite du soir", tr: "Akşam turu", ur: "شام کا دورہ", ms: "Lawatan Petang", ru: "Вечерняя экскурсия" }),
      author: mzPick(lang, { ar: "بعدسة فاطمة", en: "By Fatima" }),
    },
    {
      image: "https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?auto=format&fit=crop&w=800&q=84",
      title: mzPick(lang, { ar: "على طريق المسار التاريخي", en: "On the Historical Trail", fr: "Sur le parcours historique", tr: "Tarihî rotada", ur: "تاریخی راستے پر", ms: "Di Laluan Sejarah", ru: "На историческом маршруте" }),
      author: mzPick(lang, { ar: "بعدسة يوسف", en: "By Yousef" }),
    },
    {
      image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=84",
      title: mzPick(lang, { ar: "رحلة العائلة بين الحرمين", en: "Family Journey", fr: "Voyage en famille", tr: "Aile yolculuğu", ur: "خاندانی سفر", ms: "Perjalanan Keluarga", ru: "Семейная поездка" }),
      author: mzPick(lang, { ar: "بعدسة عمر", en: "By Omar" }),
    },
  ];

  return (
    <section className={styles.storiesSection} id="stories">
      <div className={styles.container}>
        {/* Section Heading */}
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>
            {mzPick(lang, { ar: "تجارب موثقة", en: "Verified Stories", fr: "Histoires vérifiées", tr: "Doğrulanmış hikâyeler", ur: "تصدیق شدہ کہانیاں", ms: "Kisah Disahkan", ru: "Проверенные истории" })}
          </span>
          <h2 className={styles.title}>
            {mzPick(lang, { ar: "قصص حقيقية من ضيوف مزار", en: "Real Stories from Mzar Guests", fr: "De vraies histoires de visiteurs Mzar", tr: "Mzar misafirlerinden gerçek hikâyeler", ur: "مزار کے مہمانوں کی سچی کہانیاں", ms: "Kisah Sebenar Tetamu Mzar", ru: "Реальные истории гостей Mzar" })}
          </h2>
          <p className={styles.subtitle}>
            {mzPick(lang, { ar: "شاهد كيف عاش زوارنا تجاربهم في مكة والمدينة، بلغاتهم ومن وجهات نظرهم.", en: "See how our visitors experienced Makkah and Madinah, in their own words and languages.", fr: "Découvrez comment nos visiteurs ont vécu La Mecque et Médine, avec leurs propres mots et dans leur langue.", tr: "Ziyaretçilerimizin Mekke ve Medine'yi nasıl yaşadığını kendi sözleriyle ve kendi dillerinde görün.", ur: "دیکھیں ہمارے زائرین نے مکہ اور مدینہ کو کیسے محسوس کیا، ان کے اپنے الفاظ اور زبانوں میں۔", ms: "Lihat bagaimana pengunjung kami menghayati Makkah dan Madinah, dalam kata-kata dan bahasa mereka sendiri.", ru: "Как наши гости увидели Мекку и Медину — их словами и на их языках." })}
          </p>
        </div>

        {/* Stories Summary Strip */}
        <div className={styles.storiesSummary}>
          <div className={styles.summaryRating}>
            <strong>4.9</strong>
            <div>
              <div className={styles.starsRow}>★★★★★</div>
              <b>{mzPick(lang, { ar: "متوسط تقييم الضيوف", en: "Average Guest Rating", fr: "Note moyenne des visiteurs", tr: "Ortalama misafir puanı", ur: "مہمانوں کی اوسط ریٹنگ", ms: "Purata Penilaian Tetamu", ru: "Средняя оценка гостей" })}</b>
              <small>{mzPick(lang, { ar: "بناءً على تجارب موثقة", en: "Based on verified reviews", fr: "Selon des avis vérifiés", tr: "Doğrulanmış değerlendirmelere göre", ur: "تصدیق شدہ جائزوں کی بنیاد پر", ms: "Berdasarkan ulasan yang disahkan", ru: "По проверенным отзывам" })}</small>
            </div>
          </div>
          <div className={styles.storyMetric}>
            <strong>+50,000</strong>
            <span>{mzPick(lang, { ar: "مستفيد", en: "Beneficiaries", fr: "Bénéficiaires", tr: "Yararlanan", ur: "مستفیدین", ms: "Penerima Manfaat", ru: "Гостей" })}</span>
          </div>
          <div className={styles.storyMetric}>
            <strong>96%</strong>
            <span>{mzPick(lang, { ar: "يوصون بمزار", en: "Recommend Mzar", fr: "Recommandent Mzar", tr: "Mzar'ı tavsiye ediyor", ur: "مزار کی سفارش کرتے ہیں", ms: "Mengesyorkan Mzar", ru: "Рекомендуют Mzar" })}</span>
          </div>
          <div className={styles.storyMetric}>
            <strong>7</strong>
            <span>{mzPick(lang, { ar: "لغات استخدمها ضيوفنا", en: "Languages Used", fr: "Langues utilisées", tr: "Kullanılan diller", ur: "استعمال ہونے والی زبانیں", ms: "Bahasa Digunakan", ru: "Языки" })}</span>
          </div>
        </div>

        {/* Filter Chips */}
        <div className={styles.storyFilters} aria-label={mzPick(lang, { ar: "فئات القصص", en: "Story Categories", fr: "Catégories d'histoires", tr: "Hikâye kategorileri", ur: "کہانیوں کے زمرے", ms: "Kategori Kisah", ru: "Категории историй" })}>
          {filters.map((filter) => {
            const isActive = selectedFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                className={`${styles.storyFilter} ${isActive ? styles.storyFilterActive : ""}`}
                onClick={() => setSelectedFilter(filter.id)}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Featured Story Card */}
        <article ref={featuredStoryRef} className={styles.featuredStory}>
          <div className={styles.storyMedia}>
            {currentStory.youtubeUrl ? (
              <iframe
                title={currentStory.name}
                src={getYouTubeEmbedUrl(currentStory.youtubeUrl)}
                className={styles.storyVideoIframe}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <div 
                className={styles.storyFallbackImage}
                style={{ backgroundImage: `url('${currentStory.image}')` }}
              >
                <div className={styles.storyMediaOverlay} />
                <div className={styles.storyVideoLabel}>
                  {mzPick(lang, { ar: "قصة الزائر · 01:15", en: "Visitor Story · 01:15", fr: "Histoire de visiteur · 01:15", tr: "Ziyaretçi hikâyesi · 01:15", ur: "زائر کی کہانی · 01:15", ms: "Kisah Pengunjung · 01:15", ru: "История гостя · 01:15" })}
                </div>
              </div>
            )}
          </div>

          <div className={styles.storyDetails}>
            <div>
              <span className={styles.verifiedBadge}>
                {mzPick(lang, { ar: "✓ حجز موثّق عبر مزار", en: "✓ Verified Mzar Booking", fr: "✓ Réservation Mzar vérifiée", tr: "✓ Doğrulanmış Mzar rezervasyonu", ur: "✓ مزار کی تصدیق شدہ بُکنگ", ms: "✓ Tempahan Mzar Disahkan", ru: "✓ Подтверждённое бронирование Mzar" })}
              </span>

              <div className={styles.storyProfile}>
                <span className={styles.storyAvatar}>{currentStory.avatar}</span>
                <div>
                  <strong>{currentStory.name}</strong>
                  <small>{currentStory.origin}</small>
                </div>
              </div>

              <blockquote className={styles.storyQuote}>
                {currentStory.quote}
              </blockquote>

              <div className={styles.storyTags}>
                {currentStory.tags.map((tag, i) => (
                  <span key={i}>{tag}</span>
                ))}
              </div>
            </div>

            <div className={styles.storyBooking}>
              <div className={styles.bookingInfo}>
                <small>{mzPick(lang, { ar: "التجربة التي اختارها الضيف", en: "Selected Experience", fr: "Expérience choisie", tr: "Seçilen deneyim", ur: "منتخب تجربہ", ms: "Pengalaman Dipilih", ru: "Выбранная программа" })}</small>
                <strong>{currentStory.experienceName}</strong>
              </div>
              <a className={styles.btnPrimary} href={currentStory.experienceLink}>
                <span>{mzPick(lang, { ar: "استكشف التجربة", en: "Explore Experience", fr: "Découvrir l'expérience", tr: "Deneyimi keşfedin", ur: "تجربہ دیکھیں", ms: "Terokai Pengalaman", ru: "Подробнее о программе" })}</span>
                {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </a>
            </div>
          </div>
        </article>

        {/* Review Cards Grid */}
        <div className={styles.reviewGrid}>
          {filteredReviews.map((story, index) => {
            const originalIndex = storiesData.findIndex((s) => s.id === story.id);
            const isActive = activeStoryIndex === originalIndex;
            return (
              <div
                key={story.id}
                className={`${styles.reviewCard} ${isActive ? styles.reviewCardActive : ""}`}
                onClick={() => handleSelectStory(originalIndex)}
                role="button"
                tabIndex={0}
              >
                <div className={styles.reviewTop}>
                  <span className={styles.verifiedBadge}>
                    {mzPick(lang, { ar: "✓ موثّق", en: "✓ Verified", fr: "✓ Vérifié", tr: "✓ Doğrulandı", ur: "✓ تصدیق شدہ", ms: "✓ Disahkan", ru: "✓ Проверено" })}
                  </span>
                  <span className={styles.reviewStars}>★★★★★</span>
                </div>
                <blockquote>{story.quote}</blockquote>
                <div className={styles.reviewPerson}>
                  <span className={styles.reviewAvatar}>{story.avatar}</span>
                  <div>
                    <strong>{story.name}</strong>
                    <small>{story.experienceName}</small>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Guest Photo Gallery */}
        {/* <div className={styles.guestGallery}>
          <div className={styles.guestGalleryHeading}>
            <h3>{isAr ? "بعدسة ضيوف مزار" : "Captured by Mzar Guests"}</h3>
            <p>
              {isAr
                ? "لحظات التقطها زوارنا أثناء الجولات والمسارات."
                : "Moments captured by our guests during tours and trails."}
            </p>
          </div>

          <div className={styles.guestPhotos}>
            {guestPhotos.map((photo, i) => (
              <div
                key={i}
                className={styles.guestPhoto}
                style={{ backgroundImage: `url('${photo.image}')` }}
              >
                <div className={styles.guestPhotoOverlay} />
                <div className={styles.guestCaption}>
                  <strong>{photo.title}</strong>
                  <small>{photo.author}</small>
                </div>
              </div>
            ))}
          </div>
        </div> */}

        {/* Stories Bottom Action Buttons */}
        {/* <div className={styles.storiesActions}>
          <a className={styles.btnPrimary} href="#featured-tours">
            <span>
              {isAr
                ? "استكشف التجارب التي اختارها ضيوفنا"
                : "Explore Experiences Chosen by Our Guests"}
            </span>
          </a>
          <a
            className={styles.btnOutline}
            href={whatsappShareUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="w-5 h-5" />
            <span>{isAr ? "شارك تجربتك" : "Share Your Story"}</span>
          </a>
        </div> */}
      </div>
    </section>
  );
}
