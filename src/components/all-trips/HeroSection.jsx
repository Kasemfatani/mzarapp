import Image from "next/image";
import { MapPin } from "lucide-react";

// Arabic counted noun: 1 تجربة واحدة, 2 تجربتان, 3–10 تجارب, 11+ تجربة.
function countLabel(n, isAr) {
	if (!isAr) return `${n} ${n === 1 ? "experience" : "experiences"} available`;
	if (n === 1) return "تجربة واحدة متاحة";
	if (n === 2) return "تجربتان متاحتان";
	if (n >= 3 && n <= 10) return `${n} تجارب متاحة`;
	return `${n} تجربة متاحة`;
}

export default function HeroSection({ lang, totalResults }) {
	const isAr = lang === "ar";
	const total = Number(totalResults) || 0;

	return (
		<section className="relative min-h-[400px] overflow-hidden" dir={isAr ? "rtl" : "ltr"}>
			<div className="absolute inset-0">
				<Image
					src="/all-trips/haram-bg.webp"
					alt={isAr ? "المسجد الحرام في مكة المكرمة" : "The Grand Mosque in Makkah"}
					className="object-cover"
					fill
					priority
					sizes="100vw"
				/>
				<div className="absolute inset-0 bg-gradient-to-b from-black/45 to-black/65" />
			</div>

			<div className="relative flex min-h-[400px] max-w-7xl mx-auto flex-col justify-center px-5 py-12 md:px-6">
				<h1 className="mb-4 max-w-[760px] text-[30px] leading-[1.35] text-white md:text-[42px]" style={{ fontWeight: 700 }}>
					{isAr ? "جولات وتجارب في مكة المكرمة والمدينة المنورة" : "Tours and experiences in Makkah and Madinah"}
				</h1>

				<p className="mb-6 max-w-[560px] text-[17px] leading-[1.8] text-white/90 md:text-[18px]">
					{isAr
						? "استكشف جميع الجولات والتجارب المتوفّرة في مكة والمدينة من خلال رحلات معتمدة، مرشدين متخصصين، وحجوزات فورية بسهولة تامة."
						: "Explore all available tours and experiences in Makkah and Madinah: licensed trips, specialist guides and instant booking."}
				</p>

				{total > 0 ? (
					<p className="inline-flex w-fit items-center gap-3 rounded-full bg-white py-2 pe-5 ps-2 text-[15px] text-[#1f4a3a] shadow-[0_4px_14px_rgba(0,0,0,0.12)]">
						<span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2d6952]/10" aria-hidden="true">
							<MapPin className="h-4 w-4 text-[#2d6952]" strokeWidth={2} />
						</span>
						<strong style={{ fontWeight: 700 }}>{countLabel(total, isAr)}</strong>
					</p>
				) : null}
			</div>
		</section>
	);
}
