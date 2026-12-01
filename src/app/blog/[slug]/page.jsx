import { cookies, headers } from "next/headers";
import { notFound } from "next/navigation";
import EditorialArticle from "@/components/editorial/EditorialArticle";
import { BLOG_URL, API_BASE_URL_NEW, getIsSaudiFromHeaders } from "@/lib/apiConfig";
import { cache } from "react";
import { safeDecode, blogTag, BLOGS_TAG } from "@/lib/blogCache";
import SyncLangFromSlug from "@/components/blog-new/SyncLangFromSlug";
import WhatsAppBookingRedirect from "@/components/common/WhatsAppBookingRedirect";

const SITE_URL = "https://www.mzarapp.com";

// One normalized, encoded form of the slug for URLs (canonical, schema).
function encodeSlug(slug) {
	return encodeURIComponent(safeDecode(slug));
}

// Local visual testing only: BLOG_FIXTURES_DIR=<dir> serves <dir>/<slug>.json
// instead of the API. Never set in Vercel.
async function readFixture(slug, kind = "") {
	const dir = process.env.BLOG_FIXTURES_DIR;
	if (!dir) return undefined;
	const { readFile } = await import("node:fs/promises");
	try {
		return JSON.parse(await readFile(`${dir}/${safeDecode(slug)}${kind}.json`, "utf8"));
	} catch {
		return null;
	}
}

const getData = cache(async (lang, slug) => {
	const fixture = await readFixture(slug);
	if (fixture !== undefined) return fixture;
	const res = await fetch(`${BLOG_URL}/api/blogs/${slug}`, {
		headers: { lang },
		// Cached for 5 minutes; publishing calls /api/revalidate to refresh at once.
		next: { revalidate: 300, tags: [BLOGS_TAG, blogTag(slug)] },
	});
	if (!res.ok) return null;
	const json = await res.json();
	return json?.data || null;
});

const getRelated = cache(async (lang, slug) => {
	const fixture = await readFixture(slug, ".related");
	if (fixture !== undefined) return fixture || [];
	try {
		const res = await fetch(`${BLOG_URL}/api/blogs/${slug}/related`, {
			headers: { lang },
			next: { revalidate: 300, tags: [BLOGS_TAG, blogTag(slug)] },
		});
		if (!res.ok) return [];
		const json = await res.json();
		return Array.isArray(json) ? json : json?.data ?? [];
	} catch {
		return [];
	}
});

// Experiences the editor linked to the article (blog.relatedTrips ids).
async function getRelatedTrips(lang, ids) {
	const wanted = (Array.isArray(ids) ? ids : []).map(Number).filter(Number.isInteger);
	if (!wanted.length) return [];
	try {
		const res = await fetch(`${API_BASE_URL_NEW}/landing/packages/list`, {
			headers: { lang },
			next: { revalidate: 900 },
		});
		if (!res.ok) return [];
		const json = await res.json();
		const all = Array.isArray(json) ? json : json?.data ?? [];
		return wanted.map((id) => all.find((p) => p && p.id === id)).filter(Boolean);
	} catch {
		return [];
	}
}

// Meta description fallback when the article has no subtitle: first paragraph, ~155 chars.
function descriptionFromContent(data) {
	let text = "";
	if (typeof data?.bodyHtml === "string" && data.bodyHtml.trim()) {
		const m = data.bodyHtml.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i);
		text = (m ? m[1] : data.bodyHtml).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
	} else {
		const blocks = [
			...(Array.isArray(data?.contentFirst) ? data.contentFirst : []),
			...(Array.isArray(data?.contentSecond) ? data.contentSecond : []),
		];
		const p = blocks.find((b) => b?.type === "paragraph" && typeof b.content === "string");
		if (!p) return undefined;
		text = p.content.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
	}
	if (!text) return undefined;
	return text.length > 155 ? `${text.slice(0, 152).replace(/\s+\S*$/, "")}…` : text;
}

// { ar: url, en: url, "x-default": url } when the article has translations.
function hreflang(lang, canonical, alternates) {
	const list = Array.isArray(alternates) ? alternates : [];
	const map = { [lang]: canonical };
	for (const a of list) {
		if (!a || !a.lang || !a.url || a.lang === lang) continue;
		try {
			const u = new URL(a.url);
			const parts = u.pathname.split("/").filter(Boolean);
			const slug = parts[parts.length - 1];
			map[a.lang] = `${SITE_URL}/${a.lang}/blog/${encodeURIComponent(safeDecode(slug))}`;
		} catch {
			// ignore malformed URLs
		}
	}
	if (Object.keys(map).length < 2) return null;
	map["x-default"] = map.ar || canonical;
	return map;
}

// Helper: detect language from slug (Arabic chars => "ar", else "en")
function getLangFromSlug(slug) {
	const decoded = safeDecode(slug);
	const hasArabic = /[\u0600-\u06FF]/.test(decoded);
	return hasArabic ? "ar" : "en";
}

export async function generateMetadata({ params }) {
	const slug = params?.slug;
	if (!slug) return { title: "Blog" };

	const lang = getLangFromSlug(slug);
	const data = await getData(lang, slug);
	// notFound() here (before streaming starts) returns a real HTTP 404.
	// Calling it only inside the page body can stream a 200 "not found" page (soft 404).
	if (!data) notFound();

	const title = data.metaTitle || data.title || "Blog";
	const description = data.metaDescription || data.subtitle || descriptionFromContent(data);
	// Self-referencing canonical on the language-prefixed URL that is actually
	// served and listed in the sitemap (unprefixed /blog/* only redirects here).
	const canonical = `${SITE_URL}/${lang}/blog/${encodeSlug(slug)}`;
	// hreflang from the article's translations (API field `alternates`: [{lang, url}]).
	const languages = hreflang(lang, canonical, data.alternates);
	const image = data.featuredImage
		? `${BLOG_URL.replace(/\/$/, "")}${data.featuredImage}`
		: undefined;

	return {
		title,
		description,
		alternates: languages ? { canonical, languages } : { canonical },
		openGraph: {
			title,
			description,
			url: canonical,
			locale: lang === "ar" ? "ar_SA" : "en_US",
			type: "article",
			siteName: lang === "ar" ? "مزار" : "Mzar",
			publishedTime: data.createdAt || undefined,
			modifiedTime: data.updatedAt || data.createdAt || undefined,
			images: image ? [{ url: image }] : [],
		},
	};
}

export default async function Page({ params }) {
	const { slug } = params;
	const lang = getLangFromSlug(slug); // "ar" or "en"

	// Fetch blog data using this lang
	const blogsData = await getData(lang, slug);
	if (!blogsData) {
		notFound();
	}

	const [{ isSaudi }, related, trips] = await Promise.all([
		getIsSaudiFromHeaders(headers()),
		getRelated(lang, slug),
		getRelatedTrips(lang, blogsData.relatedTrips),
	]);
	const canonical = `${SITE_URL}/${lang}/blog/${encodeSlug(slug)}`;
	const description =
		blogsData.metaDescription || blogsData.subtitle || descriptionFromContent(blogsData);

	const userSchema = Array.isArray(blogsData?.schemaMarkup)
		? blogsData.schemaMarkup
		: [];

	const blogPosting = {
		"@context": "https://schema.org",
		"@type": "BlogPosting",
		headline: blogsData.h1 || blogsData.title || "",
		...(description ? { description } : {}),
		...(blogsData.featuredImage
			? { image: `${BLOG_URL.replace(/\/$/, "")}${blogsData.featuredImage}` }
			: {}),
		// No named author is stored for articles, so the publisher (the same
		// Organization entity used site-wide) is credited instead of inventing one.
		author: { "@id": "https://www.mzarapp.com#organization" },
		publisher: {
			"@type": "Organization",
			"@id": "https://www.mzarapp.com#organization",
			name: "مزار",
			alternateName: ["Mzar", "MzarApp"],
			url: "https://www.mzarapp.com",
			logo: {
				"@type": "ImageObject",
				url: "https://www.mzarapp.com/Home/header-logo.png",
			},
		},
		datePublished: blogsData.createdAt || null,
		dateModified: blogsData.updatedAt || blogsData.createdAt || null,
		inLanguage: lang,
		mainEntityOfPage: canonical,
		url: canonical,
	};

	const breadcrumb = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [
			{
				"@type": "ListItem",
				position: 1,
				name: lang === "ar" ? "الرئيسية" : "Home",
				item: `${SITE_URL}/${lang}`,
			},
			{
				"@type": "ListItem",
				position: 2,
				name: lang === "ar" ? "المقالات" : "Articles",
				item: `${SITE_URL}/${lang}/blogs`,
			},
			{
				"@type": "ListItem",
				position: 3,
				name: blogsData.h1 || blogsData.title || "Blog",
				item: `${SITE_URL}/${lang}/blog/${encodeSlug(slug)}`,
			},
		],
	};

	const preserved = userSchema.filter((s) => {
		const t = s && s["@type"] ? s["@type"] : null;
		return t !== "BlogPosting" && t !== "BreadcrumbList";
	});

	// FAQPage schema from the article's FAQ field, unless the editor already
	// supplied one in schemaMarkup.
	const faqItems = Array.isArray(blogsData?.faq)
		? blogsData.faq.filter((f) => f && f.q && f.a)
		: [];
	const hasFaqSchema = preserved.some((s) => s && s["@type"] === "FAQPage");
	const faqSchema =
		faqItems.length && !hasFaqSchema
			? {
					"@context": "https://schema.org",
					"@type": "FAQPage",
					mainEntity: faqItems.map((f) => ({
						"@type": "Question",
						name: f.q,
						acceptedAnswer: { "@type": "Answer", text: f.a },
					})),
			  }
			: null;

	const finalSchema = [
		blogPosting,
		breadcrumb,
		...preserved,
		...(faqSchema ? [faqSchema] : []),
	];
	const jsonLdString = finalSchema.length ? JSON.stringify(finalSchema) : null;

	return (
		<>
			{/*  Sync lang to localStorage / <html> on the client */}
			<SyncLangFromSlug lang={lang} />
			{/* <WhatsAppBookingRedirect /> */}

			{jsonLdString ? (
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: jsonLdString }}
				/>
			) : null}

			<EditorialArticle
				lang={lang}
				blog={blogsData}
				slug={slug}
				BLOG_URL={BLOG_URL}
				canonical={canonical}
				related={related}
				trips={trips}
				isSaudi={isSaudi}
			/>
		</>
	);
}
