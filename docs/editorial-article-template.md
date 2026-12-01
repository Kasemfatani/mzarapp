# Editorial article template

One template renders every article at `/{lang}/blog/{slug}`, whether it is stored as `bodyHtml` (Growth API) or as the older `contentFirst`/`contentSecond` blocks. Blocks are converted to HTML on the server, so both go through the same renderer.

## Files

| File | Role |
|---|---|
| `src/app/blog/[slug]/page.jsx` | Data, metadata, JSON-LD. Fetches the article, related articles and the linked experiences on the server. |
| `src/components/editorial/EditorialArticle.jsx` | Page structure (server component). |
| `src/components/editorial/ArticleBody.jsx` | Renders article HTML and maps editorial markup to components. |
| `src/components/editorial/content.js` | Block→HTML conversion, outline/TOC, CTA split, date and number formatting. |
| `src/components/editorial/Toc.jsx` | Sticky TOC on desktop, collapsible on mobile, active-section tracking. |
| `src/components/editorial/ShareTools.jsx` | WhatsApp, X, Facebook, LinkedIn, Telegram, copy link, native share. Always shares the canonical URL. |
| `src/components/editorial/ReadingTools.jsx` | Progress bar, back to top, text size (A−/A+, remembered per browser), print. |
| `src/components/editorial/ArticleEnhancements.jsx` | View counter, analytics events, image lightbox. |
| `src/components/editorial/RelatedSections.jsx` | Related articles and related Mzar experiences (server-rendered links). |
| `src/components/editorial/editorial.module.css` | Tokens, type scale, article typography, components, print styles. |
| `scripts/editorial-font.mjs` | Prepares the licensed font at build time (see below). |

The old `src/components/blog-new/*` files are no longer used by the page and can be removed once the new template is approved.

## Page order

Progress bar → breadcrumbs → category (only if the API sends one) → H1 → intro → date / updated / reading time / views → share + reading tools → hero image with caption → TOC (mobile) → body with one inline CTA → FAQ → share → related Mzar experiences → related articles → final CTA.

Optional parts are hidden when there is no data: category, intro, updated date, views, hero, caption, TOC, inline CTA (articles with fewer than two sections), FAQ, related experiences, related articles. Author and reviewer are not shown because the API stores neither; nothing is invented.

## Typography

- Typeface: **thmanyah sans** (Light 300, Regular 400, Medium 500, Bold 700, Black 900), original OTF files, unmodified.
- Stylistic alternates (`salt`, identical to `ss01` in this font) on Arabic headings H1–H4 only. They change final ف ق ن ي ى into the extended forms used in the identity's hero headlines. Body text, UI labels and Latin headings use default forms (`ss01` also changes Latin a and g).
- `font-synthesis: none`, so a missing weight is never faked.
- Fluid sizes, 360→1280px: H1 32→48, H2 26→32, H3 22→26, H4 19→22, body 18→20, intro 20→23, quote 21→26, caption/meta 13→14, TOC 15→16, related 18→20.
- Body: justified with `text-align-last: start`; line height 1.95 (Arabic) / 1.75 (English); reading width 760px.
- Fallback stack: thmanyah sans → Readex Pro → system UI. The font has no Urdu ے, Cyrillic or Turkish ğ, so those languages fall back automatically.

## Font licence and the public repository

The licence allows web embedding only inside a compiled product and forbids redistributing or hosting the files for download or modifying them (no WOFF2 conversion, no subsetting). The owner chose (1 Dec 2026), at Mzar's responsibility, to commit the original .otf files to this public repository so the site builds with the font. They are the unmodified files supplied with the licence.

`npm run build` and `npm run dev` run `scripts/editorial-font.mjs` first:

1. If `src/fonts/thmanyah-sans/thmanyahsans-{Light,Regular,Medium,Bold,Black}.otf` exist, they are used.
2. Otherwise, if `EDITORIAL_FONT_BASE_URL` is set, the five files are downloaded from there (with `Authorization: Bearer $EDITORIAL_FONT_TOKEN` if set). Use a private location, for example a private GitHub repository's raw URL with a read-only token.
3. Without the files the build still succeeds and the article uses Readex Pro.

Next.js bundles the files into `/_next/static/media` with hashed names (compiled into the site). Each weight is about 75 KB over the wire with Brotli. `preload` is off, so text paints in a metric-matched fallback first (no layout shift, no render blocking).

## Editorial markup the body understands

These are set by the editor; the template never guesses them. **The backend sanitizer must allow these attributes** (see the backend PR), otherwise they are stripped on save.

| Markup | Renders as |
|---|---|
| `<aside data-kind="did-you-know">` | "هل تعلم؟ / Did you know?" box |
| `<aside data-kind="tip">` / `note` / `warning` | Tip / Note / Important box |
| `<aside>` without data-kind | Box without a label |
| `<div data-kind="key-facts"><ul>…</ul></div>` | Key facts, two columns on wide screens |
| `<ol data-kind="timeline">` | Timeline |
| `<blockquote data-kind="quran" cite="…">` | Quran block, labelled "قال الله تعالى" |
| `<blockquote data-kind="hadith">` | Hadith block |
| `<blockquote>` | Pull quote |
| `<figure data-layout="wide">` | Wider image (desktop) |
| `<figure data-kind="gallery">` / `comparison` | Two-column image grid |
| `<table>` | Scrollable table with header styling |
| `<hr data-split>` | Where the inline CTA goes (default: before the 2nd H2) |
| H2 starting with "المصادر/المراجع/Sources/References" | Sources styling for the following list |

Every body image opens in a lightbox; images are lazy-loaded. The hero uses `next/image` with `priority`.

## SEO

Unchanged: URL, canonical, robots, meta title/description, server rendering, FAQPage schema. Improved: BlogPosting gets `description`, `url`, `author`/`publisher` pointing at the site-wide Organization `@id`, and no longer emits a broken image URL when an article has no image; OpenGraph gets `article:published_time`/`modified_time` and `siteName`; the BreadcrumbList names match the visible breadcrumbs; related articles and experiences are now server-rendered links. hreflang comes from the API field `alternates` (backend PR #3), with x-default pointing at the Arabic version.

## Analytics (dataLayer)

`article_view`, `article_scroll_depth` (25/50/75/100), `article_toc_click`, `article_share` (method, position), `article_font_size`, `article_print`, `article_back_to_top`, `article_cta_click` (position), `article_related_click`, `article_faq_open`, `article_image_zoom`. Existing `data-cta` attributes are kept on CTAs.

## Accessibility

Skip link, landmark navs with labels, `aria-current` on the active TOC item, real `<details>` for FAQ and mobile TOC, focus outlines, labelled icon buttons, underlined in-text links, keyboard-scrollable tables, `prefers-reduced-motion` respected, print stylesheet.

## Local visual testing

`BLOG_FIXTURES_DIR=/path/to/fixtures npm start` serves `<slug>.json` (and `<slug>.related.json`) from that folder instead of the API. Never set it on Vercel.
