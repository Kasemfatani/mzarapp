import { experiencePath } from "@/lib/experiences";
import { API_BASE_URL_NEW, BLOG_URL } from "@/lib/apiConfig";

// llms.txt: a plain markdown map of the site for AI assistants and crawlers (llmstxt.org format).
// Built from live data (trips + articles), refreshed daily.
export const revalidate = 86400;

const SITE = "https://www.mzarapp.com";

type Pkg = { id?: number; name?: string; is_available?: number };
type Blog = { slug?: string; title?: string; subtitle?: string };

async function getJson(url: string, lang: string) {
	try {
		const res = await fetch(url, { headers: { lang }, next: { revalidate: 86400 } });
		return res.ok ? await res.json() : null;
	} catch {
		return null;
	}
}

export async function GET() {
	const [pkgsEn, blogsAr, blogsEn] = await Promise.all([
		getJson(`${API_BASE_URL_NEW}/landing/packages/list`, "en"),
		getJson(`${BLOG_URL}/api/blogs`, "ar"),
		getJson(`${BLOG_URL}/api/blogs`, "en"),
	]);

	const pkgs: Pkg[] = (Array.isArray(pkgsEn) ? pkgsEn : pkgsEn?.data ?? []).filter(
		(p: Pkg) => Number(p?.is_available) === 1 && p?.id && p?.name
	);
	const list = (j: any): Blog[] => (Array.isArray(j?.data?.blogs) ? j.data.blogs : []);

	const lines: string[] = [
		"# Mzar (مزار)",
		"",
		"> Mzar (مزار) is a Saudi tourism platform for sightseeing, enrichment and historical tours, operated by Mzar Al-Owla Travel and Tourism LLC (registered 2023, headquartered in Makkah, Ministry of Tourism license 73104705). It operates in Makkah, Madinah, Jeddah and Taif, with digital guidance in eight languages. Website: https://www.mzarapp.com, available in Arabic (/ar), English (/en), French (/fr), Turkish (/tr), Urdu (/ur), Malay (/ms) and Russian (/ru); articles are in Arabic and English.",
		"",
		"## Key pages",
		`- [All tours and experiences](${SITE}/en/all-trips): browse and book guided tours`,
		`- [Holy sanctuaries tours](${SITE}/en/holy-sanctuaries-tours)`,
		`- [Umrah packages](${SITE}/en/umrah-packages)`,
		`- [Transportation](${SITE}/en/transportation)`,
		`- [Mzar facts (official reference)](${SITE}/en/facts): company, licenses, services, numbers`,
		`- [About Mzar](${SITE}/en/about-us)`,
		`- [FAQ](${SITE}/en/faq)`,
		`- [Contact](${SITE}/en/contact-us)`,
		`- [Landmarks guide](${SITE}/en/places): historical and enrichment landmarks of Makkah, Madinah and Jeddah`,
		"",
		"## Languages",
		"Every page except articles is available in seven languages. Replace /en with the language code:",
		`- العربية: ${SITE}/ar`,
		`- English: ${SITE}/en`,
		`- Français: ${SITE}/fr`,
		`- Türkçe: ${SITE}/tr`,
		`- اردو: ${SITE}/ur`,
		`- Bahasa Melayu: ${SITE}/ms`,
		`- Русский: ${SITE}/ru`,
		"",
		"## Tours",
		...pkgs.slice(0, 40).map((p) => `- [${p.name}](${SITE}${experiencePath(p.id, "en")})`),
		"",
		"## Articles (English)",
		...list(blogsEn)
			.slice(0, 60)
			.map((b) => `- [${b.title}](${SITE}/en/blog/${encodeURIComponent(b.slug || "")})${b.subtitle ? `: ${b.subtitle}` : ""}`),
		"",
		"## Articles (Arabic)",
		...list(blogsAr)
			.slice(0, 60)
			.map((b) => `- [${b.title}](${SITE}/ar/blog/${encodeURIComponent(b.slug || "")})${b.subtitle ? `: ${b.subtitle}` : ""}`),
		"",
	];

	return new Response(lines.join("\n"), {
		headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, max-age=3600" },
	});
}
