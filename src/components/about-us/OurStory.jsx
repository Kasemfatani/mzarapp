import { pick as mzPick } from "@/i18n/locales";


export function OurStory( { lang } ) {
  const isAr = lang === 'ar';
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Right: Text Content */}
          <div className="order-2 lg:order-1">
            <h2 className="mb-6 text-4xl text-[#0d5940] md:text-5xl">
               {mzPick(lang, { ar: 'قصتنا', en: 'Our Story', fr: "Notre histoire", tr: "Hikâyemiz", ur: "ہماری کہانی", ms: "Kisah Kami", ru: "Наша история" })}
            </h2>
            <p className="text-xl leading-relaxed text-[#4a5568] md:text-2xl">
               {mzPick(lang, { ar: 'من قلب مكة المكرمة، انطلقت فكرة مزار لتقدم تجربة زيارة متكاملة تجمع بين الثقافة والإثراء والتقنية الحديثة. ', en: 'From the heart of Makkah Al-Mukarramah, the idea of Mzar was born to offer a comprehensive visitation experience that brings together culture, enrichment, and modern technology.', fr: "C'est au cœur de La Mecque qu'est née l'idée de Mzar : offrir une expérience de visite complète réunissant culture, enrichissement et technologie moderne.", tr: "Mzar fikri, kültürü, zenginleştirici bilgiyi ve modern teknolojiyi bir araya getiren kapsamlı bir ziyaret deneyimi sunmak amacıyla Mekke-i Mükerreme'nin kalbinde doğdu.", ur: "مزار کا خیال مکہ مکرمہ کے قلب میں پیدا ہوا، تاکہ ایسا جامع زیارتی تجربہ پیش کیا جائے جو ثقافت، معلومات اور جدید ٹیکنالوجی کو یکجا کرے۔", ms: "Dari jantung Makkah Al-Mukarramah lahirnya idea Mzar untuk menawarkan pengalaman lawatan menyeluruh yang menghimpunkan budaya, pengayaan dan teknologi moden.", ru: "Идея Mzar родилась в самом сердце Мекки — предложить целостную программу посещения, объединяющую культуру, знания и современные технологии." })}
            </p>
            <p className="mt-4 text-xl leading-relaxed text-[#4a5568] md:text-2xl">
              {mzPick(lang, { ar: 'نهدف إلى إعادة إحياء قصص الأماكن التاريخية بأسلوب الحاضر، نربط الزائر بالمكان من خلال تجربة تفاعلية تثري زيارته وتضيف لها معنى. ', en: 'We aim to revive the stories of historical sites through a contemporary approach, connecting visitors to each place through interactive experiences that enrich their journey and add deeper meaning to it.', fr: "Nous voulons faire revivre les récits des sites historiques avec une approche contemporaine, en reliant les visiteurs à chaque lieu par des expériences interactives qui enrichissent leur voyage et lui donnent plus de sens.", tr: "Tarihî mekânların hikâyelerini çağdaş bir yaklaşımla canlandırmayı; ziyaretçileri her mekâna, yolculuklarını zenginleştiren ve daha derin bir anlam katan etkileşimli deneyimlerle bağlamayı hedefliyoruz.", ur: "ہمارا مقصد تاریخی مقامات کی کہانیوں کو جدید انداز میں زندہ کرنا ہے، تاکہ انٹرایکٹو تجربات کے ذریعے زائرین ہر مقام سے جڑیں اور ان کا سفر بامعنی اور بھرپور ہو۔", ms: "Kami berhasrat menghidupkan kisah tapak bersejarah melalui pendekatan kontemporari, menghubungkan pengunjung dengan setiap tempat melalui pengalaman interaktif yang memperkaya perjalanan dan memberinya makna yang lebih mendalam.", ru: "Мы стремимся оживить истории исторических мест по-современному, связывая гостей с каждым местом через интерактивные впечатления, которые делают путешествие богаче и глубже." })}
            </p>
          </div>

          {/* Left: Image */}
          <div className="order-1 lg:order-2">
            <div className="overflow-hidden rounded-3xl shadow-lg">
              <img
                src="/about-us/our-story.webp"
                alt="رحلة روحانية مع مزاه"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
