// First-party visit-source capture for booking attribution.
// Stores where the visitor came from (first + last external touch) and the
// last article CTA they clicked. No personal data is stored or sent.

const STORAGE_KEY = "mzar_attribution";
const FIRST_TOUCH_DAYS = 90;

// Domains that must never count as a traffic source (own site + payment).
const IGNORED_REFERRER_HOSTS = [
	"mzarapp.com",
	"clickpay.com.sa",
];

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

function hostOf(url) {
	try {
		return new URL(url).hostname.toLowerCase();
	} catch {
		return "";
	}
}

function isIgnoredHost(host) {
	return IGNORED_REFERRER_HOSTS.some((d) => host === d || host.endsWith(`.${d}`));
}

function read() {
	try {
		return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
	} catch {
		return {};
	}
}

function write(data) {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
	} catch {
		// storage unavailable (private mode etc.)
	}
}

/** Call once per page load. Records a touch only when the visit comes from outside. */
export function captureTouch() {
	if (typeof window === "undefined") return;

	const params = new URLSearchParams(window.location.search);
	const utm = {};
	for (const k of UTM_KEYS) {
		const v = params.get(k);
		if (v) utm[k] = v.slice(0, 120);
	}
	const hasGclid = params.has("gclid") || params.has("gbraid") || params.has("wbraid");
	// Ad clicks from Meta, TikTok and Snapchat carry their own click ids.
	const socialClick = params.has("fbclid") ? "meta" : params.has("ttclid") ? "tiktok" : params.has("ScCid") || params.has("sccid") ? "snapchat" : "";
	const refHost = hostOf(document.referrer);
	const externalReferrer = refHost && !isIgnoredHost(refHost) ? refHost : "";

	// Internal navigation or return from payment: not a new touch.
	if (!externalReferrer && !Object.keys(utm).length && !hasGclid && !socialClick) {
		const data = read();
		if (!data.first) {
			// First ever page with no referrer = direct visit.
			const touch = makeTouch("", utm, false);
			write({ ...data, first: touch, last: touch });
		}
		return;
	}

	const touch = makeTouch(externalReferrer, utm, hasGclid, socialClick);
	const data = read();
	const firstExpired =
		!data.first?.ts || Date.now() - data.first.ts > FIRST_TOUCH_DAYS * 864e5;
	write({ ...data, first: firstExpired ? touch : data.first, last: touch });
}

function makeTouch(referrerHost, utm, hasGclid, socialClick = "") {
	return {
		ts: Date.now(),
		referrer: referrerHost, // host only, never the full URL
		landing_page: window.location.pathname, // no query string (may hold personal data)
		...utm,
		gclid: hasGclid || undefined,
		social_click: socialClick || undefined,
	};
}

/** Records the article CTA a visitor clicked (data-cta attributes). */
export function captureCtaClick(el) {
	const cta = {
		ts: Date.now(),
		article_slug: el.getAttribute("data-article-slug") || "",
		service_id: el.getAttribute("data-service-id") || "",
		position: el.getAttribute("data-position") || "",
		page: window.location.pathname,
	};
	write({ ...read(), cta });

	window.dataLayer = window.dataLayer || [];
	window.dataLayer.push({
		event: "cta_click",
		cta_article_slug: cta.article_slug,
		cta_service_id: cta.service_id,
		cta_position: cta.position,
	});
}

/** Classifies a touch into a channel (mirrors the Laravel-side rules). */
export function classifyChannel(touch) {
	if (!touch) return "direct";
	const src = (touch.utm_source || "").toLowerCase();
	const med = (touch.utm_medium || "").toLowerCase();
	const ref = touch.referrer || "";
	if (touch.social_click || ["paid_social", "paidsocial", "social_paid", "paid-social", "cpm"].includes(med)) return "paid_social";
	if (touch.gclid || ["cpc", "ppc", "paid", "paidsearch"].includes(med)) return "paid";
	if (med === "email" || src === "newsletter") return "email";
	if (src.includes("chatgpt") || ref.includes("chatgpt.com") || ref.includes("chat.openai.com")) return "ai_chatgpt";
	if (ref.includes("gemini.google.com")) return "ai_gemini";
	if (/perplexity\.ai|copilot\.microsoft\.com|claude\.ai/.test(ref)) return "ai_other";
	if (/(^|\.)google\./.test(ref)) return "organic_google";
	if (ref.endsWith("bing.com")) return "organic_bing";
	if (/yandex\.|duckduckgo\.com|yahoo\./.test(ref)) return "organic_other";
	if (/instagram\.com|tiktok\.com|(^|\.)x\.com|twitter\.com|facebook\.com|snapchat\.com/.test(ref)) return "social";
	if (med === "partner") return "partner";
	if (ref || src) return "referral";
	return "direct";
}

function gaClientId() {
	const m = document.cookie.match(/(?:^|;\s*)_ga=GA\d\.\d\.(\d+\.\d+)/);
	return m ? m[1] : "";
}

/**
 * Payload to send with every booking request so Laravel can store it in
 * booking_attributions. Example: body: JSON.stringify({ ...payload, attribution: getAttributionPayload() })
 */
export function getAttributionPayload() {
	if (typeof window === "undefined") return null;
	const data = read();
	return {
		first_touch: data.first ? { ...data.first, channel: classifyChannel(data.first) } : null,
		last_touch: data.last ? { ...data.last, channel: classifyChannel(data.last) } : null,
		cta: data.cta || null,
		ga_client_id: gaClientId(),
		device: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop",
	};
}
