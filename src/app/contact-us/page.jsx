import { dirOf as mzDir } from "@/i18n/locales";
import { cookies, headers } from "next/headers";
// import { notFound } from "next/navigation";
// import { API_BASE_URL } from "@/lib/apiConfig";

import { Hero } from "@/components/contact-us/Hero";
import { ContactOptions } from "@/components/contact-us/ContactOptions";
// import ContactFormWithCaptcha from "@/components/contact-us/ContactFormWithCaptcha";
// import { CompanyInfo } from "@/components/contact-us/CompanyInfo";
// import { Map } from "@/components/contact-us/Map";
// import { FAQShortcut } from "@/components/contact-us/FAQShortcut";
// import { FinalCTA } from "@/components/contact-us/FinalCTA";
import { API_BASE_URL_NEW } from "@/lib/apiConfig";

import LazyTopSections from "@/components/contact-us/LazyTopSections";

import LazyBottomSections from "@/components/contact-us/LazyBottomSections";

import { getServerLocale } from "@/lib/localeServer";

import { cache } from "react";

const getData = cache(async (lang) => {
	const res = await fetch(`${API_BASE_URL_NEW}/landing/inquiry-types`, {
		headers: { lang },
	});

	if (!res.ok) return null;
	const json = await res.json();
	return json?.data || null;
});

// Helper to determine language (keep this logic centralized)
function determineLang() {
	return getServerLocale();
}

export function generateMetadata() {
	const lang = determineLang();

	if (lang === "ar") {
		return {
			title: "تواصل معنا | مزار",
		};
	}
	return {
		title: "Contact Us | Mzar",
	};
}

export default async function ContactUsPage() {
	const lang = determineLang();
	const isAr = lang === "ar";

	const data = await getData(lang);
	// console.log("Trip Detail Data:", data);
	// if (!data) data = null;

	return (
		<div className={mzDir(lang)}>
			<Hero isAr={isAr} />
			<ContactOptions isAr={isAr} />
			<LazyTopSections isAr={isAr} data={data} />
			{/* <ContactFormWithCaptcha isAr={isAr} InquiryType={data} />
			<CompanyInfo isAr={isAr} /> */}
			<LazyBottomSections isAr={isAr} />
			{/* <Map isAr={isAr} />
			<FAQShortcut isAr={isAr} />
			<FinalCTA isAr={isAr} /> */}
		</div>
	);
}
