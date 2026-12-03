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

export async function generateMetadata(): Promise<Metadata> {
	
	const lang = getServerLocale();

	const siteUrl = process.env.APP_URL || "https://www.mzarapp.com/";

	// Self canonical + hreflang (ar/en/x-default) for every page that does not set its own.
	// Pages with language-specific URLs (blog articles) override `alternates` in their own metadata.
	const base = "https://www.mzarapp.com";
	const rawPath = headers().get("x-pathname") || "/";
	const path = rawPath === "/" ? "" : rawPath.replace(/\/$/, "");
	const alternates = {
		canonical: `${base}/${lang}${path}`,
		languages: {
			ar: `${base}/ar${path}`,
			en: `${base}/en${path}`,
			"x-default": `${base}/ar${path}`,
		},
	};

	// Public pages may be quoted in full by search and answer engines (spec §22.6). Pages that must not be
	// indexed set their own `robots` (booking/success layouts), which replaces this default.
	const robots = {
		index: true,
		follow: true,
		googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" as const, "max-video-preview": -1 },
	};

	return lang === "ar"
		? {
				alternates,
				robots,
				title: "مزار: رحلتك إلى أعماق التاريخ و الثقافه",
				keywords:
					"مزار, مزارات, رحلات سياحية, رحلات دينية, الخضارة الإسلامية, المعالم المشهورة, إرشاد سياحي, وسيلة مواصلات, برامج سياحية, الأماكن المقدسة, تطبيق سياحي",
				description:
					"مزار هو تطبيق مبتكر يقدم تجربة استثنائية لاستكشاف المعالم الدينية والتاريخية والثقافية في مكة المكرمة. اختر من بين أربعة مسارات مميزة، واستمتع بخدمة الإثراء المعرفي الصوتي والنصي بـ8 لغات، مع تخطيط سهل ومريح لرحلتك الروحانية",
				openGraph: {
					title: "مزار: رحلتك إلى أعماق التاريخ و الثقافه",
					description:
						"مزار هو تطبيق مبتكر يقدم تجربة استثنائية لاستكشاف المعالم الدينية والتاريخية والثقافية في مكة المكرمة. اختر من بين أربعة مسارات مميزة، واستمتع بخدمة الإثراء المعرفي الصوتي والنصي بـ8 لغات، مع تخطيط سهل ومريح لرحلتك الروحانية",
					url: "https://www.mzarapp.com",
					siteName: "مزار",
					images: [
						{
							url: `${siteUrl}share.png`,
							width: 1200,
							height: 630,
							alt: "مزار - واجهة ومسار",
						},
					],
					type: "website",
					locale: "ar_SA",
				},
			}
		: {
				alternates,
				robots,
				title: "Mzar: Your Journey into the Depths of History and Spirituality",
				keywords:
					"Mzar, Mazar, Religious Tourism, Islamic Civilization, Famous Landmarks, Tourist Guide, Transportation, Tour Programs, Holy Places, Tourism App",
				description:
					"Mzar is an innovative app offering an exceptional experience to explore religious, historical, and cultural landmarks in Mecca. Choose from four unique routes, enjoy audio and text enrichment in 8 languages, and plan your spiritual journey easily.",
				openGraph: {
					title:
						"Mzar: Your Journey into the Depths of History and Spirituality",
					description:
						"Mzar is an innovative app offering an exceptional experience to explore religious, historical, and cultural landmarks in Mecca. Choose from four unique routes, enjoy audio and text enrichment in 8 languages, and plan your spiritual journey easily.",
					url: "https://www.mzarapp.com",
					siteName: "Mzar",
					images: [
						{
							url: `${siteUrl}share.png`,
							width: 1200,
							height: 630,
							alt: "Mzar - A destination and path",
						},
					],
					type: "website",
					locale: "en_US",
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
	// Landmark pages in the app's other languages: the document language is the page's language.
	const contentLang = (headers().get("x-locale") || "").match(/^(ur|tr|ms|fr|ru|so|bn|de|am)$/)?.[0] || lang;

	return (
		<html
			lang={contentLang}
			dir={contentLang === "ur" ? "rtl" : contentLang !== lang ? "ltr" : undefined}
			id="root"
			className={`${readex.variable} ${handicrafts.variable} ${camel.variable}`}
			suppressHydrationWarning={true}
		>
			<head>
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
				<Header />
				<Toaster position="top-center" />
				<TrackingScripts />
				<AttributionCapture />
				<DeferredCssLinks />
				{children}
				{showSiteFooter(headers().get("x-pathname") || "/") ? (
					<SiteFooter lang={lang === "ar" ? "ar" : "en"} />
				) : null}
			</body>
		</html>
	);
}
