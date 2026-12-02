"use client";

import { pick as mzPick, isRtl as mzIsRtl } from "@/i18n/locales";
import { useState, useRef, useEffect } from "react";
import styles from "./AudioGuideSection.module.css";
import { 
  Play, 
  Pause, 
  Download, 
  Volume2, 
  MapPin, 
  Check, 
  Sparkles, 
  MessageCircle 
} from "lucide-react";

export default function AudioGuideSection({ lang = "ar" }) {
  const isAr = lang === "ar";
  const [selectedLanguage, setSelectedLanguage] = useState(["ar","en","fr","tr","ur","ms","ru"].includes(lang) ? lang : "ar");
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30); // 30 seconds demo default
  const audioRef = useRef(null);
  const timerRef = useRef(null);

  const APP_DOWNLOAD_URL = "https://onelink.to/yb2xky";
  const WHATSAPP_NUMBER = "966580121025";
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    mzPick(lang, { ar: "مرحبًا مزار، أود الاستفسار عن المرشد الصوتي والجولات المدعومة", en: "Hello Mzar, I would like to inquire about the audio guide and supported tours", fr: "Bonjour Mzar, je souhaite me renseigner sur le guide audio et les visites concernées", tr: "Merhaba Mzar, sesli rehber ve desteklenen turlar hakkında bilgi almak istiyorum", ur: "السلام علیکم مزار، میں آڈیو گائیڈ اور اس سے متعلق دوروں کے بارے میں جاننا چاہتا ہوں", ms: "Assalamualaikum Mzar, saya ingin bertanya tentang panduan audio dan lawatan yang disokong", ru: "Здравствуйте, Mzar! Хочу узнать об аудиогиде и экскурсиях, где он доступен" })
  )}`;

  // Multi-language station data for Jabal Al-Nour (جبل النور)
  const languagesData = {
    ar: {
      name: "العربية",
      title: "جبل النور — قصة نزول الوحي",
      transcript:
        "على سفح جبل النور، تبدأ قصة من أعظم قصص التاريخ. هنا كان النبي ﷺ يتعبد في غار حراء، قبل أن تبدأ لحظة الوحي الأولى.",
      audioSrc: "/Jabal-Al-Nour/Arabic.mp3",
    },
    en: {
      name: "English",
      title: "Jabal Al-Nour — Story of Revelation",
      transcript:
        "At the foot of Jabal Al-Noor begins one of history’s greatest stories. Here, the Prophet ﷺ worshipped in the Cave of Hira before the first revelation.",
      audioSrc: "/Jabal-Al-Nour/English.mp3",
    },
    fr: {
      name: "Français",
      title: "Mont Al-Nour — L'Histoire de la Révélation",
      transcript:
        "Au pied du mont Al-Nour commence une histoire majeure. C’est ici que le Prophète ﷺ méditait dans la grotte de Hira avant la première révélation.",
      audioSrc: "/Jabal-Al-Nour/French.mp3",
    },
    tr: {
      name: "Türkçe",
      title: "Nur Dağı — Vahyin İniş Hikayesi",
      transcript:
        "Nur Dağı’nın eteklerinde tarihin en büyük hikâyelerinden biri başlar. Peygamber ﷺ Hira Mağarası’nda ilk vahiyden önce ibadet ederdi.",
      audioSrc: "/Jabal-Al-Nour/Turkish.mp3",
    },
    ur: {
      name: "اردو",
      title: "جبل نور — نزول وحی کی داستان",
      transcript:
        "جبل نور کے دامن میں تاریخ کی ایک عظیم داستان شروع ہوتی ہے۔ یہاں نبی ﷺ غار حرا میں عبادت فرمایا کرتے تھے۔",
      audioSrc: "/Jabal-Al-Nour/Urdu.mp3",
    },
    ms: {
      name: "Bahasa Melayu",
      title: "Jabal Al-Nour — Kisah Penurunan Wahyu",
      transcript:
        "Di kaki Jabal Al-Nour bermula salah satu kisah teragung sejarah. Di sinilah Nabi ﷺ beribadah di Gua Hira sebelum wahyu pertama turun.",
      audioSrc: "/Jabal-Al-Nour/Malayu.mp3",
    },
    ru: {
      name: "Русский",
      title: "Гора ан-Нур — История ниспослания откровения",
      transcript:
        "У подножия горы ан-Нур начинается одна из величайших историй. Здесь Пророк ﷺ уединялся в пещере Хира перед первым откровением.",
      audioSrc: "/Jabal-Al-Nour/Russian.mp3",
    },
  };

  const currentContent = languagesData[selectedLanguage] || languagesData.ar;

  // Handle language switch
  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    pauseAudio();
    setSelectedLanguage(newLang);
    setCurrentTime(0);
  };

  const playAudio = () => {
    setIsPlaying(true);

    if (audioRef.current) {
      audioRef.current.play().catch(() => {
        // Fallback: Use speech synthesis or simulated progression if audio file fails
        if (typeof window !== "undefined" && "speechSynthesis" in window) {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(currentContent.transcript);
          utterance.lang = selectedLanguage === "ar" ? "ar-SA" : selectedLanguage;
          window.speechSynthesis.speak(utterance);
        }
      });
    }

    // Simulated progress timer
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrentTime((prev) => {
        if (prev >= duration) {
          pauseAudio();
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
  };

  const pauseAudio = () => {
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      pauseAudio();
    } else {
      playAudio();
    }
  };

  const handleSeek = (e) => {
    const track = e.currentTarget;
    const rect = track.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, clickX / rect.width));
    const newTime = Math.floor(percentage * duration);
    setCurrentTime(newTime);
    if (audioRef.current && audioRef.current.duration) {
      audioRef.current.currentTime = newTime;
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainder = Math.floor(secs % 60);
    return `${String(mins).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
  };

  const progressPercent = (currentTime / duration) * 100;

  const audioStats = [
    {
      num: mzPick(lang, { ar: "8 لغات", en: "8 Languages", fr: "8 langues", tr: "8 dil", ur: "8 زبانیں", ms: "8 Bahasa", ru: "8 языков" }),
      desc: mzPick(lang, { ar: "تجربة تناسب الزوار من مختلف الجنسيات", en: "An experience tailored for visitors worldwide", fr: "Une expérience pensée pour les visiteurs du monde entier", tr: "Dünyanın dört bir yanından ziyaretçiler için tasarlanmış bir deneyim", ur: "دنیا بھر کے زائرین کے لیے تیار کردہ تجربہ", ms: "Pengalaman yang disesuaikan untuk pengunjung dari seluruh dunia", ru: "Программа для гостей со всего мира" }),
    },
    {
      num: mzPick(lang, { ar: "تشغيل ذكي", en: "Smart Playback", fr: "Lecture intelligente", tr: "Akıllı oynatma", ur: "اسمارٹ پلے بیک", ms: "Main Balik Pintar", ru: "Умное воспроизведение" }),
      desc: mzPick(lang, { ar: "المحتوى المناسب يظهر حسب موقعك", en: "Relevant content plays based on your location", fr: "Le contenu adapté se lance selon votre position", tr: "İlgili içerik konumunuza göre oynatılır", ur: "آپ کے مقام کے مطابق متعلقہ مواد چلتا ہے", ms: "Kandungan berkaitan dimainkan berdasarkan lokasi anda", ru: "Нужный рассказ включается по вашему местоположению" }),
    },
    {
      num: mzPick(lang, { ar: "محتوى موثوق", en: "Verified Content", fr: "Un contenu vérifié", tr: "Doğrulanmış içerik", ur: "تصدیق شدہ مواد", ms: "Kandungan Disahkan", ru: "Проверенный контент" }),
      desc: mzPick(lang, { ar: "مراجعة تاريخية ومعرفية للمحطات", en: "Thorough historical review for every landmark", fr: "Une révision historique rigoureuse pour chaque site", tr: "Her mekân için kapsamlı tarihî inceleme", ur: "ہر مقام کا مکمل تاریخی جائزہ", ms: "Semakan sejarah yang teliti untuk setiap mercu tanda", ru: "Тщательная историческая проверка каждого места" }),
    },
    {
      num: mzIsRtl(lang) ? "24/7" : "24/7 Access",
      desc: mzPick(lang, { ar: "استكشف المعالم في الوقت المناسب لك", en: "Explore landmarks at your own convenience", fr: "Découvrez les sites à votre rythme", tr: "Mekânları kendi rahatınıza göre keşfedin", ur: "اپنی سہولت کے مطابق مقامات دیکھیں", ms: "Terokai mercu tanda mengikut keselesaan anda", ru: "Изучайте места в удобном темпе" }),
    },
  ];

  const howItWorksSteps = mzPick(lang, { ar: [
        { step: "1", text: "اقترب من المعلم" },
        { step: "2", text: "يتعرف التطبيق على موقعك" },
        { step: "3", text: "اختر لغتك المفضلة" },
        { step: "4", text: "استمع أثناء التجول" },
        { step: "5", text: "احفظ ذكريات زيارتك" },
      ], en: [
        { step: "1", text: "Approach the landmark" },
        { step: "2", text: "App detects location" },
        { step: "3", text: "Choose your language" },
        { step: "4", text: "Listen while exploring" },
        { step: "5", text: "Save visit memories" },
      ], fr: [
        { step: "1", text: "Approchez-vous du site" },
        { step: "2", text: "L'application détecte votre position" },
        { step: "3", text: "Choisissez votre langue" },
        { step: "4", text: "Écoutez en explorant" },
        { step: "5", text: "Gardez les souvenirs de votre visite" },
      ], tr: [
        { step: "1", text: "Mekâna yaklaşın" },
        { step: "2", text: "Uygulama konumu algılar" },
        { step: "3", text: "Dilinizi seçin" },
        { step: "4", text: "Gezerken dinleyin" },
        { step: "5", text: "Ziyaret anılarınızı saklayın" },
      ], ur: [
        { step: "1", text: "مقام کے قریب جائیں" },
        { step: "2", text: "ایپ مقام کی شناخت کرتی ہے" },
        { step: "3", text: "اپنی زبان منتخب کریں" },
        { step: "4", text: "سیر کرتے ہوئے سنیں" },
        { step: "5", text: "زیارت کی یادیں محفوظ کریں" },
      ], ms: [
        { step: "1", text: "Hampiri mercu tanda" },
        { step: "2", text: "Aplikasi mengesan lokasi" },
        { step: "3", text: "Pilih bahasa anda" },
        { step: "4", text: "Dengar sambil meneroka" },
        { step: "5", text: "Simpan kenangan lawatan" },
      ], ru: [
        { step: "1", text: "Подойдите к месту" },
        { step: "2", text: "Приложение определяет местоположение" },
        { step: "3", text: "Выберите язык" },
        { step: "4", text: "Слушайте во время прогулки" },
        { step: "5", text: "Сохраните память о поездке" },
      ] });

  const compareItems = {
    traditional: {
      title: mzPick(lang, { ar: "الجولة التقليدية", en: "Traditional Tour", fr: "Visite traditionnelle", tr: "Geleneksel tur", ur: "روایتی دورہ", ms: "Lawatan Tradisional", ru: "Обычная экскурсия" }),
      points: mzPick(lang, { ar: [
            "موعد وسرعة ثابتان للجميع",
            "لغة واحدة فقط للمجموعة",
            "ينتهي المحتوى بانتهاء الجولة",
          ], en: [
            "Fixed schedule and group pace",
            "Single language for the entire group",
            "Content ends once the tour concludes",
          ], fr: [
            "Horaire fixe et rythme du groupe",
            "Une seule langue pour tout le groupe",
            "Le contenu s'arrête à la fin de la visite",
          ], tr: [
            "Sabit saat ve grup temposu",
            "Tüm grup için tek dil",
            "İçerik tur bitince sona erer",
          ], ur: [
            "مقررہ وقت اور گروپ کی رفتار",
            "پورے گروپ کے لیے ایک ہی زبان",
            "دورہ ختم ہوتے ہی مواد ختم",
          ], ms: [
            "Jadual tetap dan rentak kumpulan",
            "Satu bahasa untuk seluruh kumpulan",
            "Kandungan tamat sebaik lawatan berakhir",
          ], ru: [
            "Фиксированное время и темп группы",
            "Один язык для всей группы",
            "Рассказ заканчивается вместе с экскурсией",
          ] }),
    },
    mzar: {
      title: mzPick(lang, { ar: "تجربة مزار الذكية", en: "Mzar Smart Experience", fr: "L'expérience intelligente Mzar", tr: "Mzar akıllı deneyimi", ur: "مزار کا اسمارٹ تجربہ", ms: "Pengalaman Pintar Mzar", ru: "Умный формат Mzar" }),
      points: mzPick(lang, { ar: [
            "ابدأ في الوقت والسرعة المناسبة لك",
            "ثماني لغات عالمية وإيقاعك الخاص",
            "احتفظ بالمحتوى داخل التطبيق دائمًا",
          ], en: [
            "Start anytime at your own preferred pace",
            "8 global languages for family members",
            "Keep content inside the app forever",
          ], fr: [
            "Commencez quand vous voulez, à votre rythme",
            "8 langues internationales pour toute la famille",
            "Gardez le contenu dans l'application pour toujours",
          ], tr: [
            "İstediğiniz zaman, kendi temponuzda başlayın",
            "Aile üyeleri için 8 dünya dili",
            "İçerik uygulamada sonsuza kadar sizde kalır",
          ], ur: [
            "جب چاہیں اپنی رفتار سے شروع کریں",
            "خاندان کے افراد کے لیے 8 عالمی زبانیں",
            "مواد ہمیشہ کے لیے ایپ میں محفوظ رکھیں",
          ], ms: [
            "Mulakan bila-bila masa mengikut rentak anda",
            "8 bahasa global untuk ahli keluarga",
            "Simpan kandungan dalam aplikasi selama-lamanya",
          ], ru: [
            "Начинайте когда угодно и в своём темпе",
            "8 мировых языков для всей семьи",
            "Контент навсегда остаётся в приложении",
          ] }),
    },
  };

  return (
    <section className={styles.audioSection} id="audio">
      {/* Hidden Audio element */}
      <audio
        ref={audioRef}
        src={currentContent.audioSrc}
        onLoadedMetadata={() => {
          if (audioRef.current && audioRef.current.duration && !isNaN(audioRef.current.duration)) {
            setDuration(Math.floor(audioRef.current.duration));
          }
        }}
        onTimeUpdate={() => {
          if (audioRef.current) {
            setCurrentTime(Math.floor(audioRef.current.currentTime));
            if (audioRef.current.duration && !isNaN(audioRef.current.duration)) {
              setDuration(Math.floor(audioRef.current.duration));
            }
          }
        }}
        onEnded={() => pauseAudio()}
        preload="metadata"
      />

      <div className={styles.container}>
        {/* Audio Intro Header */}
        <div className={styles.audioIntro}>
          <div>
            <span className={styles.eyebrow}>
              {mzPick(lang, { ar: "ميزة مزار التنافسية", en: "Mzar's Competitive Edge", fr: "L'avantage Mzar", tr: "Mzar'ın farkı", ur: "مزار کی امتیازی خصوصیت", ms: "Kelebihan Mzar", ru: "Преимущество Mzar" })}
            </span>
            <h2 className={styles.title}>
              {mzPick(lang, { ar: "المكان يروي قصته بلغتك", en: "The Place Tells Its Story in Your Language", fr: "Le lieu raconte son histoire dans votre langue", tr: "Mekân hikâyesini sizin dilinizde anlatır", ur: "مقام اپنی کہانی آپ کی زبان میں سناتا ہے", ms: "Tempat Menceritakan Kisahnya dalam Bahasa Anda", ru: "Место рассказывает свою историю на вашем языке" })}
            </h2>
            <p className={styles.subtitle}>
              {mzPick(lang, { ar: "مرشد صوتي ذكي يتفاعل مع موقعك ويصحبك بين معالم مكة والمدينة بمحتوى موثوق وبثماني لغات عالمية.", en: "A smart audio guide that interacts with your location, accompanying you through the landmarks of Makkah and Madinah with authentic content in 8 global languages.", fr: "Un guide audio intelligent qui réagit à votre position et vous accompagne sur les sites de La Mecque et de Médine avec un contenu authentique en 8 langues.", tr: "Konumunuzla etkileşim kuran, Mekke ve Medine'deki mekânlarda 8 dünya dilinde sahih içerikle size eşlik eden akıllı sesli rehber.", ur: "ایک اسمارٹ آڈیو گائیڈ جو آپ کے مقام کے مطابق کام کرتا ہے اور 8 عالمی زبانوں میں مستند مواد کے ساتھ مکہ اور مدینہ کے مقامات پر آپ کا ساتھ دیتا ہے۔", ms: "Panduan audio pintar yang berinteraksi dengan lokasi anda, menemani anda di mercu tanda Makkah dan Madinah dengan kandungan sahih dalam 8 bahasa global.", ru: "Умный аудиогид, который реагирует на ваше местоположение и сопровождает вас по местам Мекки и Медины с достоверным контентом на 8 языках." })}
            </p>
          </div>

          <div className={styles.audioStats}>
            {audioStats.map((stat, idx) => (
              <div key={idx} className={styles.audioStat}>
                <strong>{stat.num}</strong>
                <span>{stat.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Audio Demo (Map station + Player) */}
        <div className={styles.audioDemo}>
          {/* Station Map Side (Jabal Al-Nour only) */}
          <div className={styles.routeMap}>
            <h3>{mzPick(lang, { ar: "مسار معالم مكة", en: "Makkah Landmarks Route", fr: "Parcours des sites de La Mecque", tr: "Mekke mekânları rotası", ur: "مکہ کے مقامات کا راستہ", ms: "Laluan Mercu Tanda Makkah", ru: "Маршрут по местам Мекки" })}</h3>
            <p>
              {mzPick(lang, { ar: "استمع إلى نموذج تجربة المحتوى الإثرائي المرتبط بالمكان.", en: "Experience a preview of the location-aware audio guide.", fr: "Découvrez un aperçu du guide audio géolocalisé.", tr: "Konuma duyarlı sesli rehberin önizlemesini deneyimleyin.", ur: "مقام کے مطابق چلنے والے آڈیو گائیڈ کی جھلک دیکھیں۔", ms: "Alami pratonton panduan audio berasaskan lokasi.", ru: "Попробуйте аудиогид, работающий по местоположению." })}
            </p>
            <div className={styles.mapStations}>
              <div className={styles.mapStation}>
                <div className={styles.stationPin}>1</div>
                <div className={styles.stationInfo}>
                  <div className={styles.stationHeader}>
                    <strong>{mzPick(lang, { ar: "جبل النور", en: "Jabal Al-Nour", fr: "Jabal al-Nour", tr: "Nur Dağı", ur: "جبلِ نور", ms: "Jabal Nur", ru: "Гора Ан-Нур" })}</strong>
                    <span className={styles.stationDistance}>
                      {mzPick(lang, { ar: "الموقع الحالي", en: "Current Location", fr: "Position actuelle", tr: "Mevcut konum", ur: "موجودہ مقام", ms: "Lokasi Semasa", ru: "Текущее местоположение" })}
                    </span>
                  </div>
                  <small>
                    {mzPick(lang, { ar: "قصة نزول الوحي وغار حراء", en: "Story of the Revelation & Cave of Hira", fr: "L'histoire de la Révélation et de la grotte de Hira", tr: "Vahyin ve Hira Mağarası'nın hikâyesi", ur: "وحی اور غارِ حرا کا قصہ", ms: "Kisah Wahyu & Gua Hira", ru: "История Откровения и пещеры Хира" })}
                  </small>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Player Side */}
          <div className={styles.audioPlayer}>
            <div className={styles.audioCover}>
              <span className={styles.coverBadge}>
                {mzPick(lang, { ar: "يتفاعل مع موقعك", en: "Location Aware", fr: "Géolocalisé", tr: "Konuma duyarlı", ur: "مقام سے باخبر", ms: "Peka Lokasi", ru: "По местоположению" })}
              </span>
              <div className={styles.coverText}>
                <small>{mzPick(lang, { ar: "مكة المكرمة", en: "Makkah Al-Mukarramah", fr: "La Mecque", tr: "Mekke-i Mükerreme", ur: "مکہ مکرمہ", ms: "Makkah Al-Mukarramah", ru: "Мекка" })}</small>
                <h3>{currentContent.title}</h3>
              </div>
            </div>

            <div className={styles.playerBody}>
              <div className={styles.playerToolbar}>
                <button
                  type="button"
                  className={styles.playDemo}
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6 fill-current" />
                  ) : (
                    <Play className="w-6 h-6 fill-current translate-x-0.5" />
                  )}
                </button>

                <div className={styles.playerMeta}>
                  <strong>
                    {mzPick(lang, { ar: "استمع إلى نموذج قصير", en: "Listen to a Short Preview", fr: "Écouter un court extrait", tr: "Kısa bir önizleme dinleyin", ur: "مختصر جھلک سنیں", ms: "Dengar Pratonton Ringkas", ru: "Послушать отрывок" })}
                  </strong>
                  <span>
                    {mzPick(lang, { ar: "محتوى إثرائي مرتبط بالموقع", en: "Enriching location-based audio", fr: "Un audio enrichissant selon le lieu", tr: "Konuma dayalı zenginleştirici ses", ur: "مقام کے مطابق معلوماتی آڈیو", ms: "Audio pengayaan berasaskan lokasi", ru: "Познавательный аудиорассказ по месту" })}
                  </span>
                </div>

                <select
                  className={styles.languageSelect}
                  value={selectedLanguage}
                  onChange={handleLanguageChange}
                  aria-label={mzPick(lang, { ar: "لغة المقطع", en: "Audio language", fr: "Langue audio", tr: "Ses dili", ur: "آڈیو کی زبان", ms: "Bahasa audio", ru: "Язык аудио" })}
                >
                  {Object.entries(languagesData).map(([code, item]) => (
                    <option key={code} value={code}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Progress Bar */}
              <div
                className={styles.progressTrack}
                onClick={handleSeek}
                role="progressbar"
                aria-valuenow={progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className={styles.progressFill}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div className={styles.progressTimes}>
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>

              {/* Transcript - Commented out for now
              <div className={styles.audioTranscript}>
                {currentContent.transcript}
              </div>
              */}
            </div>
          </div>
        </div>

        {/* 5 How it works steps */}
        <div className={styles.audioHow}>
          {howItWorksSteps.map((step) => (
            <div key={step.step} className={styles.audioHowItem}>
              <b>{step.step}</b>
              {step.text}
            </div>
          ))}
        </div>

        {/* Comparison Cards */}
        <div className={styles.audioCompare}>
          <div className={styles.compareCard}>
            <h3>{compareItems.traditional.title}</h3>
            <ul>
              {compareItems.traditional.points.map((pt, i) => (
                <li key={i}>
                  <span>•</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.compareCard}>
            <h3>{compareItems.mzar.title}</h3>
            <ul>
              {compareItems.mzar.points.map((pt, i) => (
                <li key={i}>
                  <Check className="w-5 h-5 text-[#ead494]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Audio Action Buttons */}
        <div className={styles.audioActions}>
          <button
            type="button"
            className={styles.btnLight}
            onClick={() => {
              const el = document.getElementById("audio");
              if (el) {
                el.scrollIntoView({ behavior: "smooth" });
              }
              if (!isPlaying) {
                playAudio();
              }
            }}
          >
            <Volume2 className="w-5 h-5 text-[#315f4c]" />
            <span>{mzPick(lang, { ar: "استمع إلى نموذج", en: "Listen to Sample", fr: "Écouter un extrait", tr: "Örnek dinleyin", ur: "نمونہ سنیں", ms: "Dengar Sampel", ru: "Прослушать пример" })}</span>
          </button>

          <a
            className={styles.btnPrimaryAction}
            href={APP_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Download className="w-5 h-5" />
            <span>{mzPick(lang, { ar: "حمّل تطبيق مزار", en: "Download Mzar App", fr: "Télécharger l'application Mzar", tr: "Mzar uygulamasını indirin", ur: "مزار ایپ ڈاؤن لوڈ کریں", ms: "Muat Turun Aplikasi Mzar", ru: "Скачать приложение Mzar" })}</span>
          </a>

          <a
            className={styles.btnOutlineLight}
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="w-5 h-5" />
            <span>{mzPick(lang, { ar: "تواصل معنا عبر واتساب", en: "Contact via WhatsApp", fr: "Contacter via WhatsApp", tr: "WhatsApp ile iletişim", ur: "واٹس ایپ پر رابطہ کریں", ms: "Hubungi melalui WhatsApp", ru: "Связаться в WhatsApp" })}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
