import { experiencePath } from "@/lib/experiences";
import { PLACE_LOCALES } from "@/lib/places";
import { LOCALES as SITE_LOCALES, isArEnOnlyPath } from "@/i18n/locales";
import type { MetadataRoute } from "next";
import { ZIYARAT_LOCALES } from "@/components/landing/ziyaratContent";
import { MADINAH_LOCALES } from "@/components/landing/madinahContent";
import { API_BASE_URL_NEW, BLOG_URL } from "@/lib/apiConfig";

export const revalidate = 3600;

const SITE_URL = "https://www.mzarapp.com".replace(/\/$/, "");
// Every page in the site's seven languages, except articles and short campaigns (Arabic and English only).
const LOCALES = SITE_LOCALES as readonly string[];
const BLOG_LOCALES = ["en", "ar"] as const;

function localesFor(path: string): readonly string[] {
	return isArEnOnlyPath(path) ? BLOG_LOCALES : LOCALES;
}

// hreflang alternates for one page (path without the language prefix).
function alternatesFor(path: string) {
	const p = path === "/" ? "" : path;
	const languages: Record<string, string> = {};
	for (const l of localesFor(path)) languages[l] = `${SITE_URL}/${l}${p}`;
	languages["x-default"] = `${SITE_URL}/ar${p}`;
	return { languages };
}

type ChangeFrequency =
	| "always"
	| "hourly"
	| "daily"
	| "weekly"
	| "monthly"
	| "yearly"
	| "never";

const staticRoutes: Array<{
	path: string;
	priority: number;
	changeFrequency: ChangeFrequency;
}> = [
	{ path: "/", priority: 1, changeFrequency: "daily" },
	{ path: "/all-trips", priority: 0.9, changeFrequency: "daily" },
	{ path: "/all-trips/makkah", priority: 0.9, changeFrequency: "daily" },
	{ path: "/all-trips/madinah", priority: 0.9, changeFrequency: "daily" },
	{ path: "/holy-sanctuaries-tours", priority: 0.9, changeFrequency: "weekly" },
	{ path: "/transportation", priority: 0.9, changeFrequency: "weekly" },
	{ path: "/umrah-packages", priority: 0.9, changeFrequency: "weekly" },
	{ path: "/umrah", priority: 0.9, changeFrequency: "weekly" },
	// Campaign pages /mzar-hajjexpo2026, /hadiyah and /invitation: noindex (set in middleware), not listed.
	{ path: "/special-day", priority: 0.8, changeFrequency: "weekly" },
	{ path: "/saira", priority: 0.8, changeFrequency: "weekly" },
	{ path: "/blogs", priority: 0.9, changeFrequency: "daily" },
	{ path: "/about-us", priority: 0.8, changeFrequency: "monthly" },
	{ path: "/facts", priority: 0.8, changeFrequency: "monthly" },
	{ path: "/contact-us", priority: 0.7, changeFrequency: "monthly" },
	{ path: "/faq", priority: 0.7, changeFrequency: "monthly" },
	{ path: "/reviews", priority: 0.7, changeFrequency: "monthly" },
	{ path: "/gallary", priority: 0.7, changeFrequency: "monthly" },
	{ path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
	{ path: "/terms-and-conditions", priority: 0.3, changeFrequency: "yearly" },
	{ path: "/cancellation-policy", priority: 0.3, changeFrequency: "yearly" },
	{ path: "/account-deletion", priority: 0.3, changeFrequency: "yearly" },
];

type BlogItem = {
	slug?: string;
	updatedAt?: string;
	createdAt?: string;
};

type PackageItem = {
	id?: number;
	type?: number;
	is_available?: number;
};

async function getBlogEntries(): Promise<MetadataRoute.Sitemap> {
	const seen = new Set<string>();
	const entries: MetadataRoute.Sitemap = [];

	for (const lang of BLOG_LOCALES) {
		try {
			const res = await fetch(`${BLOG_URL}/api/blogs`, {
				headers: { lang },
				next: { revalidate: 3600 },
			});

			if (!res.ok) {
				continue;
			}

			const json = await res.json();
			const blogs: BlogItem[] = Array.isArray(json?.data?.blogs)
				? json.data.blogs
				: [];

			for (const blog of blogs) {
				const rawSlug = String(blog?.slug ?? "").trim();

				if (!rawSlug) {
					continue;
				}

				const encodedSlug = rawSlug
					.split("/")
					.map((part) => encodeURIComponent(part))
					.join("/");

				const path = `/${lang}/blog/${encodedSlug}`;

				if (seen.has(path)) {
					continue;
				}

				seen.add(path);

				entries.push({
					url: `${SITE_URL}${path}`,
					lastModified: blog?.updatedAt || blog?.createdAt || new Date(),
					changeFrequency: "weekly",
					priority: 0.7,
				});
			}
		} catch {
			continue;
		}
	}

	return entries;
}

async function getPackageEntries(): Promise<MetadataRoute.Sitemap> {
	try {
		const res = await fetch(`${API_BASE_URL_NEW}/landing/packages/list`, {
			headers: { lang: "ar" },
			next: { revalidate: 3600 },
		});

		if (!res.ok) {
			return [];
		}

		const json = await res.json();
		const packages: PackageItem[] = Array.isArray(json?.data) ? json.data : [];
		const entries: MetadataRoute.Sitemap = [];
		const seenUrls = new Set<string>();

		for (const pkg of packages) {
			const id = Number(pkg?.id);
			const type = Number(pkg?.type);
			const isAvailable = Number(pkg?.is_available) === 1;

			if (!id || Number.isNaN(id) || !isAvailable) {
				continue;
			}

			// Only the trip landing page is indexable; booking steps (/book-path, /book-tour)
			// are noindex and some redirect, so they stay out of the sitemap.
			const basePaths = [experiencePath(id)];

			for (const locale of LOCALES) {
				for (const basePath of basePaths) {
					const path = `/${locale}${basePath}`;
					if (seenUrls.has(path)) {
						continue;
					}

					seenUrls.add(path);

					entries.push({
						url: `${SITE_URL}${path}`,
						lastModified: new Date(),
						changeFrequency: "weekly",
						priority: 0.8,
						alternates: alternatesFor(basePath),
					});
				}
			}
		}

		return entries;
	} catch {
		return [];
	}
}

import { getAllUmrahPackages } from "@/data/umrahPackagesData";

function getFullExperienceEntries(): MetadataRoute.Sitemap {
	const packages = getAllUmrahPackages();
	const entries: MetadataRoute.Sitemap = [];
	const seenUrls = new Set<string>();

	for (const pkg of packages) {
		const paths = [`/umrah-package/${pkg.slug}`, `/umrah-package/${pkg.id}`];

		for (const locale of LOCALES) {
			for (const basePath of paths) {
				const path = `/${locale}${basePath}`;
				if (seenUrls.has(path)) {
					continue;
				}

				seenUrls.add(path);

				entries.push({
					url: `${SITE_URL}${path}`,
					lastModified: new Date(),
					changeFrequency: "weekly",
					priority: 0.85,
					alternates: alternatesFor(basePath),
				});
			}
		}
	}

	return entries;
}

// Place pages in every language the place has content in (the list endpoint is per language).
async function getPlaceEntries(): Promise<MetadataRoute.Sitemap> {
	const entries: MetadataRoute.Sitemap = [];
	for (const locale of PLACE_LOCALES) {
		try {
			const res = await fetch(`${API_BASE_URL_NEW}/landing/places/list`, {
				headers: { lang: locale },
				next: { revalidate: 3600 },
			});
			if (!res.ok) continue;
			const json = await res.json();
			const places: Array<{ slug?: string; name?: string; has_description?: boolean }> = Array.isArray(json?.data) ? json.data : [];
			if (!places.length) continue;
			entries.push({ url: `${SITE_URL}/${locale}/places`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 });
			for (const p of places) {
				if (!p?.slug || !p.has_description) continue;
				// Latin-script locales: places still only in Arabic redirect to /en, keep them out.
				if (!["ar", "en", "ur"].includes(locale) && /[\u0600-\u06FF]/.test(p.name || "")) continue;
				entries.push({
					url: `${SITE_URL}/${locale}/places/${p.slug}`,
					lastModified: new Date(),
					changeFrequency: "monthly",
					priority: 0.7,
				});
			}
		} catch {
			continue;
		}
	}
	return entries;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const staticEntries: MetadataRoute.Sitemap = staticRoutes.flatMap((route) =>
		localesFor(route.path).map((locale) => {
			const localizedPath =
				route.path === "/" ? `/${locale}` : `/${locale}${route.path}`;
			return {
				url: `${SITE_URL}${localizedPath}`,
				lastModified: new Date(),
				changeFrequency: route.changeFrequency,
				priority: route.priority,
				alternates: alternatesFor(route.path),
			};
		}),
	);

	const [blogEntries, packageEntries, placeEntries] = await Promise.all([
		getBlogEntries(),
		getPackageEntries(),
		getPlaceEntries(),
	]);

	const fullExperienceEntries = getFullExperienceEntries();

	// Commercial ziyarat pages (Makkah, Madinah): published in their own languages only.
	const landingEntries = (path: string, locales: string[]): MetadataRoute.Sitemap => {
		const languages: Record<string, string> = { "x-default": `${SITE_URL}/en${path}` };
		for (const l of locales) languages[l] = `${SITE_URL}/${l}${path}`;
		return locales.map((l) => ({
			url: `${SITE_URL}/${l}${path}`,
			lastModified: new Date(),
			changeFrequency: "weekly" as ChangeFrequency,
			priority: 0.9,
			alternates: { languages },
		}));
	};
	const ziyaratEntries = [
		...landingEntries("/makkah-ziyarat-tour", ZIYARAT_LOCALES),
		...landingEntries("/madinah-ziyarat-tour", MADINAH_LOCALES),
	];

	return [...staticEntries, ...ziyaratEntries, ...blogEntries, ...packageEntries, ...placeEntries, ...fullExperienceEntries];
}
