import s from "./site.module.css";

// Government bodies Mzar works with (written approval to display their logos is on file).
export const AUTHORITIES = [
	{ src: "/partners/ministry-tourism.svg", ar: "وزارة السياحة", en: "Ministry of Tourism" },
	{ src: "/partners/royal-commission-makkah.svg", ar: "الهيئة الملكية لمدينة مكة المكرمة والمشاعر المقدسة", en: "Royal Commission for Makkah City and Holy Sites" },
	{ src: "/partners/al-haramain.svg", ar: "الهيئة العامة للعناية بشؤون المسجد الحرام والمسجد النبوي", en: "General Authority for the Care of the Two Holy Mosques" },
];

export default function Authorities({ lang = "ar" }) {
	const isAr = lang === "ar";
	return (
		<ul className={s.authorities} aria-label={isAr ? "الجهات الداعمة" : "Supporting authorities"} style={{ listStyle: "none", margin: 0, padding: 0 }}>
			{AUTHORITIES.map((a) => (
				<li key={a.src} className={s.authority}>
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img src={a.src} alt={isAr ? a.ar : a.en} width={190} height={84} loading="lazy" decoding="async" />
				</li>
			))}
		</ul>
	);
}
