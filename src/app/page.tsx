import { pick as mzPick, dirOf as mzDir, ogLocale as mzOg } from "@/i18n/locales";
import { headers } from "next/headers";
import { decodeDeep } from "@/lib/text";
import HomeHero from "@/components/site/HomeHero";
import FeaturedToursSection from "@/components/new-home/FeaturedToursSection";
import AudioGuideSection from "@/components/new-home/AudioGuideSection";
import CustomerStoriesSection from "@/components/new-home/CustomerStoriesSection";
import HomeBlogInsightsSection from "@/components/new-home/HomeBlogInsightsSection";
import HomeFaqSection from "@/components/new-home/HomeFaqSection";
import DownloadAppSection from "@/components/new-home/DownloadAppSection";
import EveningMakkahBanner from "@/components/new-home/EveningMakkahBanner";
import { sortExperiences } from "@/lib/experiences";
import WhatsAppBookingRedirect from "@/components/common/WhatsAppBookingRedirect";

import { notFound } from "next/navigation";
import { API_BASE_URL_NEW, BLOG_URL } from "@/lib/apiConfig";
import { getIsSaudiFromHeaders } from "@/lib/apiConfig";
import { getServerLocale } from "@/lib/localeServer";

export const revalidate = 300;

export async function generateMetadata() {
	const lang = getServerLocale();
	const isAr = lang === "ar";
	const siteUrl = "https://www.mzarapp.com";

	const title = mzPick(lang, { ar: "مزار | منصة الجولات الإثرائية وباقات العمرة والتنقل في الحرمين", en: "Mzar | Heritage Tours, Umrah Packages & Holy Mosques Transportation", fr: "Mzar | Visites patrimoniales, forfaits Omra et transport vers les Saintes Mosquées", tr: "Mzar | Miras turları, Umre paketleri ve Harem ulaşımı", ur: "مزار | ورثہ دورے، عمرہ پیکجز اور حرمین ٹرانسپورٹ", ms: "Mzar | Lawatan Warisan, Pakej Umrah & Pengangkutan Dua Tanah Suci", ru: "Mzar | Экскурсии, пакеты умры и транспорт к Священным мечетям" });

	const description = mzPick(lang, { ar: "استكشف مكة المكرمة والمدينة المنورة عبر جولات الحرمين الإثرائية وباقات العمرة المتكاملة وخدمات الاستقبال والتنقل مع تطبيق ومرشدي مزار.", en: "Explore Makkah and Madinah with Mzar's enriching heritage tours, comprehensive Umrah packages, and premium airport transportation.", fr: "Découvrez La Mecque et Médine avec les visites patrimoniales enrichissantes de Mzar, des forfaits Omra complets et un transport aéroport haut de gamme.", tr: "Mzar'ın zenginleştirici miras turları, kapsamlı Umre paketleri ve seçkin havalimanı ulaşımıyla Mekke ve Medine'yi keşfedin.", ur: "مزار کے معلوماتی ورثہ دوروں، جامع عمرہ پیکجز اور بہترین ایئرپورٹ ٹرانسپورٹ کے ساتھ مکہ مکرمہ اور مدینہ منورہ دیکھیں۔", ms: "Terokai Makkah dan Madinah bersama lawatan warisan pengayaan Mzar, pakej Umrah yang lengkap dan pengangkutan lapangan terbang premium.", ru: "Откройте Мекку и Медину с познавательными экскурсиями Mzar, комплексными пакетами умры и комфортным трансфером из аэропорта." });

	return {
		title,
		description,
		alternates: {
			canonical: `${siteUrl}/${lang}`,
			languages: {
				ar: `${siteUrl}/ar`,
				en: `${siteUrl}/en`, fr: `${siteUrl}/fr`, tr: `${siteUrl}/tr`, ur: `${siteUrl}/ur`, ms: `${siteUrl}/ms`, ru: `${siteUrl}/ru`,
				"x-default": `${siteUrl}/ar`,
			},
		},
		openGraph: {
			title,
			description,
			url: `${siteUrl}/${lang}`,
			siteName: mzPick(lang, { ar: "مزار", en: "Mzar" }),
			images: [
				{
					url: `${siteUrl}/share.png`,
					width: 1200,
					height: 630,
					alt: mzPick(lang, { ar: "مزار - رحلتك إلى أعماق التاريخ والروحانية", en: "Mzar - A Destination and Path", fr: "Mzar - Une destination et un chemin", tr: "Mzar - Bir varış noktası ve bir yol", ur: "مزار - منزل بھی، راستہ بھی", ms: "Mzar - Destinasi dan Laluan", ru: "Mzar — место и путь" }),
				},
			],
			locale: mzOg(lang),
			type: "website",
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: [`${siteUrl}/share.png`],
		},
	};
}

export default async function TourPage() {
	const requestHeaders = headers();
	const resolvedLocale = getServerLocale();
	const lang = resolvedLocale;
	const isAr = lang === "ar";

	// --- IP Geolocation Logic ---
	const { isSaudi } = await getIsSaudiFromHeaders(requestHeaders);

	const [toursRes, blogsRes] = await Promise.all([
		fetch(`${API_BASE_URL_NEW}/landing/home/top-packages`, {
			headers: { lang },
		}).catch(() => null),
		fetch(`${BLOG_URL}/api/blogs`, {
			headers: { lang },
		}).catch(() => null),
	]);

	if (!toursRes || !toursRes.ok) return null;
	const toursJson = await toursRes.json();
	const topData = sortExperiences(decodeDeep(toursJson?.data || null));

	if (!topData) notFound();

	const blogsJson = blogsRes?.ok ? await blogsRes.json().catch(() => null) : null;
	const initialBlogs = blogsJson?.data || null;

	// Structured Data (JSON-LD) Schemas
	const organizationSchema = {
		"@context": "https://schema.org",
		"@type": "Organization",
		"@id": "https://www.mzarapp.com#organization",
		name: "مزار",
		alternateName: ["Mzar", "MzarApp"],
		url: "https://www.mzarapp.com",
		logo: "https://www.mzarapp.com/Home/header-logo.png",
		description: mzPick(lang, { ar: "منصة سعودية رائدة للجولات الإثرائية وباقات العمرة المتكاملة وخدمات التنقل في مكة المكرمة والمدينة المنورة.", en: "Leading Saudi platform for heritage tours, comprehensive Umrah packages, and holy cities transportation in Makkah and Madinah.", fr: "Plateforme saoudienne de référence pour les visites patrimoniales, les forfaits Omra complets et le transport dans les villes saintes de La Mecque et de Médine.", tr: "Mekke ve Medine'de miras turları, kapsamlı Umre paketleri ve kutsal şehirler arası ulaşımda öncü Suudi platform.", ur: "مکہ مکرمہ اور مدینہ منورہ میں ورثہ دوروں، جامع عمرہ پیکجز اور مقدس شہروں کی ٹرانسپورٹ کا نمایاں سعودی پلیٹ فارم۔", ms: "Platform Saudi terkemuka untuk lawatan warisan, pakej Umrah lengkap dan pengangkutan di kota suci Makkah dan Madinah.", ru: "Ведущая саудовская платформа экскурсий, комплексных пакетов умры и транспорта по священным городам Мекке и Медине." }),
		contactPoint: [
			{
				"@type": "ContactPoint",
				telephone: "+966920005785",
				contactType: "customer service",
				areaServed: "SA",
				availableLanguage: ["Arabic", "English"],
			},
			{
				"@type": "ContactPoint",
				telephone: "+966580121025",
				contactType: "sales",
				availableLanguage: ["Arabic", "English"],
			},
		],
		sameAs: [
			"https://www.instagram.com/mzarapp/",
			"https://x.com/mzarapp",
			"https://www.tiktok.com/@mzarapp",
			"https://www.youtube.com/@mzarapp",
			"https://www.linkedin.com/company/mzarapp",
			"https://www.facebook.com/mzarapp",
		],
	};

	const websiteSchema = {
		"@context": "https://schema.org",
		"@type": "WebSite",
		"@id": "https://www.mzarapp.com#website",
		name: "مزار",
		alternateName: "Mzar",
		url: "https://www.mzarapp.com",
	};

	const faqSchema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: [
			{
				"@type": "Question",
				name: mzPick(lang, { ar: "هل يمكن تخصيص الباقة أو الجولة؟", en: "Can packages or tours be customized?", fr: "Les forfaits ou les visites peuvent-ils être personnalisés ?", tr: "Paketler veya turlar kişiselleştirilebilir mi?", ur: "کیا پیکجز یا دوروں کو اپنی ضرورت کے مطابق بنایا جا سکتا ہے؟", ms: "Bolehkah pakej atau lawatan disesuaikan?", ru: "Можно ли настроить пакет или экскурсию под себя?" }),
				acceptedAnswer: {
					"@type": "Answer",
					text: mzPick(lang, { ar: "نعم، يمكن تعديل النقل والجولات وعدد الضيوف وبعض الخدمات الإضافية بحسب توفرها بالتواصل المباشر مع فريق الدعم.", en: "Yes, transportation, guided tours, group sizes, and optional add-ons can be customized based on availability by contacting our support team.", fr: "Oui, le transport, les visites guidées, la taille des groupes et les options supplémentaires peuvent être personnalisés selon les disponibilités en contactant notre équipe d'assistance.", tr: "Evet, destek ekibimizle iletişime geçerek ulaşım, rehberli turlar, grup büyüklüğü ve ek seçenekler müsaitliğe göre kişiselleştirilebilir.", ur: "جی ہاں، ہماری سپورٹ ٹیم سے رابطہ کر کے دستیابی کے مطابق ٹرانسپورٹ، گائیڈڈ دورے، گروپ کا سائز اور اضافی سہولیات اپنی ضرورت کے مطابق ترتیب دی جا سکتی ہیں۔", ms: "Ya, pengangkutan, lawatan berpandu, saiz kumpulan dan pilihan tambahan boleh disesuaikan mengikut ketersediaan dengan menghubungi pasukan sokongan kami.", ru: "Да, транспорт, экскурсии, размер группы и дополнительные услуги можно настроить в зависимости от наличия, связавшись с нашей службой поддержки." }),
				},
			},
			{
				"@type": "Question",
				name: mzPick(lang, { ar: "ما هي سياسة الإلغاء والاسترجاع؟", en: "What is the cancellation and refund policy?", fr: "Quelle est la politique d'annulation et de remboursement ?", tr: "İptal ve iade politikası nedir?", ur: "منسوخی اور رقم کی واپسی کی پالیسی کیا ہے؟", ms: "Apakah polisi pembatalan dan bayaran balik?", ru: "Каковы условия отмены и возврата?" }),
				acceptedAnswer: {
					"@type": "Answer",
					text: mzPick(lang, { ar: "تختلف حسب التجربة المختارة، وتظهر السياسة بوضوح كامل قبل تأكيد الحجز. معظم الجولات تتيح الإلغاء المجاني حتى 24 ساعة قبل الموعد.", en: "Cancellation policies vary by experience and are clearly displayed before booking. Most tours offer free cancellation up to 24 hours prior.", fr: "Les conditions d'annulation varient selon l'expérience et sont clairement indiquées avant la réservation. La plupart des visites offrent une annulation gratuite jusqu'à 24 heures à l'avance.", tr: "İptal koşulları deneyime göre değişir ve rezervasyondan önce açıkça gösterilir. Çoğu tur 24 saat öncesine kadar ücretsiz iptal imkânı sunar.", ur: "منسوخی کی پالیسیاں ہر تجربے کے لحاظ سے مختلف ہیں اور بُکنگ سے پہلے واضح طور پر دکھائی جاتی ہیں۔ زیادہ تر دوروں میں 24 گھنٹے پہلے تک مفت منسوخی کی سہولت ہے۔", ms: "Polisi pembatalan berbeza mengikut pengalaman dan dipaparkan dengan jelas sebelum tempahan. Kebanyakan lawatan menawarkan pembatalan percuma sehingga 24 jam sebelumnya.", ru: "Условия отмены зависят от программы и чётко указаны до бронирования. Большинство экскурсий можно бесплатно отменить не позднее чем за 24 часа." }),
				},
			},
			{
				"@type": "Question",
				name: mzPick(lang, { ar: "هل المرشد الصوتي متاح بعدة لغات؟", en: "Is the audio guide available in multiple languages?", fr: "Le guide audio est-il disponible en plusieurs langues ?", tr: "Sesli rehber birden fazla dilde mevcut mu?", ur: "کیا آڈیو گائیڈ کئی زبانوں میں دستیاب ہے؟", ms: "Adakah panduan audio tersedia dalam pelbagai bahasa?", ru: "Доступен ли аудиогид на нескольких языках?" }),
				acceptedAnswer: {
					"@type": "Answer",
					text: mzPick(lang, { ar: "نعم، يتوفر المحتوى بثماني لغات: العربية، والإنجليزية، والفرنسية، والتركية، والأردية، والملايوية، والروسية، والصومالية.", en: "Yes, our audio guide content is available in 8 languages: Arabic, English, French, Turkish, Urdu, Malay, Russian and Somali.", fr: "Oui, le contenu de notre guide audio est disponible en 8 langues : arabe, anglais, français, turc, ourdou, malais, russe et somali.", tr: "Evet, sesli rehber içeriğimiz 8 dilde mevcuttur: Arapça, İngilizce, Fransızca, Türkçe, Urduca, Malayca, Rusça ve Somalice.", ur: "جی ہاں، ہمارے آڈیو گائیڈ کا مواد 8 زبانوں میں دستیاب ہے: عربی، انگریزی، فرانسیسی، ترکی، اردو، مالے، روسی اور صومالی۔", ms: "Ya, kandungan panduan audio kami tersedia dalam 8 bahasa: Arab, Inggeris, Perancis, Turki, Urdu, Melayu, Rusia dan Somali.", ru: "Да, аудиогид доступен на 8 языках: арабском, английском, французском, турецком, урду, малайском, русском и сомалийском." }),
				},
			},
			{
				"@type": "Question",
				name: mzPick(lang, { ar: "كيف أحصل على تأكيد الحجز وتفاصيل النقطة؟", en: "How do I receive my booking confirmation and meeting details?", fr: "Comment recevoir la confirmation de réservation et les informations de rendez-vous ?", tr: "Rezervasyon onayını ve buluşma bilgilerini nasıl alırım?", ur: "مجھے بُکنگ کی تصدیق اور ملاقات کی تفصیلات کیسے ملیں گی؟", ms: "Bagaimana saya menerima pengesahan tempahan dan butiran pertemuan?", ru: "Как я получу подтверждение и информацию о встрече?" }),
				acceptedAnswer: {
					"@type": "Answer",
					text: mzPick(lang, { ar: "يصلك التأكيد فورًا عبر البريد الإلكتروني ورسائل الواتساب، وتظهر جميع تفاصيل الرحلة ونقطة اللقاء داخل تطبيق مزار.", en: "You will receive an instant confirmation via email and WhatsApp, with complete meeting points and trip details stored directly in the Mzar app.", fr: "Vous recevez une confirmation immédiate par e-mail et WhatsApp, et tous les points de rendez-vous et détails du voyage sont enregistrés directement dans l'application Mzar.", tr: "E-posta ve WhatsApp ile anında onay alırsınız; buluşma noktaları ve tüm yolculuk ayrıntıları doğrudan Mzar uygulamasında saklanır.", ur: "آپ کو ای میل اور واٹس ایپ پر فوری تصدیق ملے گی، اور ملاقات کے مقامات اور سفر کی مکمل تفصیلات براہِ راست مزار ایپ میں محفوظ ہوں گی۔", ms: "Anda akan menerima pengesahan segera melalui e-mel dan WhatsApp, dengan tempat pertemuan dan butiran perjalanan lengkap disimpan terus dalam aplikasi Mzar.", ru: "Вы сразу получите подтверждение по электронной почте и в WhatsApp, а места встречи и все детали поездки сохранятся в приложении Mzar." }),
				},
			},
		],
	};

	return (
		<div className={mzDir(lang)}>
			{/* Structured Data JSON-LD */}
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
			/>

			{/* Shorter homepage focused on booking: search and categories first, then experiences. */}
			<HomeHero lang={lang} />
			<FeaturedToursSection lang={lang} topData={topData} isSaudi={isSaudi} />
			<EveningMakkahBanner lang={lang} />
			<CustomerStoriesSection lang={lang} />
			<AudioGuideSection lang={lang} />
			<HomeBlogInsightsSection lang={lang} initialBlogs={initialBlogs} />
			<HomeFaqSection lang={lang} />
			<DownloadAppSection lang={lang} />
		</div>
	);
}
