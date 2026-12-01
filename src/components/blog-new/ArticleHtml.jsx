import parse from "html-react-parser";
import styles from "./ArticleContent.module.css";

// Renders an article stored as HTML (bodyHtml, written through the admin-approved
// Growth API) with the same look as the block renderer. Older articles that only
// have contentFirst/contentSecond blocks keep using ArticleContent.

const BODY_CLASSES = [
	"prose prose-lg max-w-none md:w-[70%]",
	"[&_p]:mb-6 [&_p]:text-xl [&_p]:leading-relaxed [&_p]:text-[#4a5568]",
	"[&_a]:text-blue-600 [&_a]:underline hover:[&_a]:text-blue-800",
	"[&_h2]:mb-6 [&_h2]:mt-12 [&_h2]:text-3xl md:[&_h2]:text-4xl [&_h2]:text-[#3C6652] [&_h2]:scroll-mt-28",
	"[&_h3]:mb-4 [&_h3]:mt-8 [&_h3]:text-2xl md:[&_h3]:text-3xl [&_h3]:text-[#3C6652]",
	"[&_ul]:my-8 [&_ul]:space-y-3 [&_ol]:my-8 [&_ol]:space-y-3 [&_li]:text-xl [&_li]:leading-relaxed [&_li]:text-[#4a5568]",
	"[&_li::marker]:text-[#867957]",
	"[&_blockquote]:my-8 [&_blockquote]:rounded-2xl [&_blockquote]:border-2 [&_blockquote]:border-[#867957]",
	"[&_blockquote]:bg-[#f5f2ed] [&_blockquote]:p-6 [&_blockquote]:not-italic [&_blockquote]:text-xl",
	"[&_figure]:my-10 [&_img]:h-auto [&_img]:w-full [&_img]:rounded-2xl [&_img]:object-cover",
	"[&_figcaption]:mt-3 [&_figcaption]:text-center [&_figcaption]:text-lg [&_figcaption]:text-[#718096]",
	"[&_table]:my-8 [&_table]:w-full [&_td]:border [&_td]:p-3 [&_th]:border [&_th]:p-3 [&_th]:bg-[#f5f2ed]",
].join(" ");

const DROP = new Set(["script", "style", "iframe", "object", "embed", "form"]);

export const SPLIT_RE = /<hr[^>]*data-split[^>]*>/i;

function stripTags(s) {
	return String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function slugify(s) {
	return String(s || "")
		.toLowerCase()
		.replace(/[^\w\s؀-ۿ-]/g, "")
		.trim()
		.replace(/\s+/g, "-");
}

/** Assign ids to every <h2> of the whole article and return them for the TOC. */
export function htmlToc(html) {
	const seen = new Map();
	const items = [];
	const re = /<h2\b[^>]*>([\s\S]*?)<\/h2>/gi;
	let m;
	while ((m = re.exec(html || ""))) {
		const label = stripTags(m[1]);
		const base = slugify(label) || `heading-${items.length + 1}`;
		const n = seen.get(base) || 0;
		seen.set(base, n + 1);
		items.push({ id: n ? `${base}-${n + 1}` : base, label, number: items.length + 1 });
	}
	return items;
}

/** Split at the editor's marker, otherwise before the 2nd <h2> (≈30% of the article). */
export function splitHtml(html) {
	const s = String(html || "");
	if (SPLIT_RE.test(s)) {
		const [a, ...rest] = s.split(SPLIT_RE);
		return [a, rest.join("")];
	}
	const re = /<h2\b/gi;
	re.exec(s);
	const second = re.exec(s);
	return second ? [s.slice(0, second.index), s.slice(second.index)] : [s, ""];
}

export function ArticleHtml({ html, tocIds = [], tocOffset = 0 }) {
	if (!html) return null;
	let h2 = tocOffset;
	const content = parse(html, {
		replace(node) {
			if (node.type === "script" || node.type === "style") return <></>;
			if (node.type !== "tag") return undefined;
			if (DROP.has(node.name)) return <></>;
			if (node.attribs) {
				for (const k of Object.keys(node.attribs)) {
					if (k.toLowerCase().startsWith("on")) delete node.attribs[k];
				}
				if (node.name === "a" && /^\s*javascript:/i.test(node.attribs.href || "")) {
					delete node.attribs.href;
				}
				if (node.name === "h2") {
					node.attribs.id = tocIds[h2] || node.attribs.id;
					h2 += 1;
				}
			}
			return undefined;
		},
	});
	return (
		<section className="bg-white py-8 md:py-12">
			<div className="container mx-auto max-w-7xl px-6 lg:px-8">
				<div className={`${BODY_CLASSES} ${styles.forceFont}`}>{content}</div>
			</div>
		</section>
	);
}
