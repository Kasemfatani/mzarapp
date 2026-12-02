"use client";

import { pick as mzPick } from "@/i18n/locales";
import { Search, ChevronDown, Calendar, SlidersHorizontal } from "lucide-react";
import { FeaturedToursCard } from "./FeaturedToursCard";
import { useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import styles from "./QuickCategories.module.css";

export default function FeaturedToursSection({ lang, topData , isSaudi=true }) {
	const [showAll, setShowAll] = useState(false);

	const isAr = lang === "ar";

	if (!topData || topData.length === 0) return null;

	return (
		<section id="featured-tours" className="py-20 bg-gradient-to-b from-white to-[#E7D3AF]/10">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Section Header */}
				<div className="text-center mb-12">
					<h2 className="text-[#3C6652] mb-3 font-bold">
						{mzPick(lang, { ar: "اختر تجربتك  المفضلة", en: "Choose Your Preferred Experience", fr: "Choisissez l'expérience qui vous convient", tr: "Tercih ettiğiniz deneyimi seçin", ur: "اپنا پسندیدہ تجربہ منتخب کریں", ms: "Pilih Pengalaman Pilihan Anda", ru: "Выберите программу" })}
					</h2>
					<p className="text-gray-600 text-xl">
						{mzPick(lang, { ar: "تجارب مصممة بعناية لتثري تجربة زيارتك إلى مكة المكرمة والمدينة المنورة ", en: "Carefully designed experiences that enrich your visit to Makkah Al-Mukarramah and Al-Madinah Al-Munawwarah", fr: "Des expériences soigneusement conçues pour enrichir votre visite à La Mecque et à Médine", tr: "Mekke-i Mükerreme ve Medine-i Münevvere ziyaretinizi zenginleştiren özenle tasarlanmış deneyimler", ur: "مکہ مکرمہ اور مدینہ منورہ کی زیارت کو بھرپور بنانے کے لیے احتیاط سے تیار کردہ تجربات", ms: "Pengalaman yang direka teliti untuk memperkaya lawatan anda ke Makkah Al-Mukarramah dan Al-Madinah Al-Munawwarah", ru: "Тщательно продуманные программы, обогащающие поездку в Мекку и Медину" })}
					</p>
				</div>

				{/* Tours Slider */}
				<Swiper
					modules={[Autoplay]}
					autoplay={{
						delay: 3000,
						disableOnInteraction: false,
						pauseOnMouseEnter: true,
					}}
					loop={true}
					spaceBetween={24}
					slidesPerView={1.1}
					breakpoints={{
						640: { slidesPerView: 1.1 },
						768: { slidesPerView: 2 },
						1024: { slidesPerView: 3 }, // show 3 on larger screens
					}}
					className={styles.quickCategories}
				>
					{topData.map((tour, index) => (
						<SwiperSlide key={tour.id ?? index}>
							<FeaturedToursCard {...tour} isAr={isAr} isSaudi={isSaudi} />
						</SwiperSlide>
					))}
				</Swiper>

				{/* View All Button */}
				{!showAll && (
					<div className="text-center mt-12">
						<Link
							href="/all-trips"
							className="bg-white border-2 border-[#867957] text-[#867957] px-12 py-4 rounded-xl hover:bg-[#867957] hover:text-white transition-all shadow-md hover:shadow-lg inline-block"
						>
							{mzPick(lang, { ar: "عرض جميع التجارب", en: "View All Experiences", fr: "Voir toutes les expériences", tr: "Tüm deneyimleri görün", ur: "تمام تجربات دیکھیں", ms: "Lihat Semua Pengalaman", ru: "Все программы" })}
						</Link>
					</div>
				)}
			</div>
		</section>
	);
}
