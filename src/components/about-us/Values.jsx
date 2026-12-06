import { pick as mzPick } from "@/i18n/locales";
import {
	Shield,
	Lock,
	Heart,
	Award,
	Smile,
	Sparkles,
	History,
	Lightbulb,
	Coffee,
	Target,
	BadgeCheck, // add for Authenticity
	Star, // add for Excellence
} from "lucide-react";

export default function Values({ lang }) {
	const isAr = lang === "ar";

	const values = [
		{
			icon: Sparkles,
			label: mzPick(lang, { ar: "الإثراء", en: "Enrichment", fr: "Enrichissement", tr: "Zenginleştirme", ur: "معلومات میں اضافہ", ms: "Pengayaan", ru: "Познание" }),
			description: mzPick(lang, { ar: "نُضيف معنى ومعرفة لكل زيارة.", en: "Adding meaning and knowledge to every visit.", fr: "Donner du sens et du savoir à chaque visite.", tr: "Her ziyarete anlam ve bilgi katmak.", ur: "ہر زیارت کو معنی اور علم سے بھرنا۔", ms: "Menambah makna dan ilmu pada setiap lawatan.", ru: "Наполнять каждый визит смыслом и знаниями." }),
		},
		{
			icon: BadgeCheck, // changed from History to BadgeCheck
			label: mzPick(lang, { ar: "الأصالة", en: "Authenticity", fr: "Authenticité", tr: "Özgünlük", ur: "اصالت", ms: "Keaslian", ru: "Подлинность" }),
			description: mzPick(lang, { ar: "نُبرز تاريخ المكان وهويته الحقيقية.", en: "Highlighting the true history and identity of each place.", fr: "Mettre en lumière l'histoire véritable et l'identité de chaque lieu.", tr: "Her mekânın gerçek tarihini ve kimliğini öne çıkarmak.", ur: "ہر مقام کی حقیقی تاریخ اور شناخت کو اجاگر کرنا۔", ms: "Menonjolkan sejarah sebenar dan identiti setiap tempat.", ru: "Раскрывать подлинную историю и облик каждого места." }),
		},
		{
			icon: Lightbulb,
			label: mzPick(lang, { ar: "الابتكار", en: "Innovation", fr: "Innovation", tr: "Yenilik", ur: "جدت", ms: "Inovasi", ru: "Инновации" }),
			description: mzPick(lang, { ar: "ندمج التقنية لتجربة تفاعلية حديثة.", en: "Integrating technology for a modern interactive experience.", fr: "Intégrer la technologie pour une expérience moderne et interactive.", tr: "Modern ve etkileşimli bir deneyim için teknolojiyi bütünleştirmek.", ur: "جدید اور انٹرایکٹو تجربے کے لیے ٹیکنالوجی کا استعمال۔", ms: "Menggabungkan teknologi untuk pengalaman interaktif yang moden.", ru: "Использовать технологии для современного интерактивного опыта." }),
		},
		{
			icon: Coffee,
			label: mzPick(lang, { ar: "الضيافة", en: "Hospitality", fr: "Hospitalité", tr: "Misafirperverlik", ur: "مہمان نوازی", ms: "Layanan Mesra", ru: "Гостеприимство" }),
			description: mzPick(lang, { ar: "نُقدم تجربة تعكس كرم المجتمع السعودي.", en: "Delivering an experience that reflects Saudi generosity.", fr: "Offrir une expérience qui reflète la générosité saoudienne.", tr: "Suudi cömertliğini yansıtan bir deneyim sunmak.", ur: "ایسا تجربہ فراہم کرنا جو سعودی سخاوت کی عکاسی کرے۔", ms: "Menyampaikan pengalaman yang mencerminkan kemurahan hati Saudi.", ru: "Дарить впечатления, отражающие саудовское радушие." }),
		},
		{
			icon: Star, // changed from Target to Star
			label: mzPick(lang, { ar: "التميز", en: "Excellence", fr: "Excellence", tr: "Mükemmellik", ur: "عمدگی", ms: "Kecemerlangan", ru: "Совершенство" }),
			description: mzPick(lang, { ar: "نلتزم بالجودة في كل تفاصيل التجربة.", en: "Commitment to quality in every detail.", fr: "L'exigence de qualité dans chaque détail.", tr: "Her ayrıntıda kaliteye bağlılık.", ur: "ہر تفصیل میں معیار کی پابندی۔", ms: "Komitmen terhadap kualiti dalam setiap perincian.", ru: "Внимание к качеству в каждой детали." }),
		},
	];

	return (
		<section className="bg-white py-20 md:py-28">
			<div className="container mx-auto max-w-7xl px-6 lg:px-8">
				{/* Title */}
				<h2 className="mb-16 text-center text-4xl text-[#0d5940] md:text-5xl">
					{mzPick(lang, { ar: "قيمنا", en: "Our Values", fr: "Nos valeurs", tr: "Değerlerimiz", ur: "ہماری اقدار", ms: "Nilai Kami", ru: "Наши ценности" })}
				</h2>

				{/* Values List */}
				<div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
					{values.map((value, index) => {
						const Icon = value.icon;
						return (
							<div
								key={index}
								className="flex flex-col items-center rounded-3xl border-2 border-[#e2e8f0] bg-white p-8 transition-all duration-300 hover:border-[#c9a961]"
							>
								<div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f5f2ed]">
									<Icon className="h-8 w-8 text-[#c9a961]" strokeWidth={2.5} />
								</div>
								<p className="text-center text-xl text-[#0d5940]">
									{value.label}
								</p>
								<p className="mt-2 text-center text-lg leading-relaxed text-[#718096]">
									{value.description}
								</p>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
