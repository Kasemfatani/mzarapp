import { pick as mzPick, dirOf as mzDir } from "@/i18n/locales";
import Image from "next/image";
import { Mail, Phone, MessageCircle, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { experiencePath } from "@/lib/experiences";
import Authorities from "./Authorities";
import { MOT_LICENSE, CR_NUMBER } from "./TrustBar";
import s from "./site.module.css";

function XIcon() {
	return (
		<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
			<path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.2h1.7L7.4 4.7H5.57l11.1 14.5Z" />
		</svg>
	);
}
function TikTokIcon() {
	return (
		<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
			<path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
		</svg>
	);
}

/**
 * Site footer, rendered on the server so its links (experiences, policies, contact) are in the HTML
 * for search engines. Dark green background per the identity; authorities on a light band above it.
 */
export default function SiteFooter({ lang = "ar" }) {
	const isAr = lang === "ar";
	const l = (p) => `/${lang}${p}`;
	const t = (ar, en) => (isAr ? ar : en);

	const experiences = [
		[mzPick(lang, { ar: "جولات مكة المكرمة", en: "Makkah tours", fr: "Visites à La Mecque", tr: "Mekke turları", ur: "مکہ مکرمہ کے دورے", ms: "Lawatan Makkah", ru: "Экскурсии по Мекке" }), l("/all-trips?city_id=1")],
		[mzPick(lang, { ar: "جولات المدينة المنورة", en: "Madinah tours", fr: "Visites à Médine", tr: "Medine turları", ur: "مدینہ منورہ کے دورے", ms: "Lawatan Madinah", ru: "Экскурсии по Медине" }), l("/all-trips?city_id=2")],
		[mzPick(lang, { ar: "جولة معالم مكة بالحافلة", en: "Makkah sightseeing Bus tour", fr: "Circuit en bus touristique de La Mecque", tr: "Mekke şehir turu otobüsü", ur: "مکہ سیاحتی بس ٹور", ms: "Lawatan bas bersiar-siar Makkah", ru: "Обзорный автобусный тур по Мекке" }), experiencePath(96, lang)],
		[mzPick(lang, { ar: "جولة المسجد الحرام", en: "Grand Mosque guided tour", fr: "Visite guidée de la Grande Mosquée", tr: "Mescid-i Haram rehberli turu", ur: "مسجد الحرام کا گائیڈڈ دورہ", ms: "Lawatan berpandu Masjidil Haram", ru: "Экскурсия по Заповедной мечети" }), experiencePath(88, lang)],
		[mzPick(lang, { ar: "جولة خاصة في المشاعر المقدسة", en: "Private holy sites tour", fr: "Visite privée des lieux saints", tr: "Özel kutsal mekânlar turu", ur: "مقدس مقامات کا نجی دورہ", ms: "Lawatan persendirian tempat suci", ru: "Частный тур по священным местам" }), experiencePath(45, lang)],
		[mzPick(lang, { ar: "باقات العمرة", en: "Umrah packages", fr: "Forfaits Omra", tr: "Umre paketleri", ur: "عمرہ پیکجز", ms: "Pakej Umrah", ru: "Пакеты умры" }), l("/umrah-packages")],
		[mzPick(lang, { ar: "النقل والاستقبال", en: "Transfers", fr: "Transferts", tr: "Transferler", ur: "ٹرانسفر", ms: "Pemindahan", ru: "Трансферы" }), l("/transportation")],
	];
	const mzar = [
		[mzPick(lang, { ar: "عن مزار", en: "About Mzar", fr: "À propos de Mzar", tr: "Mzar hakkında", ur: "مزار کے بارے میں", ms: "Tentang Mzar", ru: "О Mzar" }), l("/about-us")],
		[mzPick(lang, { ar: "حقائق عن مزار", en: "Facts about Mzar", fr: "Faits sur Mzar", tr: "Mzar hakkında bilgiler", ur: "مزار کے بارے میں حقائق", ms: "Fakta tentang Mzar", ru: "Факты о Mzar" }), l("/facts")],
		[mzPick(lang, { ar: "معالم مكة والمدينة", en: "Landmarks of Makkah and Madinah", fr: "Sites de La Mecque et de Médine", tr: "Mekke ve Medine'nin mekânları", ur: "مکہ اور مدینہ کے مقامات", ms: "Mercu tanda Makkah dan Madinah", ru: "Достопримечательности Мекки и Медины" }), l("/places")],
		[mzPick(lang, { ar: "المقالات", en: "Articles", fr: "Articles", tr: "Makaleler", ur: "مضامین", ms: "Artikel", ru: "Статьи" }), l("/blogs")],
		[mzPick(lang, { ar: "آراء العملاء", en: "Customer reviews", fr: "Avis clients", tr: "Müşteri değerlendirmeleri", ur: "صارفین کی آراء", ms: "Ulasan pelanggan", ru: "Отзывы клиентов" }), l("/reviews")],
		[mzPick(lang, { ar: "تواصل معنا", en: "Contact us", fr: "Nous contacter", tr: "Bize ulaşın", ur: "ہم سے رابطہ کریں", ms: "Hubungi kami", ru: "Связаться с нами" }), l("/contact-us")],
	];
	const help = [
		[mzPick(lang, { ar: "الأسئلة الشائعة", en: "FAQ", fr: "FAQ", tr: "SSS", ur: "عام سوالات", ms: "Soalan Lazim", ru: "Вопросы и ответы" }), l("/faq")],
		[mzPick(lang, { ar: "سياسة الإلغاء", en: "Cancellation policy", fr: "Politique d'annulation", tr: "İptal politikası", ur: "منسوخی کی پالیسی", ms: "Polisi pembatalan", ru: "Правила отмены" }), l("/cancellation-policy")],
		[mzPick(lang, { ar: "الشروط والأحكام", en: "Terms and conditions", fr: "Conditions générales", tr: "Şartlar ve koşullar", ur: "شرائط و ضوابط", ms: "Terma dan syarat", ru: "Условия использования" }), l("/terms-and-conditions")],
		[mzPick(lang, { ar: "سياسة الخصوصية", en: "Privacy policy", fr: "Politique de confidentialité", tr: "Gizlilik politikası", ur: "رازداری کی پالیسی", ms: "Dasar privasi", ru: "Политика конфиденциальности" }), l("/privacy-policy")],
		[mzPick(lang, { ar: "حذف الحساب", en: "Account deletion", fr: "Suppression du compte", tr: "Hesap silme", ur: "اکاؤنٹ حذف کرنا", ms: "Pemadaman akaun", ru: "Удаление аккаунта" }), l("/account-deletion")],
	];
	const social = [
		["https://www.instagram.com/mzarapp/", "Instagram", <Instagram key="i" aria-hidden="true" />],
		["https://x.com/mzarapp", "X", <XIcon key="x" />],
		["https://www.tiktok.com/@mzarapp", "TikTok", <TikTokIcon key="t" />],
		["https://www.youtube.com/@mzarapp", "YouTube", <Youtube key="y" aria-hidden="true" />],
		["https://www.linkedin.com/company/mzarapp", "LinkedIn", <Linkedin key="l" aria-hidden="true" />],
		["https://www.facebook.com/mzarapp", "Facebook", <Facebook key="f" aria-hidden="true" />],
	];

	const Col = ({ title, items }) => (
		<nav aria-label={title}>
			<h2 className={s.footerTitle}>{title}</h2>
			<ul className={s.footerList}>
				{items.map(([label, href]) => (
					<li key={href}>
						<a href={href}>{label}</a>
					</li>
				))}
			</ul>
		</nav>
	);

	return (
		<footer className={s.footer} dir={mzDir(lang)} lang={lang}>
			<div className={s.footerTrust}>
				<div className={`${s.container} ${s.footerTrustInner}`}>
					<p className={s.footerTrustText} style={{ margin: 0 }}>
						<strong>{mzPick(lang, { ar: "بالتعاون مع الجهات الرسمية", en: "In cooperation with the official authorities", fr: "En coopération avec les autorités officielles", tr: "Resmî kurumlarla iş birliği içinde", ur: "سرکاری اداروں کے تعاون سے", ms: "Dengan kerjasama pihak berkuasa rasmi", ru: "В сотрудничестве с официальными органами" })}</strong>
						<span>
							{mzPick(lang, { ar: `مرخّصة من وزارة السياحة، رقم الترخيص ${MOT_LICENSE}`, en: `Licensed by the Ministry of Tourism, licence no. ${MOT_LICENSE}`, fr: `Agréé par le ministère du Tourisme, licence n° ${MOT_LICENSE}`, tr: `Turizm Bakanlığı lisanslı, lisans no. ${MOT_LICENSE}`, ur: `وزارتِ سیاحت سے لائسنس یافتہ، لائسنس نمبر ${MOT_LICENSE}`, ms: `Dilesenkan oleh Kementerian Pelancongan, lesen no. ${MOT_LICENSE}`, ru: `Лицензия Министерства туризма № ${MOT_LICENSE}` })}
						</span>
					</p>
					<Authorities lang={lang} />
				</div>
			</div>

			<div className={s.container}>
				<div className={s.footerMain}>
					<div className={s.footerBrand}>
						<a href={l("")} className={s.footerLogo} aria-label={mzPick(lang, { ar: "مزار، الصفحة الرئيسية", en: "Mzar home", fr: "Accueil Mzar", tr: "Mzar ana sayfa", ur: "مزار ہوم", ms: "Laman utama Mzar", ru: "Главная Mzar" })}>
							<Image src="/Home/header-logo.png" alt={mzPick(lang, { ar: "مزار", en: "Mzar" })} width={120} height={48} style={{ height: 40, width: "auto" }} />
						</a>
						<p>
							{mzPick(lang, { ar: "جولات إثرائية مرخّصة في مكة المكرمة والمدينة المنورة، بإرشاد متعدد اللغات يأخذك إلى قصص الأماكن.", en: "Licensed enrichment tours in Makkah and Madinah, with multilingual guidance that brings each place's story to life.", fr: "Des visites enrichissantes agréées à La Mecque et à Médine, avec un guidage multilingue qui fait revivre l'histoire de chaque lieu.", tr: "Mekke ve Medine'de, her mekânın hikâyesini canlandıran çok dilli rehberlikle lisanslı zenginleştirici turlar.", ur: "مکہ مکرمہ اور مدینہ منورہ میں لائسنس یافتہ معلوماتی دورے، کثیر لسانی رہنمائی کے ساتھ جو ہر مقام کی کہانی کو زندہ کر دیتی ہے۔", ms: "Lawatan pengayaan berlesen di Makkah dan Madinah, dengan panduan pelbagai bahasa yang menghidupkan kisah setiap tempat.", ru: "Лицензированные познавательные экскурсии в Мекке и Медине с многоязычным сопровождением, оживляющим историю каждого места." })}
						</p>
						<div className={s.social}>
							{social.map(([href, label, icon]) => (
								<a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
									{icon}
								</a>
							))}
						</div>
					</div>
					<Col title={mzPick(lang, { ar: "التجارب", en: "Experiences", fr: "Expériences", tr: "Deneyimler", ur: "تجربات", ms: "Pengalaman", ru: "Программы" })} items={experiences} />
					<Col title={mzPick(lang, { ar: "مزار", en: "Mzar" })} items={mzar} />
					<Col title={mzPick(lang, { ar: "المساعدة والسياسات", en: "Help and policies", fr: "Aide et politiques", tr: "Yardım ve politikalar", ur: "مدد اور پالیسیاں", ms: "Bantuan dan dasar", ru: "Помощь и правила" })} items={help} />
					<div>
						<h2 className={s.footerTitle}>{mzPick(lang, { ar: "المبيعات وخدمة العملاء", en: "Sales & customer service", fr: "Ventes et service client", tr: "Satış ve müşteri hizmetleri", ur: "سیلز اور کسٹمر سروس", ms: "Jualan & khidmat pelanggan", ru: "Продажи и обслуживание клиентов" })}</h2>
						<ul className={s.footerList}>
							<li>
								<a href="tel:920005785">
									<Phone width={15} height={15} aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px" }} />{" "}
									<bdi dir="ltr">920005785</bdi>
								</a>
							</li>
							<li>
								<a href="https://wa.me/966580121025" target="_blank" rel="noopener noreferrer">
									<MessageCircle width={15} height={15} aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px" }} />{" "}
									<bdi dir="ltr">+966 58 012 1025</bdi>
								</a>
							</li>
							<li>
								<a href="https://wa.me/966549177484" target="_blank" rel="noopener noreferrer">
									<MessageCircle width={15} height={15} aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px" }} />{" "}
									<bdi dir="ltr">+966 54 917 7484</bdi>
								</a>
							</li>
							<li>
								<a href="mailto:contact@mzarapp.com">
									<Mail width={15} height={15} aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px" }} />{" "}
									contact@mzarapp.com
								</a>
							</li>
						</ul>
						<h2 className={s.footerTitle} style={{ marginTop: 18 }}>
							{mzPick(lang, { ar: "الدفع", en: "Payment", fr: "Paiement", tr: "Ödeme", ur: "ادائیگی", ms: "Pembayaran", ru: "Оплата" })}
						</h2>
						<ul className={s.payments} aria-label={mzPick(lang, { ar: "طرق الدفع المقبولة", en: "Accepted payment methods", fr: "Moyens de paiement acceptés", tr: "Kabul edilen ödeme yöntemleri", ur: "قابلِ قبول ادائیگی کے طریقے", ms: "Kaedah pembayaran diterima", ru: "Принимаемые способы оплаты" })}>
							{[
								["mada", mzPick(lang, { ar: "مدى", en: "mada", fr: "mada", tr: "mada", ur: "مدیٰ", ms: "mada", ru: "mada" })],
								["visa", "Visa"],
								["mastercard", "Mastercard"],
							].map(([file, label]) => (
								<li key={file}>
									<img src={`/payments/${file}.svg`} alt={label} width={50} height={30} loading="lazy" decoding="async" />
								</li>
							))}
						</ul>
					</div>
				</div>
				<div className={s.footerBottom}>
					<span>
						© {new Date().getFullYear()} {mzPick(lang, { ar: "مزار", en: "Mzar" })} ·{" "}
						{mzPick(lang, { ar: `مرخّصة من وزارة السياحة رقم ${MOT_LICENSE} | تنظيم الرحلات السياحية`, en: `Licensed by the Ministry of Tourism no. ${MOT_LICENSE} | Tour organization`, fr: `Agréé par le ministère du Tourisme n° ${MOT_LICENSE} | Organisation de visites`, tr: `Turizm Bakanlığı lisans no. ${MOT_LICENSE} | Tur organizasyonu`, ur: `وزارتِ سیاحت سے لائسنس یافتہ نمبر ${MOT_LICENSE} | ٹور آرگنائزیشن`, ms: `Dilesenkan oleh Kementerian Pelancongan no. ${MOT_LICENSE} | Penganjuran lawatan`, ru: `Лицензия Министерства туризма № ${MOT_LICENSE} | Организация туров` })}
					</span>
					<span>{mzPick(lang, { ar: `السجل التجاري: ${CR_NUMBER}`, en: `CR: ${CR_NUMBER}`, fr: `RC : ${CR_NUMBER}`, tr: `Ticaret sicil no: ${CR_NUMBER}`, ur: `سی آر: ${CR_NUMBER}`, ms: `CR: ${CR_NUMBER}`, ru: `Коммерческий реестр: ${CR_NUMBER}` })}</span>
				</div>
			</div>
		</footer>
	);
}
