import { pick as mzPick, dirOf as mzDir, intlFor as mzIntl } from "@/i18n/locales";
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
	const nf = new Intl.NumberFormat(mzIntl(lang, "ar-SA-u-nu-latn", "en"), { maximumFractionDigits: 1 });
	const fmtDate = (d) =>
		d
			? new Intl.DateTimeFormat(mzIntl(lang, "ar-SA-u-ca-gregory-nu-latn", "en-GB"), { month: "long", year: "numeric" }).format(new Date(d))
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
						author: { "@type": "Person", name: r.name || (mzPick(lang, { ar: "ضيف مزار", en: "Mzar guest", fr: "Visiteur Mzar", tr: "Mzar misafiri", ur: "مزار کا مہمان", ms: "Tetamu Mzar", ru: "Гость Mzar" })) },
						...(r.date ? { datePublished: r.date } : {}),
						reviewBody: r.text,
					})),
				}
			: {}),
	};

	return (
		<section className={embedded ? s.embedded : s.wrap} dir={mzDir(lang)} aria-labelledby={`reviews-${id}`} id="reviews">
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
			<h2 id={`reviews-${id}`} className={s.title}>
				{mzPick(lang, { ar: "آراء ضيوف التجربة", en: "What guests say", fr: "Ce qu'en disent les visiteurs", tr: "Misafirler ne diyor", ur: "مہمان کیا کہتے ہیں", ms: "Kata tetamu", ru: "Что говорят гости" })}
			</h2>
			<div className={s.summary}>
				<strong className={s.avg}>{nf.format(data.average)}</strong>
				<div>
					<Stars value={data.average} size={20} />
					<p className={s.count}>
						{mzPick(lang, { ar: `من ${nf.format(data.count)} تقييم من ضيوف حضروا التجربة`, en: `from ${nf.format(data.count)} ratings by guests who took this experience`, fr: `sur ${nf.format(data.count)} évaluations de visiteurs ayant vécu cette expérience`, tr: `bu deneyimi yaşayan misafirlerin ${nf.format(data.count)} değerlendirmesinden`, ur: `یہ تجربہ کرنے والے مہمانوں کی ${nf.format(data.count)} ریٹنگز سے`, ms: `daripada ${nf.format(data.count)} penilaian oleh tetamu yang menyertai pengalaman ini`, ru: `по ${nf.format(data.count)} оценкам гостей, побывавших на программе` })}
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
									{r.name || (mzPick(lang, { ar: "ضيف مزار", en: "Mzar guest", fr: "Visiteur Mzar", tr: "Mzar misafiri", ur: "مزار کا مہمان", ms: "Tetamu Mzar", ru: "Гость Mzar" }))}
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
