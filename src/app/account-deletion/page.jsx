import { pick as mzPick, dirOf as mzDir } from "@/i18n/locales";
import Image from "next/image";
import { AlertTriangle, CheckCircle2, ShieldCheck, Trash2 } from "lucide-react";

import deleteStepOne from "@/assets/images/home/delete1.jpeg";
import deleteStepTwo from "@/assets/images/home/delete2.jpeg";
import deleteStepThree from "@/assets/images/home/delete3.jpeg";
import { getServerLocale } from "@/lib/localeServer";

export function generateMetadata() {
	const __loc = getServerLocale();
	const isAr = getServerLocale() === "ar";

	return {
		title: mzPick(__loc, { ar: "حذف الحساب | مزار", en: "Account Deletion | Mzar", fr: "Suppression du compte | Mzar", tr: "Hesap silme | Mzar", ur: "اکاؤنٹ حذف کرنا | مزار", ms: "Pemadaman Akaun | Mzar", ru: "Удаление аккаунта | Mzar" }),
		description: mzPick(__loc, { ar: "تعرف على خطوات حذف حسابك وبياناتك من تطبيق مزار.", en: "Learn how to permanently delete your Mzar account and associated data.", fr: "Découvrez comment supprimer définitivement votre compte Mzar et les données associées.", tr: "Mzar hesabınızı ve ilgili verilerinizi kalıcı olarak nasıl sileceğinizi öğrenin.", ur: "جانیں کہ اپنا مزار اکاؤنٹ اور اس سے متعلق ڈیٹا مستقل طور پر کیسے حذف کریں۔", ms: "Ketahui cara memadam akaun Mzar anda dan data berkaitan secara kekal.", ru: "Узнайте, как навсегда удалить аккаунт Mzar и связанные с ним данные." }),
	};
}

export default function AccountDeletionPage() {
	const __loc = getServerLocale();
	const isAr = getServerLocale() === "ar";
	const steps = [
		{
			image: deleteStepOne,
			title: mzPick(__loc, { ar: "افتح صفحة حسابي", en: "Open My Account", fr: "Ouvrir Mon compte", tr: "Hesabım'ı açın", ur: "میرا اکاؤنٹ کھولیں", ms: "Buka Akaun Saya", ru: "Откройте «Мой аккаунт»" }),
			description: mzPick(__loc, { ar: "سجّل الدخول إلى تطبيق مزار، ثم اضغط على حسابي من شريط التنقل واضغط على أيقونة التعديل.", en: "Sign in to the Mzar app, open My Account from the navigation bar, then tap the edit icon.", fr: "Connectez-vous à l'application Mzar, ouvrez Mon compte depuis la barre de navigation, puis touchez l'icône de modification.", tr: "Mzar uygulamasında oturum açın, gezinme çubuğundan Hesabım'ı açın ve ardından düzenleme simgesine dokunun.", ur: "مزار ایپ میں سائن اِن کریں، نیویگیشن بار سے میرا اکاؤنٹ کھولیں، پھر ترمیم کے آئیکن پر ٹیپ کریں۔", ms: "Log masuk ke aplikasi Mzar, buka Akaun Saya dari bar navigasi, kemudian ketik ikon sunting.", ru: "Войдите в приложение Mzar, откройте «Мой аккаунт» в панели навигации и нажмите значок редактирования." }),
			alt: mzPick(__loc, { ar: "صفحة حسابي في تطبيق مزار", en: "My Account screen in the Mzar app", fr: "Écran Mon compte dans l'application Mzar", tr: "Mzar uygulamasında Hesabım ekranı", ur: "مزار ایپ میں میرا اکاؤنٹ اسکرین", ms: "Skrin Akaun Saya dalam aplikasi Mzar", ru: "Экран «Мой аккаунт» в приложении Mzar" }),
		},
		{
			image: deleteStepTwo,
			title: mzPick(__loc, { ar: "اختر حذف الحساب", en: "Choose Delete Account", fr: "Choisir Supprimer le compte", tr: "Hesabı Sil'i seçin", ur: "اکاؤنٹ حذف کریں منتخب کریں", ms: "Pilih Padam Akaun", ru: "Выберите «Удалить аккаунт»" }),
			description: mzPick(__loc, { ar: "مرّر إلى أسفل صفحة إعدادات الحساب، ثم اضغط على حذف الحساب.", en: "Scroll to the bottom of the account settings page and tap Delete Account.", fr: "Faites défiler jusqu'en bas de la page des paramètres du compte et touchez Supprimer le compte.", tr: "Hesap ayarları sayfasının en altına kaydırın ve Hesabı Sil'e dokunun.", ur: "اکاؤنٹ سیٹنگز کے صفحے کے آخر تک اسکرول کریں اور اکاؤنٹ حذف کریں پر ٹیپ کریں۔", ms: "Tatal ke bahagian bawah halaman tetapan akaun dan ketik Padam Akaun.", ru: "Прокрутите страницу настроек аккаунта вниз и нажмите «Удалить аккаунт»." }),
			alt: mzPick(__loc, { ar: "زر حذف الحساب في إعدادات مزار", en: "Delete Account option in Mzar settings", fr: "Option Supprimer le compte dans les paramètres Mzar", tr: "Mzar ayarlarında Hesabı Sil seçeneği", ur: "مزار سیٹنگز میں اکاؤنٹ حذف کرنے کا آپشن", ms: "Pilihan Padam Akaun dalam tetapan Mzar", ru: "Пункт «Удалить аккаунт» в настройках Mzar" }),
		},
		{
			image: deleteStepThree,
			title: mzPick(__loc, { ar: "أكّد الحذف النهائي", en: "Confirm Permanent Deletion", fr: "Confirmer la suppression définitive", tr: "Kalıcı silmeyi onaylayın", ur: "مستقل حذف کرنے کی تصدیق کریں", ms: "Sahkan Pemadaman Kekal", ru: "Подтвердите окончательное удаление" }),
			description: mzPick(__loc, { ar: "راجع رسالة التأكيد، ثم اضغط على حذف الحساب لإكمال الطلب نهائيًا.", en: "Review the confirmation message, then tap Delete Account to complete the request permanently.", fr: "Lisez le message de confirmation, puis touchez Supprimer le compte pour finaliser définitivement la demande.", tr: "Onay mesajını inceleyin ve talebi kalıcı olarak tamamlamak için Hesabı Sil'e dokunun.", ur: "تصدیقی پیغام دیکھیں، پھر درخواست مستقل طور پر مکمل کرنے کے لیے اکاؤنٹ حذف کریں پر ٹیپ کریں۔", ms: "Semak mesej pengesahan, kemudian ketik Padam Akaun untuk melengkapkan permintaan secara kekal.", ru: "Прочитайте сообщение с подтверждением и нажмите «Удалить аккаунт», чтобы окончательно завершить запрос." }),
			alt: mzPick(__loc, { ar: "رسالة تأكيد حذف حساب مزار", en: "Mzar account deletion confirmation", fr: "Confirmation de suppression du compte Mzar", tr: "Mzar hesap silme onayı", ur: "مزار اکاؤنٹ حذف کرنے کی تصدیق", ms: "Pengesahan pemadaman akaun Mzar", ru: "Подтверждение удаления аккаунта Mzar" }),
		},
	];

	return (
		<main className={mzDir(__loc)}>
			<section className="relative overflow-hidden bg-gradient-to-br from-[#0d5940] via-[#116149] to-[#0d5940] py-24 md:py-36">
				<div className="absolute inset-0">
					<Image
						src="/privacy-policy/privacy-hero.webp"
						alt=""
						className="h-full w-full object-cover"
						fill
						priority
					/>
				</div>
				<div className="container relative mx-auto max-w-5xl px-6 text-center lg:px-8">
					<div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-[#c9a961] shadow-2xl">
						<Trash2 className="h-12 w-12 text-white" strokeWidth={2.5} />
					</div>
					<h1 className="mb-6 text-5xl text-white md:text-6xl lg:text-7xl">
						{mzPick(__loc, { ar: "حذف الحساب", en: "Account Deletion", fr: "Suppression du compte", tr: "Hesap silme", ur: "اکاؤنٹ حذف کرنا", ms: "Pemadaman Akaun", ru: "Удаление аккаунта" })}
					</h1>
					<p className="mx-auto max-w-3xl text-2xl leading-relaxed text-white/95 md:text-3xl">
						{mzPick(__loc, { ar: "يمكنك حذف حسابك وبياناتك من تطبيق مزار في أي وقت.", en: "You can delete your Mzar account and associated data at any time.", fr: "Vous pouvez supprimer votre compte Mzar et les données associées à tout moment.", tr: "Mzar hesabınızı ve ilgili verilerinizi istediğiniz zaman silebilirsiniz.", ur: "آپ کسی بھی وقت اپنا مزار اکاؤنٹ اور اس سے متعلق ڈیٹا حذف کر سکتے ہیں۔", ms: "Anda boleh memadam akaun Mzar dan data berkaitan pada bila-bila masa.", ru: "Вы можете удалить аккаунт Mzar и связанные с ним данные в любое время." })}
					</p>
				</div>
			</section>

			<section className="bg-white py-20 md:py-28">
				<div className="container mx-auto max-w-6xl px-6 lg:px-8">
					<div className="mx-auto mb-16 max-w-3xl text-center">
						<h2 className="mb-5 text-4xl text-[#0d5940] md:text-5xl">
							{mzPick(__loc, { ar: "كيفية حذف حسابك", en: "How to Delete Your Account", fr: "Comment supprimer votre compte", tr: "Hesabınızı nasıl silersiniz", ur: "اپنا اکاؤنٹ کیسے حذف کریں", ms: "Cara Memadam Akaun Anda", ru: "Как удалить аккаунт" })}
						</h2>
						<p className="text-xl leading-relaxed text-[#4a5568]">
							{mzPick(__loc, { ar: "اتبع الخطوات الثلاث التالية داخل تطبيق مزار. يجب تسجيل الدخول إلى الحساب الذي تريد حذفه.", en: "Follow these three steps in the Mzar app. You must be signed in to the account you want to delete.", fr: "Suivez ces trois étapes dans l'application Mzar. Vous devez être connecté au compte que vous souhaitez supprimer.", tr: "Mzar uygulamasında bu üç adımı izleyin. Silmek istediğiniz hesapta oturum açmış olmanız gerekir.", ur: "مزار ایپ میں یہ تین مراحل اپنائیں۔ آپ کا اسی اکاؤنٹ میں سائن اِن ہونا ضروری ہے جسے آپ حذف کرنا چاہتے ہیں۔", ms: "Ikuti tiga langkah ini dalam aplikasi Mzar. Anda mesti log masuk ke akaun yang ingin dipadam.", ru: "Выполните три шага в приложении Mzar. Вы должны войти в аккаунт, который хотите удалить." })}
						</p>
					</div>

					<div className="grid gap-10 lg:grid-cols-3">
						{steps.map((step, index) => (
							<article
								key={step.title}
								className="overflow-hidden rounded-3xl border-2 border-[#e2e8f0] bg-white shadow-sm transition-all duration-300 hover:border-[#c9a961] hover:shadow-xl"
							>
								<div className="relative aspect-[600/1326] w-full bg-[#f7fafc]">
									<Image
										src={step.image}
										alt={step.alt}
										fill
										className="object-contain"
										sizes="(min-width: 1024px) 30vw, 90vw"
									/>
								</div>
								<div className="p-7">
									<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e8f4f0] text-xl font-bold text-[#0d5940]">
										{index + 1}
									</div>
									<h3 className="mb-3 text-2xl text-[#0d5940]">{step.title}</h3>
									<p className="text-lg leading-relaxed text-[#4a5568]">{step.description}</p>
								</div>
							</article>
						))}
					</div>
				</div>
			</section>

			<section className="bg-[#f7faf8] py-20">
				<div className="container mx-auto max-w-5xl px-6 lg:px-8">
					<div className="grid gap-8 md:grid-cols-2">
						<div className="rounded-3xl bg-[#e8f4f0] p-8">
							<ShieldCheck className="mb-5 h-10 w-10 text-[#0d5940]" />
							<h2 className="mb-3 text-2xl text-[#0d5940]">
								{mzPick(__loc, { ar: "ما الذي يتم حذفه؟", en: "What Will Be Deleted?", fr: "Qu'est-ce qui sera supprimé ?", tr: "Neler silinecek?", ur: "کیا حذف ہوگا؟", ms: "Apa yang akan dipadam?", ru: "Что будет удалено?" })}
							</h2>
							<p className="text-lg leading-relaxed text-[#4a5568]">
								{mzPick(__loc, { ar: "سيتم حذف حسابك وبيانات ملفك الشخصي والبيانات المرتبطة به. قد نحتفظ بسجلات محدودة عندما يقتضي النظام ذلك، مثل السجلات المالية أو سجلات مكافحة الاحتيال.", en: "Your account, profile information, and associated personal data will be deleted. Limited records may be retained where required by law, such as financial or fraud-prevention records.", fr: "Votre compte, les informations de votre profil et les données personnelles associées seront supprimés. Certains enregistrements limités peuvent être conservés lorsque la loi l'exige, comme les registres financiers ou de prévention de la fraude.", tr: "Hesabınız, profil bilgileriniz ve ilgili kişisel verileriniz silinecektir. Mali kayıtlar veya dolandırıcılığı önleme kayıtları gibi yasanın gerektirdiği sınırlı kayıtlar saklanabilir.", ur: "آپ کا اکاؤنٹ، پروفائل کی معلومات اور متعلقہ ذاتی ڈیٹا حذف کر دیا جائے گا۔ قانون کے تقاضے کے مطابق کچھ محدود ریکارڈ، جیسے مالی یا دھوکہ دہی کی روک تھام کے ریکارڈ، محفوظ رکھے جا سکتے ہیں۔", ms: "Akaun, maklumat profil dan data peribadi berkaitan anda akan dipadam. Rekod terhad mungkin disimpan jika dikehendaki undang-undang, seperti rekod kewangan atau pencegahan penipuan.", ru: "Ваш аккаунт, данные профиля и связанные персональные данные будут удалены. Ограниченные записи могут сохраняться, если этого требует закон, например финансовые записи или записи для предотвращения мошенничества." })}
							</p>
						</div>
						<div className="rounded-3xl bg-[#fff7e6] p-8">
							<AlertTriangle className="mb-5 h-10 w-10 text-[#b7791f]" />
							<h2 className="mb-3 text-2xl text-[#744210]">
								{mzPick(__loc, { ar: "قبل المتابعة", en: "Before You Continue", fr: "Avant de continuer", tr: "Devam etmeden önce", ur: "آگے بڑھنے سے پہلے", ms: "Sebelum Anda Teruskan", ru: "Прежде чем продолжить" })}
							</h2>
							<p className="text-lg leading-relaxed text-[#4a5568]">
								{mzPick(__loc, { ar: "حذف الحساب نهائي ولا يمكن التراجع عنه. لن تتمكن من استعادة بياناتك أو الدخول إلى الحساب بعد تأكيد الحذف.", en: "Account deletion is permanent and cannot be undone. You will not be able to recover your data or access the account after confirming deletion.", fr: "La suppression du compte est définitive et irréversible. Vous ne pourrez plus récupérer vos données ni accéder au compte après avoir confirmé la suppression.", tr: "Hesap silme işlemi kalıcıdır ve geri alınamaz. Silmeyi onayladıktan sonra verilerinizi kurtaramaz ve hesaba erişemezsiniz.", ur: "اکاؤنٹ کا حذف ہونا مستقل ہے اور اسے واپس نہیں کیا جا سکتا۔ حذف کرنے کی تصدیق کے بعد آپ نہ اپنا ڈیٹا واپس لا سکیں گے اور نہ اکاؤنٹ تک رسائی حاصل کر سکیں گے۔", ms: "Pemadaman akaun adalah kekal dan tidak boleh dibatalkan. Anda tidak akan dapat memulihkan data atau mengakses akaun selepas mengesahkan pemadaman.", ru: "Удаление аккаунта необратимо. После подтверждения вы не сможете восстановить данные или войти в аккаунт." })}
							</p>
						</div>
					</div>

					<div className="mt-8 rounded-3xl border-2 border-[#e2e8f0] bg-white p-8 text-center">
						<CheckCircle2 className="mx-auto mb-4 h-10 w-10 text-[#0d5940]" />
						<h2 className="mb-3 text-2xl text-[#0d5940]">
							{mzPick(__loc, { ar: "هل تحتاج إلى مساعدة؟", en: "Need Help?", fr: "Besoin d'aide ?", tr: "Yardıma mı ihtiyacınız var?", ur: "مدد چاہیے؟", ms: "Perlukan bantuan?", ru: "Нужна помощь?" })}
						</h2>
						<p className="text-lg leading-relaxed text-[#4a5568]">
							{mzPick(__loc, { ar: "إذا تعذّر عليك الوصول إلى حسابك، تواصل معنا عبر ", en: "If you cannot access your account, contact us at ", fr: "Si vous ne pouvez pas accéder à votre compte, contactez-nous à ", tr: "Hesabınıza erişemiyorsanız bize şu adresten ulaşın: ", ur: "اگر آپ اپنے اکاؤنٹ تک رسائی حاصل نہیں کر سکتے تو ہم سے اس پتے پر رابطہ کریں: ", ms: "Jika anda tidak dapat mengakses akaun, hubungi kami di ", ru: "Если вы не можете войти в аккаунт, напишите нам на " })}
							<a className="font-semibold text-[#0d5940] underline" href="mailto:contact@mzarapp.com">
								contact@mzarapp.com
							</a>
							{mzPick(__loc, { ar: " من البريد الإلكتروني المرتبط بالحساب.", en: " using the email address associated with your account.", fr: " depuis l'adresse e-mail associée à votre compte.", tr: " — hesabınıza bağlı e-posta adresini kullanarak.", ur: " — اپنے اکاؤنٹ سے منسلک ای میل ایڈریس استعمال کرتے ہوئے۔", ms: " menggunakan alamat e-mel yang dikaitkan dengan akaun anda.", ru: " с адреса электронной почты, привязанного к аккаунту." })}
						</p>
					</div>
				</div>
			</section>
		</main>
	);
}
