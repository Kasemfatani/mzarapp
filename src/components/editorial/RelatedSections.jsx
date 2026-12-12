import { pick as mzPick } from "@/i18n/locales";
import { experiencePath, realRating, perPersonPrice } from "@/lib/experiences";
import Image from "next/image";
import { Clock, Star } from "lucide-react";
import s from "./editorial.module.css";
import { mediaUrl, formatDate } from "./content";

/** Related articles, rendered on the server so the internal links are in the HTML. */
export function RelatedArticles({ items = [], lang, BLOG_URL }) {
	const isAr = lang === "ar";
	const list = items.filter((a) => a && a.slug && a.title).slice(0, 3);
	if (!list.length) return null;
	return (
		<section className={s.section} aria-labelledby="mz-related-title">
			<h2 id="mz-related-title" className={s.sectionTitle}>
				{mzPick(lang, { ar: "مقالات ذات صلة", en: "Related articles", fr: "Articles associés", tr: "İlgili makaleler", ur: "متعلقہ مضامین", ms: "Artikel berkaitan", ru: "Похожие статьи" })}
			</h2>
			<div className={s.relatedGrid}>
				{list.map((a) => {
					const href = `/${lang}/blog/${encodeURIComponent(decodeURIComponentSafe(a.slug))}`;
					const img = mediaUrl(a.featuredImage, BLOG_URL);
					return (
						<a key={a.slug} href={href} className={s.card} data-related="article">
							<div className={s.cardMedia}>
								{img ? (
									<Image
								unoptimized={Boolean(process.env.BLOG_FIXTURES_DIR)}
										src={img}
										alt=""
										fill
										sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
										loading="lazy"
									/>
								) : null}
							</div>
							<div className={s.cardBody}>
								<h3 className={s.cardTitle}>{a.title}</h3>
								<p className={s.cardMeta}>
									{a.readTime ? (
										<>
											<Clock width={14} height={14} aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px" }} />{" "}
											{a.readTime} {mzPick(lang, { ar: "دقائق قراءة", en: "min read", fr: "min de lecture", tr: "dk okuma", ur: "منٹ کی پڑھائی", ms: "minit bacaan", ru: "мин чтения" })}
										</>
									) : null}
									{a.readTime && a.createdAt ? " · " : null}
									{a.createdAt ? formatDate(a.createdAt, lang) : null}
								</p>
							</div>
						</a>
					);
				})}
			</div>
		</section>
	);
}

/** Generic card grid (e.g. nearby landmarks): items { href, title, image, meta }. */
export function RelatedLinks({ title, items = [], index = 0 }) {
	const list = items.filter((a) => a && a.href && a.title).slice(0, 6);
	if (!list.length) return null;
	return (
		<section className={s.section} aria-labelledby={`mz-related-links-${index}`}>
			<h2 id={`mz-related-links-${index}`} className={s.sectionTitle}>
				{title}
			</h2>
			<div className={s.relatedGrid}>
				{list.map((a) => (
					<a key={a.href} href={a.href} className={s.card} data-related="link">
						<div className={s.cardMedia}>
							{a.image ? (
								<Image
									unoptimized={Boolean(process.env.BLOG_FIXTURES_DIR)}
									src={a.image}
									alt=""
									fill
									sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
									loading="lazy"
								/>
							) : null}
						</div>
						<div className={s.cardBody}>
							<h3 className={s.cardTitle}>{a.title}</h3>
							{a.meta ? <p className={s.cardMeta}>{a.meta}</p> : null}
						</div>
					</a>
				))}
			</div>
		</section>
	);
}

function decodeURIComponentSafe(v) {
	try {
		return decodeURIComponent(v);
	} catch {
		return v;
	}
}

const SAR_RATE = 3.75;

/** Mzar experiences the editor linked to this article (blog.relatedTrips). Hidden when none. */
export function RelatedExperiences({ trips = [], lang, isSaudi = true, slug }) {
	const isAr = lang === "ar";
	if (!trips.length) return null;
	const currency = isSaudi ? (mzPick(lang, { ar: "ريال", en: "SAR", fr: "SAR", tr: "SAR", ur: "ریال", ms: "SAR", ru: "SAR" })) : mzPick(lang, { ar: "دولار", en: "USD", fr: "USD", tr: "USD", ur: "ڈالر", ms: "USD", ru: "USD" });
	return (
		<section id="related-experiences" className={s.section} aria-labelledby="mz-exp-title">
			<h2 id="mz-exp-title" className={s.sectionTitle}>
				{mzPick(lang, { ar: "تجارب مزار المرتبطة بهذا المقال", en: "Mzar experiences related to this article", fr: "Expériences Mzar liées à cet article", tr: "Bu makaleyle ilgili Mzar deneyimleri", ur: "اس مضمون سے متعلق مزار کے تجربات", ms: "Pengalaman Mzar berkaitan artikel ini", ru: "Программы Mzar по теме статьи" })}
			</h2>
			<div className={s.relatedGrid}>
				{trips.map((t) => {
					// Per person, like the experience cards (vehicle routes: vehicle price ÷ 4).
					const raw = perPersonPrice(t);
					const price = raw > 0 ? (isSaudi ? raw : Math.ceil(raw / SAR_RATE)) : null;
					return (
						<a
							key={t.id}
							href={experiencePath(t.id, lang)}
							className={s.card}
							data-related="experience"
							data-cta="article"
							data-article-slug={slug || undefined}
							data-position="related-experience"
							data-service-id={t.id}
						>
							<div className={s.cardMedia}>
								{t.image ? (
									// Trip images can come from several hosts, so a plain lazy <img>.
									// eslint-disable-next-line @next/next/no-img-element
									<img src={t.image} alt="" loading="lazy" decoding="async" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
								) : null}
							</div>
							<div className={s.cardBody}>
								<h3 className={s.cardTitle}>{t.name}</h3>
								<p className={s.cardMeta}>
									{price ? (
										<>
											{mzPick(lang, { ar: "ابتداءً من", en: "From", fr: "À partir de", tr: "Başlangıç", ur: "شروع از", ms: "Dari", ru: "От" })} {price.toFixed(0)} {currency}
										</>
									) : null}
									{price && t.duration ? " · " : null}
									{t.duration || null}
									{realRating(t.rating, t.rating_count) ? (
										<>
											{" · "}
											<Star width={13} height={13} aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px", fill: "currentColor" }} />{" "}
											{t.rating}
										</>
									) : null}
								</p>
							</div>
						</a>
					);
				})}
			</div>
		</section>
	);
}
