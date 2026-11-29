// Shared cache tags for blog articles (used by the blog page and /api/revalidate).

export function safeDecode(value) {
	try {
		return decodeURIComponent(value || "");
	} catch {
		return value || "";
	}
}

export const BLOGS_TAG = "blogs";

export function blogTag(slug) {
	return `blog:${safeDecode(slug)}`;
}
