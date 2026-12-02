import { pick as mzPick } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";
import { Lock, Server, Shield, Eye } from "lucide-react";

export default function DataSecurity({ isAr }) {
	const __loc = useMzLocale();
	const securityFeatures = [
		{
			icon: Lock,
			title: mzPick(__loc, { ar: "تشفير متقدم", en: "Advanced Encryption", fr: "Chiffrement avancé", tr: "Gelişmiş şifreleme", ur: "جدید انکرپشن", ms: "Penyulitan Lanjutan", ru: "Надёжное шифрование" }),
			description: mzPick(__loc, { ar: "جميع بياناتك الشخصية والمعاملات المالية مشفّرة بتقنيات SSL/TLS.", en: "All your personal data and financial transactions are encrypted using SSL/TLS technologies.", fr: "Toutes vos données personnelles et transactions financières sont chiffrées grâce aux technologies SSL/TLS.", tr: "Tüm kişisel verileriniz ve finansal işlemleriniz SSL/TLS teknolojileriyle şifrelenir.", ur: "آپ کا تمام ذاتی ڈیٹا اور مالی لین دین SSL/TLS ٹیکنالوجی کے ذریعے انکرپٹ کیا جاتا ہے۔", ms: "Semua data peribadi dan transaksi kewangan anda disulitkan menggunakan teknologi SSL/TLS.", ru: "Все ваши персональные данные и платежи шифруются с помощью SSL/TLS." }),
		},
		{
			icon: Server,
			title: mzPick(__loc, { ar: "خوادم آمنة", en: "Secure Servers", fr: "Serveurs sécurisés", tr: "Güvenli sunucular", ur: "محفوظ سرورز", ms: "Pelayan Selamat", ru: "Защищённые серверы" }),
			description: mzPick(__loc, { ar: "نستخدم خوادم سحابية معتمدة وموثوقة ضمن مراكز بيانات مؤمنة.", en: "We rely on trusted, certified cloud servers hosted in secure data centers.", fr: "Nous utilisons des serveurs cloud fiables et certifiés, hébergés dans des centres de données sécurisés.", tr: "Güvenli veri merkezlerinde barındırılan güvenilir, sertifikalı bulut sunucularını kullanıyoruz.", ur: "ہم محفوظ ڈیٹا سینٹرز میں موجود قابلِ اعتماد اور مصدقہ کلاؤڈ سرورز استعمال کرتے ہیں۔", ms: "Kami menggunakan pelayan awan yang dipercayai dan bertauliah di pusat data yang selamat.", ru: "Мы используем надёжные сертифицированные облачные серверы в защищённых дата-центрах." }),
		},
		{
			icon: Shield,
			title: mzPick(__loc, { ar: "حماية متعددة الطبقات", en: "Multi-Layer Protection", fr: "Protection multicouche", tr: "Çok katmanlı koruma", ur: "کثیر سطحی تحفظ", ms: "Perlindungan Berbilang Lapisan", ru: "Многоуровневая защита" }),
			description: mzPick(__loc, { ar: "نطبّق أنظمة دفاع متطورة ضد الاختراقات والهجمات الإلكترونية.", en: "We implement advanced defense systems to protect against breaches and cyberattacks.", fr: "Nous mettons en place des systèmes de défense avancés contre les intrusions et les cyberattaques.", tr: "İhlallere ve siber saldırılara karşı gelişmiş savunma sistemleri uyguluyoruz.", ur: "ہم دراندازی اور سائبر حملوں سے بچاؤ کے لیے جدید دفاعی نظام استعمال کرتے ہیں۔", ms: "Kami melaksanakan sistem pertahanan lanjutan untuk melindungi daripada pencerobohan dan serangan siber.", ru: "Мы применяем современные средства защиты от взломов и кибератак." }),
		},
		{
			icon: Eye,
			title: mzPick(__loc, { ar: "مراقبة مستمرة", en: "Continuous Monitoring", fr: "Surveillance continue", tr: "Sürekli izleme", ur: "مسلسل نگرانی", ms: "Pemantauan Berterusan", ru: "Постоянный мониторинг" }),
			description: mzPick(__loc, { ar: "يعمل فريق أمن سيبراني متخصص على مدار الساعة.", en: "A dedicated cybersecurity team operates around the clock.", fr: "Une équipe dédiée à la cybersécurité veille 24 h/24.", tr: "Özel bir siber güvenlik ekibi günün her saati çalışır.", ur: "سائبر سکیورٹی کی مخصوص ٹیم چوبیس گھنٹے کام کرتی ہے۔", ms: "Pasukan keselamatan siber khas beroperasi sepanjang masa.", ru: "Специальная команда по кибербезопасности работает круглосуточно." }),
		},
	];

	return (
		<section className="bg-white py-12 ">
			<div className="container mx-auto max-w-7xl px-6 lg:px-8">
				{/* Main Trust Box */}
				<div className="mb-16 overflow-hidden rounded-3xl bg-gradient-to-br from-[#0d5940] to-[#116149] p-12 text-center shadow-2xl md:p-16">
					<div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-[#c9a961] shadow-xl">
						<Lock className="h-12 w-12 text-white" strokeWidth={2.5} />
					</div>
					<h2 className="mb-6 text-4xl text-white md:text-5xl">
						{mzPick(__loc, { ar: "أمان بياناتك أولويتنا", en: "Your Data Security is Our Priority", fr: "La sécurité de vos données est notre priorité", tr: "Veri güvenliğiniz önceliğimizdir", ur: "آپ کے ڈیٹا کی حفاظت ہماری ترجیح ہے", ms: "Keselamatan Data Anda Keutamaan Kami", ru: "Безопасность ваших данных — наш приоритет" })}
					</h2>
					<p className="mx-auto max-w-3xl text-2xl leading-relaxed text-white/95 mb-4">
						{mzPick(__loc, { ar: "نستخدم أحدث أنظمة الأمان الرقمية المعتمدة دولياً لضمان أن تكون تجربتك معنا آمنة في كل خطوة ــ من تصفح الموقع وحتى إتمام الحجز. ", en: "We use the latest internationally approved digital security systems to ensure your experience with us is safe at every step ــ from browsing the website to completing your booking. ", fr: "Nous utilisons les systèmes de sécurité numérique les plus récents et reconnus internationalement pour que votre expérience soit sûre à chaque étape, de la navigation sur le site à la finalisation de votre réservation. ", tr: "Web sitesinde gezinmekten rezervasyonunuzu tamamlamaya kadar her adımda güvende olmanız için uluslararası onaylı en yeni dijital güvenlik sistemlerini kullanıyoruz. ", ur: "ہم بین الاقوامی طور پر منظور شدہ جدید ترین ڈیجیٹل سکیورٹی نظام استعمال کرتے ہیں تاکہ ویب سائٹ دیکھنے سے لے کر بُکنگ مکمل کرنے تک ہر مرحلے پر آپ کا تجربہ محفوظ رہے۔ ", ms: "Kami menggunakan sistem keselamatan digital terkini yang diiktiraf di peringkat antarabangsa untuk memastikan pengalaman anda selamat di setiap langkah — dari melayari laman web hingga melengkapkan tempahan. ", ru: "Мы используем новейшие международно признанные системы цифровой безопасности, чтобы на каждом шаге — от просмотра сайта до оформления бронирования — вы были защищены. " })}
					</p>
				</div>

				{/* Security Features Grid */}
				<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
					{securityFeatures.map((feature, index) => {
						const Icon = feature.icon;
						return (
							<div
								key={index}
								className="rounded-3xl bg-[#f5f2ed] p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
							>
								<div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0d5940]">
									<Icon className="h-8 w-8 text-[#c9a961]" strokeWidth={2.5} />
								</div>
								<h3 className="mb-3 text-xl text-[#0d5940]">{feature.title}</h3>
								<p className="text-lg leading-relaxed text-[#718096]">
									{feature.description}
								</p>
							</div>
						);
					})}
				</div>

				{/* Compliance Badge */}
				<div className="mt-16 rounded-3xl border-2 border-[#c9a961] bg-[#e8f4f0] p-8 text-center">
					<p className="text-xl text-[#0d5940]">
						{mzPick(__loc, { ar: "✓ متوافق مع المعايير الدولية لحماية البيانات", en: "✓ Compliant with International Data Protection Standards", fr: "✓ Conforme aux normes internationales de protection des données", tr: "✓ Uluslararası veri koruma standartlarına uygun", ur: "✓ ڈیٹا کے تحفظ کے بین الاقوامی معیارات کے مطابق", ms: "✓ Mematuhi Piawaian Perlindungan Data Antarabangsa", ru: "✓ Соответствует международным стандартам защиты данных" })}
					</p>
				</div>
			</div>
		</section>
	);
}
