// import Head from "next/head";
import type { Metadata } from "next";
import React, { Suspense } from "react";
import "./globals.css";
//import "./video-react.css";
import mzarImg from "/public/Home/header-logo.png";
import Header from "@/components/header/Header_new";
import SiteFooter from "@/components/site/SiteFooter";
import { editorialFont } from "@/fonts/editorialFont.generated";
//import "@fortawesome/fontawesome-free/css/all.min.css";
import "../style/main.css";
import { Toaster } from "@/components/ui/sonner";
// import { GoogleTagManager } from "@next/third-parties/google";
// import Script from "next/script";
import { headers, cookies } from "next/headers";
import TrackingScripts from "@/components/TrackingScripts";
import AttributionCapture from "@/components/AttributionCapture";
import DeferredCssLinks from "@/components/DeferredCssLinks"; // ADD
import ScrollToTopOnPageChange from "@/components/ScrollToTopOnPageChange";
import ContentGuard from "@/components/common/ContentGuard";
import localFont from "next/font/local";
import { getServerLocale } from "@/lib/localeServer";
import { LOCALES, LOCALE_META, isArEnOnlyPath, pick } from "@/i18n/locales";
import { LocaleProvider } from "@/i18n/LocaleContext";
import { SpeedInsights } from "@vercel/speed-insights/next";


const readex = localFont({
	src: "../../public/fonts/ReadexPro-Regular.woff2",
	variable: "--font-readex",
	display: "swap",
	preload: true,
});
const handicrafts = localFont({
	src: "../../public/fonts/TheYearofHandicrafts-SemiBold.woff2",
	variable: "--font-handicrafts",
	weight: "600",
	display: "swap",
	preload: true,
});
const camel = localFont({
	src: "../../public/fonts/TheYearofTheCamel-ExtraBold.woff2",
	variable: "--font-camel",
	weight: "800",
	display: "swap",
	preload: true,
});

const SITE_META = {
	title: {
		ar: "مزار: رحلتك إلى أعماق التاريخ والثقافة",
		en: "Mzar: Your Journey into the Depths of History and Spirituality",
		fr: "Mzar : votre voyage au cœur de l'histoire et de la spiritualité",
		tr: "Mzar: Tarihin ve maneviyatın derinliklerine yolculuğunuz",
		ur: "مزار: تاریخ اور روحانیت کی گہرائیوں میں آپ کا سفر",
		ms: "Mzar: Perjalanan anda ke dalam sejarah dan kerohanian",
		ru: "Mzar: ваше путешествие в глубины истории и духовности",
	},
	description: {
		ar: "مزار منصة سعودية مرخّصة لجولات إثرائية في مكة المكرمة والمدينة المنورة: المسجد الحرام والمسجد النبوي والمشاعر المقدسة والمعالم التاريخية، بإرشاد متعدد اللغات وتطبيق يرافقك أثناء الزيارة.",
		en: "Mzar is a licensed Saudi platform for guided enrichment tours in Makkah and Madinah: the Grand Mosque, the Prophet's Mosque, the holy sites and historic landmarks, with multilingual guidance and an app that accompanies your visit.",
		fr: "Mzar est une plateforme saoudienne agréée de visites guidées à La Mecque et à Médine : la Grande Mosquée, la Mosquée du Prophète, les lieux saints et les sites historiques, avec un guidage multilingue et une application qui vous accompagne pendant la visite.",
		tr: "Mzar, Mekke ve Medine'de rehberli zenginleştirici turlar sunan lisanslı bir Suudi platformudur: Mescid-i Haram, Mescid-i Nebevî, kutsal mekânlar ve tarihî yerler; çok dilli rehberlik ve ziyaretiniz boyunca size eşlik eden bir uygulama ile.",
		ur: "مزار مکہ مکرمہ اور مدینہ منورہ میں رہنمائی کے ساتھ معلوماتی دوروں کا لائسنس یافتہ سعودی پلیٹ فارم ہے: مسجد الحرام، مسجد نبوی، مقدس مقامات اور تاریخی مقامات، کثیر لسانی رہنمائی اور ایک ایپ کے ساتھ جو زیارت کے دوران آپ کے ساتھ رہتی ہے۔",
		ms: "Mzar ialah platform Saudi berlesen untuk lawatan berpanduan di Makkah dan Madinah: Masjidil Haram, Masjid Nabawi, tempat-tempat suci dan tapak bersejarah, dengan panduan pelbagai bahasa dan aplikasi yang menemani lawatan anda.",
		ru: "Mzar — лицензированная саудовская платформа познавательных экскурсий по Мекке и Медине: Заповедная мечеть, Мечеть Пророка, священные места и исторические достопримечательности, с многоязычным сопровождением и приложением, которое помогает во время визита.",
	},
	siteName: { ar: "مزار", en: "Mzar", fr: "Mzar", tr: "Mzar", ur: "مزار", ms: "Mzar", ru: "Mzar" },
};

export async function generateMetadata(): Promise<Metadata> {
	const lang = getServerLocale();
	const siteUrl = process.env.APP_URL || "https://www.mzarapp.com/";

	// Self canonical + hreflang for every page that does not set its own.
	// Pages with language-specific URLs (blog articles) override `alternates` in their own metadata.
	const base = "https://www.mzarapp.com";
	const rawPath = headers().get("x-pathname") || "/";
	const path = rawPath === "/" ? "" : rawPath.replace(/\/$/, "");
	const pageLocales = isArEnOnlyPath(rawPath) ? ["ar", "en"] : LOCALES;
	const languages: Record<string, string> = {};
	for (const l of pageLocales) languages[l] = `${base}/${l}${path}`;
	languages["x-default"] = `${base}/ar${path}`;
	const alternates = { canonical: `${base}/${lang}${path}`, languages };

	// Public pages may be quoted in full by search and answer engines (spec §22.6). Pages that must not be
	// indexed set their own `robots` (booking/success layouts), which replaces this default.
	const robots = {
		index: true,
		follow: true,
		googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" as const, "max-video-preview": -1 },
	};

	const title = pick(lang, SITE_META.title);
	const description = pick(lang, SITE_META.description);
	return {
		alternates,
		robots,
		title,
		description,
		openGraph: {
			title,
			description,
			url: "https://www.mzarapp.com",
			siteName: pick(lang, SITE_META.siteName),
			images: [{ url: `${siteUrl}share.png`, width: 1200, height: 630, alt: pick(lang, SITE_META.siteName) }],
			type: "website",
			locale: LOCALE_META[lang as keyof typeof LOCALE_META]?.og || "en_US",
			alternateLocale: pageLocales.filter((l) => l !== lang).map((l) => LOCALE_META[l as keyof typeof LOCALE_META].og),
		},
	};
}

// Landing pages that have their own footer (same list as the old LazyFooter).
const NO_SITE_FOOTER = ["/saad-alqurashi", "/saad-new", "/raslania", "/umrah", "/mzar-hajjexpo2026", "/diyafah-athar", "/diyafah-athar-participation", "/saira"];
function showSiteFooter(path: string): boolean {
	const p = path.replace(/\/$/, "") || "/";
	return !NO_SITE_FOOTER.includes(p) && !p.startsWith("/hotel/");
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	

	const lang = getServerLocale() || "en"; // Default to 'en' if locale detection fails

	return (
		<html
			lang={lang}
			id="root"
			className={`${readex.variable} ${handicrafts.variable} ${camel.variable}`}
			suppressHydrationWarning={true}
		>
			<head>
				{/* Google tag (Google Ads + linked GA4) as early as possible. A return from the payment
				    page must not start a new visit credited to ClickPay: ignore that referrer. */}
				<script
					// eslint-disable-next-line react/no-danger
					dangerouslySetInnerHTML={{
						__html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());try{if(/(^|\\.)clickpay\\.com\\.sa$/i.test(new URL(document.referrer).hostname)){gtag('set',{ignore_referrer:'true'});}}catch(e){}gtag('config','AW-16518722477');`,
					}}
				/>
				<script async src="https://www.googletagmanager.com/gtag/js?id=AW-16518722477" />
				{/* Google Fonts */}
				{/* Remove Google Fonts preconnects (no longer needed) */}
				{/* <link rel="preconnect" href="https://fonts.googleapis.com" /> */}
				{/* <link
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin="anonymous"
                /> */}

				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							"@context": "https://schema.org",
							"@graph": [
								{
									"@type": "Organization",
									"@id": "https://www.mzarapp.com#organization",
									// One brand name everywhere (spec §22.4): Arabic name, Latin names as alternates
									name: "مزار",
									alternateName: ["Mzar", "MzarApp"],
									url: "https://www.mzarapp.com",
									logo: "https://www.mzarapp.com/Home/header-logo.png",
									sameAs: [
										"https://www.instagram.com/mzarapp/",
										"https://x.com/mzarapp",
										"https://www.tiktok.com/@mzarapp",
										"https://www.youtube.com/@mzarapp",
										"https://www.linkedin.com/company/mzarapp",
										"https://www.facebook.com/mzarapp",
									],
								},
								{
									"@type": "WebSite",
									"@id": "https://www.mzarapp.com#website",
									name: "مزار",
									alternateName: "Mzar",
									url: "https://www.mzarapp.com",
									publisher: { "@id": "https://www.mzarapp.com#organization" },
								},
							],
						}),
					}}
				/>
			</head>
			<body className={`w-full ${editorialFont.variable}`} suppressHydrationWarning={true}>
				<ScrollToTopOnPageChange />
				<ContentGuard />
				<noscript>
					<iframe
						src="https://www.googletagmanager.com/ns.html?id=GTM-WS294KJ"
						height="0"
						width="0"
						style={{ display: "none", visibility: "hidden" }}
					></iframe>
				</noscript>
				<LocaleProvider locale={lang}>
				<Header />
				<Toaster position="top-center" />
				<TrackingScripts />
				<AttributionCapture />
				<DeferredCssLinks />
				{children}
				{showSiteFooter(headers().get("x-pathname") || "/") ? (
					<SiteFooter lang={lang} />
				) : null}
				</LocaleProvider>
				<SpeedInsights />
			</body>
		</html>
	);
}
