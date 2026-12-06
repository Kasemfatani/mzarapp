import { pick as mzPick } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";


export default function UserRights({ isAr }) {
	const __loc = useMzLocale();


	return (
		<section className="bg-[#f5f2ed] py-20 md:py-32">
			<div className="container mx-auto max-w-7xl px-6 lg:px-8">
				
				{/* Important Notice */}
				<div className="rounded-3xl bg-white p-10 text-center shadow-md">
					<h3 className="mb-4 text-2xl text-[#0d5940]">
						{mzPick(__loc, { ar: "كيف نساعدك في ممارسة حقوقك؟ ", en: "How Do We Help You Exercise Your Rights? ", fr: "Comment vous aidons-nous à exercer vos droits ? ", tr: "Haklarınızı kullanmanıza nasıl yardımcı oluyoruz? ", ur: "ہم آپ کے حقوق کے استعمال میں کیسے مدد کرتے ہیں؟ ", ms: "Bagaimana Kami Membantu Anda Menggunakan Hak Anda? ", ru: "Как воспользоваться своими правами? " })}
					</h3>
					<p className="mx-auto max-w-2xl text-xl leading-relaxed text-[#4a5568] mb-2">
						{mzPick(__loc, { ar: "لممارسة أي من حقوقك، يمكنك التواصل معنا مباشرة عبر البريد الإلكتروني: info@mzarapp.com ", en: "To exercise any of your rights, you may contact us directly via email at info@mzarapp.com ", fr: "Pour exercer l'un de vos droits, vous pouvez nous contacter directement par e-mail à info@mzarapp.com ", tr: "Haklarınızdan herhangi birini kullanmak için bize doğrudan info@mzarapp.com adresinden e-posta ile ulaşabilirsiniz ", ur: "اپنے کسی بھی حق کے استعمال کے لیے آپ ہم سے براہِ راست info@mzarapp.com پر ای میل کے ذریعے رابطہ کر سکتے ہیں ", ms: "Untuk menggunakan mana-mana hak anda, anda boleh menghubungi kami terus melalui e-mel di info@mzarapp.com ", ru: "Чтобы воспользоваться любым из своих прав, напишите нам на info@mzarapp.com " })}
					</p>
          <p className="mx-auto max-w-2xl text-xl leading-relaxed text-[#4a5568]">
						{mzPick(__loc, { ar: "أو من خلال إعدادات حسابك داخل التطبيق، نلتزم بمعالجة جميع الطلبات خلال 7 أيام عمل كحد أقصى. ", en: "or through your account settings within the app. We are committed to processing all requests within a maximum of 7 business days. ", fr: "ou via les paramètres de votre compte dans l'application. Nous nous engageons à traiter toutes les demandes dans un délai maximal de 7 jours ouvrés. ", tr: "veya uygulamadaki hesap ayarlarınızdan. Tüm talepleri en geç 7 iş günü içinde işleme almayı taahhüt ediyoruz. ", ur: "یا ایپ میں اپنے اکاؤنٹ کی ترتیبات کے ذریعے۔ ہم تمام درخواستوں پر زیادہ سے زیادہ 7 کاروباری دنوں میں کارروائی کے پابند ہیں۔ ", ms: "atau melalui tetapan akaun dalam aplikasi. Kami komited memproses semua permintaan dalam tempoh maksimum 7 hari bekerja. ", ru: "или в настройках аккаунта в приложении. Мы обрабатываем все запросы не более чем за 7 рабочих дней. " })}
					</p>
				</div>
			</div>
		</section>
	);
}
