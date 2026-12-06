import AllTripsServer, { allTripsMetadata } from "./AllTripsServer";

export const revalidate = 300;

export function generateMetadata({ searchParams }) {
	return allTripsMetadata(searchParams);
}

export default function AllTrip({ searchParams }) {
	const cityId = Number(searchParams?.city_id) || null;
	return <AllTripsServer searchParams={searchParams} cityId={cityId} />;
}
