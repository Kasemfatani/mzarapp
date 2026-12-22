import { notFound } from "next/navigation";
import { getServerLocale } from "@/lib/localeServer";
import { MADINAH_TOURS, MADINAH_LOCALES, madinahContent } from "@/components/landing/madinahContent";
import ZiyaratLanding, { landingMetadata } from "@/components/landing/ZiyaratLanding";

export const revalidate = 300;

const PATH = "/madinah-ziyarat-tour";

export async function generateMetadata() {
	return landingMetadata({ lang: getServerLocale(), content: madinahContent, path: PATH, locales: MADINAH_LOCALES });
}

export default async function MadinahZiyaratTour() {
	const lang = getServerLocale();
	const c = madinahContent[lang];
	if (!c) notFound();
	return <ZiyaratLanding lang={lang} c={c} path={PATH} tours={MADINAH_TOURS} heroIndex={0} />;
}
