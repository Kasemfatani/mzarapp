import { pick as mzPick } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";
import {
	CheckCircle2,
	UserCheck,
	Shield,
	Users,
	AlertCircle,
	Clock,
} from "lucide-react";

export default function UserResponsibilities({ isAr }) {
	const __loc = useMzLocale();
	const responsibilities = [
		{
			icon: UserCheck,
			title: mzPick(__loc, { ar: "إدخال بيانات صحيحة", en: "Providing Accurate Information", fr: "Fournir des informations exactes", tr: "Doğru bilgi sağlamak", ur: "درست معلومات فراہم کرنا", ms: "Memberikan Maklumat Tepat", ru: "Достоверные данные" }),
			description: mzPick(__loc, { ar: "يجب تسجيل معلومات دقيقة وصحيحة عند إنشاء الحساب أو إجراء أي حجز.", en: "You must provide accurate and correct information when creating an account or making any booking.", fr: "Vous devez fournir des informations exactes et correctes lors de la création d'un compte ou de toute réservation.", tr: "Hesap oluştururken veya rezervasyon yaparken doğru ve eksiksiz bilgi vermelisiniz.", ur: "اکاؤنٹ بناتے یا بُکنگ کرتے وقت آپ کو درست اور صحیح معلومات دینا ہوں گی۔", ms: "Anda mesti memberikan maklumat yang tepat dan betul semasa membuat akaun atau sebarang tempahan.", ru: "При создании аккаунта и бронировании необходимо указывать точные и верные данные." }),
		},
		{
			icon: CheckCircle2,
			title: mzPick(__loc, { ar: "الالتزام بتعليمات الجولة", en: "Adhering to Tour Instructions", fr: "Respecter les consignes de la visite", tr: "Tur talimatlarına uymak", ur: "دورے کی ہدایات کی پابندی", ms: "Mematuhi Arahan Lawatan", ru: "Соблюдение правил экскурсии" }),
			description: mzPick(__loc, { ar: "اتّبع إرشادات وتعليمات المرشد والمنظمين أثناء الرحلة.", en: "Please follow the guidelines and instructions provided by the guide and organizers during the tour.", fr: "Veuillez suivre les consignes et instructions du guide et des organisateurs pendant la visite.", tr: "Lütfen tur sırasında rehber ve organizatörlerin yönergelerine ve talimatlarına uyun.", ur: "براہ کرم دورے کے دوران گائیڈ اور منتظمین کی ہدایات پر عمل کریں۔", ms: "Sila ikuti garis panduan dan arahan pemandu serta penganjur semasa lawatan.", ru: "Пожалуйста, следуйте указаниям гида и организаторов во время экскурсии." }),
		},
		{
			icon: Users,
			title: mzPick(__loc, { ar: "احترام المرشدين والمنظمين", en: "Respecting Guides and Organizers", fr: "Respecter les guides et les organisateurs", tr: "Rehberlere ve organizatörlere saygı", ur: "گائیڈز اور منتظمین کا احترام", ms: "Menghormati Pemandu dan Penganjur", ru: "Уважение к гидам и организаторам" }),
			description: mzPick(__loc, { ar: "التعامل بأدب واحترام مع جميع موظفي مزار ومقدمي الخدمات.", en: "Interact politely and respectfully with all Mzar staff and service providers.", fr: "Adoptez un comportement courtois et respectueux envers tout le personnel et les prestataires de Mzar.", tr: "Tüm Mzar çalışanları ve hizmet sağlayıcılarıyla nazik ve saygılı bir şekilde iletişim kurun.", ur: "مزار کے تمام عملے اور سروس فراہم کنندگان کے ساتھ شائستگی اور احترام سے پیش آئیں۔", ms: "Berinteraksi dengan sopan dan hormat terhadap semua kakitangan dan penyedia perkhidmatan Mzar.", ru: "Будьте вежливы и уважительны ко всем сотрудникам и партнёрам Mzar." }),
		},
		{
			icon: Clock,
			title: mzPick(__loc, { ar: "الالتزام بالمواعيد", en: "Punctuality", fr: "Ponctualité", tr: "Dakiklik", ur: "وقت کی پابندی", ms: "Ketepatan Masa", ru: "Пунктуальность" }),
			description: mzPick(__loc, { ar: "الحرص على الحضور في الوقت المحدد.", en: "Ensure you arrive at the designated meeting point on time.", fr: "Veillez à arriver à l'heure au point de rendez-vous indiqué.", tr: "Belirlenen buluşma noktasına zamanında geldiğinizden emin olun.", ur: "مقررہ ملاقات کی جگہ پر وقت پر پہنچنا یقینی بنائیں۔", ms: "Pastikan anda tiba di tempat pertemuan yang ditetapkan tepat pada masanya.", ru: "Приходите к месту встречи вовремя." }),
		},
		{
			icon: AlertCircle,
			title: mzPick(__loc, { ar: "الإبلاغ عن المشكلات", en: "Reporting Issues", fr: "Signaler les problèmes", tr: "Sorunları bildirmek", ur: "مسائل کی اطلاع دینا", ms: "Melaporkan Masalah", ru: "Сообщайте о проблемах" }),
			description: mzPick(__loc, { ar: "في حال واجهت أي خلل أو ملاحظة أثناء الجولة، نرجو إبلاغ فريق مزار فوراً.", en: "If you encounter any issues or have observations during the tour, please inform the Mzar team immediately.", fr: "Si vous rencontrez un problème ou avez une remarque pendant la visite, informez immédiatement l'équipe Mzar.", tr: "Tur sırasında bir sorunla karşılaşırsanız veya bir gözleminiz olursa lütfen Mzar ekibini hemen bilgilendirin.", ur: "اگر دورے کے دوران کوئی مسئلہ یا مشاہدہ ہو تو فوراً مزار ٹیم کو مطلع کریں۔", ms: "Jika anda menghadapi sebarang masalah atau ada pemerhatian semasa lawatan, sila maklumkan pasukan Mzar dengan segera.", ru: "Если во время экскурсии возникла проблема или замечание, сразу сообщите команде Mzar." }),
		},
		{
			icon: Shield,
			title: mzPick(__loc, { ar: "المحافظة على السلامة", en: "Maintaining Safety", fr: "Préserver la sécurité", tr: "Güvenliği sağlamak", ur: "حفاظت کا خیال", ms: "Menjaga Keselamatan", ru: "Соблюдение безопасности" }),
			description: mzPick(__loc, { ar: "اتّبع تعليمات السلامة العامة، واحرص على الالتزام بقواعد التنقل داخل المواقع والمعالم.", en: "Follow general safety instructions and comply with movement and conduct rules within sites and landmarks.", fr: "Suivez les consignes générales de sécurité et respectez les règles de déplacement et de conduite sur les sites.", tr: "Genel güvenlik talimatlarına uyun ve mekânlarda hareket ve davranış kurallarına riayet edin.", ur: "عمومی حفاظتی ہدایات پر عمل کریں اور مقامات پر نقل و حرکت اور رویے کے قواعد کی پابندی کریں۔", ms: "Ikuti arahan keselamatan umum dan patuhi peraturan pergerakan serta tingkah laku di tapak dan mercu tanda.", ru: "Соблюдайте общие правила безопасности, передвижения и поведения на объектах." }),
		},
	];

	return (
		<section className="bg-[#f5f2ed] py-20 md:py-32">
			<div className="container mx-auto max-w-7xl px-6 lg:px-8">
				<div className="mb-16 text-center">
					<h2 className="mb-4 text-4xl text-[#0d5940] md:text-5xl">
						{mzPick(__loc, { ar: "مسؤوليات المستخدم", en: "User Responsibilities", fr: "Responsabilités de l'utilisateur", tr: "Kullanıcı sorumlulukları", ur: "صارف کی ذمہ داریاں", ms: "Tanggungjawab Pengguna", ru: "Обязанности пользователя" })}
					</h2>
					<p className="mx-auto max-w-2xl text-xl text-[#718096]">
						{mzPick(__loc, { ar: "التزامات بسيطة لضمان تجربة ممتعة وآمنة للجميع", en: "Simple commitments to ensure an enjoyable and safe experience for everyone", fr: "Quelques engagements simples pour une expérience agréable et sûre pour tous", tr: "Herkes için keyifli ve güvenli bir deneyim için basit taahhütler", ur: "سب کے لیے خوشگوار اور محفوظ تجربے کے لیے سادہ وعدے", ms: "Komitmen mudah untuk memastikan pengalaman yang menyeronokkan dan selamat untuk semua", ru: "Простые правила для приятной и безопасной поездки для всех" })}
					</p>
				</div>

				<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
					{responsibilities.map((item, index) => {
						const Icon = item.icon;
						return (
							<div
								key={index}
								className="rounded-3xl bg-white p-8 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
							>
								<div className="mb-6 flex items-center gap-4">
									<div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-[#e8f4f0]">
										<Icon
											className="h-7 w-7 text-[#0d5940]"
											strokeWidth={2.5}
										/>
									</div>
									<CheckCircle2
										className="h-8 w-8 text-[#c9a961]"
										strokeWidth={2.5}
									/>
								</div>
								<h3 className="mb-3 text-2xl text-[#0d5940]">{item.title}</h3>
								<p className="text-lg leading-relaxed text-[#4a5568]">
									{item.description}
								</p>
							</div>
						);
					})}
				</div>

				{/* Important Note */}
				<div className="mt-12 rounded-3xl border-2 border-[#c9a961] bg-white p-8 text-center">
					<p className="text-xl leading-relaxed text-[#0d5940]">
						⚠️ <strong>{mzPick(__loc, { ar: "تنويه مهم", en: "Important Note", fr: "Remarque importante", tr: "Önemli not", ur: "اہم نوٹ", ms: "Nota Penting", ru: "Важно" })}:</strong>{" "}
						{mzPick(__loc, { ar: "عدم الالتزام بهذه المسؤوليات قد يؤدي إلى إلغاء الحجز أو تعليق الحساب أو منع الاستخدام المستقبلي للمنصة، حرصاً على سلامة التجربة لجميع المستخدمين. ", en: "Failure to comply with these responsibilities may result in booking cancellation, account suspension, or restriction from future use of the platform, to maintain the safety and quality of the experience for all users. ", fr: "Le non-respect de ces responsabilités peut entraîner l'annulation de la réservation, la suspension du compte ou une restriction d'utilisation future de la plateforme, afin de préserver la sécurité et la qualité de l'expérience pour tous les utilisateurs. ", tr: "Bu sorumluluklara uyulmaması, tüm kullanıcılar için deneyimin güvenliğini ve kalitesini korumak amacıyla rezervasyon iptaline, hesabın askıya alınmasına veya platformun gelecekte kullanımının kısıtlanmasına yol açabilir. ", ur: "ان ذمہ داریوں کی پابندی نہ کرنے کی صورت میں، تمام صارفین کے لیے تجربے کی حفاظت اور معیار برقرار رکھنے کی خاطر، بُکنگ منسوخ، اکاؤنٹ معطل یا پلیٹ فارم کے آئندہ استعمال پر پابندی لگائی جا سکتی ہے۔ ", ms: "Kegagalan mematuhi tanggungjawab ini boleh menyebabkan pembatalan tempahan, penggantungan akaun atau sekatan penggunaan platform pada masa hadapan, demi menjaga keselamatan dan kualiti pengalaman untuk semua pengguna. ", ru: "Несоблюдение этих обязанностей может привести к отмене бронирования, блокировке аккаунта или ограничению доступа к платформе в будущем — ради безопасности и качества программ для всех. " })}
					</p>
				</div>
			</div>
		</section>
	);
}
