// Prepares the licensed "thmanyah sans" font for the editorial article template.
//
// The font license forbids redistributing the files or hosting them for download,
// and this repository is public, so the .otf files are NOT committed (see
// .gitignore). At build time this script:
//   1. uses the files if they already exist in src/fonts/thmanyah-sans/, or
//   2. downloads them from a private location when EDITORIAL_FONT_BASE_URL is set
//      (optional EDITORIAL_FONT_TOKEN is sent as a Bearer token), then
//   3. writes src/fonts/editorialFont.generated.js:
//        - with next/font/local when the five files are present (they are bundled
//          into the compiled site, unmodified, as the license allows), or
//        - with a stub when they are not, so the build never fails and the article
//          falls back to Readex Pro.
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { inflateRawSync } from "node:zlib";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "src/fonts/thmanyah-sans");
const out = join(root, "src/fonts/editorialFont.generated.js");
const WEIGHTS = [
	["Light", 300],
	["Regular", 400],
	["Medium", 500],
	["Bold", 700],
	["Black", 900],
];
const file = (name) => `thmanyahsans-${name}.otf`;

async function download() {
	const base = process.env.EDITORIAL_FONT_BASE_URL;
	if (!base) return;
	mkdirSync(dir, { recursive: true });
	const headers = process.env.EDITORIAL_FONT_TOKEN
		? { Authorization: `Bearer ${process.env.EDITORIAL_FONT_TOKEN}` }
		: {};
	for (const [name] of WEIGHTS) {
		const target = join(dir, file(name));
		if (existsSync(target)) continue;
		const res = await fetch(`${base.replace(/\/$/, "")}/${file(name)}`, { headers });
		if (!res.ok) {
			console.warn(`[editorial-font] could not download ${file(name)}: HTTP ${res.status}`);
			return;
		}
		writeFileSync(target, Buffer.from(await res.arrayBuffer()));
	}
}

await download().catch((e) => console.warn(`[editorial-font] download failed: ${e.message}`));

// ---- Quran text: King Fahd Glorious Quran Printing Complex "Hafs" font ----
// Downloaded unmodified from the Complex's official site at build time and
// bundled into the compiled site; not committed. Ornate brackets ﴿﴾ fall back
// to Amiri Quran (OFL, committed) when the Hafs font has no glyph for them.
const quranDir = join(root, "src/fonts/kfgqpc");
const QURAN_URL =
	process.env.QURAN_FONT_URL || "https://qurancomplex.gov.sa/files/fonts/hafs-3.0.zip";

function findQuranFile() {
	if (!existsSync(quranDir)) return "";
	const f = readdirSync(quranDir).find((n) => /\.(ttf|otf)$/i.test(n));
	return f || "";
}

/** Extract the first .ttf/.otf from a zip buffer (stored or deflated entries). */
function fontFromZip(buf) {
	let eocd = buf.length - 22;
	while (eocd >= 0 && buf.readUInt32LE(eocd) !== 0x06054b50) eocd--;
	if (eocd < 0) return null;
	let p = buf.readUInt32LE(eocd + 16);
	const count = buf.readUInt16LE(eocd + 10);
	for (let i = 0; i < count; i++) {
		const method = buf.readUInt16LE(p + 10);
		const size = buf.readUInt32LE(p + 20);
		const nameLen = buf.readUInt16LE(p + 28);
		const extraLen = buf.readUInt16LE(p + 30);
		const commentLen = buf.readUInt16LE(p + 32);
		const local = buf.readUInt32LE(p + 42);
		const name = buf.slice(p + 46, p + 46 + nameLen).toString("utf8");
		p += 46 + nameLen + extraLen + commentLen;
		if (!/\.(ttf|otf)$/i.test(name) || name.includes("__MACOSX")) continue;
		const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
		const data = buf.slice(start, start + size);
		return { name: name.split("/").pop(), data: method === 8 ? inflateRawSync(data) : data };
	}
	return null;
}

async function ensureQuranFont() {
	if (findQuranFile()) return;
	try {
		const res = await fetch(QURAN_URL);
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		const buf = Buffer.from(await res.arrayBuffer());
		const font = /\.zip$/i.test(QURAN_URL) || buf.readUInt32LE(0) === 0x04034b50
			? fontFromZip(buf)
			: { name: "hafs.ttf", data: buf };
		if (!font) throw new Error("no font file in archive");
		mkdirSync(quranDir, { recursive: true });
		writeFileSync(join(quranDir, font.name.replace(/[^\w.-]+/g, "-")), font.data);
	} catch (e) {
		console.warn(`[editorial-font] Quran font not downloaded (${e.message}); Quran blocks use the article font.`);
	}
}

await ensureQuranFont();
const quranFile = findQuranFile();

const quranModule = `
export const quranBracketsFont = localFont({
	src: "./amiri-quran/amiri-quran-arabic-400-normal.woff2",
	variable: "--font-quran-brackets",
	display: "swap",
	preload: false,
	declarations: [{ prop: "unicode-range", value: "U+FD3E-FD3F" }],
});
${
	quranFile
		? `export const quranFont = localFont({
	src: "./kfgqpc/${quranFile}",
	variable: "--font-quran",
	display: "swap",
	preload: false,
	adjustFontFallback: false,
});`
		: `export const quranFont = { variable: "", className: "", style: { fontFamily: "" } };`
}
export const QURAN_FONT_AVAILABLE = ${Boolean(quranFile)};
`;

const present = WEIGHTS.every(([name]) => existsSync(join(dir, file(name))));

const real = `// Generated by scripts/editorial-font.mjs — do not edit or commit.
import localFont from "next/font/local";

export const editorialFont = localFont({
	src: [
${WEIGHTS.map(
	([name, w]) =>
		`		{ path: "./thmanyah-sans/${file(name)}", weight: "${w}", style: "normal" },`
).join("\n")}
	],
	variable: "--font-editorial",
	display: "swap",
	// Only Regular (body) and Bold (headings) matter for first paint; next/font
	// preloads every file of a family, so preloading stays off and the article
	// paints in the metric-matched fallback until the font arrives.
	preload: false,
	fallback: ["Readex Pro", "system-ui", "sans-serif"],
	adjustFontFallback: "Arial",
});
export const EDITORIAL_FONT_AVAILABLE = true;
${quranModule}`;

const stub = `// Generated by scripts/editorial-font.mjs — font files not available at build time.
import localFont from "next/font/local";
export const editorialFont = { variable: "", className: "", style: { fontFamily: "" } };
export const EDITORIAL_FONT_AVAILABLE = false;
${quranModule}`;

writeFileSync(out, present ? real : stub);
console.log(
	present
		? "[editorial-font] thmanyah sans found — editorial template will use it."
		: "[editorial-font] thmanyah sans not found — editorial template falls back to Readex Pro."
);
console.log(`[editorial-font] Quran font: ${quranFile || "not available"}`);
