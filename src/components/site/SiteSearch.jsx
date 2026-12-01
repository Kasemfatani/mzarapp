// Site search: a plain GET form to the experiences listing (/{lang}/all-trips?search_text=...),
// so it works without JavaScript and the results page is the existing, filterable listing.
// Used inline in the homepage hero and in the header search panel.
import { Search } from "lucide-react";
import s from "./site.module.css";

const POPULAR = {
	ar: ["غار حراء", "المسجد الحرام", "معالم مكة", "المشاعر المقدسة", "المسجد النبوي", "جبل أحد"],
	en: ["Cave of Hira", "Grand Mosque", "Bus tour", "Mashair", "Prophet's Mosque", "Uhud"],
};

export default function SiteSearch({ lang = "ar", variant = "hero", autoFocus = false }) {
	const isAr = lang === "ar";
	const action = `/${lang}/all-trips`;
	const label = isAr ? "ابحث عن تجربة أو مكان" : "Search experiences or places";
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
					placeholder={isAr ? "ابحث: غار حراء، معالم مكة، المسجد النبوي…" : "Search: Cave of Hira, Bus tour, Prophet's Mosque…"}
					autoComplete="off"
					enterKeyHint="search"
					// eslint-disable-next-line jsx-a11y/no-autofocus
					autoFocus={autoFocus}
				/>
				<button type="submit" className={s.searchButton}>
					{isAr ? "ابحث" : "Search"}
				</button>
			</form>
			{variant === "hero" ? null : (
			<ul className={s.popular} aria-label={isAr ? "عمليات بحث شائعة" : "Popular searches"}>
				{POPULAR[isAr ? "ar" : "en"].map((q) => (
					<li key={q}>
						<a href={`${action}?search_text=${encodeURIComponent(q)}`}>{q}</a>
					</li>
				))}
			</ul>
			)}
		</div>
	);
}
