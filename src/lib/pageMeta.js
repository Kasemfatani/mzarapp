import { API_BASE_URL_NEW } from "@/lib/apiConfig";

/**
 * The search title and description approved in the growth dashboard for a page (landmark and experience
 * pages), or null. Kept for 5 minutes; any failure falls back to the page's built-in title.
 */
export async function getApprovedMeta(path) {
	try {
		const res = await fetch(`${API_BASE_URL_NEW}/landing/page-meta?path=${encodeURIComponent(path)}`, {
			next: { revalidate: 300 },
		});
		if (!res.ok) return null;
		const json = await res.json();
		const d = json?.data;
		return d?.meta_title ? { title: String(d.meta_title), description: d.meta_description ? String(d.meta_description) : null } : null;
	} catch {
		return null;
	}
}
