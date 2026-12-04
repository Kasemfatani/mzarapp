import { pick as mzPick } from "@/i18n/locales";
import { cityPath } from "@/lib/experiences";
import { Compass, MapPin } from "lucide-react";

const LABELS = {
	all: { ar: "كل التجارب", en: "All experiences", fr: "Toutes les expériences", tr: "Tüm deneyimler", ur: "تمام تجربات", ms: "Semua pengalaman", ru: "Все программы" },
	1: { ar: "مكة المكرمة", en: "Makkah", fr: "La Mecque", tr: "Mekke", ur: "مکہ مکرمہ", ms: "Makkah", ru: "Мекка" },
	2: { ar: "المدينة المنورة", en: "Madinah", fr: "Médine", tr: "Medine", ur: "مدینہ منورہ", ms: "Madinah", ru: "Медина" },
};

const HINTS = {
	all: { ar: "مكة المكرمة والمدينة المنورة", en: "Makkah and Madinah", fr: "La Mecque et Médine", tr: "Mekke ve Medine", ur: "مکہ مکرمہ اور مدینہ منورہ", ms: "Makkah dan Madinah", ru: "Мекка и Медина" },
	1: { ar: "المسجد الحرام، المشاعر، الحافلة", en: "Grand Mosque, holy sites, bus", fr: "Grande Mosquée, lieux saints, bus", tr: "Mescid-i Haram, kutsal mekânlar, otobüs", ur: "مسجد الحرام، مشاعر، بس", ms: "Masjidil Haram, tempat suci, bas", ru: "Заповедная мечеть, святыни, автобус" },
	2: { ar: "أُحد، دروب الهجرة، المسجد النبوي", en: "Uhud, Hijrah trails, Prophet's Mosque", fr: "Uhud, chemins de l'Hégire, Mosquée du Prophète", tr: "Uhud, hicret yolları, Mescid-i Nebevî", ur: "اُحد، ہجرت کے راستے، مسجد نبوی", ms: "Uhud, laluan Hijrah, Masjid Nabawi", ru: "Ухуд, пути хиджры, Мечеть Пророка" },
};

const ARIA = { ar: "تصفّح التجارب حسب المدينة", en: "Browse experiences by city", fr: "Parcourir par ville", tr: "Şehre göre göz at", ur: "شہر کے لحاظ سے دیکھیں", ms: "Semak imbas mengikut bandar", ru: "Выбор по городу" };

/** Direct links to each city's experiences page (/all-trips/makkah, /all-trips/madinah). */
export default function CityTabs({ lang, active = null }) {
	const items = [
		{ key: "all", href: cityPath(null, lang), on: !active },
		{ key: 1, href: cityPath(1, lang), on: Number(active) === 1 },
		{ key: 2, href: cityPath(2, lang), on: Number(active) === 2 },
	];
	return (
		<nav aria-label={mzPick(lang, ARIA)} className="bg-white">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
				<ul className="grid grid-cols-3 gap-2 sm:gap-4">
					{items.map((it) => (
						<li key={it.key}>
							<a
								href={it.href}
								aria-current={it.on ? "page" : undefined}
								className={`group flex h-full items-center gap-3 rounded-2xl border px-3 py-3 sm:px-5 sm:py-4 transition-all duration-200 ${
									it.on
										? "border-[#3C6652] bg-[#3C6652] text-white shadow-lg shadow-[#3C6652]/20"
										: "border-[#E5E0D3] bg-[#FBFAF6] text-[#1E3A2F] hover:border-[#867957] hover:bg-white hover:shadow-md"
								}`}
							>
								<span
									className={`hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
										it.on ? "bg-white/15 text-[#E7D3AF]" : "bg-[#F1ECDF] text-[#867957]"
									}`}
									aria-hidden="true"
								>
									{it.key === "all" ? <Compass className="h-5 w-5" /> : <MapPin className="h-5 w-5" />}
								</span>
								<span className="min-w-0 text-center sm:text-start w-full">
									<span className="block text-sm sm:text-lg leading-tight" style={{ fontWeight: 700 }}>
										{mzPick(lang, LABELS[it.key])}
									</span>
									<span className={`hidden sm:block text-xs mt-1 truncate ${it.on ? "text-white/80" : "text-[#6B7280]"}`}>
										{mzPick(lang, HINTS[it.key])}
									</span>
								</span>
							</a>
						</li>
					))}
				</ul>
			</div>
		</nav>
	);
}
