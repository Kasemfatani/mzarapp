import { pick as mzPick } from "@/i18n/locales";
import {
	UserCheck,
	Headphones,
	Zap,
	Sparkles,
	BookOpenCheck,
	Languages,
} from "lucide-react";

export default function WhyMazah({ lang }) {
	const isAr = lang === "ar";

	const benefits = [
		{
			icon: Zap,
			title: mzPick(lang, { ar: "حجز فوري", en: "Instant Booking", fr: "Réservation instantanée", tr: "Anında rezervasyon", ur: "فوری بُکنگ", ms: "Tempahan Segera", ru: "Мгновенное бронирование" }),
			description: mzPick(lang, { ar: "احجز رحلتك خلال ثوانٍ عبر التطبيق واستلم التأكيد فوراً.", en: "Book your journey within seconds through the app & receive immediate confirmation.", fr: "Réservez votre voyage en quelques secondes via l'application et recevez une confirmation immédiate.", tr: "Yolculuğunuzu uygulama üzerinden saniyeler içinde rezerve edin ve anında onay alın.", ur: "ایپ کے ذریعے چند سیکنڈز میں اپنا سفر بُک کریں اور فوری تصدیق حاصل کریں۔", ms: "Tempah perjalanan anda dalam beberapa saat melalui aplikasi dan terima pengesahan segera.", ru: "Бронируйте поездку в приложении за несколько секунд и сразу получайте подтверждение." }),
		},
		{
			icon: UserCheck,
			title: mzPick(lang, { ar: "مرشدون متخصصون ومعتمدون", en: "Certified Specialized Guides", fr: "Guides spécialisés certifiés", tr: "Sertifikalı uzman rehberler", ur: "مصدقہ ماہر گائیڈز", ms: "Pemandu Pakar Bertauliah", ru: "Сертифицированные гиды-специалисты" }),
			description: mzPick(lang, { ar: "فريق من الخبراء المؤهلين يملكون معرفة دقيقة بالمواقع التاريخية.", en: "A team of qualified experts with in-depth knowledge of historical sites.", fr: "Une équipe d'experts qualifiés connaissant en profondeur les sites historiques.", tr: "Tarihî mekânlar hakkında derin bilgiye sahip nitelikli uzmanlardan oluşan bir ekip.", ur: "تاریخی مقامات کا گہرا علم رکھنے والے ماہرین کی ٹیم۔", ms: "Pasukan pakar berkelayakan dengan pengetahuan mendalam tentang tapak bersejarah.", ru: "Команда квалифицированных экспертов, глубоко знающих исторические места." }),
		},
		{
			icon: Sparkles,
			title: mzPick(lang, { ar: "تجارب مصممة خصيصاً لك", en: "Experiences Designed Just for You", fr: "Des expériences conçues pour vous", tr: "Size özel tasarlanmış deneyimler", ur: "آپ کے لیے تیار کردہ تجربات", ms: "Pengalaman Direka Khas untuk Anda", ru: "Программы, созданные для вас" }),
			description: mzPick(lang, { ar: "خيارات تناسب الأفراد والعائلات والمجموعات، لتعيش تجربة تناسب اهتماماتك.", en: "Options suitable for individuals, families, and groups ــ so your experience matches your interests.", fr: "Des options adaptées aux individus, aux familles et aux groupes, pour que votre expérience corresponde à vos centres d'intérêt.", tr: "Bireyler, aileler ve gruplar için uygun seçenekler; böylece deneyiminiz ilgi alanlarınıza uyar.", ur: "انفرادی زائرین، خاندانوں اور گروپس کے لیے موزوں انتخاب، تاکہ تجربہ آپ کی دلچسپی کے مطابق ہو۔", ms: "Pilihan yang sesuai untuk individu, keluarga dan kumpulan supaya pengalaman anda sepadan dengan minat anda.", ru: "Варианты для индивидуальных гостей, семей и групп — чтобы программа отвечала вашим интересам." }),
		},
		{
			icon: BookOpenCheck,
			title: mzPick(lang, { ar: "محتوى موثوق", en: "Trusted Content", fr: "Un contenu fiable", tr: "Güvenilir içerik", ur: "قابلِ اعتماد مواد", ms: "Kandungan Dipercayai", ru: "Надёжный контент" }),
			description: mzPick(lang, { ar: "نقدّم معلومات دقيقة وتجارب مدروسة بعناية.", en: "We provide accurate information & carefully curated experiences.", fr: "Nous fournissons des informations exactes et des expériences soigneusement sélectionnées.", tr: "Doğru bilgiler ve özenle seçilmiş deneyimler sunuyoruz.", ur: "ہم درست معلومات اور احتیاط سے منتخب کیے گئے تجربات فراہم کرتے ہیں۔", ms: "Kami menyediakan maklumat yang tepat dan pengalaman yang dipilih dengan teliti.", ru: "Мы даём точную информацию и тщательно подобранные программы." }),
		},
		{
			icon: Languages,
			title: mzPick(lang, { ar: "إثراء معرفي متعدد اللغات", en: "Multilingual Knowledge Enrichment", fr: "Un enrichissement multilingue", tr: "Çok dilli bilgi zenginliği", ur: "کثیر لسانی معلومات", ms: "Pengayaan Ilmu Pelbagai Bahasa", ru: "Знания на многих языках" }),
			description: mzPick(lang, { ar: "دليل صوتي ونصي بـ8 لغات عالمية يرافقك في رحلتك.", en: "Audio & text guides are available in 8 international languages throughout your journey.", fr: "Des guides audio et texte sont disponibles en 8 langues internationales tout au long de votre voyage.", tr: "Yolculuğunuz boyunca 8 uluslararası dilde sesli ve yazılı rehberler mevcuttur.", ur: "پورے سفر کے دوران 8 بین الاقوامی زبانوں میں آڈیو اور تحریری رہنمائی دستیاب ہے۔", ms: "Panduan audio dan teks tersedia dalam 8 bahasa antarabangsa sepanjang perjalanan anda.", ru: "Аудио- и текстовые гиды на 8 международных языках доступны на протяжении всей поездки." }),
		},
		{
			icon: Headphones,
			title: mzPick(lang, { ar: "دعم متواصل على مدار الساعة", en: "24/7 Continuous Support", fr: "Assistance continue 24 h/24, 7 j/7", tr: "7/24 kesintisiz destek", ur: "24/7 مسلسل معاونت", ms: "Sokongan Berterusan 24/7", ru: "Круглосуточная поддержка" }),
			description: mzPick(lang, { ar: "فريق دعم جاهز دائماً للرد على استفساراتك ومساعدتك في كل مرحلة من رحلتك.", en: "A dedicated support team is always ready to assist you at every stage of your trip.", fr: "Une équipe d'assistance dédiée est toujours prête à vous aider à chaque étape de votre voyage.", tr: "Özel destek ekibimiz yolculuğunuzun her aşamasında size yardımcı olmaya her zaman hazırdır.", ur: "ایک مخصوص سپورٹ ٹیم سفر کے ہر مرحلے پر آپ کی مدد کے لیے ہمیشہ تیار ہے۔", ms: "Pasukan sokongan khas sentiasa bersedia membantu anda di setiap peringkat perjalanan.", ru: "Специальная команда поддержки всегда готова помочь на любом этапе поездки." }),
		},
	];

	return (
		<section className="bg-white py-20 md:py-28">
			<div className="container mx-auto max-w-7xl px-6 lg:px-8">
				{/* Title */}
				<h2 className="mb-16 text-center text-4xl text-[#0d5940] md:text-5xl">
					{mzPick(lang, { ar: 'لماذا يختار الآلاف "مزار"؟ ', en: 'Why Do Thousands Choose "Mzar"?', fr: "Pourquoi des milliers de personnes choisissent « Mzar » ?", tr: "Binlerce kişi neden «Mzar»ı seçiyor?", ur: "ہزاروں لوگ «مزار» کو کیوں چنتے ہیں؟", ms: "Mengapa Ribuan Memilih «Mzar»?", ru: "Почему тысячи людей выбирают «Mzar»?" })}
				</h2>

				{/* Benefits Grid */}
				<div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
					{benefits.map((benefit, index) => {
						const Icon = benefit.icon;
						return (
							<div
								key={index}
								className="group rounded-3xl border border-[#e2e8f0] bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#c9a961] hover:shadow-lg"
							>
								<div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#f5f2ed]">
									<Icon className="h-7 w-7 text-[#c9a961]" strokeWidth={2.5} />
								</div>
								<h3 className="mb-3 text-2xl text-[#0d5940]">
									{benefit.title}
								</h3>
								<p className="text-lg leading-relaxed text-[#718096]">
									{benefit.description}
								</p>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
