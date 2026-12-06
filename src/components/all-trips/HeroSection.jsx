import { pick as mzPick, dirOf as mzDir } from "@/i18n/locales";
import Image from "next/image";
import { MapPin } from "lucide-react";

// Arabic counted noun: 1 تجربة واحدة, 2 تجربتان, 3–10 تجارب, 11+ تجربة.
function countLabel(n, isAr, lang) {
	if (!isAr) {
		const one = n === 1;
		const ruForm = n % 10 === 1 && n % 100 !== 11 ? "программа доступна" : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? "программы доступны" : "программ доступно";
		return mzPick(lang, {
			en: `${n} ${one ? "experience" : "experiences"} available`,
			fr: `${n} ${one ? "expérience disponible" : "expériences disponibles"}`,
			tr: `${n} deneyim mevcut`,
			ur: `${n} ${one ? "تجربہ دستیاب ہے" : "تجربات دستیاب ہیں"}`,
			ms: `${n} pengalaman tersedia`,
			ru: `${n} ${ruForm}`,
		});
	}
	if (n === 1) return "تجربة واحدة متاحة";
	if (n === 2) return "تجربتان متاحتان";
	if (n >= 3 && n <= 10) return `${n} تجارب متاحة`;
	return `${n} تجربة متاحة`;
}

const CITY_H1 = {
	1: { ar: "جولات وتجارب في مكة المكرمة", en: "Tours and experiences in Makkah", fr: "Visites et expériences à La Mecque", tr: "Mekke'de turlar ve deneyimler", ur: "مکہ مکرمہ میں دورے اور تجربات", ms: "Lawatan dan pengalaman di Makkah", ru: "Экскурсии и программы в Мекке" },
	2: { ar: "جولات وتجارب في المدينة المنورة", en: "Tours and experiences in Madinah", fr: "Visites et expériences à Médine", tr: "Medine'de turlar ve deneyimler", ur: "مدینہ منورہ میں دورے اور تجربات", ms: "Lawatan dan pengalaman di Madinah", ru: "Экскурсии и программы в Медине" },
};

export default function HeroSection({ lang, totalResults, cityId = null }) {
	const isAr = lang === "ar";
	const total = Number(totalResults) || 0;

	return (
		<section className="relative min-h-[400px] overflow-hidden" dir={mzDir(lang)}>
			<div className="absolute inset-0">
				<Image
					src="/all-trips/makkah-mountains-view.webp"
					style={{ objectPosition: "50% 32%" }}
					alt={mzPick(lang, { ar: "إطلالة على مكة المكرمة وبرج الساعة من أعالي جبالها", en: "View of Makkah and the Clock Tower from its mountains", fr: "Vue sur La Mecque et la tour de l'Horloge depuis ses montagnes", tr: "Dağlardan Mekke ve Saat Kulesi manzarası", ur: "پہاڑوں سے مکہ مکرمہ اور کلاک ٹاور کا منظر", ms: "Pemandangan Makkah dan Menara Jam dari pergunungannya", ru: "Вид на Мекку и Часовую башню с окрестных гор" })}
					className="object-cover"
					fill
					priority
					sizes="100vw"
				/>
				<div className="absolute inset-0 bg-gradient-to-b from-black/45 to-black/65" />
			</div>

			<div className="relative flex min-h-[400px] max-w-7xl mx-auto flex-col justify-center px-5 py-12 md:px-6">
				<h1 className="mb-4 max-w-[760px] text-[30px] leading-[1.35] text-white md:text-[42px]" style={{ fontWeight: 700 }}>
					{CITY_H1[Number(cityId)] ? mzPick(lang, CITY_H1[Number(cityId)]) : mzPick(lang, { ar: "جولات وتجارب في مكة المكرمة والمدينة المنورة", en: "Tours and experiences in Makkah and Madinah", fr: "Visites et expériences à La Mecque et à Médine", tr: "Mekke ve Medine'de turlar ve deneyimler", ur: "مکہ مکرمہ اور مدینہ منورہ میں دورے اور تجربات", ms: "Lawatan dan pengalaman di Makkah dan Madinah", ru: "Экскурсии и программы в Мекке и Медине" })}
				</h1>

				<p className="mb-6 max-w-[560px] text-[17px] leading-[1.8] text-white/90 md:text-[18px]">
					{mzPick(lang, { ar: "استكشف جميع الجولات والتجارب المتوفّرة في مكة والمدينة من خلال رحلات معتمدة، مرشدين متخصصين، وحجوزات فورية بسهولة تامة.", en: "Explore all available tours and experiences in Makkah and Madinah: licensed trips, specialist guides and instant booking.", fr: "Découvrez toutes les visites et expériences disponibles à La Mecque et à Médine : voyages agréés, guides spécialisés et réservation instantanée.", tr: "Mekke ve Medine'deki tüm turları ve deneyimleri keşfedin: lisanslı geziler, uzman rehberler ve anında rezervasyon.", ur: "مکہ مکرمہ اور مدینہ منورہ میں دستیاب تمام دورے اور تجربات دیکھیں: لائسنس یافتہ سفر، ماہر گائیڈز اور فوری بُکنگ۔", ms: "Terokai semua lawatan dan pengalaman yang tersedia di Makkah dan Madinah: perjalanan berlesen, pemandu pakar dan tempahan segera.", ru: "Все доступные экскурсии и программы в Мекке и Медине: лицензированные поездки, гиды-специалисты и мгновенное бронирование." })}
				</p>

				{total > 0 ? (
					<p className="inline-flex w-fit items-center gap-3 rounded-full bg-white py-2 pe-5 ps-2 text-[15px] text-[#1f4a3a] shadow-[0_4px_14px_rgba(0,0,0,0.12)]">
						<span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2d6952]/10" aria-hidden="true">
							<MapPin className="h-4 w-4 text-[#2d6952]" strokeWidth={2} />
						</span>
						<strong style={{ fontWeight: 700 }}>{countLabel(total, isAr, lang)}</strong>
					</p>
				) : null}
			</div>
		</section>
	);
}
