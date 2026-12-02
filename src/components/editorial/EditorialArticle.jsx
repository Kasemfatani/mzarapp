import Image from "next/image";
import { Calendar, Clock, Eye, RefreshCw, Plus, Compass } from "lucide-react";
import { editorialFont, quranFont, quranBracketsFont } from "@/fonts/editorialFont.generated";
import { getFacts } from "@/components/facts/factsData";
import s from "./editorial.module.css";
import { ArticleBody } from "./ArticleBody";
import { Toc } from "./Toc";
import { ShareTools } from "./ShareTools";
import { ProgressAndTop, ReadingControls, ReadingPrefsScript } from "./ReadingTools";
import ContentTracker from "./ContentTracker";
import { ArticleEnhancements } from "./ArticleEnhancements";
import { RelatedArticles, RelatedExperiences, RelatedLinks } from "./RelatedSections";
import {
	articleHtml,
	countH2,
	formatCount,
	formatDate,
	mediaUrl,
	outline,
	splitForCta,
	stripTags,
} from "./content";

const ROOT_ID = "mz-article";
const BODY_ID = "article-body";

function Breadcrumbs({ lang, title, parent, homeHref }) {
	const isAr = lang === "ar";
	return (
		<nav className={s.breadcrumbs} aria-label={isAr ? "مسار التنقل" : "Breadcrumb"}>
			<ol>
				<li>
					<a href={homeHref || `/${lang}`}>{parent?.home || (isAr ? "الرئيسية" : "Home")}</a>
				</li>
				<li className={s.crumbSep} aria-hidden="true">
					/
				</li>
				<li>
					<a href={parent?.href || `/${lang}/blogs`}>{parent?.label || (isAr ? "المقالات" : "Articles")}</a>
				</li>
				<li className={s.crumbSep} aria-hidden="true">
					/
				</li>
				<li aria-current="page" title={title}>
					{title}
				</li>
			</ol>
		</nav>
	);
}

function InlineCta({ isAr, slug, href }) {
	return (
		<aside className={`${s.inlineCta} ${s.noPrint}`} aria-label={isAr ? "تجارب مزار" : "Mzar experiences"}>
			<div>
				<p className={s.ctaTitle}>
					{isAr ? "هل ترغب في زيارة هذا المعلم بنفسك؟" : "Would you like to visit this landmark yourself?"}
				</p>
				<p>
					{isAr
						? "من القراءة إلى التجربة الحية مع مرشدين معتمدين."
						: "From reading to a living experience, with licensed guides."}
				</p>
			</div>
			<a
				className={s.btn}
				href={href}
				data-cta="article"
				data-article-slug={slug}
				data-position="inline-related"
			>
				{isAr ? "استكشف التجارب" : "Explore experiences"}
				<Compass width={18} height={18} aria-hidden="true" />
			</a>
		</aside>
	);
}

function Faq({ items, isAr, title }) {
	if (!items.length) return null;
	return (
		<section id="faq" className={s.section} aria-labelledby="mz-faq-title">
			<h2 id="mz-faq-title" className={s.sectionTitle}>
				{title || (isAr ? "أسئلة شائعة" : "Frequently asked questions")}
			</h2>
			<div className={s.faq}>
				{items.map((f, i) => (
					<details key={i} data-faq={i} open={i === 0}>
						<summary>
							<h3>{f.q}</h3>
							<Plus className={s.faqIcon} aria-hidden="true" />
						</summary>
						<div className={s.faqAnswer}>{f.a}</div>
					</details>
				))}
			</div>
		</section>
	);
}

function FinalCta({ lang, slug }) {
	const isAr = lang === "ar";
	const facts = getFacts(lang);
	// Verified figures from the facts page (single source of truth), not hardcoded.
	const pick = (i) => facts.numbers?.[i];
	const stats = [pick(0), pick(1), pick(4)].filter(Boolean);
	return (
		<section className={`${s.finalCta} ${s.noPrint}`} aria-labelledby="mz-final-title">
			<div className={s.container}>
				<div className={s.finalCtaRow}>
					<div>
						<h2 id="mz-final-title">
							{isAr ? "القراءة بداية الرحلة… والتجربة تكملها" : "Reading starts the journey. The visit completes it."}
						</h2>
						<p>
							{isAr
								? "عِش المكان الذي قرأت عنه مع مزار، في جولات إثرائية بإرشاد معتمد."
								: "Experience the place you just read about with Mzar, on enrichment tours with licensed guides."}
						</p>
					</div>
					<a
						className={s.btn}
						href={`/${lang}/all-trips`}
						data-cta="article"
						data-article-slug={slug}
						data-position="final"
					>
						{isAr ? "ابدأ رحلتك مع مزار" : "Start your journey with Mzar"}
						<Compass width={18} height={18} aria-hidden="true" />
					</a>
				</div>
				{stats.length ? (
					<>
						<dl className={s.stats}>
							{stats.map(([value, label]) => (
								<div key={label}>
									<dt>{label}</dt>
									<dd>
										<bdi dir="ltr">{value}</bdi>
									</dd>
								</div>
							))}
						</dl>
						{facts.numbersNote ? <p className={s.statsNote}>{facts.numbersNote}</p> : null}
					</>
				) : null}
			</div>
		</section>
	);
}

/**
 * Global editorial article template — every article, every language.
 * Server component: all content, headings, links and schema are in the HTML;
 * client islands only add progress, TOC highlighting, share, font size and analytics.
 */
export default function EditorialArticle({
	lang,
	blog,
	slug,
	BLOG_URL,
	canonical,
	related = [],
	trips = [],
	isSaudi = true,
	// Reuse for other editorial pages (e.g. landmark pages):
	crumbParent = null, // { href, label, home }
	homeHref = null,
	dir = null, // "rtl" | "ltr" override for languages other than ar/en
	relatedSections = null, // [{ title, items: [{ href, title, image, meta }] }] instead of related articles
	countView = true,
	afterBody = null, // extra block after the text, before the FAQ (landmark pages: routes + app features)
	tripsInBody = false,
	contentKind = "article", // "article" | "landmark" — for interest audiences // afterBody already lists the experiences (with id="related-experiences")
}) {
	const isAr = lang === "ar";
	// Booking pages exist in ar/en only: links from other languages go to the nearest of the two.
	const siteLang = lang === "ar" || lang === "en" ? lang : dir === "rtl" ? "ar" : "en";
	const title = blog.h1 || blog.title || "";
	const html = articleHtml(blog, BLOG_URL);
	const { ids, toc, sources } = outline(html);
	const [first, second] = splitForCta(html);
	const firstH2 = countH2(first);

	const faq = Array.isArray(blog.faq) ? blog.faq.filter((f) => f && f.q && f.a) : [];
	const tocItems = faq.length
		? [...toc, { id: "faq", label: blog.faqTitle || (isAr ? "أسئلة شائعة" : "Frequently asked questions") }]
		: toc;

	// Intro: the subtitle, else the excerpt — skipped when it just repeats the opening paragraph.
	const firstP = stripTags((html.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i) || [])[1] || "");
	const introCandidate = stripTags(blog.subtitle || blog.excerpt || "");
	const intro =
		introCandidate && !firstP.startsWith(introCandidate.slice(0, 60)) ? introCandidate : "";

	const published = formatDate(blog.createdAt, lang);
	const updated =
		blog.updatedAt && String(blog.updatedAt).slice(0, 10) !== String(blog.createdAt).slice(0, 10)
			? formatDate(blog.updatedAt, lang)
			: "";
	const views = formatCount(blog.views, lang);
	const hero = mediaUrl(blog.featuredImage, BLOG_URL);
	const category = typeof blog.category === "string" ? blog.category : blog.category?.name;
	const hasTrips = trips.length > 0 || tripsInBody;

	return (
		<article
			id={ROOT_ID}
			lang={lang}
			dir={dir || (isAr ? "rtl" : "ltr")}
			className={`${s.root} ${editorialFont.variable} ${quranFont.variable} ${quranBracketsFont.variable}`}
		>
			<ReadingPrefsScript />
			<ContentTracker kind={contentKind} title={title} category={category || crumbParent?.label || ""} slug={blog.slug || ""} />
			<a className={s.skip} href={`#${BODY_ID}`}>
				{isAr ? "انتقل إلى نص المقال" : "Skip to article"}
			</a>
			<ProgressAndTop isAr={isAr} />

			<div className={s.container}>
				<header className={s.header}>
					<div className={s.headerInner}>
						<Breadcrumbs lang={lang} title={title} parent={crumbParent} homeHref={homeHref} />
						{category ? <span className={s.category}>{category}</span> : null}
						<h1 className={s.title}>{title}</h1>
						{intro ? <p className={s.intro}>{intro}</p> : null}
						<div className={s.meta}>
							{published ? (
								<span>
									<Calendar aria-hidden="true" />
									<span className={s.srOnly}>{isAr ? "تاريخ النشر:" : "Published:"}</span>
									<time dateTime={blog.createdAt}>{published}</time>
								</span>
							) : null}
							{updated ? (
								<span>
									<RefreshCw aria-hidden="true" />
									{isAr ? "آخر تحديث:" : "Updated:"} <time dateTime={blog.updatedAt}>{updated}</time>
								</span>
							) : null}
							{blog.readTime ? (
								<span>
									<Clock aria-hidden="true" />
									{blog.readTime} {isAr ? "دقائق قراءة" : "min read"}
								</span>
							) : null}
							{views ? (
								<span>
									<Eye aria-hidden="true" />
									{views} {isAr ? "مشاهدة" : "views"}
								</span>
							) : null}
						</div>
						<div className={s.toolsRow}>
							<ShareTools url={canonical} title={title} isAr={isAr} position="top" />
							<ReadingControls isAr={isAr} rootId={ROOT_ID} />
						</div>
					</div>
				</header>

				{hero ? (
					<figure className={s.hero}>
						<div className={s.heroMedia}>
							<Image
								unoptimized={Boolean(process.env.BLOG_FIXTURES_DIR)}
								src={hero}
								alt={stripTags(blog.caption) || title}
								fill
								priority
								fetchPriority="high"
								sizes="(min-width: 1180px) 1116px, calc(100vw - 40px)"
							/>
						</div>
						{blog.caption ? <figcaption className={s.caption}>{blog.caption}</figcaption> : null}
					</figure>
				) : null}

				<div className={s.layout}>
					<div className={s.main}>
						<div className={s.mobileTocWrap}>
							<Toc items={tocItems} isAr={isAr} variant="mobile" />
						</div>

						<div id={BODY_ID} className={s.body}>
							<ArticleBody html={first} lang={lang} BLOG_URL={BLOG_URL} ids={ids} sources={sources} />
							{second ? (
								<>
									<InlineCta isAr={isAr} slug={blog.slug} href={hasTrips ? "#related-experiences" : `/${siteLang}/all-trips`} />
									<ArticleBody
										html={second}
										lang={lang}
										BLOG_URL={BLOG_URL}
										ids={ids}
										sources={sources}
										offset={firstH2}
									/>
								</>
							) : null}
						</div>

						{afterBody}

						<Faq items={faq} isAr={isAr} title={blog.faqTitle} />

						<div className={`${s.shareEnd} ${s.noPrint}`}>
							<strong>{isAr ? "شارك المقال" : "Share this article"}</strong>
							<ShareTools url={canonical} title={title} isAr={isAr} position="bottom" />
						</div>
					</div>

					{tocItems.length ? (
						<aside className={s.aside}>
							<Toc
								items={tocItems}
								isAr={isAr}
								variant="desktop"
								ctaHref={hasTrips ? "#related-experiences" : `/${siteLang}/all-trips`}
							/>
						</aside>
					) : null}
				</div>

				{tripsInBody ? null : <RelatedExperiences trips={trips} lang={siteLang} isSaudi={isSaudi} />}
				{relatedSections
					? relatedSections.map((sec, i) => <RelatedLinks key={i} index={i} {...sec} />)
					: <RelatedArticles items={related} lang={lang} BLOG_URL={BLOG_URL} />}
			</div>

			<FinalCta lang={siteLang} slug={blog.slug} />

			<ArticleEnhancements
				rootId={ROOT_ID}
				bodyId={BODY_ID}
				slug={countView ? blog.slug : null}
				lang={lang}
				BLOG_URL={BLOG_URL}
				isAr={isAr}
			/>
		</article>
	);
}
