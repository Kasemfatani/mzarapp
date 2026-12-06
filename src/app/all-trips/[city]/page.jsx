import { notFound } from "next/navigation";
import AllTripsServer, { allTripsMetadata } from "../AllTripsServer";
import { EXPERIENCE_CITIES } from "@/lib/experiences";

// Readable city pages: /{lang}/all-trips/makkah and /{lang}/all-trips/madinah.
export const revalidate = 300;

function cityOf(params) {
	return EXPERIENCE_CITIES.find((c) => c.slug === String(params?.city || "").toLowerCase()) || null;
}

export function generateMetadata({ params, searchParams }) {
	const city = cityOf(params);
	if (!city) return {};
	return allTripsMetadata({ ...(searchParams || {}), city_id: String(city.id) });
}

export default function CityTrips({ params, searchParams }) {
	const city = cityOf(params);
	if (!city) notFound();
	return <AllTripsServer searchParams={{ ...(searchParams || {}), city_id: String(city.id) }} cityId={city.id} />;
}
