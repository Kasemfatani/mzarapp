"use client";
import { pick as mzPick, dirOf as mzDir } from "@/i18n/locales";
import React, { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Loading from "@/app/loading";
import { API_BASE_URL } from "@/lib/apiConfig";


export default function HeroSection() {
	const [loading, setLoading] = useState(false); // State for loading indicator

	const [language, setLanguage] = useState("en"); // Default language is 'en'
	useEffect(() => {
		// setLoading(true);

		if (typeof window !== "undefined") {
			// Define the headers with the selected language
			setLanguage(localStorage.getItem("lang"));
		}
	}, []); // Run this effect whenever the `language` changes
	return (
		<div className="">
			{loading ? (
				<Loading />
			) : (
				<div
					className="h-[500px] "
					style={{
						backgroundImage: `url(/gallary-hero-bg.png)`,
						backgroundRepeat: "no-repeat",
						backgroundSize: "cover",
						direction: mzDir(language),
					}}
				>
					<div className="container m-auto flex flex-col  justify-center  h-full text-white">
						<h1 className="text-5xl font-bold mb-5">
							{mzPick(language, { ar: "المعرض", en: "Gallery", fr: "Galerie", tr: "Galeri", ur: "گیلری", ms: "Galeri", ru: "Галерея" })}
						</h1>
						<p className="w-[80%] md:w-[60%]">
							{mzPick(language, { ar: "استكشف أجمل اللحظات والذكريات من رحلاتنا الدينية إلى مكة المكرمة والمدينة المنورة وغيرها من الأماكن المقدسة. يضم هذا المعرض صورًا توثق روحانية الرحلة وتجارب الزوار في أجواء إيمانية فريدة.", en: "Explore the most beautiful moments and memories from our journeys to Makkah, Madinah, and other sacred sites. This gallery features photos capturing the spirituality of the trips and the unique experiences of the visitors.", fr: "Découvrez les plus beaux moments et souvenirs de nos voyages à La Mecque, à Médine et dans d'autres lieux saints. Cette galerie réunit des photos qui saisissent la spiritualité des voyages et les expériences uniques des visiteurs.", tr: "Mekke, Medine ve diğer kutsal mekânlara yaptığımız yolculuklardan en güzel anları ve hatıraları keşfedin. Bu galeri, yolculukların manevi atmosferini ve ziyaretçilerin eşsiz deneyimlerini yansıtan fotoğraflar sunar.", ur: "مکہ مکرمہ، مدینہ منورہ اور دیگر مقدس مقامات کے ہمارے سفروں کے خوبصورت لمحات اور یادیں دیکھیں۔ اس گیلری میں وہ تصاویر ہیں جو سفروں کی روحانیت اور زائرین کے منفرد تجربات کو محفوظ کرتی ہیں۔", ms: "Terokai detik dan kenangan terindah daripada perjalanan kami ke Makkah, Madinah dan tempat suci lain. Galeri ini memaparkan foto yang merakam suasana kerohanian perjalanan dan pengalaman unik para pengunjung.", ru: "Самые красивые моменты и воспоминания из наших поездок в Мекку, Медину и другие священные места. В галерее — фотографии, передающие духовную атмосферу поездок и впечатления гостей." })}
						</p>
					</div>
				</div>
			)}
		</div>
	);
}
