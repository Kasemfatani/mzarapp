import { pick as mzPick } from "@/i18n/locales";
import { getServerLocale } from "@/lib/localeServer";
import { Info } from 'lucide-react';

export function PlatformRole( { isAr }) {
	const __loc = getServerLocale();
  return (
    <section className="bg-white py-20 md:py-32">
      <div className="container mx-auto max-w-5xl px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl text-[#0d5940] md:text-5xl">
           {mzPick(__loc, { ar: "دورنا في مزار", en: "Our Role at Mzar", fr: "Notre rôle chez Mzar", tr: "Mzar'daki rolümüz", ur: "مزار میں ہمارا کردار", ms: "Peranan Kami di Mzar", ru: "Наша роль" })}
          </h2>
          {/* <p className="mx-auto max-w-2xl text-xl text-[#718096]">
            {isAr ? "عن مزار " : "About Mzar "}
          </p> */}
        </div>

        <div className="overflow-hidden rounded-3xl border-2 border-[#c9a961] bg-gradient-to-br from-[#e8f4f0] to-white p-10 shadow-xl md:p-12">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#c9a961]">
            <Info className="h-8 w-8 text-white" strokeWidth={2.5} />
          </div>
          <p className="text-2xl leading-relaxed text-[#0d5940] md:text-3xl">
             {mzPick(__loc, { ar: "مزار هي منصة رقمية مبتكرة تهدف إلى إثراء تجربة الحجاج والمعتمرين والزوار عبر تجارب معرفية وتاريخية وإيمانية تروي قصة المكان وتُشعر الزائر بعظمة الرحلة.", en: "Mzar is an innovative digital platform designed to enrich the experience of pilgrims, Umrah performers, and visitors through knowledge-based, historical, and faith-inspired experiences that tell the story of the place and convey the greatness of the journey.", fr: "Mzar est une plateforme numérique innovante conçue pour enrichir l'expérience des pèlerins du Hajj et de l'Omra et des visiteurs, à travers des expériences fondées sur le savoir, l'histoire et la foi, qui racontent l'histoire du lieu et transmettent la grandeur du voyage.", tr: "Mzar; hacıların, umrecilerin ve ziyaretçilerin deneyimini, mekânın hikâyesini anlatan ve yolculuğun büyüklüğünü aktaran bilgiye, tarihe ve imana dayalı deneyimlerle zenginleştirmek için tasarlanmış yenilikçi bir dijital platformdur.", ur: "مزار ایک جدید ڈیجیٹل پلیٹ فارم ہے جو حجاج، معتمرین اور زائرین کے تجربے کو علم، تاریخ اور ایمان پر مبنی تجربات کے ذریعے بھرپور بنانے کے لیے تیار کیا گیا ہے، جو مقام کی کہانی سناتے اور سفر کی عظمت کو اجاگر کرتے ہیں۔", ms: "Mzar ialah platform digital inovatif yang direka untuk memperkaya pengalaman jemaah haji, umrah dan pengunjung melalui pengalaman berasaskan ilmu, sejarah dan keimanan yang menceritakan kisah tempat dan menyampaikan keagungan perjalanan.", ru: "Mzar — инновационная цифровая платформа, обогащающая опыт паломников хаджа и умры и других гостей через познавательные, исторические и духовные программы, которые рассказывают историю места и передают величие путешествия." })}
          </p>
          <div className="mt-8 rounded-2xl bg-white p-6">
            <p className="text-xl leading-relaxed text-[#4a5568]">
              💡 {mzPick(__loc, { ar: "من خلال مزار، يمكن للمستخدمين استكشاف أبرز المواقع الدينية والتاريخية والثقافية في مكة المكرمة والمدينة المنورة بسهولة ومرونة، عبر جولات إرشادية ذكية وخيارات نقل مريحة وتقنيات تفاعلية حديثة.", en: "Through Mzar, users can explore the most prominent historical and cultural sites in Makkah Al-Mukarramah and Al-Madinah Al-Munawwarah with ease and flexibility, via smart guided experiences, comfortable transportation options, and modern interactive technologies. ", fr: "Grâce à Mzar, les utilisateurs peuvent découvrir facilement et en toute flexibilité les principaux sites historiques et culturels de La Mecque et de Médine, avec des expériences guidées intelligentes, des options de transport confortables et des technologies interactives modernes. ", tr: "Mzar sayesinde kullanıcılar, akıllı rehberli deneyimler, konforlu ulaşım seçenekleri ve modern etkileşimli teknolojilerle Mekke-i Mükerreme ve Medine-i Münevvere'deki en önemli tarihî ve kültürel mekânları kolayca ve esnek biçimde keşfedebilir. ", ur: "مزار کے ذریعے صارفین اسمارٹ گائیڈڈ تجربات، آرام دہ ٹرانسپورٹ کے انتخاب اور جدید انٹرایکٹو ٹیکنالوجی کے ساتھ مکہ مکرمہ اور مدینہ منورہ کے نمایاں تاریخی و ثقافتی مقامات آسانی اور لچک سے دیکھ سکتے ہیں۔ ", ms: "Melalui Mzar, pengguna boleh meneroka tapak sejarah dan budaya paling terkenal di Makkah Al-Mukarramah dan Al-Madinah Al-Munawwarah dengan mudah dan fleksibel, melalui pengalaman berpandu pintar, pilihan pengangkutan yang selesa dan teknologi interaktif moden. ", ru: "С Mzar можно легко и гибко знакомиться с главными историческими и культурными местами Мекки и Медины: умные экскурсии, удобный транспорт и современные интерактивные технологии. " })}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
