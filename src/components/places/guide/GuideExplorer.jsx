"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import LandmarkCard from "./LandmarkCard";
import CategoryIcon from "./CategoryIcon";
import { categoryLabel, cityName, g } from "@/lib/placesGuideI18n";
import { pushDataLayer } from "@/lib/analytics";
import s from "./guide.module.css";

const PAGE = 16;

/** Arabic-aware matching: no diacritics or tatweel, unified alef/ya/ta marbuta/hamza seats, lower case. */
export function normalize(text) {
	return String(text || "")
		.normalize("NFKD")
		.replace(/[ً-ٰٟۖ-ۭـ]/g, "")
		.replace(/[̀-ͯ]/g, "")
		.replace(/[أإآٱ]/g, "ا")
		.replace(/ى/g, "ي")
		.replace(/ة/g, "ه")
		.replace(/ؤ/g, "و")
		.replace(/ئ/g, "ي")
		.replace(/[’‘'`ʿʾ]/g, "")
		.replace(/\s+/g, " ")
		.trim()
		.toLowerCase();
}

function readParams() {
	const p = new URLSearchParams(window.location.search);
	return {
		q: p.get("q") || "",
		city: p.get("city") || "",
		cat: p.get("cat") || "",
		exp: p.get("exp") === "1",
		audio: p.get("audio") === "1",
		sort: p.get("sort") === "az" ? "az" : "route",
	};
}

/**
 * The guide's explorer: search, city and category filters, "on Mzar experiences", audio,
 * sorting, results count, shareable URL (no page reload), Back/Forward support and "load more".
 * Every landmark link is in the server HTML (cards beyond the visible count are only hidden).
 */
export default function GuideExplorer({ places, lang, initial }) {
	const [state, setState] = useState(initial);
	const [visible, setVisible] = useState(PAGE);
	const searchTimer = useRef(null);
	const first = useRef(true);

	const index = useMemo(
		() =>
			places.map((p) => ({
				p,
				text: normalize(
					[p.name, p.short_description, cityName(p.city_id, lang), cityName(p.city_id, "en"), ...(p.categories || []).map((c) => categoryLabel(c, lang))].join(" "),
				),
			})),
		[places, lang],
	);

	const filtered = useMemo(() => {
		const words = normalize(state.q).split(" ").filter(Boolean);
		let list = index
			.filter(({ p, text }) => {
				if (state.city && String(p.city_id) !== state.city) return false;
				if (state.cat && !(p.categories || []).includes(state.cat)) return false;
				if (state.exp && !p.experience_ids?.length) return false;
				if (state.audio && !p.has_audio) return false;
				return words.every((w) => text.includes(w));
			})
			.map(({ p }) => p);
		if (state.sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name, lang));
		return list;
	}, [index, state, lang]);

	// Counts for the chips (for the current city, so category counts stay meaningful).
	const cityCounts = useMemo(() => {
		const m = new Map();
		places.forEach((p) => m.set(p.city_id, (m.get(p.city_id) || 0) + 1));
		return [...m.entries()].sort((a, b) => a[0] - b[0]);
	}, [places]);
	const catCounts = useMemo(() => {
		const m = new Map();
		places.filter((p) => !state.city || String(p.city_id) === state.city).forEach((p) => (p.categories || []).forEach((c) => m.set(c, (m.get(c) || 0) + 1)));
		return [...m.entries()].sort((a, b) => b[1] - a[1]);
	}, [places, state.city]);

	// URL <-> state (shareable link, Back/Forward), without reloading the page.
	useEffect(() => {
		const onPop = () => setState(readParams());
		window.addEventListener("popstate", onPop);
		try {
			const saved = Number(sessionStorage.getItem(`mz-guide-visible:${location.search}`));
			if (saved > PAGE) setVisible(saved);
		} catch {}
		return () => window.removeEventListener("popstate", onPop);
	}, []);

	useEffect(() => {
		if (first.current) {
			first.current = false;
			return;
		}
		const p = new URLSearchParams();
		if (state.q) p.set("q", state.q);
		if (state.city) p.set("city", state.city);
		if (state.cat) p.set("cat", state.cat);
		if (state.exp) p.set("exp", "1");
		if (state.audio) p.set("audio", "1");
		if (state.sort === "az") p.set("sort", "az");
		const qs = p.toString();
		const url = `${location.pathname}${qs ? `?${qs}` : ""}${location.hash || ""}`;
		if (url !== `${location.pathname}${location.search}${location.hash}`) window.history.pushState(null, "", url);
		setVisible(PAGE);
	}, [state]);

	useEffect(() => {
		try {
			sessionStorage.setItem(`mz-guide-visible:${location.search}`, String(visible));
		} catch {}
	}, [visible]);

	const update = useCallback((patch, event) => {
		setState((prev) => {
			const next = { ...prev, ...patch };
			if (event) pushDataLayer({ event, ...event === "landmark_filter" ? { filter_type: Object.keys(patch)[0], filter_value: String(Object.values(patch)[0]) } : {}, page_language: lang });
			return next;
		});
	}, [lang]);

	const onSearch = (value) => {
		setState((prev) => ({ ...prev, q: value }));
		clearTimeout(searchTimer.current);
		searchTimer.current = setTimeout(() => {
			if (value.trim().length >= 2) pushDataLayer({ event: "landmark_search", search_term: value.trim().slice(0, 60), page_language: lang });
		}, 900);
	};

	// Report searches with no results (after typing settles).
	useEffect(() => {
		if (!state.q || filtered.length) return;
		const t = setTimeout(() => pushDataLayer({ event: "landmark_search_no_results", search_term: state.q.trim().slice(0, 60), page_language: lang }), 1200);
		return () => clearTimeout(t);
	}, [state.q, filtered.length, lang]);

	const active = state.q || state.city || state.cat || state.exp || state.audio || state.sort !== "route";
	const clear = () => setState({ q: "", city: "", cat: "", exp: false, audio: false, sort: "route" });

	return (
		<div className={s.explorer}>
			<div className={s.toolbar} role="search">
				<label className={s.searchBox}>
					<Search aria-hidden="true" />
					<span className="sr-only">{g("search", lang)}</span>
					<input type="search" value={state.q} onChange={(e) => onSearch(e.target.value)} placeholder={g("searchPh", lang)} enterKeyHint="search" autoComplete="off" />
					{state.q ? (
						<button type="button" className={s.clearInput} onClick={() => onSearch("")} aria-label={g("clear", lang)}>
							<X aria-hidden="true" />
						</button>
					) : null}
				</label>
				<label className={s.sortBox}>
					<span>{g("sort", lang)}</span>
					<select value={state.sort} onChange={(e) => update({ sort: e.target.value }, "landmark_filter")}>
						<option value="route">{g("sortRoute", lang)}</option>
						<option value="az">{g("sortAlpha", lang)}</option>
					</select>
				</label>
			</div>

			<div className={s.chipRow} role="group" aria-label={g("city", lang)}>
				<button type="button" className={s.chip} aria-pressed={!state.city} onClick={() => update({ city: "", cat: "" }, "landmark_filter")}>
					{g("allCities", lang)}
				</button>
				{cityCounts.map(([id, n]) => (
					<button key={id} type="button" className={s.chip} aria-pressed={state.city === String(id)} onClick={() => update({ city: String(id), cat: "" }, "landmark_filter")}>
						{cityName(id, lang)} <span className={s.chipCount}>{n}</span>
					</button>
				))}
			</div>

			<div className={s.chipRow} role="group" aria-label={g("category", lang)}>
				<button type="button" className={s.chip} aria-pressed={!state.cat} onClick={() => update({ cat: "" }, "landmark_filter")}>
					{g("allCats", lang)}
				</button>
				{catCounts.map(([key, n]) => (
					<button key={key} type="button" className={s.chip} aria-pressed={state.cat === key} onClick={() => update({ cat: key }, "landmark_filter")}>
						<CategoryIcon category={key} size={16} /> {categoryLabel(key, lang)} <span className={s.chipCount}>{n}</span>
					</button>
				))}
			</div>

			<div className={s.chipRow}>
				<button type="button" className={`${s.chip} ${s.toggle}`} aria-pressed={state.exp} onClick={() => update({ exp: !state.exp }, "landmark_filter")}>
					{g("inExp", lang)}
				</button>
				<button type="button" className={`${s.chip} ${s.toggle}`} aria-pressed={state.audio} onClick={() => update({ audio: !state.audio }, "landmark_filter")}>
					{g("withAudio", lang)}
				</button>
			</div>

			<div className={s.resultsBar}>
				<p aria-live="polite">{g("results", lang, { n: filtered.length })}</p>
				{active ? (
					<button type="button" className={s.clearBtn} onClick={clear}>
						<X aria-hidden="true" /> {g("clear", lang)}
					</button>
				) : null}
			</div>

			{filtered.length ? (
				<ul className={s.grid}>
					{filtered.map((p, i) => (
						<LandmarkCard key={p.id} place={p} lang={lang} hidden={i >= visible} position={i < visible ? "grid" : "grid-more"} />
					))}
				</ul>
			) : (
				<div className={s.empty}>
					<p className={s.emptyTitle}>{g("noResults", lang)}</p>
					<p>{g("noResultsHint", lang)}</p>
					<button type="button" className={s.clearBtn} onClick={clear}>
						{g("clear", lang)}
					</button>
				</div>
			)}

			{filtered.length > visible ? (
				<div className={s.more}>
					<button
						type="button"
						className={s.moreBtn}
						onClick={() => {
							setVisible((v) => v + PAGE);
							pushDataLayer({ event: "landmark_load_more", page_language: lang });
						}}
					>
						{g("loadMore", lang)}
					</button>
				</div>
			) : null}
		</div>
	);
}
