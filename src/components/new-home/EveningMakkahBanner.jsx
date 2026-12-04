import { pick as mzPick } from "@/i18n/locales";
import { experiencePath } from "@/lib/experiences";
import { localizeDuration } from "@/lib/text";
import { API_BASE_URL_NEW } from "@/lib/apiConfig";
import { ArrowLeft, ArrowRight, Clock, Moon } from "lucide-react";

const EVENING_ROUTE_ID = 107;

const COPY = {
	eyebrow: { ar: "تجربة مسائية", en: "An evening experience", fr: "Une expérience en soirée", tr: "Bir akşam deneyimi", ur: "شام کا تجربہ", ms: "Pengalaman waktu malam", ru: "Вечерняя программа" },
	title: { ar: "اكتشف مكة في المساء", en: "Discover Makkah in the evening", fr: "Découvrez La Mecque le soir", tr: "Mekke'yi akşam keşfedin", ur: "شام کے وقت مکہ دیکھیں", ms: "Terokai Makkah pada waktu malam", ru: "Откройте Мекку вечером" },
	body: {
		ar: "أمسية إثرائية بين قصور مكة التاريخية ومتاحفها، مع إطلالات على المسجد الحرام ووقت للتسوق والاسترخاء.",
		en: "An enriching evening among Makkah's historic palaces and museums, with views of the Grand Mosque and time to shop and relax.",
		fr: "Une soirée enrichissante entre les palais historiques et les musées de La Mecque, avec des vues sur la Grande Mosquée et du temps pour flâner.",
		tr: "Mekke'nin tarihî sarayları ve müzeleri arasında zenginleştirici bir akşam; Mescid-i Haram manzarası, alışveriş ve dinlenme için zaman.",
		ur: "مکہ کے تاریخی محلات اور عجائب گھروں کے درمیان ایک معلوماتی شام، مسجد الحرام کے مناظر اور خریداری و آرام کے وقت کے ساتھ۔",
		ms: "Malam yang memperkaya di antara istana bersejarah dan muzium Makkah, dengan pemandangan Masjidil Haram serta masa untuk membeli-belah dan bersantai.",
		ru: "Познавательный вечер среди исторических дворцов и музеев Мекки, с видами на Заповедную мечеть и временем для прогулки и покупок.",
	},
	cta: { ar: "استكشف مسار مكة المسائي", en: "Explore the Makkah evening route", fr: "Découvrir le parcours du soir", tr: "Mekke akşam rotasını keşfedin", ur: "مکہ کا شام کا راستہ دیکھیں", ms: "Terokai laluan malam Makkah", ru: "Вечерний маршрут по Мекке" },
};

async function getEveningRoute(lang) {
	try {
		const url = new URL(`${API_BASE_URL_NEW}/landing/packages/show`);
		url.searchParams.set("package_id", String(EVENING_ROUTE_ID));
		const res = await fetch(url.toString(), { headers: { lang }, next: { revalidate: 300 } });
		if (!res.ok) return null;
		return (await res.json())?.data || null;
	} catch {
		return null;
	}
}

/** Homepage teaser for the Makkah evening route (package 107). */
export default async function EveningMakkahBanner({ lang }) {
	const route = await getEveningRoute(lang);
	// Hide the teaser if the route is not available for booking.
	if (route && String(route.is_available) === "0") return null;
	const rtl = ["ar", "ur"].includes(lang);
	const Arrow = rtl ? ArrowLeft : ArrowRight;
	const href = experiencePath(EVENING_ROUTE_ID, lang);
	const duration = route?.duration ? String(localizeDuration(route.duration, lang)).replace(/(\d)(\D)/, "$1 $2").replace(/\s+/g, " ") : "";

	return (
		<section aria-labelledby="evening-makkah-title" className="px-4 sm:px-6 lg:px-8 py-10 md:py-14 bg-white">
			<a
				href={href}
				className="group relative mx-auto block max-w-7xl overflow-hidden rounded-[28px] bg-[#0F1D2E] text-white shadow-xl shadow-[#0F1D2E]/20 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#c9a961]/60"
			>
				{route?.image ? (
					<img
						src={route.image}
						alt=""
						loading="lazy"
						decoding="async"
						className="absolute inset-0 h-full w-full object-cover opacity-45 transition-transform duration-700 group-hover:scale-[1.03]"
					/>
				) : null}
				{/* Night wash: deep blue to transparent, toward the image side. */}
				<div
					aria-hidden="true"
					className="absolute inset-0"
					style={{
						background: rtl
							? "linear-gradient(270deg, rgba(15,29,46,0.96) 0%, rgba(15,29,46,0.85) 45%, rgba(15,29,46,0.35) 100%)"
							: "linear-gradient(90deg, rgba(15,29,46,0.96) 0%, rgba(15,29,46,0.85) 45%, rgba(15,29,46,0.35) 100%)",
					}}
				/>
				{/* A few stars. */}
				<div
					aria-hidden="true"
					className="absolute inset-0 opacity-60"
					style={{
						backgroundImage:
							"radial-gradient(1.5px 1.5px at 12% 22%, #fff 50%, transparent 51%), radial-gradient(1px 1px at 28% 68%, #fff 50%, transparent 51%), radial-gradient(1.5px 1.5px at 44% 14%, #E7D3AF 50%, transparent 51%), radial-gradient(1px 1px at 62% 40%, #fff 50%, transparent 51%), radial-gradient(1px 1px at 78% 18%, #fff 50%, transparent 51%), radial-gradient(1.5px 1.5px at 90% 60%, #E7D3AF 50%, transparent 51%)",
					}}
				/>

				<div className="relative flex min-h-[280px] md:min-h-[340px] flex-col justify-center gap-4 p-7 sm:p-10 md:p-14 md:max-w-[60%]">
					<span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#c9a961]/50 bg-[#c9a961]/15 px-4 py-1.5 text-sm text-[#E7D3AF]">
						<Moon className="h-4 w-4" aria-hidden="true" />
						{mzPick(lang, COPY.eyebrow)}
					</span>
					<h2 id="evening-makkah-title" className="text-3xl sm:text-4xl md:text-5xl leading-tight text-white" style={{ fontWeight: 700 }}>
						{mzPick(lang, COPY.title)}
					</h2>
					<p className="text-base sm:text-lg leading-relaxed text-white/85">{mzPick(lang, COPY.body)}</p>
					<div className="mt-2 flex flex-wrap items-center gap-4">
						<span className="inline-flex items-center gap-2 rounded-full bg-[#c9a961] px-6 py-3 text-[#0F1D2E] transition-colors group-hover:bg-[#E7D3AF]" style={{ fontWeight: 700 }}>
							{mzPick(lang, COPY.cta)}
							<Arrow className="h-5 w-5 transition-transform group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0.5" aria-hidden="true" />
						</span>
						{duration ? (
							<span className="inline-flex items-center gap-2 text-sm text-white/80">
								<Clock className="h-4 w-4" aria-hidden="true" />
								{duration}
							</span>
						) : null}
					</div>
				</div>
			</a>
		</section>
	);
}
