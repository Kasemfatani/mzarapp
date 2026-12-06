import { pick as mzPick } from "@/i18n/locales";
// Site search: a plain GET form to the experiences listing (/{lang}/all-trips?search_text=...),
// so it works without JavaScript and the results page is the existing, filterable listing.
// Used inline in the homepage hero and in the header search panel.
import { Search } from "lucide-react";
import s from "./site.module.css";

const POPULAR = {
	ar: ["غار حراء", "المسجد الحرام", "معالم مكة", "المشاعر المقدسة", "المسجد النبوي", "جبل أحد"],
	en: ["Cave of Hira", "Grand Mosque", "Bus tour", "Mashair", "Prophet's Mosque", "Uhud"], fr: ["Grotte de Hira", "Grande Mosquée", "Circuit en bus", "Mashaer", "Mosquée du Prophète", "Uhud"], tr: ["Hira Mağarası", "Mescid-i Haram", "Otobüs turu", "Meşair", "Mescid-i Nebevî", "Uhud"], ur: ["غارِ حرا", "مسجد الحرام", "بس ٹور", "مشاعر", "مسجد نبوی", "اُحد"], ms: ["Gua Hira", "Masjidil Haram", "Lawatan bas", "Mashair", "Masjid Nabawi", "Uhud"], ru: ["Пещера Хира", "Заповедная мечеть", "Автобусный тур", "Машаир", "Мечеть Пророка", "Ухуд"],
};

export default function SiteSearch({ lang = "ar", variant = "hero", autoFocus = false }) {
	const isAr = lang === "ar";
	const action = `/${lang}/all-trips`;
	const label = mzPick(lang, { ar: "ابحث عن تجربة أو مكان", en: "Search experiences or places", fr: "Rechercher des expériences ou des lieux", tr: "Deneyim veya yer arayın", ur: "تجربات یا مقامات تلاش کریں", ms: "Cari pengalaman atau tempat", ru: "Поиск программ и мест" });
	return (
		<div className={variant === "hero" ? s.searchHero : s.searchPanel}>
			<form action={action} method="get" role="search" className={s.searchForm}>
				<label htmlFor={`site-search-${variant}`} className={s.srOnly}>
					{label}
				</label>
				<Search className={s.searchIcon} aria-hidden="true" />
				<input
					id={`site-search-${variant}`}
					name="search_text"
					type="search"
					className={s.searchInput}
					placeholder={mzPick(lang, { ar: "ابحث: غار حراء، معالم مكة، المسجد النبوي…", en: "Search: Cave of Hira, Bus tour, Prophet's Mosque…", fr: "Rechercher : grotte de Hira, circuit en bus, Mosquée du Prophète…", tr: "Ara: Hira Mağarası, otobüs turu, Mescid-i Nebevî…", ur: "تلاش کریں: غارِ حرا، بس ٹور، مسجد نبوی…", ms: "Cari: Gua Hira, lawatan bas, Masjid Nabawi…", ru: "Например: пещера Хира, автобусный тур, Мечеть Пророка…" })}
					autoComplete="off"
					enterKeyHint="search"
					// eslint-disable-next-line jsx-a11y/no-autofocus
					autoFocus={autoFocus}
				/>
				<button type="submit" className={s.searchButton}>
					{mzPick(lang, { ar: "ابحث", en: "Search", fr: "Rechercher", tr: "Ara", ur: "تلاش", ms: "Cari", ru: "Найти" })}
				</button>
			</form>
			{variant === "hero" ? null : (
			<ul className={s.popular} aria-label={mzPick(lang, { ar: "عمليات بحث شائعة", en: "Popular searches", fr: "Recherches populaires", tr: "Popüler aramalar", ur: "مقبول تلاشیں", ms: "Carian popular", ru: "Популярные запросы" })}>
				{POPULAR[(lang)].map((q) => (
					<li key={q}>
						<a href={`${action}?search_text=${encodeURIComponent(q)}`}>{q}</a>
					</li>
				))}
			</ul>
			)}
		</div>
	);
}
