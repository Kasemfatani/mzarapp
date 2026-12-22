import { notFound } from "next/navigation";
import { getServerLocale } from "@/lib/localeServer";
import { ZIYARAT_TOURS, ZIYARAT_LOCALES, ziyaratContent } from "@/components/landing/ziyaratContent";
import ZiyaratLanding, { landingMetadata } from "@/components/landing/ZiyaratLanding";

export const revalidate = 300;

const PATH = "/makkah-ziyarat-tour";

export async function generateMetadata() {
	return landingMetadata({ lang: getServerLocale(), content: ziyaratContent, path: PATH, locales: ZIYARAT_LOCALES });
}

export default async function MakkahZiyaratTour() {
	const lang = getServerLocale();
	const c = ziyaratContent[lang];
	if (!c) notFound();
	return <ZiyaratLanding lang={lang} c={c} path={PATH} tours={ZIYARAT_TOURS} />;
}
