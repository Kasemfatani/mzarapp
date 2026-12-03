import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { experienceIdFromSlug, experiencePath, experienceSlug } from "@/lib/experiences";

const EXCLUDED_PREFIXES = ["/_next", "/api"];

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

function detectLocale(request: NextRequest): "en" | "ar" {
	const cookieLang = request.cookies.get("lang")?.value;
	if (cookieLang === "en" || cookieLang === "ar") {
		return cookieLang;
	}

	const acceptLanguage = request.headers.get("accept-language") ?? "";
	return acceptLanguage.toLowerCase().startsWith("ar") ? "ar" : "en";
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
	const legacyTarget = LEGACY_BLOG_REDIRECTS[decodedPath.replace(/^\/(en|ar)(?=\/)/, "")];
	if (legacyTarget) {
		const legacyUrl = request.nextUrl.clone();
		legacyUrl.pathname = legacyTarget;
		return NextResponse.redirect(legacyUrl, 301);
	}

	// Place pages also exist in every other language of the Mzar app (/{ur|tr|ms|fr|ru|so|bn|de|am}/places[/slug]).
	const extraPlace = pathname.match(/^\/(ur|tr|ms|fr|ru|so|bn|de|am)(\/places(?:\/[^/]+)?)\/?$/);
	if (extraPlace) {
		const placeUrl = request.nextUrl.clone();
		placeUrl.pathname = extraPlace[2];
		const placeHeaders = new Headers(request.headers);
		placeHeaders.set("x-locale", extraPlace[1]);
		placeHeaders.set("x-pathname", extraPlace[2]);
		return NextResponse.rewrite(placeUrl, { request: { headers: placeHeaders } });
	}

	const localeMatch = pathname.match(/^\/(en|ar)(\/|$)/);

	if (localeMatch) {
		const locale = localeMatch[1] as "en" | "ar";
		if (/^\/(en|ar)\/book-haram\/?$/.test(pathname)) {
			const redirectUrl = request.nextUrl.clone();
			redirectUrl.pathname = experiencePath(88, locale);
			redirectUrl.hash = "booking";
			return NextResponse.redirect(redirectUrl, 307);
		}
		if (/^\/(en|ar)\/book-path\/45\/?$/.test(pathname)) {
			const redirectUrl = request.nextUrl.clone();
			redirectUrl.pathname = experiencePath(45, locale);
			redirectUrl.hash = "booking";
			return NextResponse.redirect(redirectUrl, 307);
		}
		// Older stand-alone copies of the same experiences -> the one experience page (one site, one URL).
		const legacyMatch = pathname.match(/^\/(en|ar)\/(haram|mashair)\/?$/);
		if (legacyMatch) {
			const legacyUrl = request.nextUrl.clone();
			legacyUrl.pathname = experiencePath(legacyMatch[2] === "haram" ? 88 : 45, locale);
			return NextResponse.redirect(legacyUrl, 301);
		}
		// Old numeric experience URLs -> readable ones (permanent, same for every visitor).
		const tripMatch = pathname.match(/^\/(en|ar)\/trip-detail\/(\d+)\/?$/);
		if (tripMatch && experienceSlug(tripMatch[2])) {
			const expUrl = request.nextUrl.clone();
			expUrl.pathname = experiencePath(tripMatch[2], locale);
			return NextResponse.redirect(expUrl, 301);
		}
		// Readable experience URLs are served by the existing trip-detail page.
		const expMatch = pathname.match(/^\/(en|ar)\/experiences\/([^/]+)\/?$/);
		const expId = expMatch ? experienceIdFromSlug(expMatch[2]) : null;

		const rewrittenPath = pathname.replace(/^\/(en|ar)/, "") || "/";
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
	if (/^\/book-haram\/?$/.test(pathname)) {
		redirectUrl.pathname = experiencePath(88, locale);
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
