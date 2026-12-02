import { pick as mzPick } from "@/i18n/locales";
import React from "react";
import Image from "next/image";

export default function ExclusiveSlide({ language = "en" }) {
	return (
		<div className="pt-16 ">
			<div className="flex flex-col items-center justify-center  bg-[#F8F6F1] border-2 border-[#EAD7A1] rounded-[20px] shadow-2xl px-6 py-4 text-center">
				<div className="flex justify-center mb-3">
					<Image
						src="/path/exclusive-logo.png"
						alt="Exclusive by MZAR"
						width={60}
						height={60}
						className="mx-auto"
						style={{ objectFit: "contain" }}
					/>
				</div>
				<h3 className="text-xl md:text-2xl font-bold text-[#857856] mb-2">
					{mzPick(language, { ar: "حصري من مزار", en: "Exclusive by MZAR", fr: "Exclusivité MZAR", tr: "MZAR'a özel", ur: "صرف MZAR کے ساتھ", ms: "Eksklusif oleh MZAR", ru: "Эксклюзивно от MZAR" })}
				</h3>
				<p className="text-base  text-[#333] font-semibold mb-2">
					{mzPick(language, { ar: "وصول إلى جبل الرحمة بدخول أولوية، حصريًا لمركبات مزار.", en: "Reach Jabal Al-Rahma with exclusive access available only to Mzar vehicles.", fr: "Accédez au Jabal al-Rahma grâce à un accès exclusif réservé aux véhicules Mzar.", tr: "Yalnızca Mzar araçlarına tanınan özel erişimle Cebel-i Rahme'ye ulaşın.", ur: "جبلِ رحمت تک ایسی خصوصی رسائی کے ساتھ پہنچیں جو صرف مزار کی گاڑیوں کو حاصل ہے۔", ms: "Sampai ke Jabal Rahmah dengan akses eksklusif yang hanya tersedia untuk kenderaan Mzar.", ru: "Подъезд к горе Джабаль ар-Рахма с эксклюзивным доступом только для автомобилей Mzar." })}
				</p>
				
			</div>
		</div>
	);
}
