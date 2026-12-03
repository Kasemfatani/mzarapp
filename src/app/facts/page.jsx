import { pick as mzPick, isRtl as mzIsRtl, dirOf as mzDir, intlFor as mzIntl } from "@/i18n/locales";
import { getServerLocale } from "@/lib/localeServer";
import { getFacts, LAST_UPDATED, ORG } from "@/components/facts/factsData";

const SITE = "https://www.mzarapp.com";

export function generateMetadata() {
	const lang = getServerLocale();
	const f = getFacts(lang);
	return {
		title: f.metaTitle,
		description: f.metaDescription,
		openGraph: { title: f.metaTitle, description: f.metaDescription, url: `${SITE}/${lang}/facts`, type: "website" },
	};
}

function formatDate(iso, lang) {
	return new Intl.DateTimeFormat(mzIntl(lang, "ar-SA-u-ca-gregory-nu-latn", "en-GB"), {
		day: "numeric",
		month: "long",
		year: "numeric",
	}).format(new Date(`${iso}T00:00:00Z`));
}

function jsonLd(lang, f) {
	const url = `${SITE}/${lang}/facts`;
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "AboutPage",
				"@id": `${url}#webpage`,
				url,
				name: f.title,
				description: f.metaDescription,
				inLanguage: lang,
				dateModified: LAST_UPDATED,
				isPartOf: { "@id": `${SITE}#website` },
				about: { "@id": `${SITE}#organization` },
				mainEntity: { "@id": `${SITE}#organization` },
			},
			{
				"@type": ["Organization", "TravelAgency"],
				"@id": `${SITE}#organization`,
				name: "مزار",
				alternateName: ["Mzar", "MzarApp"],
				legalName: lang !== "ar" ? ORG.legalNameEn : ORG.legalNameAr,
				url: SITE,
				logo: `${SITE}/Home/header-logo.png`,
				description: f.definition[0],
				slogan: mzPick(lang, { ar: "مزار… وجهة ومسار", en: "Mzar… Destination and Path", fr: "Mzar… une destination et un chemin", tr: "Mzar… Bir varış noktası ve bir yol", ur: "مزار… منزل بھی، راستہ بھی", ms: "Mzar… Destinasi dan Laluan", ru: "Mzar… место и путь" }),
				foundingDate: ORG.foundingDate,
				address: { "@type": "PostalAddress", addressLocality: "Makkah", addressCountry: "SA" },
				areaServed: ORG.cities.map((c) => ({ "@type": "City", name: c })),
				knowsLanguage: ORG.languages,
				telephone: ORG.phone,
				contactPoint: [
					{
						"@type": "ContactPoint",
						telephone: ORG.customerService,
						contactType: "customer service",
						areaServed: "SA",
						availableLanguage: ["Arabic", "English"],
					},
					{
						"@type": "ContactPoint",
						telephone: ORG.phone,
						contactType: "sales",
						availableLanguage: ["Arabic", "English"],
					},
				],
				identifier: [
					{ "@type": "PropertyValue", propertyID: "Saudi Commercial Registration", value: ORG.crNumber },
					{ "@type": "PropertyValue", propertyID: "Saudi Unified National Number", value: ORG.unifiedNumber },
					{ "@type": "PropertyValue", propertyID: "Saudi Ministry of Tourism license", value: ORG.tourismLicense },
				],
				sameAs: [
					"https://www.instagram.com/mzarapp/",
					"https://x.com/mzarapp",
					"https://www.tiktok.com/@mzarapp",
					"https://www.youtube.com/@mzarapp",
					"https://www.linkedin.com/company/mzarapp",
					"https://www.facebook.com/mzarapp",
				],
			},
			{
				"@type": "BreadcrumbList",
				itemListElement: [
					{ "@type": "ListItem", position: 1, name: mzPick(lang, { ar: "الرئيسية", en: "Home", fr: "Accueil", tr: "Ana sayfa", ur: "ہوم", ms: "Utama", ru: "Главная" }), item: `${SITE}/${lang}` },
					{ "@type": "ListItem", position: 2, name: f.title, item: url },
				],
			},
		],
	};
}

function Table({ rows, head }) {
	return (
		<table className="w-full border-collapse text-base md:text-lg">
			{head && (
				<thead>
					<tr>
						{head.map((h) => (
							<th key={h} className="border border-[#e2e8f0] bg-[#f5f2ed] p-3 text-start font-semibold text-[#3C6652]">
								{h}
							</th>
						))}
					</tr>
				</thead>
			)}
			<tbody>
				{rows.map(([k, v], i) => (
					<tr key={i}>
						<th scope="row" className="w-[45%] border border-[#e2e8f0] bg-[#fafaf8] p-3 text-start font-medium text-[#2d3748]">
							{k}
						</th>
						<td className="border border-[#e2e8f0] p-3 text-[#4a5568]">{v}</td>
					</tr>
				))}
			</tbody>
		</table>
	);
}

function Section({ id, title, children }) {
	return (
		<section id={id} className="mt-12" aria-labelledby={`${id}-title`}>
			<h2 id={`${id}-title`} className="mb-5 text-2xl text-[#3C6652] md:text-3xl">
				{title}
			</h2>
			{children}
		</section>
	);
}

export default function FactsPage() {
	const lang = getServerLocale();
	const f = getFacts(lang);
	const isAr = lang === "ar";

	return (
		<div className={mzDir(lang)} dir={mzDir(lang)}>
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(lang, f)) }} />
			<main className="container mx-auto max-w-5xl px-6 pb-20 pt-32 lg:px-8">
				<h1 className="text-4xl text-[#3C6652] md:text-5xl">{f.title}</h1>
				<p className="mt-3 text-sm text-[#718096]">
					{f.updated}: <time dateTime={LAST_UPDATED}>{formatDate(LAST_UPDATED, lang)}</time>
				</p>

				<Section id="definition" title={f.definitionTitle}>
					<div className="rounded-2xl border-2 border-[#867957] bg-[#f5f2ed] p-6 text-lg leading-relaxed text-[#2d3748] md:text-xl">
						{f.definition.map((p, i) => (
							<p key={i} className={i ? "mt-4" : ""}>
								{p}
							</p>
						))}
					</div>
				</Section>

				<Section id="basics" title={f.basicsTitle}>
					<Table rows={f.basics} />
				</Section>

				<Section id="licenses" title={f.legalTitle}>
					<Table rows={f.legal} />
					<p className="mt-3 text-base text-[#718096]">{f.legalNote}</p>
				</Section>

				<Section id="numbers" title={f.numbersTitle}>
					<dl className="grid grid-cols-2 gap-4 md:grid-cols-3">
						{f.numbers.map(([n, label]) => (
							<div key={label} className="rounded-2xl border border-[#e2e8f0] p-5 text-center">
								<dt className="mt-1 text-base text-[#4a5568]">{label}</dt>
								<dd className="text-3xl font-semibold text-[#3C6652]" dir="ltr">
									{n}
								</dd>
							</div>
						))}
					</dl>
					<p className="mt-3 text-base text-[#718096]">{f.numbersNote}</p>
				</Section>

				<Section id="services" title={f.servicesTitle}>
					<ul className={`list-disc space-y-2 text-lg text-[#4a5568] ${mzIsRtl(lang) ? "pr-6" : "pl-6"}`}>
						{f.services.map((s) => (
							<li key={s}>{s}</li>
						))}
					</ul>
				</Section>

				<Section id="routes" title={f.routesTitle}>
					<table className="w-full border-collapse text-base md:text-lg">
						<thead>
							<tr>
								{f.routesHead.map((h) => (
									<th key={h} className="border border-[#e2e8f0] bg-[#f5f2ed] p-3 text-start font-semibold text-[#3C6652]">
										{h}
									</th>
								))}
							</tr>
						</thead>
						<tbody>
							{f.routes.map(([city, route]) => (
								<tr key={`${city}-${route}`}>
									<td className="border border-[#e2e8f0] p-3 text-[#2d3748]">{city}</td>
									<td className="border border-[#e2e8f0] p-3 text-[#4a5568]">{route}</td>
								</tr>
							))}
						</tbody>
					</table>
				</Section>

				<Section id="languages" title={f.languagesTitle}>
					<p className="text-lg text-[#4a5568]">{f.languages.join(mzPick(lang, { ar: "، ", en: ", " }))}.</p>
					<p className="mt-2 text-base text-[#718096]">{f.languagesNote}</p>
				</Section>

				<Section id="technology" title={f.techTitle}>
					<ul className={`list-disc space-y-2 text-lg text-[#4a5568] ${mzIsRtl(lang) ? "pr-6" : "pl-6"}`}>
						{f.tech.map((t) => (
							<li key={t}>{t}</li>
						))}
					</ul>
				</Section>

				<nav className="mt-12 flex flex-wrap gap-3" aria-label={f.title}>
					{f.links.map(([label, href]) => (
						<a
							key={href}
							href={`/${lang}${href}`}
							className="rounded-full border border-[#3C6652] px-5 py-2 text-[#3C6652] hover:bg-[#3C6652] hover:text-white"
						>
							{label}
						</a>
					))}
				</nav>
			</main>
		</div>
	);
}
