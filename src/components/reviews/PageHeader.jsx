import { pick as mzPick } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";
import Image from "next/image";

export function PageHeader({ isAr }) {
	const __loc = useMzLocale();
	return (
		<section className="relative bg-gradient-to-b from-[#f5f2ed] to-white py-16 md:py-20">
			<div className="absolute inset-0 z-0 ">
				<Image
					src="/reviews/hero.png"
					alt="Reviews Background"
					className="w-full h-full object-cover"
					fill
					priority
				/>
			</div>
			<div className="relative container mx-auto max-w-7xl px-6 lg:px-8 z-10">
				<div className="text-center">
					<h1 className="mb-6 text-4xl text-white md:text-5xl lg:text-6xl">
						{mzPick(__loc, { ar: "استعرض جميع التقييمات", en: "View All Reviews", fr: "Voir tous les avis", tr: "Tüm değerlendirmeleri görün", ur: "تمام جائزے دیکھیں", ms: "Lihat Semua Ulasan", ru: "Все отзывы" })}
					</h1>
					<p className="mx-auto max-w-3xl text-xl leading-relaxed text-white/90 md:text-2xl">
						{mzPick(__loc, { ar: "اطّلع على آراء وتجارب زوّار مزار بعد خوض الجولات والخدمات السياحية المعتمدة.", en: "Check out the opinions and experiences of Mazah visitors after taking the approved tours and tourist services.", fr: "Découvrez les avis et expériences des visiteurs de Mzar après leurs visites et services touristiques agréés.", tr: "Mzar ziyaretçilerinin lisanslı turlar ve turizm hizmetlerinden sonraki görüş ve deneyimlerine göz atın.", ur: "منظور شدہ دوروں اور سیاحتی خدمات کے بعد مزار کے زائرین کی آراء اور تجربات دیکھیں۔", ms: "Lihat pendapat dan pengalaman pengunjung Mzar selepas menyertai lawatan dan perkhidmatan pelancongan yang diluluskan.", ru: "Мнения и впечатления гостей Mzar после лицензированных экскурсий и туристических услуг." })}
					</p>
					{/* <div className="mx-auto mt-8 h-px w-32 bg-gradient-to-l from-transparent via-[#867957] to-transparent" /> */}
				</div>
			</div>
		</section>
	);
}
