import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { experienceIdFromSlug, experiencePath, experienceSlug } from "@/lib/experiences";
import { LOCALES, LOCALE_GROUP, isArEnOnlyPath } from "@/i18n/locales";

type Locale = "ar" | "en" | "fr" | "tr" | "ur" | "ms" | "ru";

const EXCLUDED_PREFIXES = ["/_next", "/api", "/_vercel"];

function isExcludedPath(pathname: string): boolean {
	if (EXCLUDED_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
		return true;
	}

	// Skip static/public files like .png, .xml, .ico, etc.
	const lastSegment = pathname.split("/").pop() ?? "";
	if (lastSegment.includes(".")) {
		return true;
	}

	return false;
}

// Old or mistyped article URLs found by the growth audit (Search Console still shows them).
const LEGACY_BLOG_REDIRECTS: Record<string, string> = {
	"/blog/غار_ثور": "/ar/blog/غار-ثور",
	"/blog/غاظ-ثور": "/ar/blog/غار-ثور",
	"/blog/ما-قصة-الركֆ-اليماني-في-الكعبة-المشرفة؟": "/ar/blog/ما-قصة-الركن-اليماني-في-الكعبة-المشرفة؟",
};

function detectLocale(request: NextRequest): Locale {
	const cookieLang = request.cookies.get("lang")?.value;
	if (cookieLang && (LOCALES as string[]).includes(cookieLang)) {
		return cookieLang as Locale;
	}

	// First supported language in Accept-Language (e.g. "tr-TR,tr;q=0.9" -> tr); otherwise English.
	const acceptLanguage = (request.headers.get("accept-language") ?? "").toLowerCase();
	for (const part of acceptLanguage.split(",")) {
		const code = part.trim().slice(0, 2);
		if ((LOCALES as string[]).includes(code)) return code as Locale;
	}
	return "en";
}

export function middleware(request: NextRequest) {
	const { pathname } = request.nextUrl;

	if (isExcludedPath(pathname)) {
		return NextResponse.next();
	}

	// Mistyped / old article URLs that Google still shows -> the real article (301).
	let decodedPath = pathname;
	try {
		decodedPath = decodeURIComponent(pathname);
	} catch {
		// keep raw
	}
	const legacyTarget = LEGACY_BLOG_REDIRECTS[decodedPath.replace(new RegExp(`^/(${LOCALE_GROUP})(?=/)`), "")];
	if (legacyTarget) {
		const legacyUrl = request.nextUrl.clone();
		legacyUrl.pathname = legacyTarget;
		return NextResponse.redirect(legacyUrl, 301);
	}

	const localeMatch = pathname.match(new RegExp(`^/(${LOCALE_GROUP})(/|$)`));

	if (localeMatch) {
		const locale = localeMatch[1] as Locale;
		const barePath = pathname.slice(locale.length + 1) || "/";
		// Articles and short campaigns exist only in Arabic and English.
		if (locale !== "ar" && locale !== "en" && isArEnOnlyPath(barePath)) {
			const enUrl = request.nextUrl.clone();
			enUrl.pathname = `/en${barePath === "/" ? "" : barePath}`;
			return NextResponse.redirect(enUrl, 302);
		}
		// The Grand Mosque tour with the museum books on its experience page (per person, no vehicle).
		if (new RegExp(`^/(${LOCALE_GROUP})/book-path/122/?$`).test(pathname)) {
			const redirectUrl = request.nextUrl.clone();
			redirectUrl.pathname = experiencePath(122, locale);
			redirectUrl.hash = "booking";
			return NextResponse.redirect(redirectUrl, 307);
		}
		// Old stand-alone Haramain booking pages -> the experience page's booking panel.
		const haramainBook = pathname.match(new RegExp(`^/(${LOCALE_GROUP})/book-(haram|madinah)/?$`));
		if (haramainBook) {
			const redirectUrl = request.nextUrl.clone();
			redirectUrl.pathname = experiencePath(haramainBook[2] === "madinah" ? 87 : 88, locale);
			redirectUrl.hash = "booking";
			return NextResponse.redirect(redirectUrl, 307);
		}
		// Private routes book in their experience page now (same prices and payment rules as there).
		const routeBook = pathname.match(new RegExp(`^/(${LOCALE_GROUP})/book-path/(47|49|107|116|73|74)/?$`));
		if (routeBook) {
			const redirectUrl = request.nextUrl.clone();
			redirectUrl.pathname = experiencePath(Number(routeBook[2]), locale);
			redirectUrl.hash = "booking";
			return NextResponse.redirect(redirectUrl, 307);
		}
		if (new RegExp(`^/(${LOCALE_GROUP})/book-path/45/?$`).test(pathname)) {
			const redirectUrl = request.nextUrl.clone();
			redirectUrl.pathname = experiencePath(45, locale);
			redirectUrl.hash = "booking";
			return NextResponse.redirect(redirectUrl, 307);
		}
		// Older stand-alone copies of the same experiences -> the one experience page (one site, one URL).
		const legacyMatch = pathname.match(new RegExp(`^/(${LOCALE_GROUP})/(haram|mashair)/?$`));
		if (legacyMatch) {
			const legacyUrl = request.nextUrl.clone();
			legacyUrl.pathname = experiencePath(legacyMatch[2] === "haram" ? 88 : 45, locale);
			return NextResponse.redirect(legacyUrl, 301);
		}
		// City filter of the experiences list -> the city's own page (/all-trips/makkah, /all-trips/madinah).
		if (new RegExp(`^/(${LOCALE_GROUP})/all-trips/?$`).test(pathname)) {
			const cityId = request.nextUrl.searchParams.get("city_id");
			const citySlug = cityId === "1" ? "makkah" : cityId === "2" ? "madinah" : null;
			if (citySlug) {
				const cityUrl = request.nextUrl.clone();
				cityUrl.pathname = `/${locale}/all-trips/${citySlug}`;
				cityUrl.searchParams.delete("city_id");
				return NextResponse.redirect(cityUrl, 301);
			}
		}
		// Old numeric experience URLs -> readable ones (permanent, same for every visitor).
		const tripMatch = pathname.match(new RegExp(`^/(${LOCALE_GROUP})/trip-detail/(\\d+)/?$`));
		if (tripMatch && experienceSlug(tripMatch[2])) {
			const expUrl = request.nextUrl.clone();
			expUrl.pathname = experiencePath(tripMatch[2], locale);
			return NextResponse.redirect(expUrl, 301);
		}
		// Readable experience URLs are served by the existing trip-detail page.
		const expMatch = pathname.match(new RegExp(`^/(${LOCALE_GROUP})/experiences/([^/]+)/?$`));
		const expId = expMatch ? experienceIdFromSlug(expMatch[2]) : null;

		const rewrittenPath = pathname.replace(new RegExp(`^/(${LOCALE_GROUP})`), "") || "/";
		const rewriteUrl = request.nextUrl.clone();
		rewriteUrl.pathname = expId
			? `/trip-detail/${expId}`
			: /^\/mzar-hajjexpo2026\/?$/.test(rewrittenPath)
			? "/mzar-hajjexpo2026-exhibition.html"
			: /^\/hadiyah\/?$/.test(rewrittenPath)
				? "/mzar-landing.html"
				: /^\/invitation\/?$/.test(rewrittenPath)
					? "/invitation.html"
				: rewrittenPath;
		const requestHeaders = new Headers(request.headers);
		requestHeaders.set("x-locale", locale);
		// Path without the locale prefix: lets the root layout build canonical + hreflang.
		requestHeaders.set("x-pathname", rewrittenPath);

		const response = NextResponse.rewrite(rewriteUrl, {
			request: {
				headers: requestHeaders,
			},
		});
		response.cookies.set("lang", locale, {
			path: "/",
			maxAge: 60 * 60 * 24 * 365,
			sameSite: "lax",
			secure: request.nextUrl.protocol === "https:",
		});
		// Campaign pages (static design files): open by link, kept out of search results.
		if (/^\/(mzar-hajjexpo2026|hadiyah|invitation)\/?$/.test(rewrittenPath)) {
			response.headers.set("X-Robots-Tag", "noindex, follow");
		}
		return response;
	}

	// Unprefixed article URLs: the article's language is fixed by its slug
	// (Arabic letters => ar), so this redirect is the same for every visitor and
	// can be permanent. This consolidates /blog/<slug> signals onto the
	// canonical /<lang>/blog/<slug> instead of a 307 that depends on the
	// visitor's Accept-Language (Googlebot would otherwise land on /en/).
	const blogMatch = pathname.match(/^\/blog\/([^/]+)\/?$/);
	if (blogMatch) {
		let decodedSlug = blogMatch[1];
		try {
			decodedSlug = decodeURIComponent(blogMatch[1]);
		} catch {
			// keep raw slug
		}
		const blogLocale = /[\u0600-\u06FF]/.test(decodedSlug) ? "ar" : "en";
		const blogRedirect = request.nextUrl.clone();
		blogRedirect.pathname = `/${blogLocale}/blog/${blogMatch[1]}`;
		return NextResponse.redirect(blogRedirect, 301);
	}

	const locale = detectLocale(request);
	const redirectUrl = request.nextUrl.clone();
	const bareTrip = pathname.match(/^\/trip-detail\/(\d+)\/?$/);
	if (/^\/book-(haram|madinah)\/?$/.test(pathname)) {
		redirectUrl.pathname = experiencePath(pathname.includes("madinah") ? 87 : 88, locale);
		redirectUrl.hash = "booking";
	} else if (/^\/(haram|mashair)\/?$/.test(pathname)) {
		redirectUrl.pathname = experiencePath(pathname.includes("haram") ? 88 : 45, locale);
	} else if (bareTrip) {
		redirectUrl.pathname = experiencePath(bareTrip[1], locale);
	} else {
		redirectUrl.pathname =
			pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
	}

	const response = NextResponse.redirect(redirectUrl, 307);
	response.cookies.set("lang", locale, {
		path: "/",
		maxAge: 60 * 60 * 24 * 365,
		sameSite: "lax",
		secure: request.nextUrl.protocol === "https:",
	});
	return response;
}

export const config = {
	matcher: ["/:path*"],
};
