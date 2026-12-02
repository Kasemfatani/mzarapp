import parse, { domToReact, attributesToProps } from "html-react-parser";
import { Lightbulb, Info, AlertTriangle, BookOpen } from "lucide-react";
import s from "./editorial.module.css";
import { mediaUrl } from "./content";

// Server-rendered article body. The HTML was sanitized by the backend on save;
// this pass removes anything executable again and maps editorial markup
// (data-kind / data-layout, set by the editor, never guessed) to components.

const DROP = new Set(["script", "style", "iframe", "object", "embed", "form", "noscript", "link", "meta"]);
const CALLOUT_KINDS = new Set(["did-you-know", "tip", "note", "warning"]);

const LABELS = {
	ar: {
		"did-you-know": "هل تعلم؟",
		tip: "معلومة سريعة",
		note: "ملاحظة",
		warning: "تنبيه",
		"key-facts": "حقائق أساسية",
		quran: "قال الله تعالى",
		hadith: "حديث شريف",
		table: "جدول",
	},
	en: {
		"did-you-know": "Did you know?",
		tip: "Quick tip",
		note: "Note",
		warning: "Important",
		"key-facts": "Key facts",
		quran: "The Holy Quran",
		hadith: "Hadith",
		table: "Table",
	}, fr: {
		"did-you-know": "Le saviez-vous ?",
		tip: "Astuce",
		note: "Remarque",
		warning: "Important",
		"key-facts": "Faits essentiels",
		quran: "Le Saint Coran",
		hadith: "Hadith",
		table: "Tableau",
	}, tr: {
		"did-you-know": "Biliyor muydunuz?",
		tip: "Kısa ipucu",
		note: "Not",
		warning: "Önemli",
		"key-facts": "Temel bilgiler",
		quran: "Kur'an-ı Kerim",
		hadith: "Hadis",
		table: "Tablo",
	}, ur: {
		"did-you-know": "کیا آپ جانتے ہیں؟",
		tip: "مختصر مشورہ",
		note: "نوٹ",
		warning: "اہم",
		"key-facts": "اہم حقائق",
		quran: "قرآنِ کریم",
		hadith: "حدیث",
		table: "جدول",
	}, ms: {
		"did-you-know": "Tahukah anda?",
		tip: "Petua ringkas",
		note: "Nota",
		warning: "Penting",
		"key-facts": "Fakta utama",
		quran: "Al-Quran",
		hadith: "Hadis",
		table: "Jadual",
	}, ru: {
		"did-you-know": "Знаете ли вы?",
		tip: "Совет",
		note: "Примечание",
		warning: "Важно",
		"key-facts": "Ключевые факты",
		quran: "Священный Коран",
		hadith: "Хадис",
		table: "Таблица",
	},
};

const ICONS = { "did-you-know": Lightbulb, tip: Lightbulb, note: Info, warning: AlertTriangle };

function cleanAttribs(node) {
	if (!node.attribs) return;
	for (const k of Object.keys(node.attribs)) {
		const key = k.toLowerCase();
		if (key.startsWith("on") || key === "style" || key === "srcdoc") delete node.attribs[k];
	}
	if (node.name === "a") {
		const href = node.attribs.href || "";
		if (/^\s*(javascript|data|vbscript):/i.test(href)) delete node.attribs.href;
		if (node.attribs.target === "_blank") node.attribs.rel = "noopener noreferrer";
	}
}


function isCite(n) {
	return n && n.type === "tag" && (n.name === "cite" || n.name === "footer");
}

function textNodes(node, out = []) {
	for (const c of node.children || []) {
		if (c.type === "text") out.push(c);
		else if (c.type === "tag" && !isCite(c)) textNodes(c, out);
	}
	return out;
}

// The template draws the ornate brackets itself, so any brackets the editor
// typed at the start/end of the verse (﴿﴾, (), {}, [], «») are removed to avoid
// doubles or wrong-facing ones. Inner text is never touched.
function stripEdgeBrackets(node) {
	const texts = textNodes(node).filter((t) => t.data.trim());
	if (!texts.length) return;
	const OPEN = /^[\s\uFD3E\uFD3F(){}\[\]«»"]+/;
	const CLOSE = /[\s\uFD3E\uFD3F(){}\[\]«»"]+$/;
	texts[0].data = texts[0].data.replace(OPEN, "");
	const last = texts[texts.length - 1];
	last.data = last.data.replace(CLOSE, "");
}

export function ArticleBody({ html, lang, BLOG_URL, ids = [], sources = [], offset = 0 }) {
	if (!html) return null;
	const L = LABELS[lang] || LABELS.en;
	let h2 = offset;
	let tableN = 0;

	const options = {
		replace(node) {
			if (node.type === "script" || node.type === "style") return <></>;
			if (node.type !== "tag") return undefined;
			if (DROP.has(node.name)) return <></>;
			cleanAttribs(node);
			const a = node.attribs || {};
			const kind = (a["data-kind"] || "").toLowerCase();
			const kids = () => domToReact(node.children, options);

			if (node.name === "h2") {
				const i = h2++;
				return (
					<h2 id={ids[i] || a.id} data-sources={sources[i] ? "" : undefined}>
						{kids()}
					</h2>
				);
			}

			if (node.name === "img") {
				const props = attributesToProps(a);
				return (
					// eslint-disable-next-line @next/next/no-img-element
					<img
						{...props}
						src={mediaUrl(a.src, BLOG_URL)}
						alt={a.alt || ""}
						loading="lazy"
						decoding="async"
						data-zoom=""
					/>
				);
			}

			if (node.name === "table") {
				tableN += 1;
				return (
					<div className={s.tableWrap} role="region" tabIndex={0} aria-label={`${L.table} ${tableN}`}>
						<table>{kids()}</table>
					</div>
				);
			}

			if (
				(node.name === "aside" || node.name === "div") &&
				(CALLOUT_KINDS.has(kind) || (node.name === "aside" && !kind))
			) {
				// A plain <aside> gets the callout look but no label: labels only
				// come from an explicit data-kind chosen by the editor.
				const k = CALLOUT_KINDS.has(kind) ? kind : "";
				const Icon = k ? ICONS[k] : null;
				return (
					<aside className={s.callout} data-kind={k || "note"}>
						{k ? (
							<span className={s.calloutLabel}>
								<Icon aria-hidden="true" width={18} height={18} />
								{L[k]}
							</span>
						) : null}
						{kids()}
					</aside>
				);
			}

			if (kind === "key-facts" && (node.name === "div" || node.name === "section" || node.name === "aside")) {
				return (
					<section className={s.keyFacts} aria-label={L["key-facts"]}>
						<span className={s.calloutLabel}>
							<BookOpen aria-hidden="true" width={18} height={18} />
							{L["key-facts"]}
						</span>
						{kids()}
					</section>
				);
			}

			if (node.name === "blockquote" && kind === "quran") {
				stripEdgeBrackets(node);
				return (
					<blockquote data-kind="quran" cite={a.cite || undefined}>
						<span className={s.kindLabel}>{L.quran}</span>
						<div className={s.quranText} lang="ar" dir="rtl" data-font="quran">
							{/* Ornate parentheses in logical order: U+FD3F opens on the right, U+FD3E closes on the left. */}
							<span aria-hidden="true" data-font="quran">{"\uFD3F"}</span>
							{domToReact(node.children.filter((c) => !isCite(c)), options)}
							<span aria-hidden="true" data-font="quran">{"\uFD3E"}</span>
						</div>
						{domToReact(node.children.filter(isCite), options)}
					</blockquote>
				);
			}

			if (node.name === "blockquote" && kind === "hadith") {
				return (
					<blockquote data-kind={kind} cite={a.cite || undefined}>
						<span className={s.kindLabel}>{L[kind]}</span>
						{kids()}
					</blockquote>
				);
			}

			return undefined;
		},
	};

	return parse(html, options);
}
