"use client";

import { pick as mzPick } from "@/i18n/locales";
import { useState, useEffect } from "react";
import styles from "./HomeBlogInsightsSection.module.css";
import { Clock, Eye, ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { BLOG_URL } from "@/lib/apiConfig";

const extractArticles = (data) => {
  if (!data) return [];
  if (Array.isArray(data)) return data;
  if (Array.isArray(data.blogs) && data.blogs.length > 0) return data.blogs;
  if (Array.isArray(data.featured) && data.featured.length > 0) return data.featured;
  return [];
};

export default function HomeBlogInsightsSection({ lang = "ar", initialBlogs = null }) {
  const isAr = lang === "ar";
  const initialList = extractArticles(initialBlogs);
  const [blogs, setBlogs] = useState(initialList.length > 0 ? initialList.slice(0, 3) : []);
  const [loading, setLoading] = useState(initialList.length === 0);

  const fallbackArticles = [
    {
      id: 1,
      slug: "mecca-landmarks",
      title: mzPick(lang, { ar: "أهم معالم مكة المكرمة التاريخية والدينية", en: "Most Important Historical and Religious Landmarks of Makkah", fr: "Les plus importants sites historiques et religieux de La Mecque", tr: "Mekke'nin en önemli tarihî ve dinî mekânları", ur: "مکہ کے اہم ترین تاریخی اور دینی مقامات", ms: "Mercu Tanda Sejarah dan Keagamaan Terpenting di Makkah", ru: "Важнейшие исторические и религиозные места Мекки" }),
      subtitle: mzPick(lang, { ar: "دليل شامل لأبرز المعالم التي يمكنك زيارتها خلال رحلتك إلى مكة المكرمة.", en: "A comprehensive guide to the prominent landmarks to explore during your Makkah trip.", fr: "Un guide complet des sites incontournables à découvrir lors de votre séjour à La Mecque.", tr: "Mekke seyahatinizde keşfedebileceğiniz önemli mekânlar için kapsamlı bir rehber.", ur: "مکہ کے سفر میں دیکھنے کے لائق نمایاں مقامات کی جامع رہنمائی۔", ms: "Panduan lengkap mercu tanda utama untuk diterokai semasa perjalanan anda ke Makkah.", ru: "Полный путеводитель по главным местам Мекки." }),
      image: "https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=800&q=80",
      readTime: 5,
      views: 1200,
    },
    {
      id: 2,
      slug: "hira-cave-trail",
      title: mzPick(lang, { ar: "مسار غار حراء وجبل النور: قصة بداية الوحي", en: "Cave of Hira & Jabal Al-Nour Trail: The Dawn of Revelation", fr: "La grotte de Hira et le sentier du Jabal al-Nour : l'aube de la Révélation", tr: "Hira Mağarası ve Nur Dağı yolu: Vahyin şafağı", ur: "غارِ حرا اور جبلِ نور کا راستہ: آغازِ وحی", ms: "Gua Hira & Denai Jabal Nur: Fajar Wahyu", ru: "Пещера Хира и тропа на гору Ан-Нур: заря Откровения" }),
      subtitle: mzPick(lang, { ar: "تعرف على تاريخ غار حراء ونصائح عملية لصعود جبل النور واستكشاف مرافقه الحديثة.", en: "Discover the history of Cave Hira with practical tips for visiting Jabal Al-Nour.", fr: "Découvrez l'histoire de la grotte de Hira avec des conseils pratiques pour visiter le Jabal al-Nour.", tr: "Hira Mağarası'nın tarihini ve Nur Dağı'nı ziyaret için pratik ipuçlarını keşfedin.", ur: "غارِ حرا کی تاریخ اور جبلِ نور کی زیارت کے عملی مشورے جانیں۔", ms: "Ketahui sejarah Gua Hira dengan petua praktikal untuk melawat Jabal Nur.", ru: "История пещеры Хира и практические советы для посещения горы Ан-Нур." }),
      image: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=800&q=80",
      readTime: 4,
      views: 950,
    },
    {
      id: 3,
      slug: "smart-audio-guide",
      title: mzPick(lang, { ar: "كيف يثري المرشد الصوتي الذكي زيارتك للمشاعر المقدسة؟", en: "How the Smart Audio Guide Enriches Your Holy Sites Visit", fr: "Comment le guide audio intelligent enrichit votre visite des lieux saints", tr: "Akıllı sesli rehber kutsal mekân ziyaretinizi nasıl zenginleştirir", ur: "اسمارٹ آڈیو گائیڈ مقدس مقامات کی زیارت کو کیسے بہتر بناتا ہے", ms: "Bagaimana Panduan Audio Pintar Memperkaya Lawatan Tempat Suci Anda", ru: "Как умный аудиогид обогащает посещение священных мест" }),
      subtitle: mzPick(lang, { ar: "استكشف كيف تجعل التقنيات الحديثة واللغات المتعددة من رحلتك تجربة تفاعلية ملهمة.", en: "Explore how location-aware audio technology and multiple languages transform your pilgrimage.", fr: "Découvrez comment l'audio géolocalisé et le multilinguisme transforment votre pèlerinage.", tr: "Konuma duyarlı ses teknolojisinin ve çok dilliliğin ziyaretinizi nasıl dönüştürdüğünü keşfedin.", ur: "جانیں کہ مقام سے باخبر آڈیو ٹیکنالوجی اور متعدد زبانیں آپ کی زیارت کو کیسے بدل دیتی ہیں۔", ms: "Terokai bagaimana teknologi audio berasaskan lokasi dan pelbagai bahasa mengubah ziarah anda.", ru: "Как аудио по местоположению и многоязычие меняют паломничество." }),
      image: "https://images.unsplash.com/photo-1580418827493-f2b22c0a76cb?auto=format&fit=crop&w=800&q=80",
      readTime: 6,
      views: 1420,
    },
  ];

  useEffect(() => {
    const list = extractArticles(initialBlogs);
    if (list.length > 0) {
      setBlogs(list.slice(0, 3));
      setLoading(false);
      return;
    }

    async function fetchBlogs() {
      try {
        const res = await fetch(`${BLOG_URL}/api/blogs`, {
          headers: { lang },
        });
        if (res.ok) {
          const json = await res.json();
          const items = extractArticles(json?.data);
          if (items.length > 0) {
            setBlogs(items.slice(0, 3));
          } else {
            setBlogs(fallbackArticles);
          }
        } else {
          setBlogs(fallbackArticles);
        }
      } catch (e) {
        setBlogs(fallbackArticles);
      } finally {
        setLoading(false);
      }
    }

    fetchBlogs();
  }, [lang, initialBlogs]);

  const displayArticles = blogs && blogs.length > 0 ? blogs : fallbackArticles;

  const getArticleImage = (article) => {
    if (article.featuredImage) {
      return article.featuredImage.startsWith("http")
        ? article.featuredImage
        : `${BLOG_URL}${article.featuredImage}`;
    }
    if (article.image && article.image.startsWith("http")) {
      return article.image;
    }
    return fallbackArticles[0].image;
  };

  const formatViews = (views) => {
    if (!views) return "0";
    if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}k`;
    }
    return String(views);
  };

  return (
    <section className={styles.insightsSection} id="insights">
      <div className={styles.container}>
        {/* Section Heading */}
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>
            {mzPick(lang, { ar: "دليل الزائر", en: "Visitor Guide", fr: "Guide du visiteur", tr: "Ziyaretçi rehberi", ur: "زائر کی رہنمائی", ms: "Panduan Pengunjung", ru: "Путеводитель" })}
          </span>
          <h2 className={styles.title}>
            {mzPick(lang, { ar: "محتوى يساعدك قبل الرحلة", en: "Helpful Guides Before Your Trip", fr: "Des guides utiles avant votre voyage", tr: "Seyahatinizden önce faydalı rehberler", ur: "سفر سے پہلے مفید رہنمائی", ms: "Panduan Berguna Sebelum Perjalanan", ru: "Полезные материалы перед поездкой" })}
          </h2>
          <p className={styles.subtitle}>
            {mzPick(lang, { ar: "إجابات عملية ومسارات مقترحة لتخطيط زيارة أكثر سهولة ووعيًا.", en: "Practical insights and recommended routes to plan a smoother and more meaningful journey.", fr: "Des conseils pratiques et des itinéraires recommandés pour un voyage plus fluide et plus riche de sens.", tr: "Daha sorunsuz ve anlamlı bir yolculuk planlamak için pratik bilgiler ve önerilen rotalar.", ur: "آسان اور بامعنی سفر کی منصوبہ بندی کے لیے عملی معلومات اور تجویز کردہ راستے۔", ms: "Panduan praktikal dan laluan disyorkan untuk merancang perjalanan yang lebih lancar dan bermakna.", ru: "Практичные советы и рекомендуемые маршруты для спокойной и содержательной поездки." })}
          </p>
        </div>

        {/* Dynamic 3 Articles Grid */}
        <div className={styles.articlesGrid}>
          {displayArticles.map((article, idx) => (
            <article key={article.slug || article.id || idx} className={styles.articleCard}>
              <div className={styles.imageWrapper}>
                <a href={`/blog/${article.slug || ""}`} className="absolute inset-0 z-10" />
                <img
                  src={getArticleImage(article)}
                  alt={article.title}
                  className={styles.articleImage}
                  loading="lazy"
                />
                <div className={styles.imageOverlay} />
              </div>

              <div className={styles.cardContent}>
                <a href={`/blog/${article.slug || ""}`}>
                  <h3 className={styles.articleTitle}>{article.title}</h3>
                </a>
                <p className={styles.articleSubtitle}>{article.subtitle || article.excerpt}</p>

                <div className={styles.cardFooter}>
                  <div className={styles.metaInfo}>
                    <div className={styles.metaItem}>
                      <Clock className="w-4 h-4 text-[#aa9256]" />
                      <span>
                        {article.readTime || 5} {mzPick(lang, { ar: "دقائق", en: "mins", fr: "min", tr: "dk", ur: "منٹ", ms: "minit", ru: "мин" })}
                      </span>
                    </div>
                    <div className={styles.metaItem}>
                      <Eye className="w-4 h-4 text-[#aa9256]" />
                      <span>{formatViews(article.views || 850)}</span>
                    </div>
                  </div>

                  <a href={`/blog/${article.slug || ""}`} className={styles.readMoreLink}>
                    <span>{mzPick(lang, { ar: "اقرأ المقال", en: "Read Article", fr: "Lire l'article", tr: "Makaleyi oku", ur: "مضمون پڑھیں", ms: "Baca Artikel", ru: "Читать статью" })}</span>
                    {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Link below the cards to /blogs page */}
        <div className={styles.blogsAction}>
          <a href="/blogs" className={styles.btnViewAll}>
            <BookOpen className="w-5 h-5" />
            <span>{mzPick(lang, { ar: "عرض جميع المقالات", en: "View All Articles", fr: "Voir tous les articles", tr: "Tüm makaleleri görün", ur: "تمام مضامین دیکھیں", ms: "Lihat Semua Artikel", ru: "Все статьи" })}</span>
            {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </a>
        </div>
      </div>
    </section>
  );
}
