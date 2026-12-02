"use client";

import { pick as mzPick } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";
import { useRef, useState } from "react";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";

export default function VisualProof({ isAr }) {
	const __loc = useMzLocale();
	const customerPhotos = [
		{
			id: "1",
			url: "/gallery/1.webp",
			// caption:  isAr ? "جولة المعالم التاريخية - مكة المكرمة" : "Historical Landmarks Tour - Makkah",
		},
		{
			id: "2",
			url: "/gallery/2.webp",
			caption: mzPick(__loc, { ar: "تجربة روحانية في المسجد الحرام", en: "Spiritual Experience at Al-Masjid Al-Haram", fr: "Expérience spirituelle à la Grande Mosquée", tr: "Mescid-i Haram'da manevi deneyim", ur: "مسجد الحرام میں روحانی تجربہ", ms: "Pengalaman Rohani di Masjidil Haram", ru: "Духовный опыт в Заповедной мечети" }),
		},
		{
			id: "3",
			url: "/gallery/3.webp",
			// caption: isAr ? "جولة التراث الإسلامي" : "Islamic Heritage Tour",
		},
		{
			id: "4",
			url: "/gallery/4.webp",
			// caption: isAr ? "المسجد الحرام من الأعلى" : "Al-Masjid Al-Haram from Above",
		},
		{
			id: "5",
			url: "/gallery/5.webp",
			// caption: isAr ? "غار حراء وجبل النور" : "Hira Cave and Mount Noor",
		},
		{
			id: "6",
			url: "/gallery/6.webp",
			// caption: isAr ? "جبل عرفة - رحلة روحانية" : "Mount Arafat - Spiritual Journey",
		},
		{
			id: "7",
			url: "/gallery/7.webp",
		},
		{
			id: "8",
			url: "/gallery/8.webp",
		},
		{
			id: "9",
			url: "/gallery/9.webp",
		},
		{
			id: "10",
			url: "/gallery/10.webp",
		},
		{
			id: "11",
			url: "/gallery/11.webp",
		},
		{
			id: "12",
			url: "/gallery/12.webp",
		},
		{
			id: "13",
			url: "/gallery/13.webp",
		},
		{
			id: "14",
			url: "/gallery/14.webp",
		},
		{
			id: "15",
			url: "/gallery/15.webp",
		},
		{
			id: "16",
			url: "/gallery/16.webp",
		},
		{
			id: "17",
			url: "/gallery/17.webp",
		},
		{
			id: "18",
			url: "/gallery/18.webp",
		},
		{
			id: "19",
			url: "/gallery/19.webp",
		},
		// {
		// 	id: "20",
		// 	url: "/gallery/20.webp",
		// },
		// {
		// 	id: "21",
		// 	url: "/gallery/21.webp",
		// },
		// {
		// 	id: "22",
		// 	url: "/gallery/22.webp",
		// },
		// {
		// 	id: "23",
		// 	url: "/gallery/23.webp",
		// },
		// {
		// 	id: "24",
		// 	url: "/gallery/24.webp",
		// },
		// {
		// 	id: "25",
		// 	url: "/gallery/25.webp",
		// },
		// {
		// 	id: "26",
		// 	url: "/gallery/26.webp",
		// },
		// {
		// 	id: "27",
		// 	url: "/gallery/27.webp",
		// },

	];

	const swiperRef = useRef(null);
	const [activeIndex, setActiveIndex] = useState(0);

	return (
		<section className="bg-[#f5f2ed] py-16 md:py-24">
			<div className="container mx-auto max-w-7xl px-6 lg:px-8">
				<div className="mb-12 text-center">
					<h2 className="mb-3 text-3xl text-[#3C6652] md:text-4xl">
					  {mzPick(__loc, { ar: "صور من تجارب العملاء", en: "Customer Experience Photos", fr: "Photos de nos clients", tr: "Müşteri deneyimi fotoğrafları", ur: "صارفین کے تجربات کی تصاویر", ms: "Foto Pengalaman Pelanggan", ru: "Фото гостей" })}
					</h2>
					<p className="text-xl text-[#718096]">
						{mzPick(__loc, { ar: "تجارب حقيقية مشاركة من زوّار مزار", en: "Real experiences shared by Mzar visitors", fr: "De vraies expériences partagées par les visiteurs de Mzar", tr: "Mzar ziyaretçilerinin paylaştığı gerçek deneyimler", ur: "مزار کے زائرین کے شیئر کردہ حقیقی تجربات", ms: "Pengalaman sebenar yang dikongsi pengunjung Mzar", ru: "Реальные впечатления гостей Mzar" })}
					</p>
				</div>

				<div className="relative">
					<Swiper
						ref={swiperRef}
						modules={[Navigation, Pagination]}
						spaceBetween={24}
						slidesPerView={1}
						breakpoints={{
							768: {
								slidesPerView: 3,
							},
						}}
						loop={true}
						onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
						className="!pb-0"
					>
						{customerPhotos.map((photo) => (
							<SwiperSlide key={photo.id}>
								<div className="relative">
									<div className="group overflow-hidden rounded-2xl shadow-lg">
										<img
											src={photo.url}
											alt={photo.caption}
											className="h-80 w-full object-cover transition-transform duration-500 group-hover:scale-110"
										/>
										<div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
										{/* <div className="absolute bottom-0 right-0 w-full p-6">
											<p className="text-lg text-white">{photo.caption}</p>
										</div> */}
									</div>
								</div>
							</SwiperSlide>
						))}
					</Swiper>

					{/* Custom Navigation Buttons */}
					<button
						onClick={() => swiperRef.current?.swiper.slidePrev()}
						className="absolute right-0 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-xl transition-all hover:bg-[#3C6652] hover:text-white"
						aria-label="Previous"
					>
						<ChevronRight className="h-6 w-6" />
					</button>
					<button
						onClick={() => swiperRef.current?.swiper.slideNext()}
						className="absolute left-0 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-xl transition-all hover:bg-[#3C6652] hover:text-white"
						aria-label="Next"
					>
						<ChevronLeft className="h-6 w-6" />
					</button>
				</div>

				{/* Custom Dots Indicator */}
				<div className="mt-8 flex justify-center gap-2">
					{customerPhotos.map((_, i) => (
						<button
							key={i}
							onClick={() => swiperRef.current?.swiper.slideToLoop(i)}
							className={`h-3 w-3 rounded-full transition-all ${
								activeIndex === i
									? "w-8 bg-[#3C6652]"
									: "bg-[#e2e8f0] hover:bg-[#867957]"
							}`}
							aria-label={`Go to slide ${i + 1}`}
						/>
					))}
				</div>
			</div>
		</section>
	);
}
