import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { blogTag, BLOGS_TAG } from "@/lib/blogCache";

// Called by Laravel right after an article is approved/published, so the
// change is live immediately instead of after the 5-minute cache window.
//
// POST /api/revalidate
// Header: x-revalidate-secret: <REVALIDATE_SECRET>
// Body:   { "slug": "غار-ثور" }   (omit slug to refresh the blog list only)
export async function POST(request: Request) {
	const secret = process.env.REVALIDATE_SECRET;
	if (!secret) {
		return NextResponse.json(
			{ ok: false, error: "REVALIDATE_SECRET is not configured" },
			{ status: 500 }
		);
	}
	if (request.headers.get("x-revalidate-secret") !== secret) {
		return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
	}

	let slug: string | undefined;
	try {
		const body = await request.json();
		slug = typeof body?.slug === "string" ? body.slug.trim() : undefined;
	} catch {
		slug = undefined;
	}

	revalidateTag(BLOGS_TAG);
	if (slug) {
		revalidateTag(blogTag(slug));
	}

	return NextResponse.json({ ok: true, revalidated: slug ? [BLOGS_TAG, blogTag(slug)] : [BLOGS_TAG] });
}
