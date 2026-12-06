"use client";
import { pick as mzPick } from "@/i18n/locales";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import heroBg from "/public/book-tour/hero-bg.webp";

export default function HeroTop({ initialLang }) {
	const [language, setLanguage] = useState(initialLang || "en");

	// useEffect(() => {
	// 	if (typeof window === "undefined") return;
	// 	const stored = localStorage.getItem("lang");
	// 	if (stored === "ar" || stored === "en") setLanguage(stored);
	// 	else if (initialLang) setLanguage(initialLang);
	// }, [initialLang]);

	const isAr = language === "ar";

	return (
		<div className="mb-6">
			<br />
			<img src="/Home/header-logo.png" alt="logo" width={138} height={46} className="mx-auto"/>
			<section
				
				className="relative mt-6 py-10 w-full overflow-hidden flex justify-center items-center"
			>
				{/* background image */}
				<div className="absolute inset-0 -z-10">
					<Image
						src={heroBg}
						alt="hero background"
						fill
						className="object-cover"
						priority
					/>
					<div className="absolute inset-0 bg-black/45 md:bg-black/50" />
				</div>

				<div className="container m-auto px-4 ">
					<div className="w-full text-center text-white py-16 md:py-0">
						{/* Heading */}
						<h1 className="text-3xl md:text-5xl text-center font-bold !leading-tight ">
							{mzPick(language, { ar: "حافلة الجولات الإثرائية", en: "Makkah sightseeing Bus tour – Mzar", fr: "Circuit en bus touristique de La Mecque – Mzar", tr: "Mekke şehir turu otobüsü – Mzar", ur: "مکہ سیاحتی بس ٹور – مزار", ms: "Lawatan bas bersiar-siar Makkah – Mzar", ru: "Обзорный автобусный тур по Мекке — Mzar" })}
						</h1>
						
						
					</div>
				</div>
			</section>
		</div>
	);
}
