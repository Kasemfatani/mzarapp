import { intlFor as mzIntl } from "@/i18n/locales";
// Content helpers for the editorial article template (server-side, no React).

const SOURCES_RE = /^\s*(sources|references|المصادر|المراجع|مصادر|مراجع)\b/i;

export function stripTags(s) {
	return String(s || "")
		.replace(/<[^>]+>/g, " ")
		.replace(/&nbsp;/g, " ")
		.replace(/\s+/g, " ")
		.trim();
}

function esc(s) {
	return String(s ?? "")
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");
}

/** Absolute URL for an image path coming from the CMS (/storage/...). */
export function mediaUrl(src, BLOG_URL) {
	if (!src) return "";
	if (/^(https?:)?\/\//i.test(src) || src.startsWith("data:")) return src;
	return `${String(BLOG_URL || "").replace(/\/$/, "")}${src.startsWith("/") ? "" : "/"}${src}`;
}

/**
 * Older articles are stored as blocks (contentFirst/contentSecond). Convert them
 * to HTML so every article goes through one renderer and looks the same.
 * Paragraph blocks already contain HTML; the other block types are plain text.
 */
export function blocksToHtml(blocks, BLOG_URL) {
	if (!Array.isArray(blocks)) return "";
	return blocks
		.map((b) => {
			if (!b) return "";
			switch (b.type) {
				case "paragraph":
					return /^\s*<(p|ul|ol|table|figure|blockquote|h[2-4])\b/i.test(b.content || "")
						? b.content
						: `<p>${b.content || ""}</p>`;
				case "heading2":
					return `<h2>${esc(b.content)}</h2>`;
				case "heading3":
					return `<h3>${esc(b.content)}</h3>`;
				case "highlight":
					return `<aside data-kind="tip"><p>${esc(b.content)}</p></aside>`;
				case "list":
					return Array.isArray(b.content)
						? `<ul>${b.content.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`
						: "";
				case "image": {
					if (!b.content) return "";
					const cap = b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : "";
					return `<figure><img src="${esc(mediaUrl(b.content, BLOG_URL))}" alt="${esc(
						b.caption || ""
					)}">${cap}</figure>`;
				}
				default:
					return "";
			}
		})
		.join("\n");
}

function slugify(s) {
	return String(s || "")
		.toLowerCase()
		.replace(/[^\w\s؀-ۿ-]/g, "")
		.trim()
		.replace(/\s+/g, "-");
}

/**
 * One id per <h2> in document order (ids for empty headings too, so indexes stay
 * aligned with the renderer). `toc` lists only headings that have text.
 */
export function outline(html) {
	const seen = new Map();
	const ids = [];
	const toc = [];
	const sources = [];
	const re = /<h2\b[^>]*>([\s\S]*?)<\/h2>/gi;
	let m;
	while ((m = re.exec(html || ""))) {
		const label = stripTags(m[1]);
		const base = slugify(label) || `section-${ids.length + 1}`;
		const n = seen.get(base) || 0;
		seen.set(base, n + 1);
		const id = n ? `${base}-${n + 1}` : base;
		ids.push(id);
		sources.push(SOURCES_RE.test(label));
		if (label) toc.push({ id, label });
	}
	return { ids, toc, sources };
}

/** Split for the inline CTA: the editor's <hr data-split> marker, else before the 2nd <h2>. */
export function splitForCta(html) {
	const s = String(html || "");
	const marker = /<hr[^>]*data-split[^>]*>/i;
	if (marker.test(s)) {
		const [a, ...rest] = s.split(marker);
		return [a, rest.join("")];
	}
	const re = /<h2\b/gi;
	re.exec(s);
	const second = re.exec(s);
	return second ? [s.slice(0, second.index), s.slice(second.index)] : [s, ""];
}

export function countH2(html) {
	return (String(html || "").match(/<h2\b/gi) || []).length;
}

/** Article HTML from bodyHtml, or from the legacy blocks. */
export function articleHtml(blog, BLOG_URL) {
	if (typeof blog?.bodyHtml === "string" && blog.bodyHtml.trim()) return blog.bodyHtml;
	return [blocksToHtml(blog?.contentFirst, BLOG_URL), blocksToHtml(blog?.contentSecond, BLOG_URL)]
		.filter(Boolean)
		.join("\n");
}

export function wordCount(html) {
	const t = stripTags(html);
	return t ? t.split(" ").length : 0;
}

/** Format a date as dd MMMM yyyy in the article language, Gregorian, Latin digits. */
export function formatDate(iso, lang) {
	if (!iso) return "";
	const d = new Date(iso);
	if (Number.isNaN(d.getTime())) return "";
	return new Intl.DateTimeFormat(mzIntl(lang, "ar-SA-u-ca-gregory-nu-latn", "en-GB"), {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "Asia/Riyadh",
	}).format(d);
}

export function formatCount(n, lang) {
	const v = Number(n);
	if (!Number.isFinite(v) || v <= 0) return "";
	return new Intl.NumberFormat(mzIntl(lang, "ar-SA-u-nu-latn", "en"), {
		notation: "compact",
		maximumFractionDigits: 1,
	}).format(v);
}
