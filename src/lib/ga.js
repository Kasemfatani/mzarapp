// GA4 helpers. The GA4 property receives page views through the Google tag (AW-16518722477,
// linked to G-3ZGY9ZZPE7). Funnel events pushed to the dataLayer had no GA4 tag in GTM, so they
// never reached GA4: they are sent here with gtag. Purchases are sent by the server once ClickPay
// confirms the payment (Measurement Protocol), so they are not sent from the browser.

export const GA4_ID = "G-3ZGY9ZZPE7";

const FORWARD = new Set([
	"view_item",
	"add_to_cart",
	"begin_checkout",
	"content_view",
	"article_view",
	"cta_click",
	"whatsapp_contact_selected",
	"generate_lead",
]);

function cookie(raw, name) {
	const m = String(raw || "").match(new RegExp(`(?:^|;\\s*)${name.replace(/[.$]/g, "\\$&")}=([^;]*)`));
	return m ? decodeURIComponent(m[1]) : "";
}

/**
 * GA4 client and session ids from the visitor's cookies (browser or a request's Cookie header).
 * _ga = GA1.1.<client id>; _ga_<stream> = GS1.1.<session>.… or GS2.1.s<session>$o…
 */
export function gaIdsFromCookies(raw) {
	const ga = cookie(raw, "_ga");
	const cm = ga.match(/^GA\d\.\d\.(\d{1,12}\.\d{1,12})$/);
	const gs = cookie(raw, `_ga_${GA4_ID.slice(2)}`);
	const sm = gs.match(/^GS1\.\d\.(\d{6,12})\./) || gs.match(/^GS2\.\d\.s(\d{6,12})/);
	return { ga_client_id: cm ? cm[1] : "", ga_session_id: sm ? sm[1] : "" };
}

export function gaIds() {
	if (typeof document === "undefined") return { ga_client_id: "", ga_session_id: "" };
	return gaIdsFromCookies(document.cookie);
}

/** Query string fragment for API calls that start a payment (empty values left out). */
export function gaQuery() {
	const ids = gaIds();
	const q = new URLSearchParams();
	if (ids.ga_client_id) q.set("ga_client_id", ids.ga_client_id);
	if (ids.ga_session_id) q.set("ga_session_id", ids.ga_session_id);
	return q.toString();
}

/** Send a dataLayer funnel event to GA4 too. */
export function forwardToGa4(obj) {
	if (typeof window === "undefined" || !obj || !FORWARD.has(obj.event)) return;
	if (typeof window.gtag !== "function") return;
	const { event, ecommerce, ...rest } = obj;
	const params = { ...rest, send_to: GA4_ID };
	if (ecommerce && typeof ecommerce === "object") Object.assign(params, ecommerce);
	// Drop GTM's own bookkeeping keys and anything GA4 cannot take as a parameter.
	for (const k of Object.keys(params)) {
		const v = params[k];
		if (v === undefined || k.startsWith("gtm") || (typeof v === "object" && v !== null && k !== "items")) delete params[k];
	}
	try {
		window.gtag("event", event, params);
	} catch {}
}
