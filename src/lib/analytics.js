import { forwardToGa4 } from "./ga";
// ---------------------------------------------------------------------------
// Experience type names, used as the product category everywhere (GA4, Google Ads,
// Meta, TikTok) so audiences can be built per type of experience.
// ---------------------------------------------------------------------------
const TYPE_NAMES = { 1: "private_tour", 2: "holy_mosque_tour", 3: "bus_tour" };
export function experienceTypeName(type) {
	return TYPE_NAMES[Number(type)] || (type != null && type !== "" ? String(type) : "experience");
}

// The site's own Meta pixel. GTM sends the funnel to a second pixel without product details;
// this one gets every step with the experience id, name, type and value.
const META_PIXEL_ID = "985385120627401";
const META_EVENTS = { view_item: "ViewContent", add_to_cart: "AddToCart", begin_checkout: "InitiateCheckout", purchase: "Purchase" };
const TIKTOK_EVENTS = { view_item: "ViewContent", add_to_cart: "AddToCart", begin_checkout: "InitiateCheckout", purchase: "CompletePayment" };

function eventId(name, id) {
	return `${name}_${id || "x"}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

/** Same funnel step with full product details to Meta and TikTok (when their scripts are on the page). */
function mirrorToAdPixels(gaEvent, { id, name, category, value, currency = "SAR", quantity = 1 }, opts = {}) {
	if (typeof window === "undefined") return;
	const contentId = String(id ?? "");
	try {
		if (!opts.skipMeta && typeof window.fbq === "function" && META_EVENTS[gaEvent]) {
			window.fbq(
				"trackSingle",
				META_PIXEL_ID,
				META_EVENTS[gaEvent],
				{ content_ids: [contentId], content_type: "product", content_name: name || "", content_category: category, value: Number(value) || 0, currency, num_items: quantity },
				{ eventID: eventId(gaEvent, contentId) },
			);
		}
	} catch {}
	try {
		if (!opts.skipTikTok && window.ttq && typeof window.ttq.track === "function" && TIKTOK_EVENTS[gaEvent]) {
			window.ttq.track(
				TIKTOK_EVENTS[gaEvent],
				{ contents: [{ content_id: contentId, content_type: "product", content_name: name || "", content_category: category, quantity, price: Number(value) || 0 }], value: Number(value) || 0, currency },
				{ event_id: eventId(gaEvent, contentId) },
			);
		}
	} catch {}
}

/** Reading signals (articles and landmark pages) for content-interest audiences. */
export function trackContentView({ kind, title, category, slug }) {
	if (typeof window === "undefined") return;
	pushDataLayer({ event: "content_view", content_kind: kind, content_title: title || "", content_category: category || "", content_slug: slug || "" });
	try {
		if (typeof window.fbq === "function") window.fbq("trackSingleCustom", META_PIXEL_ID, kind === "landmark" ? "ViewLandmark" : "ViewArticle", { content_name: title || "", content_category: category || "" });
	} catch {}
	try {
		if (window.ttq && typeof window.ttq.track === "function") window.ttq.track(kind === "landmark" ? "ViewLandmark" : "ViewArticle", { content_name: title || "", content_category: category || "" });
	} catch {}
}

export function pushDataLayer(obj) {
	if (typeof window === "undefined") return;
	window.dataLayer = window.dataLayer || [];
	window.dataLayer.push(obj);
	forwardToGa4(obj);
}

/**
 * Track a support-line selection from a WhatsApp contact modal.
 * The event name is the conversion signal; line and number identify the
 * selected WhatsApp destination.
 */
export function trackWhatsAppContactSelected({ line, number, source }) {
	if (typeof window === "undefined") return;

	pushDataLayer({
		event: "whatsapp_contact_selected",
		whatsapp_line: line,
		whatsapp_number: String(number),
		whatsapp_source: source,
	});
}

/**
 * Track a GA4 view_item ecommerce event.
 * Required: id, name, start_price (number). Other fields optional.
 */
export function trackViewItem({
	id,
	type,
	city,
	name,
	rating,
	start_price,
	currency = "SAR",
}) {
	const price = Number(start_price) || 0;
	const category = experienceTypeName(type);
	const item = {
		item_id: String(id),
		item_name: name || "",
		item_brand: "Mzar",
		item_category: category,
		item_category2: city || undefined,
		// include both a GA4-recognized field and a custom field for location
		// location_id: city || undefined,
		//	item_location: city || undefined, // custom; configure GA4 if you want to report on it
		price,
		//	rating: rating ?? undefined, // custom property on item
	};

	// Reset ecommerce then push event (per your guide)
	pushDataLayer({ ecommerce: null });
	pushDataLayer({
		event: "view_item",
		experience_type: category,
		experience_city: city || undefined,
		ecommerce: {
			currency,
			value: price,
			items: [item],
		},
	});
	mirrorToAdPixels("view_item", { id, name, category, value: price, currency });
}

// add: track add_to_cart event
export function trackAddToCart({
	busData,
	finalTotal = 0,
	
	currency = "SAR",
}) {
	if (typeof window === "undefined") return;
	const price = Number(finalTotal) || 0;
	const category = experienceTypeName(busData?.type);
	const item = {
		item_id: String(busData?.id ?? ""),
		item_name: busData?.name ?? "",
		item_brand: "Mzar",
		item_category: category,
		price,
		quantity: 1,
	};

	pushDataLayer({ ecommerce: null });
	pushDataLayer({
		event: "add_to_cart",
		experience_type: category,
		ecommerce: {
			currency,
			value: price,
			items: [item],
		},
	});
	mirrorToAdPixels("add_to_cart", { id: busData?.id, name: busData?.name, category, value: price, currency });
}


// change this event to begin_checkout
export function trackBeginCheckout({
	busData,
	finalTotal,
	promoCode,
	quantity = 1,
	currency = "SAR",
}) {
	if (typeof window === "undefined") return;
	const price = Number(finalTotal) || 0;
	const category = experienceTypeName(busData?.type);
	const item = {
		item_id: String(busData?.id ?? ""),
		item_name: busData?.name ?? "",
		item_brand: "Mzar",
		item_category: category,
		price,
		quantity,
		// include coupon if provided
		coupon: promoCode || undefined,
	};

	pushDataLayer({ ecommerce: null });
	pushDataLayer({
		event: "begin_checkout",
		experience_type: category,
		ecommerce: {
			currency,
			value: price,
			items: [item],
		},
	});
	mirrorToAdPixels("begin_checkout", { id: busData?.id, name: busData?.name, category, value: price, currency, quantity });
}

// Add purchase tracking
export function trackPurchase({
	transaction_id,
	value = 0,
	tax = 0,
	currency = "SAR",
	coupon,
	items = [], // array of { item_id, item_name, price, quantity, coupon? }
}) {
	if (typeof window === "undefined") return;
	pushDataLayer({ ecommerce: null });
	pushDataLayer({
		event: "purchase",
		ecommerce: {
			transaction_id: transaction_id || undefined,
			value: Number(value) || 0,
			tax: Number(tax) || 0,
			currency,
			coupon: coupon || undefined,
			items,
		},
	});
	// GTM already sends Purchase to the site pixel on these success pages (by URL),
	// and TikTok CompletePayment on the Grand Mosque and private-tour ones: avoid counting twice.
	const path = window.location.pathname;
	const first = items[0] || {};
	mirrorToAdPixels(
		"purchase",
		{ id: first.item_id, name: first.item_name, category: first.item_category, value, currency, quantity: Number(first.quantity) || 1 },
		{ skipMeta: /book-(haram|path|tour)-success/.test(path), skipTikTok: /book-(haram|path)-success/.test(path) },
	);
}
