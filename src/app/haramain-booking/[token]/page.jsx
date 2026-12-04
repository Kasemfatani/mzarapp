import { getServerLocale } from "@/lib/localeServer";
import HaramainBookingStatus from "@/components/haramain/HaramainBookingStatus";

// A customer's private booking page (link sent on WhatsApp): never indexed.
export const metadata = {
	title: "Mzar",
	robots: { index: false, follow: false, nocache: true },
};

export const dynamic = "force-dynamic";

export default function HaramainBookingPage({ params, searchParams }) {
	const lang = getServerLocale();
	return <HaramainBookingStatus token={params.token} lang={lang} payment={searchParams?.payment || null} />;
}
