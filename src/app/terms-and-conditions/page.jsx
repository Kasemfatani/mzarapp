import { dirOf as mzDir } from "@/i18n/locales";
import { cookies, headers } from "next/headers";
// import { notFound } from "next/navigation";
// import { API_BASE_URL } from "@/lib/apiConfig";

import { Hero } from "@/components/terms-and-conditions/Hero";
import { PlatformRole } from "@/components/terms-and-conditions/PlatformRole";
// import { UserResponsibilities } from "@/components/terms-and-conditions/UserResponsibilities";
// import { BookingsPayments } from "@/components/terms-and-conditions/BookingsPayments";
// import { LimitationLiability } from "@/components/terms-and-conditions/LimitationLiability";
// import { Updates } from "@/components/terms-and-conditions/Updates";
// import { FinalCTA } from "@/components/terms-and-conditions/FinalCTA";
import LazyBottomSections from "@/components/terms-and-conditions/LazyBottomSections";
// import { API_BASE_URL_NEW } from "@/lib/apiConfig";
import { getServerLocale } from "@/lib/localeServer";
// import { cache } from "react";



// Helper to determine language (keep this logic centralized)
function determineLang() {
	return getServerLocale();
}

export function generateMetadata() {
	
	const lang = determineLang();

	if (lang === "ar") {
		return {
			title: "الشروط والأحكام | مزار",
			
		};
	}
	return {
		title: "Terms and Conditions | Mzar",
		
	};
}

export default async function TermsAndConditionsPage() {
	

	const lang = determineLang();

	const isAr = lang === "ar";


	return (
		<div className={mzDir(lang)}>
			<Hero isAr={isAr} />
			<PlatformRole isAr={isAr} />
			<LazyBottomSections isAr={isAr} />
			{/* <UserResponsibilities isAr={isAr} />
			<BookingsPayments isAr={isAr} />
			<LimitationLiability isAr={isAr} /> */}
			{/* <Updates isAr={isAr} /> */}
			{/* <FinalCTA isAr={isAr} /> */}
			
			
		</div>
	);
}
