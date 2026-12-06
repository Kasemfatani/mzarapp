import { pick as mzPick, isRtl as mzIsRtl } from "@/i18n/locales";
import { getTripSeoContent } from "./tripSeoContent";

// Server-rendered "about this tour" + FAQ for standard trip pages.
export default function TripSeoSection({ id, lang }) {
	const c = getTripSeoContent(id, lang);
	if (!c) return null;
	const isAr = lang === "ar";

	return (
		<section
			id="about-tour"
			className="bg-white py-10 md:py-14"
			aria-labelledby="about-tour-title"
		>
			<div className="container mx-auto max-w-4xl px-6 lg:px-8 text-[#4a5568]">
				<h2 id="about-tour-title" className="mb-6 text-3xl text-[#3C6652] md:text-4xl">
					{c.name}
				</h2>
				{c.intro.map((p, i) => (
					<p key={i} className="mb-4 text-lg leading-relaxed md:text-xl">
						{p}
					</p>
				))}

				{c.sections.map((s) => (
					<div key={s.h} className="mt-8">
						<h3 className="mb-3 text-2xl text-[#3C6652]">{s.h}</h3>
						{s.p && <p className="text-lg leading-relaxed md:text-xl">{s.p}</p>}
						{s.list && (
							<ul className={`list-disc space-y-2 text-lg md:text-xl ${mzIsRtl(lang) ? "pr-6" : "pl-6"}`}>
								{s.list.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
						)}
					</div>
				))}

				<div id="faq" className="mt-10">
					<h3 className="mb-4 text-2xl text-[#3C6652]">
						{mzPick(lang, { ar: "الأسئلة الشائعة", en: "Frequently asked questions", fr: "Questions fréquentes", tr: "Sıkça sorulan sorular", ur: "عام سوالات", ms: "Soalan lazim", ru: "Частые вопросы" })}
					</h3>
					<div className="divide-y divide-[#e2e8f0] rounded-2xl border border-[#e2e8f0]">
						{c.faq.map(([q, a]) => (
							<details key={q} className="group p-4">
								<summary className="cursor-pointer list-none text-lg font-medium text-[#2d3748] md:text-xl">
									{q}
								</summary>
								<p className="mt-3 text-lg leading-relaxed">{a}</p>
							</details>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
