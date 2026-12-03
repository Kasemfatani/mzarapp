"use client";

import { pick as mzPick } from "@/i18n/locales";
export const DownloadButtons = ({ language }) => {
	return (
		<div
			className="flex flex-col justify-center items-center sm:flex-row gap-3 overflow-hidden mt-8"
			role="group"
			aria-label={mzPick(language, { ar: 'تنزيل التطبيق', en: 'Download app', fr: "Télécharger l'application", tr: "Uygulamayı indir", ur: "ایپ ڈاؤن لوڈ کریں", ms: "Muat turun aplikasi", ru: "Скачать приложение" })}>
			<a
				href="https://onelink.to/yb2xky"
				className="flex w-[174px] shrink-0 h-[52px] bg-black rounded-lg items-center justify-center hover:bg-gray-800 transition-colors gap-4"
				aria-label="Get it on Google Play">
				<img src="/Google_Play_logo.png" alt="Google Play logo" />
				<div className="flex flex-col">
					<span className="text-white text-xs font-medium">{mzPick(language, { ar: 'احصل عليه من', en: 'GET IT ON', fr: "DISPONIBLE SUR", tr: "ŞURADAN ALIN", ur: "حاصل کریں", ms: "DAPATKAN DI", ru: "ДОСТУПНО В" })}</span>
					<span className="text-white text-lg font-medium">Google Play</span>
				</div>
			</a>
			<a
				href="https://onelink.to/yb2xky"
				className="flex w-[174px] shrink-0 h-[52px] bg-black rounded-lg items-center justify-center hover:bg-gray-800 transition-colors gap-4"
				aria-label="Download on the App Store">
				<img src="/apple_logo.png" alt="Apple logo" />
				<div className="flex flex-col">
					<span className="text-white text-xs font-medium">{mzPick(language, { ar: 'حمله من', en: 'Download on the', fr: "Télécharger dans l'", tr: "Şuradan indirin:", ur: "ڈاؤن لوڈ کریں", ms: "Muat turun di", ru: "Загрузите в" })}</span>
					<span className="text-white text-lg font-medium">App Store</span>
				</div>
			</a>
		</div>
	);
};

export default DownloadButtons;
