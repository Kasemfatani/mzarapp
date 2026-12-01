import { Star } from "lucide-react";
import { API_BASE_URL_NEW } from "@/lib/apiConfig";
import s from "./reviews.module.css";

async function getReviews(id, lang) {
	try {
		const res = await fetch(`${API_BASE_URL_NEW}/landing/packages/reviews?package_id=${id}&limit=12`, {
			headers: { lang },
			next: { revalidate: 600 },
		});
		if (!res.ok) return null;
		const json = await res.json();
		return json?.status ? json.data : null;
	} catch {
		return null;
	}
}

function Stars({ value, size = 16 }) {
	return (
		<span className={s.stars} aria-hidden="true">
			{[1, 2, 3, 4, 5].map((i) => (
				<Star key={i} width={size} height={size} className={i <= Math.round(value) ? s.on : s.off} />
			))}
		</span>
	);
}

/**
 * Real customer reviews of an experience: the average and count of every customer star rating, and the
 * written reviews an admin approved. Nothing is shown (and no markup is emitted) when there are none.
 */
export default async function ExperienceReviews({ id, lang = "ar", name, url, image, embedded = false }) {
	const data = await getReviews(id, lang);
	if (!data || !data.count || !data.average) return null;
	const isAr = lang === "ar";
	const nf = new Intl.NumberFormat(isAr ? "ar-SA-u-nu-latn" : "en", { maximumFractionDigits: 1 });
	const fmtDate = (d) =>
		d
			? new Intl.DateTimeFormat(isAr ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB", { month: "long", year: "numeric" }).format(new Date(d))
			: "";
	const reviews = Array.isArray(data.reviews) ? data.reviews : [];

	// Product markup with the real aggregate (and the approved reviews shown on the page).
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "Product",
		name,
		...(url ? { url } : {}),
		...(image ? { image } : {}),
		brand: { "@id": "https://www.mzarapp.com#organization" },
		aggregateRating: {
			"@type": "AggregateRating",
			ratingValue: data.average,
			reviewCount: data.count,
			bestRating: 5,
			worstRating: 1,
		},
		...(reviews.length
			? {
					review: reviews.slice(0, 5).map((r) => ({
						"@type": "Review",
						reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
						author: { "@type": "Person", name: r.name || (isAr ? "ضيف مزار" : "Mzar guest") },
						...(r.date ? { datePublished: r.date } : {}),
						reviewBody: r.text,
					})),
				}
			: {}),
	};

	return (
		<section className={embedded ? s.embedded : s.wrap} dir={isAr ? "rtl" : "ltr"} aria-labelledby={`reviews-${id}`} id="reviews">
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
			<h2 id={`reviews-${id}`} className={s.title}>
				{isAr ? "آراء ضيوف التجربة" : "What guests say"}
			</h2>
			<div className={s.summary}>
				<strong className={s.avg}>{nf.format(data.average)}</strong>
				<div>
					<Stars value={data.average} size={20} />
					<p className={s.count}>
						{isAr
							? `من ${nf.format(data.count)} تقييم من ضيوف حضروا التجربة`
							: `from ${nf.format(data.count)} ratings by guests who took this experience`}
					</p>
				</div>
			</div>
			{reviews.length ? (
				<ul className={s.list}>
					{reviews.map((r) => (
						<li key={r.id} className={s.card}>
							<div className={s.cardHead}>
								<Stars value={r.rating} />
								<span className={s.meta}>
									{r.name || (isAr ? "ضيف مزار" : "Mzar guest")}
									{r.date ? ` · ${fmtDate(r.date)}` : ""}
								</span>
							</div>
							<p className={s.text}>{r.text}</p>
						</li>
					))}
				</ul>
			) : null}
		</section>
	);
}
