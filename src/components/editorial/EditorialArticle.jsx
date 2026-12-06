import { pick as mzPick, dirOf as mzDir } from "@/i18n/locales";
import { getServerLocale } from "@/lib/localeServer";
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
		<nav className={s.breadcrumbs} aria-label={mzPick(lang, { ar: "مسار التنقل", en: "Breadcrumb", fr: "Fil d'Ariane", tr: "Sayfa yolu", ur: "راستہ", ms: "Laluan", ru: "Навигация" })}>
			<ol>
				<li>
					<a href={homeHref || `/${lang}`}>{parent?.home || (mzPick(lang, { ar: "الرئيسية", en: "Home", fr: "Accueil", tr: "Ana sayfa", ur: "ہوم", ms: "Utama", ru: "Главная" }))}</a>
				</li>
				<li className={s.crumbSep} aria-hidden="true">
					/
				</li>
				<li>
					<a href={parent?.href || `/${lang}/blogs`}>{parent?.label || (mzPick(lang, { ar: "المقالات", en: "Articles", fr: "Articles", tr: "Makaleler", ur: "مضامین", ms: "Artikel", ru: "Статьи" }))}</a>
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
	const __loc = getServerLocale();
	return (
		<aside className={`${s.inlineCta} ${s.noPrint}`} aria-label={mzPick(__loc, { ar: "تجارب مزار", en: "Mzar experiences", fr: "Expériences Mzar", tr: "Mzar deneyimleri", ur: "مزار کے تجربات", ms: "Pengalaman Mzar", ru: "Программы Mzar" })}>
			<div>
				<p className={s.ctaTitle}>
					{mzPick(__loc, { ar: "هل ترغب في زيارة هذا المعلم بنفسك؟", en: "Would you like to visit this landmark yourself?", fr: "Vous aimeriez visiter ce lieu ?", tr: "Bu yeri bizzat ziyaret etmek ister misiniz?", ur: "کیا آپ خود اس مقام کی زیارت کرنا چاہیں گے؟", ms: "Ingin melawat tempat ini sendiri?", ru: "Хотите увидеть это место своими глазами?" })}
				</p>
				<p>
					{mzPick(__loc, { ar: "من القراءة إلى التجربة الحية مع مرشدين معتمدين.", en: "From reading to a living experience, with licensed guides.", fr: "De la lecture à l'expérience vécue, avec des guides agréés.", tr: "Okumaktan yaşamaya, lisanslı rehberlerle.", ur: "پڑھنے سے حقیقی تجربے تک، لائسنس یافتہ گائیڈز کے ساتھ۔", ms: "Daripada membaca kepada pengalaman sebenar, bersama pemandu berlesen.", ru: "От чтения — к живому опыту с лицензированными гидами." })}
				</p>
			</div>
			<a
				className={s.btn}
				href={href}
				data-cta="article"
				data-article-slug={slug}
				data-position="inline-related"
			>
				{mzPick(__loc, { ar: "استكشف التجارب", en: "Explore experiences", fr: "Découvrir les expériences", tr: "Deneyimleri keşfedin", ur: "تجربات دیکھیں", ms: "Terokai pengalaman", ru: "Смотреть программы" })}
				<Compass width={18} height={18} aria-hidden="true" />
			</a>
		</aside>
	);
}

function Faq({ items, isAr, title }) {
	const __loc = getServerLocale();
	if (!items.length) return null;
	return (
		<section id="faq" className={s.section} aria-labelledby="mz-faq-title">
			<h2 id="mz-faq-title" className={s.sectionTitle}>
				{title || (mzPick(__loc, { ar: "أسئلة شائعة", en: "Frequently asked questions", fr: "Questions fréquentes", tr: "Sıkça sorulan sorular", ur: "عام سوالات", ms: "Soalan lazim", ru: "Частые вопросы" }))}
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
							{mzPick(lang, { ar: "القراءة بداية الرحلة… والتجربة تكملها", en: "Reading starts the journey. The visit completes it.", fr: "La lecture commence le voyage. La visite le complète.", tr: "Okumak yolculuğu başlatır, ziyaret onu tamamlar.", ur: "پڑھنا سفر کا آغاز ہے، اور زیارت اسے مکمل کرتی ہے۔", ms: "Membaca memulakan perjalanan. Lawatan melengkapkannya.", ru: "Чтение начинает путь. Поездка его завершает." })}
						</h2>
						<p>
							{mzPick(lang, { ar: "عِش المكان الذي قرأت عنه مع مزار، في جولات إثرائية بإرشاد معتمد.", en: "Experience the place you just read about with Mzar, on enrichment tours with licensed guides.", fr: "Découvrez le lieu dont vous venez de lire l'histoire avec Mzar, lors de visites enrichissantes avec des guides agréés.", tr: "Okuduğunuz yeri Mzar ile, lisanslı rehberlerin eşliğinde zenginleştirici turlarda yaşayın.", ur: "جس مقام کے بارے میں آپ نے ابھی پڑھا، اسے مزار کے ساتھ لائسنس یافتہ گائیڈز کے معلوماتی دوروں میں دیکھیں۔", ms: "Alami tempat yang baru anda baca bersama Mzar, dalam lawatan pengayaan dengan pemandu berlesen.", ru: "Посетите место, о котором вы только что прочитали, вместе с Mzar — на познавательных экскурсиях с лицензированными гидами." })}
						</p>
					</div>
					<a
						className={s.btn}
						href={`/${lang}/all-trips`}
						data-cta="article"
						data-article-slug={slug}
						data-position="final"
					>
						{mzPick(lang, { ar: "ابدأ رحلتك مع مزار", en: "Start your journey with Mzar", fr: "Commencez votre voyage avec Mzar", tr: "Yolculuğunuza Mzar ile başlayın", ur: "مزار کے ساتھ اپنا سفر شروع کریں", ms: "Mulakan perjalanan anda bersama Mzar", ru: "Начните путешествие с Mzar" })}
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
	const siteLang = lang === "ar" || lang !== "ar" ? lang : dir === "rtl" ? "ar" : "en";
	const title = blog.h1 || blog.title || "";
	const html = articleHtml(blog, BLOG_URL);
	const { ids, toc, sources } = outline(html);
	const [first, second] = splitForCta(html);
	const firstH2 = countH2(first);

	const faq = Array.isArray(blog.faq) ? blog.faq.filter((f) => f && f.q && f.a) : [];
	const tocItems = faq.length
		? [...toc, { id: "faq", label: blog.faqTitle || (mzPick(lang, { ar: "أسئلة شائعة", en: "Frequently asked questions", fr: "Questions fréquentes", tr: "Sıkça sorulan sorular", ur: "عام سوالات", ms: "Soalan lazim", ru: "Частые вопросы" })) }]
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
			dir={dir || ((mzDir(lang)))}
			className={`${s.root} ${editorialFont.variable} ${quranFont.variable} ${quranBracketsFont.variable}`}
		>
			<ReadingPrefsScript />
			<ContentTracker kind={contentKind} title={title} category={category || crumbParent?.label || ""} slug={blog.slug || ""} />
			<a className={s.skip} href={`#${BODY_ID}`}>
				{mzPick(lang, { ar: "انتقل إلى نص المقال", en: "Skip to article", fr: "Aller à l'article", tr: "Makaleye geç", ur: "مضمون پر جائیں", ms: "Langkau ke artikel", ru: "Перейти к статье" })}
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
									<span className={s.srOnly}>{mzPick(lang, { ar: "تاريخ النشر:", en: "Published:", fr: "Publié :", tr: "Yayımlanma:", ur: "شائع:", ms: "Diterbitkan:", ru: "Опубликовано:" })}</span>
									<time dateTime={blog.createdAt}>{published}</time>
								</span>
							) : null}
							{updated ? (
								<span>
									<RefreshCw aria-hidden="true" />
									{mzPick(lang, { ar: "آخر تحديث:", en: "Updated:", fr: "Mis à jour :", tr: "Güncelleme:", ur: "تازہ کاری:", ms: "Dikemas kini:", ru: "Обновлено:" })} <time dateTime={blog.updatedAt}>{updated}</time>
								</span>
							) : null}
							{blog.readTime ? (
								<span>
									<Clock aria-hidden="true" />
									{blog.readTime} {mzPick(lang, { ar: "دقائق قراءة", en: "min read", fr: "min de lecture", tr: "dk okuma", ur: "منٹ کی پڑھائی", ms: "minit bacaan", ru: "мин чтения" })}
								</span>
							) : null}
							{views ? (
								<span>
									<Eye aria-hidden="true" />
									{views} {mzPick(lang, { ar: "مشاهدة", en: "views", fr: "vues", tr: "görüntüleme", ur: "مرتبہ دیکھا گیا", ms: "tontonan", ru: "просмотров" })}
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
							<strong>{mzPick(lang, { ar: "شارك المقال", en: "Share this article", fr: "Partager cet article", tr: "Bu makaleyi paylaşın", ur: "یہ مضمون شیئر کریں", ms: "Kongsi artikel ini", ru: "Поделиться статьёй" })}</strong>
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
