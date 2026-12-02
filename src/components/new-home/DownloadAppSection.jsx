"use client";
import { pick as mzPick, isRtl as mzIsRtl } from "@/i18n/locales";
import Image from "next/image";
import React, { useState } from "react";
import DownloadButtons from "@/app/saad-new/components/DownloadButtons";

export default function DownloadAppSection({ lang }) {
	const [language] = useState(lang || "ar");
	const isAr = language === "ar";

	return (
		<section className="relative w-full min-h-[420px] flex items-center bg-gradient-to-b from-[#F5F7F5] to-[#F5F4F3]/20 mb-10 border-t border-[#EFE9DC]">
			<div className="relative z-10 container mx-auto flex flex-col md:flex-row items-center justify-around py-10 gap-8">
				{/* Left: Text & Buttons */}
				<div
					className="flex-1 flex flex-col items-center md:items-start gap-6 max-w-2xl"
					
				>
					{/* Availability badge */}
					<div className="inline-flex items-center gap-2 bg-[#EFE9DC] text-[var(--second-bg)] px-4 py-2 rounded-full text-sm">
						<img src="/Home/small-phone.png" alt="phone icon" />
						<span>{mzPick(language, { ar: "متاح الآن", en: "Available now", fr: "Disponible maintenant", tr: "Şimdi mevcut", ur: "ابھی دستیاب", ms: "Tersedia sekarang", ru: "Уже доступно" })}</span>
					</div>

					{/* Heading */}
					<h2 className="text-3xl md:text-4xl font-bold text-black leading-tight">
						{mzPick(language, { ar: "حمّل تطبيق مزار ", en: "Download Mzar App", fr: "Télécharger l'application Mzar", tr: "Mzar uygulamasını indirin", ur: "مزار ایپ ڈاؤن لوڈ کریں", ms: "Muat Turun Aplikasi Mzar", ru: "Скачать приложение Mzar" })}
					</h2>

					{/* Description */}
					<p className="text-gray-700 text-base md:text-lg leading-relaxed">
						{mzPick(language, { ar: "تجربة أسرع وأسهل للحجز — في أي وقت وأي مكان.", en: "A faster and easier way to book ــ anytime, anywhere.", fr: "Une façon plus rapide et plus simple de réserver, à tout moment et partout.", tr: "Her zaman, her yerden daha hızlı ve kolay rezervasyon.", ur: "بُکنگ کا تیز اور آسان طریقہ — کسی بھی وقت، کہیں بھی۔", ms: "Cara lebih pantas dan mudah untuk menempah — bila-bila masa, di mana-mana.", ru: "Бронировать быстрее и проще — в любое время и в любом месте." })}
					</p>

					{/* Feature chips */}
					<div className="flex flex-wrap gap-3">
						{[
							mzPick(language, { ar: "عروض حصرية", en: "Exclusive offers", fr: "Offres exclusives", tr: "Özel teklifler", ur: "خصوصی پیشکشیں", ms: "Tawaran eksklusif", ru: "Эксклюзивные предложения" }),
							mzPick(language, { ar: "احجز في ثوانٍ", en: "Book in seconds", fr: "Réservez en quelques secondes", tr: "Saniyeler içinde rezervasyon", ur: "چند سیکنڈز میں بُکنگ", ms: "Tempah dalam beberapa saat", ru: "Бронирование за секунды" }),
							mzPick(language, { ar: "تتبع حجوزاتك", en: "Track your reservations", fr: "Suivez vos réservations", tr: "Rezervasyonlarınızı takip edin", ur: "اپنی بُکنگز پر نظر رکھیں", ms: "Jejaki tempahan anda", ru: "Следите за бронированиями" }),
						].map((text, i) => (
							<div
								key={i}
								className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F0E9DB] text-[#2C2C2C] text-sm"
							>
								<span className=" w-5 h-5 rounded-full bg-[#3C6652] text-white grid place-items-center">
									✓
								</span>
								<span>{text}</span>
							</div>
						))}
					</div>

					{/* Black download buttons (kept as requested) */}
					<div className="w-full md:w-auto">
						<DownloadButtons language={language} />
					</div>
				</div>

				{/* Right: Phone image */}
				<div>
					<Image
						src={
							mzIsRtl(language) ? "/Home/download-phone-ar.png" : "/Home/download-phone-ar.png"
						}
						alt="App preview"
						width={342}
						height={340}
						priority
					/>
				</div>
			</div>
		</section>
	);
}
