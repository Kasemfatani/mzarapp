import { pick as mzPick } from "@/i18n/locales";
import { Target, Compass } from 'lucide-react';

export default function MissionVision( { lang } ) {
  const isAr = lang === 'ar';
  return (
    <section className="bg-[#f5f2ed] py-20 md:py-28">
      <div className="container mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Mission Card */}
          <div className="group rounded-3xl bg-white p-10 shadow-md transition-shadow duration-300 hover:shadow-xl md:p-12">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0d5940]">
              <Target className="h-9 w-9 text-[#c9a961]" strokeWidth={2.5} />
            </div>
            <h3 className="mb-4 text-3xl text-[#0d5940] md:text-4xl">
             {mzPick(lang, { ar: 'رسالتنا', en: 'Our Mission', fr: "Notre mission", tr: "Misyonumuz", ur: "ہمارا مشن", ms: "Misi Kami", ru: "Наша миссия" })}
            </h3>
            <p className="text-xl leading-relaxed text-[#4a5568]">
              {mzPick(lang, { ar: 'نقدّم تجارب زيارة تثري معرفة الزائر بالمواقع التاريخية والثقافية في مكة والمدينة، من خلال حلول تقنية مبتكرة تضمن له تجربة مريحة وموثوقة وسهلة الوصول. ', en: "We provide visitation experiences that deepen visitors’ knowledge of historical and cultural landmarks in Makkah and Madinah through innovative technological solutions that ensure a comfortable, reliable, and easily accessible experience. ", fr: "Nous proposons des expériences de visite qui approfondissent la connaissance des sites historiques et culturels de La Mecque et de Médine, grâce à des solutions technologiques innovantes garantissant une expérience confortable, fiable et facilement accessible. ", tr: "Mekke ve Medine'deki tarihî ve kültürel mekânlara dair bilgiyi derinleştiren ziyaret deneyimlerini; konforlu, güvenilir ve kolay erişilebilir bir deneyim sağlayan yenilikçi teknolojik çözümlerle sunuyoruz. ", ur: "ہم ایسے زیارتی تجربات فراہم کرتے ہیں جو مکہ مکرمہ اور مدینہ منورہ کے تاریخی و ثقافتی مقامات کے بارے میں زائرین کی معلومات کو گہرا کرتے ہیں، جدید ٹیکنالوجی کے ذریعے جو آرام دہ، قابلِ اعتماد اور آسان رسائی والا تجربہ یقینی بناتی ہے۔ ", ms: "Kami menyediakan pengalaman lawatan yang mendalamkan pengetahuan pengunjung tentang tapak sejarah dan budaya di Makkah dan Madinah melalui penyelesaian teknologi inovatif yang menjamin pengalaman yang selesa, boleh dipercayai dan mudah diakses. ", ru: "Мы создаём программы, которые углубляют знания гостей об исторических и культурных местах Мекки и Медины, используя современные технологии для комфортного, надёжного и доступного путешествия. " })}
            </p>
          </div>

          {/* Vision Card */}
          <div className="group rounded-3xl bg-white p-10 shadow-md transition-shadow duration-300 hover:shadow-xl md:p-12">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#c9a961]">
              <Compass className="h-9 w-9 text-[#0d5940]" strokeWidth={2.5} />
            </div>
            <h3 className="mb-4 text-3xl text-[#0d5940] md:text-4xl">
              {mzPick(lang, { ar: 'رؤيتنا', en: 'Our Vision', fr: "Notre vision", tr: "Vizyonumuz", ur: "ہمارا وژن", ms: "Visi Kami", ru: "Наше видение" })}
            </h3>
            <p className="text-xl leading-relaxed text-[#4a5568]">
              {mzPick(lang, { ar: 'أن تكون مزار المنصة الرائدة للتجارب الإثرائية في مكة المكرمة والمدينة المنورة، تجمع بين الأصالة والتقنية لتقديم تجربة استكشاف ذكية ومتكاملة. ', en: 'To become the leading enrichment-experience platform in Makkah and Madinah, combining authenticity and technology to deliver a smart and fully integrated exploration experience. ', fr: "Devenir la plateforme de référence des expériences enrichissantes à La Mecque et à Médine, alliant authenticité et technologie pour offrir une exploration intelligente et complète. ", tr: "Özgünlük ile teknolojiyi birleştirerek akıllı ve bütünleşik bir keşif deneyimi sunan, Mekke ve Medine'nin öncü zenginleştirici deneyim platformu olmak. ", ur: "مکہ مکرمہ اور مدینہ منورہ میں معلوماتی تجربات کا صفِ اول پلیٹ فارم بننا، جو اصالت اور ٹیکنالوجی کو یکجا کر کے ایک اسمارٹ اور مکمل تجربہ فراہم کرے۔ ", ms: "Menjadi platform pengalaman pengayaan terkemuka di Makkah dan Madinah yang menggabungkan keaslian dan teknologi untuk menyampaikan pengalaman penerokaan yang pintar dan bersepadu. ", ru: "Стать ведущей платформой познавательных программ в Мекке и Медине, сочетая подлинность и технологии ради умного и целостного знакомства с этими местами. " })}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
