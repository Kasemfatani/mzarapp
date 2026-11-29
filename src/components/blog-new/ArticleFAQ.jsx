// Visible FAQ section for an article. Renders only when the article has FAQ
// items ({ q, a }). The matching FAQPage JSON-LD is added in the blog page.
export function ArticleFAQ({ faq = [], isAr }) {
	const items = Array.isArray(faq) ? faq.filter((f) => f && f.q && f.a) : [];
	if (!items.length) return null;

	return (
		<section className="bg-white py-10 md:py-14" id="faq">
			<div className="container mx-auto max-w-4xl px-6 lg:px-8">
				<h2 className="mb-6 text-2xl text-[#3C6652] md:text-3xl">
					{isAr ? "أسئلة شائعة" : "Frequently Asked Questions"}
				</h2>
				<div className="divide-y divide-[#E7D3AF] rounded-3xl border border-[#E7D3AF]">
					{items.map((item, i) => (
						<details key={i} className="group px-6 py-5" open={i === 0}>
							<summary className="cursor-pointer list-none text-xl text-[#3C6652]">
								<h3 className="inline">{item.q}</h3>
							</summary>
							<p className="mt-3 text-lg leading-relaxed text-[#4a5568]">{item.a}</p>
						</details>
					))}
				</div>
			</div>
		</section>
	);
}
