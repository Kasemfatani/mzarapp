"use client";

import { pick as mzPick } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";
import { useState } from "react";
import { ChevronDown, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function LimitationLiability({ isAr }) {
	const __loc = useMzLocale();
	const liabilityItems = [
		{
			id: "1",
			title: mzPick(__loc, { ar: "حدود المسؤولية", en: "Limitations of Liability", fr: "Limitation de responsabilité", tr: "Sorumluluğun sınırlandırılması", ur: "ذمہ داری کی حدود", ms: "Had Liabiliti", ru: "Ограничение ответственности" }),
			content: mzPick(__loc, { ar: "تبذل مزار أقصى الجهود لتقديم خدماتها بأعلى جودة، لكنها غير مسؤولة عن أي أضرار أو خسائر تنشأ نتيجة أحداث خارجة عن إرادتها مثل الأعطال التقنية، أو الظروف الجوية، أو القرارات التنظيمية الطارئة.", en: "Mzar makes every effort to provide its services at the highest possible quality. However, it shall not be held liable for any damages or losses arising from events beyond its control, such as technical malfunctions, weather conditions, or emergency regulatory decisions.", fr: "Mzar met tout en œuvre pour fournir ses services avec la plus haute qualité possible. Toutefois, elle ne saurait être tenue responsable des dommages ou pertes résultant d'événements indépendants de sa volonté, tels que des pannes techniques, des conditions météorologiques ou des décisions réglementaires d'urgence.", tr: "Mzar hizmetlerini mümkün olan en yüksek kalitede sunmak için her türlü çabayı gösterir. Ancak teknik arızalar, hava koşulları veya acil düzenleyici kararlar gibi kontrolü dışındaki olaylardan kaynaklanan zarar veya kayıplardan sorumlu tutulamaz.", ur: "مزار اپنی خدمات اعلیٰ ترین معیار پر فراہم کرنے کی ہر ممکن کوشش کرتا ہے۔ تاہم اس کے اختیار سے باہر واقعات، جیسے تکنیکی خرابی، موسمی حالات یا ہنگامی انتظامی فیصلوں، سے ہونے والے کسی نقصان یا خسارے کی ذمہ داری اس پر نہیں ہوگی۔", ms: "Mzar berusaha sedaya upaya untuk menyediakan perkhidmatannya pada kualiti setinggi mungkin. Walau bagaimanapun, ia tidak akan bertanggungjawab ke atas sebarang kerosakan atau kerugian akibat peristiwa di luar kawalannya, seperti kerosakan teknikal, keadaan cuaca atau keputusan kawal selia kecemasan.", ru: "Mzar прилагает все усилия, чтобы оказывать услуги максимально качественно. Однако компания не несёт ответственности за ущерб или убытки, вызванные обстоятельствами вне её контроля, такими как технические сбои, погодные условия или экстренные решения регулирующих органов." }),
		},
		{
			id: "2",
			title: mzPick(__loc, { ar: "مسؤولية مقدمي الخدمات", en: "Responsibility of Service Providers", fr: "Responsabilité des prestataires de services", tr: "Hizmet sağlayıcıların sorumluluğu", ur: "سروس فراہم کنندگان کی ذمہ داری", ms: "Tanggungjawab Penyedia Perkhidmatan", ru: "Ответственность поставщиков услуг" }),
			content: mzPick(__loc, { ar: "تتولى مزار تنظيم وإدارة الرحلات والتجارب السياحية بشكل مباشر من خلال فريقها وشركائها المعتمدين، لضمان تقديم خدمات عالية الجودة تلبي تطلعات الزوار.\n\nجميع مقدمي الخدمات (من مرشدين وسائقين ومنظمين) يعملون تحت إشراف مزار وبما يتوافق مع المعايير المعتمدة لضمان تجربة آمنة وموثوقة.", en: "Mzar directly organizes and manages tours and experiences through its own team and approved partners to ensure the delivery of high-quality services that meet visitors’ expectations.\n\nAll service providers (including guides, drivers, and organizers) operate under Mzar’s supervision and in accordance with approved standards, ensuring a safe and reliable experience.", fr: "Mzar organise et gère directement les visites et expériences par l'intermédiaire de sa propre équipe et de partenaires agréés, afin de garantir des services de qualité répondant aux attentes des visiteurs.\n\nTous les prestataires (y compris les guides, chauffeurs et organisateurs) travaillent sous la supervision de Mzar et selon des normes agréées, pour une expérience sûre et fiable.", tr: "Mzar, ziyaretçilerin beklentilerini karşılayan yüksek kaliteli hizmet sunmak için turları ve deneyimleri kendi ekibi ve onaylı ortakları aracılığıyla doğrudan düzenler ve yönetir.\n\nTüm hizmet sağlayıcılar (rehberler, sürücüler ve organizatörler dahil), güvenli ve güvenilir bir deneyim sağlamak amacıyla Mzar'ın denetimi altında ve onaylı standartlara uygun olarak çalışır.", ur: "مزار اپنی ٹیم اور منظور شدہ شراکت داروں کے ذریعے براہِ راست دوروں اور تجربات کا انتظام کرتا ہے تاکہ زائرین کی توقعات کے مطابق اعلیٰ معیار کی خدمات فراہم کی جا سکیں۔\n\nتمام سروس فراہم کنندگان (بشمول گائیڈز، ڈرائیورز اور منتظمین) مزار کی نگرانی میں اور منظور شدہ معیارات کے مطابق کام کرتے ہیں، تاکہ محفوظ اور قابلِ اعتماد تجربہ یقینی ہو۔", ms: "Mzar menganjur dan mengurus lawatan serta pengalaman secara langsung melalui pasukannya sendiri dan rakan kongsi yang diluluskan bagi memastikan perkhidmatan berkualiti tinggi yang memenuhi jangkaan pengunjung.\n\nSemua penyedia perkhidmatan (termasuk pemandu pelancong, pemandu kenderaan dan penganjur) beroperasi di bawah penyeliaan Mzar dan mengikut piawaian yang diluluskan, bagi memastikan pengalaman yang selamat dan boleh dipercayai.", ru: "Mzar самостоятельно организует и проводит экскурсии и программы силами своей команды и одобренных партнёров, чтобы обеспечить качественный сервис, отвечающий ожиданиям гостей.\n\nВсе поставщики услуг (включая гидов, водителей и организаторов) работают под контролем Mzar и по утверждённым стандартам, что гарантирует безопасность и надёжность." }),
		},
		{
			id: "3",
			title: mzPick(__loc, { ar: "الممتلكات الشخصية", en: "Personal Belongings", fr: "Effets personnels", tr: "Kişisel eşyalar", ur: "ذاتی سامان", ms: "Barang Peribadi", ru: "Личные вещи" }),
			content: mzPick(__loc, { ar: "لا تتحمل مزار أو شركاؤها أي مسؤولية عن فقدان أو تلف الممتلكات الشخصية أثناء الرحلات أو الجولات، لذا يُنصح بالحفاظ على المقتنيات الثمينة بعناية.", en: "Neither Mzar nor its partners is responsible for the loss of or damage to personal belongings during tours or trips. Guests are advised to take proper care of their valuables.", fr: "Ni Mzar ni ses partenaires ne sont responsables de la perte ou de la détérioration des effets personnels pendant les visites ou voyages. Il est conseillé aux visiteurs de veiller à leurs objets de valeur.", tr: "Ne Mzar ne de ortakları, turlar veya geziler sırasında kişisel eşyaların kaybından veya hasarından sorumludur. Misafirlerin değerli eşyalarına özen göstermeleri önerilir.", ur: "دوروں یا سفر کے دوران ذاتی سامان کے گم ہونے یا نقصان کی ذمہ داری نہ مزار پر ہے نہ اس کے شراکت داروں پر۔ مہمانوں کو اپنی قیمتی اشیاء کا خیال رکھنے کا مشورہ دیا جاتا ہے۔", ms: "Mzar dan rakan kongsinya tidak bertanggungjawab atas kehilangan atau kerosakan barang peribadi semasa lawatan atau perjalanan. Tetamu dinasihatkan menjaga barang berharga mereka dengan baik.", ru: "Ни Mzar, ни её партнёры не несут ответственности за утерю или повреждение личных вещей во время экскурсий и поездок. Просим гостей внимательно следить за ценными вещами." }),
		},
		{
			id: "4",
			title: mzPick(__loc, { ar: "الإصابات والحوادث", en: "Injuries and Incidents", fr: "Blessures et incidents", tr: "Yaralanmalar ve olaylar", ur: "چوٹیں اور حادثات", ms: "Kecederaan dan Insiden", ru: "Травмы и происшествия" }),
			content: mzPick(__loc, { ar: "تولي مزار سلامة زوارها أولوية قصوى، وتلتزم بتطبيق جميع معايير الأمن والسلامة خلال الرحلات والجولات.\n\nوفي حال وقوع أي حادث أو طارئ، تتعامل مزار مع الموقف مباشرة عبر فرقها المختصة، وتقدّم الدعم اللازم وفق الإجراءات النظامية المعتمدة.", en: "Mzar places the highest priority on the safety of its visitors and is committed to applying all safety and security standards during tours and trips.\n\nIn the event of any incident or emergency, Mzar will address the situation immediately through its specialized teams and provide the necessary support in accordance with approved regulatory procedures.", fr: "Mzar accorde la plus haute priorité à la sécurité de ses visiteurs et s'engage à appliquer toutes les normes de sûreté et de sécurité pendant les visites et voyages.\n\nEn cas d'incident ou d'urgence, Mzar prend immédiatement la situation en charge par ses équipes spécialisées et apporte le soutien nécessaire conformément aux procédures réglementaires en vigueur.", tr: "Mzar, ziyaretçilerinin güvenliğine en yüksek önceliği verir ve turlar ile geziler sırasında tüm emniyet ve güvenlik standartlarını uygulamayı taahhüt eder.\n\nHerhangi bir olay veya acil durumda Mzar, uzman ekipleri aracılığıyla duruma derhal müdahale eder ve onaylı yasal prosedürlere uygun olarak gerekli desteği sağlar.", ur: "مزار اپنے زائرین کی حفاظت کو اولین ترجیح دیتا ہے اور دوروں اور سفر کے دوران حفاظت و سلامتی کے تمام معیارات پر عمل کا پابند ہے۔\n\nکسی بھی حادثے یا ہنگامی صورت میں مزار اپنی ماہر ٹیموں کے ذریعے فوری طور پر صورتحال سنبھالتا ہے اور منظور شدہ قانونی طریقۂ کار کے مطابق ضروری مدد فراہم کرتا ہے۔", ms: "Mzar mengutamakan keselamatan pengunjungnya dan komited menerapkan semua piawaian keselamatan dan sekuriti semasa lawatan dan perjalanan.\n\nSekiranya berlaku sebarang insiden atau kecemasan, Mzar akan menangani situasi tersebut dengan segera melalui pasukan khususnya dan memberikan sokongan yang diperlukan mengikut prosedur kawal selia yang diluluskan.", ru: "Mzar ставит безопасность гостей превыше всего и соблюдает все нормы безопасности во время экскурсий и поездок.\n\nПри любом происшествии или чрезвычайной ситуации Mzar немедленно реагирует силами своих специализированных команд и оказывает необходимую помощь в соответствии с установленными нормативными процедурами." }),
		},
		{
			id: "5",
			title: mzPick(__loc, { ar: "التغييرات في الأسعار", en: "Price Changes", fr: "Modification des prix", tr: "Fiyat değişiklikleri", ur: "قیمتوں میں تبدیلی", ms: "Perubahan Harga", ru: "Изменение цен" }),
			content: mzPick(__loc, { ar: "قد تتغير الأسعار بناءً على الظروف التشغيلية أو تكاليف مقدمي الخدمات أو الضرائب الحكومية.\n\nتبذل مزار جهدها لإخطار المستخدمين مسبقاً بأي تعديل في الأسعار قبل تأكيد الحجز.", en: "Prices may change due to operational conditions, service provider costs, or government taxes.\n\nMzar will make every effort to notify users in advance of any price changes before booking confirmation.", fr: "Les prix peuvent varier en raison des conditions opérationnelles, des coûts des prestataires ou des taxes gouvernementales.\n\nMzar s'efforcera d'informer les utilisateurs à l'avance de tout changement de prix avant la confirmation de la réservation.", tr: "Fiyatlar operasyonel koşullar, hizmet sağlayıcı maliyetleri veya devlet vergileri nedeniyle değişebilir.\n\nMzar, rezervasyon onayından önce fiyat değişikliklerini kullanıcılara önceden bildirmek için her türlü çabayı gösterecektir.", ur: "آپریشنل حالات، سروس فراہم کنندگان کی لاگت یا سرکاری ٹیکسوں کی وجہ سے قیمتیں تبدیل ہو سکتی ہیں۔\n\nمزار بُکنگ کی تصدیق سے پہلے قیمت میں کسی بھی تبدیلی سے صارفین کو پیشگی آگاہ کرنے کی ہر ممکن کوشش کرے گا۔", ms: "Harga mungkin berubah disebabkan keadaan operasi, kos penyedia perkhidmatan atau cukai kerajaan.\n\nMzar akan berusaha sedaya upaya untuk memaklumkan pengguna lebih awal tentang sebarang perubahan harga sebelum pengesahan tempahan.", ru: "Цены могут меняться из-за условий работы, стоимости услуг партнёров или государственных налогов.\n\nMzar постарается заранее, до подтверждения бронирования, сообщать пользователям о любых изменениях цен." }),
		},
	];

	const [openId, setOpenId] = useState(null);

	const toggleItem = (id) => {
		setOpenId(openId === id ? null : id);
	};

	return (
		<section className="bg-[#f5f2ed] py-20 md:py-32">
			<div className="container mx-auto max-w-5xl px-6 lg:px-8">
				<div className="mb-16 text-center">
					<div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#c9a961]">
						<AlertTriangle className="h-10 w-10 text-white" strokeWidth={2.5} />
					</div>
					<h2 className="mb-4 text-4xl text-[#0d5940] md:text-5xl">
						{mzPick(__loc, { ar: "حدود المسؤولية والإعفاءات", en: "Limitation of Liability and Disclaimers", fr: "Limitation de responsabilité et avertissements", tr: "Sorumluluğun sınırlandırılması ve feragatnameler", ur: "ذمہ داری کی حدود اور دستبرداری", ms: "Had Liabiliti dan Penafian", ru: "Ограничение ответственности и оговорки" })}
					</h2>
					<p className="mx-auto max-w-2xl text-xl text-[#718096]">
						{mzPick(__loc, { ar: "معلومات مهمة عن نطاق مسؤوليتنا والحالات الاستثنائية", en: "Important information outlining the scope of our responsibility and exceptional circumstances ", fr: "Informations importantes sur l'étendue de notre responsabilité et les circonstances exceptionnelles ", tr: "Sorumluluğumuzun kapsamı ve istisnai durumlar hakkında önemli bilgiler ", ur: "ہماری ذمہ داری کے دائرے اور غیر معمولی حالات کے بارے میں اہم معلومات ", ms: "Maklumat penting tentang skop tanggungjawab kami dan keadaan luar biasa ", ru: "Важная информация о пределах нашей ответственности и исключительных обстоятельствах " })}
					</p>
				</div>

				<div className="space-y-4">
					{liabilityItems.map((item) => {
						const isOpen = openId === item.id;
						return (
							<div
								key={item.id}
								className="overflow-hidden rounded-3xl border-2 border-transparent bg-white transition-all duration-300 hover:border-[#c9a961] hover:shadow-lg"
							>
								<button
									onClick={() => toggleItem(item.id)}
									className="flex w-full items-center justify-between gap-6 px-8 py-6 text-start"
								>
									<h3 className="flex-1 text-2xl text-[#0d5940]">
										{item.title}
									</h3>
									<motion.div
										animate={{ rotate: isOpen ? 180 : 0 }}
										transition={{ duration: 0.3, ease: "easeInOut" }}
										className="flex-shrink-0"
									>
										<ChevronDown
											className="h-7 w-7 text-[#c9a961]"
											strokeWidth={2.5}
										/>
									</motion.div>
								</button>

								<AnimatePresence initial={false}>
									{isOpen && (
										<motion.div
											initial={{ height: 0, opacity: 0 }}
											animate={{ height: "auto", opacity: 1 }}
											exit={{ height: 0, opacity: 0 }}
											transition={{ duration: 0.3, ease: "easeInOut" }}
										>
											<div className="border-t-2 border-[#f5f2ed] px-8 pb-8 pt-6">
												<p
													className="text-xl leading-relaxed text-[#4a5568]"
													style={{ whiteSpace: "pre-line" }}
												>
													{item.content}
												</p>
											</div>
										</motion.div>
									)}
								</AnimatePresence>
							</div>
						);
					})}
				</div>

				{/* Support Note */}
				<div className="mt-12 rounded-3xl bg-white p-8 text-center shadow-md">
					<p className="text-xl leading-relaxed text-[#4a5568]">
						💬{" "}
						<strong>
							{mzPick(__loc, { ar: "نحن هنا لمساعدتك:", en: "We're here to help:", fr: "Nous sommes là pour vous aider :", tr: "Yardım için buradayız:", ur: "ہم مدد کے لیے حاضر ہیں:", ms: "Kami sedia membantu:", ru: "Мы готовы помочь:" })}
						</strong>{" "}
						{mzPick(__loc, { ar: "في حال واجهت أي مشكلة أو استفسار، فريق الدعم متاح دائماً لمساعدتك في حل النزاعات أو تقديم الدعم الفني والإجرائي.", en: "If you encounter any issues or have any inquiries, our support team is always available to assist you with dispute resolution or to provide technical and procedural support. ", fr: "Si vous rencontrez un problème ou avez une question, notre équipe d'assistance est toujours disponible pour vous aider à résoudre un litige ou pour vous apporter un soutien technique et administratif. ", tr: "Herhangi bir sorunla karşılaşırsanız veya sorunuz olursa destek ekibimiz anlaşmazlıkların çözümünde veya teknik ve prosedürel konularda size yardımcı olmaya her zaman hazırdır. ", ur: "اگر آپ کو کوئی مسئلہ پیش آئے یا کوئی سوال ہو تو ہماری سپورٹ ٹیم تنازعات کے حل یا تکنیکی و طریقۂ کار کی معاونت کے لیے ہمیشہ دستیاب ہے۔ ", ms: "Jika anda menghadapi sebarang masalah atau mempunyai pertanyaan, pasukan sokongan kami sentiasa sedia membantu menyelesaikan pertikaian atau memberikan sokongan teknikal dan prosedur. ", ru: "Если возникли проблемы или вопросы, наша служба поддержки всегда поможет урегулировать спор или окажет техническую и организационную помощь. " })}
					</p>
				</div>
			</div>
		</section>
	);
}
