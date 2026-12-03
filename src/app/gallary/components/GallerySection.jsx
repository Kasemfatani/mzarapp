"use client";
import { pick as mzPick, dirOf as mzDir } from "@/i18n/locales";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import BlurFade from "@/components/ui/blur-fade";
import img1 from "/public/gallery/1.webp";
import img2 from "/public/gallery/2.webp";
import img4 from "/public/gallery/4.webp";
import img5 from "/public/gallery/5.webp";
import img6 from "/public/gallery/6.webp";
import img7 from "/public/gallery/7.webp";
import img8 from "/public/gallery/8.webp";
import img9 from "/public/gallery/9.webp";
import img10 from "/public/gallery/10.webp";
// import img12 from '/public/gallery/bg.webp';
import img11 from "/public/gallery/11.webp";
import img12 from "/public/gallery/12.webp";
import img13 from "/public/gallery/13.webp";
import img14 from "/public/gallery/14.webp";
import img15 from "/public/gallery/15.webp";
import img16 from "/public/gallery/16.webp";
import img17 from "/public/gallery/17.webp";
import img18 from "/public/gallery/18.webp";
import img19 from "/public/gallery/19.webp";
import img20 from "/public/gallery/20.webp";
import img21 from "/public/gallery/21.webp";
import img22 from "/public/gallery/22.webp";
import img23 from "/public/gallery/23.webp";
import img24 from "/public/gallery/24.webp";
import img25 from "/public/gallery/25.webp";
import img26 from "/public/gallery/26.webp";
import img27 from "/public/gallery/27.webp";
import mzar_vid from "/public/gallery/mzar_vid.jpg";
import Nigerian_vid from "/public/gallery/Nigerian_vid.jpg";
import french from "/public/gallery/french.jpg";
import algerian from "/public/gallery/algerian.jpg";

import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";

const images = Array.from({ length: 9 }, (_, i) => {
	const isLandscape = i % 2 === 0;
	const width = isLandscape ? 800 : 600;
	const height = isLandscape ? 600 : 800;
	return `https://picsum.photos/seed/${i + 1}/${width}/${height}`;
});

export default function GallerySection() {
	const [language, setLanguage] = useState("en"); // Default language is 'en'
	useEffect(() => {
		if (typeof window !== "undefined") {
			// Define the headers with the selected language
			setLanguage(localStorage.getItem("lang"));
		}
	}, []); // Run this effect whenever the `language` changes
	Fancybox.bind("[data-fancybox]", {
		// Your custom options
	});
	let imgs = [
		{ url: img1, category: "photos" },
		{ url: img10, category: "photos" },
		{ url: img4, category: "photos" },
		{ url: img2, category: "photos" },
		{
			url: mzar_vid,
			category: "videos",
			video: "https://youtu.be/frw4Z53HxGc?list=PLoPKxH4hhiFrKx9huiJeYr9Z7gjDKivEZ",
		}, // example video
		{ url: img8, category: "photos" },
		{
			url: Nigerian_vid,
			category: "videos",
			video: "https://youtu.be/k-aQ_gDa-vA?list=PLoPKxH4hhiFpEjdVj_Hir58jNz8lzr3w2",
		}, // example video
		{
			url: french,
			category: "videos",
			video: "https://youtu.be/ZsRMu_2a-GE?list=PLoPKxH4hhiFpEjdVj_Hir58jNz8lzr3w2",
		}, // example video
		{
			url: algerian,
			category: "videos",
			video: "https://youtu.be/WqdzzShydag?list=PLoPKxH4hhiFpEjdVj_Hir58jNz8lzr3w2",
		}, // example video
		// { url: img12, category: 'photos' },
		// Add the rest as photos
		{ url: img11, category: "photos" },
		{ url: img12, category: "photos" },
		{ url: img13, category: "photos" },
		{ url: img14, category: "photos" },
		{ url: img15, category: "photos" },
		{ url: img16, category: "photos" },
		{ url: img17, category: "photos" },
		{ url: img18, category: "photos" },
		{ url: img19, category: "photos" },
		{ url: img20, category: "photos" },
		{ url: img21, category: "photos" },
		{ url: img22, category: "photos" },
		{ url: img23, category: "photos" },
		{ url: img24, category: "photos" },
		{ url: img25, category: "photos" },
		{ url: img26, category: "photos" },
		{ url: img27, category: "photos" },
		{ url: img7, category: "photos" },
		{ url: img5, category: "photos" },
		{ url: img6, category: "photos" },
		{ url: img9, category: "photos" },
	];
	let [activeTab, setActiveTab] = useState("all");

	return (
		<div
			className="gallery"
			id="gallery"
			style={{ direction: mzDir(language) }}
		>
			<div className="container mx-auto">
				{/* <h2>{language === 'en' ? 'Gallery' : 'المعرض' }</h2>
                <p>{language === 'en' ? 'Experience Mzar through the eyes of our visitors from around the world.' : 'استمتع بتجربة مزار كما رآها زوارنا من حول العالم.'} </p> */}
				<div className="tabs">
					<button
						className={`px-8 py-2 rounded-lg border transition font-medium
      ${
				activeTab === "all"
					? "border-blue-400 text-blue-600 bg-white shadow"
					: "border-gray-300 text-gray-500 bg-white hover:border-blue-300"
			}
    `}
						onClick={() => setActiveTab("all")}
					>
						{mzPick(language, { ar: "الكل", en: "All", fr: "Tout", tr: "Tümü", ur: "سب", ms: "Semua", ru: "Все" })}
					</button>
					<button
						className={`px-8 py-2 rounded-lg border transition font-medium
      ${
				activeTab === "photos"
					? "border-blue-400 text-blue-600 bg-white shadow"
					: "border-gray-300 text-gray-500 bg-white hover:border-blue-300"
			}
    `}
						onClick={() => setActiveTab("photos")}
					>
						{mzPick(language, { ar: "الصور", en: "Photos", fr: "Photos", tr: "Fotoğraflar", ur: "تصاویر", ms: "Foto", ru: "Фото" })}
					</button>
					<button
						className={`px-8 py-2 rounded-lg border transition font-medium
      ${
				activeTab === "videos"
					? "border-blue-400 text-blue-600 bg-white shadow"
					: "border-gray-300 text-gray-500 bg-white hover:border-blue-300"
			}
    `}
						onClick={() => setActiveTab("videos")}
					>
						{mzPick(language, { ar: "الفيديوهات", en: "Videos", fr: "Vidéos", tr: "Videolar", ur: "ویڈیوز", ms: "Video", ru: "Видео" })}
					</button>
				</div>
				<section id="photos">
					<div className="columns-2 gap-4 sm:columns-3">
						{imgs.map((img, idx) =>
							img.category === activeTab || activeTab === "all" ? (
								<BlurFade key={idx} delay={0.25 + idx * 0.05} inView>
									{img.category === "videos" ? (
										<a
											href={img.video}
											data-fancybox="gallery"
											data-type="iframe"
											className="relative block group"
										>
											<figure>
												<Image
													src={img.url}
													alt="Mazar"
													width={200}
													height={200}
													className="mb-4 size-full rounded-lg object-contain"
												/>
												{/* Video play icon overlay */}
												<span className="absolute inset-0 flex items-center justify-center pointer-events-none">
													<svg
														className="w-12 h-12 text-white opacity-80 group-hover:scale-110 transition-transform"
														fill="currentColor"
														viewBox="0 0 48 48"
													>
														<circle
															cx="24"
															cy="24"
															r="24"
															fill="black"
															opacity="0.5"
														/>
														<polygon points="20,16 34,24 20,32" fill="white" />
													</svg>
												</span>
											</figure>
										</a>
									) : (
										<a href={img.url.src} data-fancybox="gallery">
											<figure>
												<Image
													src={img.url}
													alt="Mazar"
													width={200}
													height={200}
													className="mb-4 size-full rounded-lg object-contain"
												/>
											</figure>
										</a>
									)}
								</BlurFade>
							) : null
						)}
					</div>
				</section>
			</div>
		</div>
	);
}
