import { cookies, headers } from "next/headers";
import { notFound } from "next/navigation";
import SingleBlogWrapper from "@/components/blog-new/SingleBlogWrapper";
import { BLOG_URL, getIsSaudiFromHeaders } from "@/lib/apiConfig";
import { cache } from "react";
import { safeDecode, blogTag, BLOGS_TAG } from "@/lib/blogCache";
import SyncLangFromSlug from "@/components/blog-new/SyncLangFromSlug";
import WhatsAppBookingRedirect from "@/components/common/WhatsAppBookingRedirect";

const SITE_URL = "https://www.mzarapp.com";

// One normalized, encoded form of the slug for URLs (canonical, schema).
function encodeSlug(slug) {
	return encodeURIComponent(safeDecode(slug));
}

const getData = cache(async (lang, slug) => {
	const res = await fetch(`${BLOG_URL}/api/blogs/${slug}`, {
		headers: { lang },
		// Cached for 5 minutes; publishing calls /api/revalidate to refresh at once.
		next: { revalidate: 300, tags: [BLOGS_TAG, blogTag(slug)] },
	});
	if (!res.ok) return null;
	const json = await res.json();
	return json?.data || null;
});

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
	// TODO: when the API exposes the translated article's slug, add
	// alternates.languages = { ar: ..., en: ..., "x-default": ... } (hreflang).
	const image = data.featuredImage
		? `${BLOG_URL.replace(/\/$/, "")}${data.featuredImage}`
		: undefined;

	return {
		title,
		description,
		alternates: { canonical },
		openGraph: {
			title,
			description,
			url: canonical,
			locale: lang === "ar" ? "ar_SA" : "en_US",
			type: "article",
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

	const { isSaudi } = await getIsSaudiFromHeaders(headers());

	const userSchema = Array.isArray(blogsData?.schemaMarkup)
		? blogsData.schemaMarkup
		: [];

	const blogPosting = {
		"@context": "https://schema.org",
		"@type": "BlogPosting",
		headline: blogsData.title || "",
		image: BLOG_URL + blogsData.featuredImage || null,
		publisher: {
			"@type": "Organization",
			name: "Mzar",
			logo: {
				"@type": "ImageObject",
				url: "https://www.mzarapp.com/Home/header-logo.png",
			},
		},
		datePublished: blogsData.createdAt || null,
		dateModified: blogsData.updatedAt || blogsData.createdAt || null,
		inLanguage: lang,
		mainEntityOfPage: `${SITE_URL}/${lang}/blog/${encodeSlug(slug)}`,
	};

	const breadcrumb = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [
			{
				"@type": "ListItem",
				position: 1,
				name: "Home",
				item: `${SITE_URL}/${lang}`,
			},
			{
				"@type": "ListItem",
				position: 2,
				name: lang === "ar" ? "المدونة" : "Blogs",
				item: `${SITE_URL}/${lang}/blogs`,
			},
			{
				"@type": "ListItem",
				position: 3,
				name: blogsData.title || "Blog",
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

			<SingleBlogWrapper
				lang={lang}
				blog={blogsData}
				BLOG_URL={BLOG_URL}
				slug={slug}
				isSaudi={isSaudi}
			/>
		</>
	);
}
