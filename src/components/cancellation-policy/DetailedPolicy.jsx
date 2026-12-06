"use client";

import { pick as mzPick } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function DetailedPolicy({ isAr }) {
	const __loc = useMzLocale();
	const [openId, setOpenId] = useState("1");

	const toggleItem = (id) => {
		setOpenId(openId === id ? null : id);
	};

	const policyItems = [
		{
			id: "1",
			question: mzPick(__loc, { ar: "متى يمكنني الإلغاء؟", en: "When can I cancel?", fr: "Quand puis-je annuler ?", tr: "Ne zaman iptal edebilirim?", ur: "میں کب منسوخ کر سکتا ہوں؟", ms: "Bilakah saya boleh membatalkan?", ru: "Когда можно отменить?" }),
			answer: mzPick(__loc, { ar: "يمكنك إلغاء الحجز قبل موعد الرحلة بساعتين على الأقل دون أي رسوم إضافية، وسيتم استرجاع المبلغ كاملاً عبر نفس وسيلة الدفع المستخدمة.", en: "You may cancel your booking at least 2 hours before the experience with no additional fees, and you will receive a full refund via the same payment method used.", fr: "Vous pouvez annuler votre réservation au moins 2 heures avant l'expérience sans frais supplémentaires, et vous serez intégralement remboursé via le moyen de paiement utilisé.", tr: "Rezervasyonunuzu deneyimden en az 2 saat önce ek ücret ödemeden iptal edebilir ve kullandığınız ödeme yöntemiyle tam iade alabilirsiniz.", ur: "آپ تجربے سے کم از کم 2 گھنٹے پہلے بغیر کسی اضافی فیس کے بُکنگ منسوخ کر سکتے ہیں، اور رقم اسی طریقے سے مکمل واپس کی جائے گی جس سے ادائیگی کی گئی تھی۔", ms: "Anda boleh membatalkan tempahan sekurang-kurangnya 2 jam sebelum pengalaman tanpa caj tambahan, dan anda akan menerima bayaran balik penuh melalui kaedah pembayaran yang sama.", ru: "Бронирование можно отменить без доплат не позднее чем за 2 часа до начала; деньги вернутся полностью тем же способом оплаты." }),
		},
		{
			id: "2",
			question: mzPick(__loc, { ar: "ماذا يحدث إذا ألغيت متأخراً؟", en: "What happens if I cancel late?", fr: "Que se passe-t-il si j'annule tardivement ?", tr: "Geç iptal edersem ne olur?", ur: "اگر میں دیر سے منسوخ کروں تو کیا ہوگا؟", ms: "Apa berlaku jika saya membatalkan lewat?", ru: "Что будет при поздней отмене?" }),
			answer: mzPick(__loc, { ar: "إذا تم الإلغاء قبل موعد الرحلة بأقل من ساعتين، يتم خصم 25% من قيمة الرحلة.\n\nأما في حال تم الإلغاء بعد انطلاق السائق أو بدء الرحلة، فيُخصم 100% من قيمة الرحلة ولا يتم استرجاع المبلغ.", en: "Less than 2 hours: 25% deduction\n\nAfter the driver departs or experience begins: 100% deduction", fr: "Moins de 2 heures : retenue de 25 %\n\nAprès le départ du chauffeur ou le début de l'expérience : retenue de 100 %", tr: "2 saatten az: %25 kesinti\n\nSürücü yola çıktıktan veya deneyim başladıktan sonra: %100 kesinti", ur: "2 گھنٹے سے کم: 25٪ کٹوتی\n\nڈرائیور کے روانہ ہونے یا تجربہ شروع ہونے کے بعد: 100٪ کٹوتی", ms: "Kurang daripada 2 jam: potongan 25%\n\nSelepas pemandu bertolak atau pengalaman bermula: potongan 100%", ru: "Менее чем за 2 часа: удержание 25 %\n\nПосле выезда водителя или начала программы: удержание 100 %" }),
		},
		{
			id: "3",
			question: mzPick(__loc, { ar: "هل توجد تجارب غير قابلة للإلغاء؟", en: "Are there non-refundable experiences?", fr: "Existe-t-il des expériences non remboursables ?", tr: "İade edilmeyen deneyimler var mı?", ur: "کیا کچھ تجربات ناقابلِ واپسی ہیں؟", ms: "Adakah pengalaman yang tidak boleh dikembalikan wang?", ru: "Есть ли программы без возврата?" }),
			answer: mzPick(__loc, { ar: "نعم، بعض التجارب أو العروض الخاصة (مثل العروض الموسمية أو الخصومات المسبقة) قد تكون غير قابلة للإلغاء أو الاسترداد، ويتم توضيح ذلك بوضوح عند الحجز.", en: "Yes. Some special offers or seasonal promotions may be non-refundable, clearly stated during booking.", fr: "Oui. Certaines offres spéciales ou promotions saisonnières peuvent être non remboursables ; c'est clairement indiqué lors de la réservation.", tr: "Evet. Bazı özel teklifler veya sezonluk kampanyalar iade edilmeyebilir; bu durum rezervasyon sırasında açıkça belirtilir.", ur: "جی ہاں۔ کچھ خصوصی پیشکشیں یا موسمی پروموشنز ناقابلِ واپسی ہو سکتی ہیں، جو بُکنگ کے دوران واضح طور پر بتائی جاتی ہیں۔", ms: "Ya. Sesetengah tawaran istimewa atau promosi bermusim mungkin tidak boleh dikembalikan wang, dan ini dinyatakan dengan jelas semasa tempahan.", ru: "Да. Некоторые спецпредложения или сезонные акции могут быть невозвратными — это чётко указано при бронировании." }),
		},
		{
			id: "4",
			question: mzPick(__loc, { ar: "كم يستغرق استرجاع المبلغ بعد الإلغاء؟", en: "How long does the refund take?", fr: "Combien de temps prend le remboursement ?", tr: "İade ne kadar sürer?", ur: "رقم کی واپسی میں کتنا وقت لگتا ہے؟", ms: "Berapa lama bayaran balik diproses?", ru: "Сколько времени занимает возврат?" }),
			answer: mzPick(__loc, { ar: "تتم عملية الاسترجاع خلال 3 إلى 14 يوم عمل حسب البنك أو مزود خدمة الدفع المستخدم عند الحجز.", en: "3 to 14 business days, depending on the bank or payment provider.", fr: "3 à 14 jours ouvrés, selon la banque ou le prestataire de paiement.", tr: "Bankaya veya ödeme sağlayıcısına bağlı olarak 3 ile 14 iş günü.", ur: "بینک یا ادائیگی فراہم کنندہ کے لحاظ سے 3 سے 14 کاروباری دن۔", ms: "3 hingga 14 hari bekerja, bergantung pada bank atau penyedia pembayaran.", ru: "3–14 рабочих дней в зависимости от банка или платёжной системы." }),
		},
		{
			id: "5",
			question: mzPick(__loc, { ar: "هل يمكنني تعديل الحجز بدلاً من الإلغاء؟", en: "Can I modify instead of cancel?", fr: "Puis-je modifier au lieu d'annuler ?", tr: "İptal yerine değişiklik yapabilir miyim?", ur: "کیا منسوخ کرنے کے بجائے تبدیلی کر سکتا ہوں؟", ms: "Bolehkah saya mengubah dan bukannya membatalkan?", ru: "Можно ли изменить бронирование вместо отмены?" }),
			answer: mzPick(__loc, { ar: "نعم، يمكنك تعديل موعد الرحلة أو عدد الأشخاص قبل 12 ساعة من الموعد دون رسوم إضافية، وذلك بحسب توفر الجولات في التوقيت الجديد.", en: "Yes. You may modify the date or number of participants up to 12 hours before the experience, subject to availability.", fr: "Oui. Vous pouvez modifier la date ou le nombre de participants jusqu'à 12 heures avant l'expérience, sous réserve de disponibilité.", tr: "Evet. Müsaitliğe bağlı olarak deneyimden 12 saat öncesine kadar tarihi veya katılımcı sayısını değiştirebilirsiniz.", ur: "جی ہاں۔ دستیابی کی صورت میں آپ تجربے سے 12 گھنٹے پہلے تک تاریخ یا شرکاء کی تعداد تبدیل کر سکتے ہیں۔", ms: "Ya. Anda boleh mengubah tarikh atau bilangan peserta sehingga 12 jam sebelum pengalaman, tertakluk kepada ketersediaan.", ru: "Да. Дату или число участников можно изменить не позднее чем за 12 часов до начала при наличии мест." }),
		},
		{
			id: "6",
			question: mzPick(__loc, { ar: "ماذا يحدث إذا ألغت مزار التجربة؟", en: "What if Mzar cancels the experience?", fr: "Et si Mzar annule l'expérience ?", tr: "Mzar deneyimi iptal ederse ne olur?", ur: "اگر مزار تجربہ منسوخ کر دے تو کیا ہوگا؟", ms: "Bagaimana jika Mzar membatalkan pengalaman?", ru: "Что если Mzar отменит программу?" }),
			answer: mzPick(__loc, { ar: "في حال تم الإلغاء من قِبل مزار لأي سبب (مثل الظروف الجوية أو الأسباب التشغيلية)، سيتم استرجاع المبلغ كاملاً أو يُمنح العميل خيار إعادة الجدولة في وقت لاحق.", en: "If Mzar cancels the experience for any reason (such as weather conditions or operational reasons), a full refund will be issued, or the customer may choose to reschedule for a later time.", fr: "Si Mzar annule l'expérience pour une raison quelconque (conditions météorologiques ou raisons opérationnelles, par exemple), un remboursement intégral est effectué, ou le client peut choisir de la reporter à une date ultérieure.", tr: "Mzar deneyimi herhangi bir nedenle (hava koşulları veya operasyonel nedenler gibi) iptal ederse tam iade yapılır ya da müşteri daha ileri bir tarihe ertelemeyi seçebilir.", ur: "اگر مزار کسی بھی وجہ سے (جیسے موسم یا آپریشنل وجوہات) تجربہ منسوخ کرے تو پوری رقم واپس کی جائے گی، یا صارف بعد کی تاریخ پر منتقل کرنے کا انتخاب کر سکتا ہے۔", ms: "Jika Mzar membatalkan pengalaman atas apa-apa sebab (seperti cuaca atau sebab operasi), bayaran balik penuh akan diberikan, atau pelanggan boleh memilih untuk menjadualkan semula pada masa lain.", ru: "Если Mzar отменит программу по любой причине (например, из-за погоды или по организационным причинам), деньги вернутся полностью либо клиент сможет перенести поездку на другое время." }),
		},
		{
			id: "7",
			question: mzPick(__loc, { ar: "هل يمكنني إلغاء جزء من الحجز فقط؟", en: "Partial cancellation?", fr: "Annulation partielle ?", tr: "Kısmi iptal?", ur: "جزوی منسوخی؟", ms: "Pembatalan separa?", ru: "Частичная отмена?" }),
			answer: mzPick(__loc, { ar: "نعم، يمكنك طلب إلغاء جزئي (مثل إلغاء أحد الأفراد في الحجز الجماعي)، وسيتم احتساب المبلغ المستحق بناءً على الجزء المُلغى وفق سياسة الإلغاء المعتمدة.", en: "Partial cancellations are allowed (e.g., one person from a group), calculated according to policy.", fr: "Les annulations partielles sont autorisées (par exemple une personne d'un groupe), calculées selon la politique.", tr: "Kısmi iptallere (örneğin gruptan bir kişi) izin verilir ve politikaya göre hesaplanır.", ur: "جزوی منسوخی کی اجازت ہے (مثلاً گروپ میں سے ایک فرد)، جس کا حساب پالیسی کے مطابق ہوگا۔", ms: "Pembatalan separa dibenarkan (cth. seorang daripada kumpulan), dikira mengikut polisi.", ru: "Частичная отмена допускается (например, одного человека из группы) и рассчитывается по правилам." }),
		},
		{
			id: "8",
			question: mzPick(__loc, { ar: "ماذا لو لم أستطع حضور التجربة بسبب ظرف طارئ؟", en: "What if I cannot attend due to an emergency?", fr: "Et si je ne peux pas venir à cause d'une urgence ?", tr: "Acil bir durum nedeniyle katılamazsam ne olur?", ur: "اگر کسی ہنگامی صورت کی وجہ سے میں نہ آ سکوں تو کیا ہوگا؟", ms: "Bagaimana jika saya tidak dapat hadir kerana kecemasan?", ru: "Что если я не смогу прийти из-за чрезвычайной ситуации?" }),
			answer: mzPick(__loc, { ar: "يمكنك التواصل مع فريق الدعم عبر مركز المساعدة لبحث إمكانية إعادة الجدولة أو استرداد جزئي وفق نوع الرحلة وحالتها.", en: "You can contact the support team through the help center to discuss the possibility of rescheduling or a partial refund depending on the trip type and status.", fr: "Vous pouvez contacter l'équipe d'assistance via le centre d'aide pour étudier la possibilité d'un report ou d'un remboursement partiel, selon le type et le statut du voyage.", tr: "Gezinin türüne ve durumuna bağlı olarak yeniden planlama veya kısmi iade olasılığını görüşmek için yardım merkezi üzerinden destek ekibiyle iletişime geçebilirsiniz.", ur: "آپ ہیلپ سینٹر کے ذریعے سپورٹ ٹیم سے رابطہ کر کے سفر کی قسم اور حیثیت کے مطابق وقت کی تبدیلی یا جزوی رقم کی واپسی کے امکان پر بات کر سکتے ہیں۔", ms: "Anda boleh menghubungi pasukan sokongan melalui pusat bantuan untuk membincangkan kemungkinan penjadualan semula atau bayaran balik separa, bergantung pada jenis dan status perjalanan.", ru: "Свяжитесь со службой поддержки через центр помощи, чтобы обсудить перенос или частичный возврат в зависимости от типа и статуса поездки." }),
		},
		{
			id: "9",
			question: mzPick(__loc, { ar: "هل توجد استثناءات في حالات الطوارئ؟", en: "Are there exceptions in emergencies?", fr: "Y a-t-il des exceptions en cas d'urgence ?", tr: "Acil durumlarda istisnalar var mı?", ur: "کیا ہنگامی حالات میں استثنا ہے؟", ms: "Adakah pengecualian dalam kecemasan?", ru: "Бывают ли исключения в экстренных случаях?" }),
			answer: mzPick(__loc, { ar: "نعم، في الظروف الطارئة أو الحالات الخاصة، يمكن تقديم استثناءات من سياسة الإلغاء بناءً على تقدير إدارة مزار، مع مراعاة مصلحة العميل.", en: "Yes, in emergency or special circumstances, exceptions to the cancellation policy may be granted at Mzar’s discretion, keeping the customer’s interest in mind.", fr: "Oui, en cas d'urgence ou de circonstances particulières, des exceptions à la politique d'annulation peuvent être accordées à la discrétion de Mzar, dans l'intérêt du client.", tr: "Evet, acil veya özel durumlarda müşterinin yararı gözetilerek Mzar'ın takdirine bağlı olarak iptal politikasına istisna tanınabilir.", ur: "جی ہاں، ہنگامی یا خاص حالات میں صارف کے مفاد کو مدِنظر رکھتے ہوئے مزار اپنی صوابدید پر منسوخی کی پالیسی میں استثنا دے سکتا ہے۔", ms: "Ya, dalam kecemasan atau keadaan khas, pengecualian kepada polisi pembatalan boleh diberikan atas budi bicara Mzar dengan mengambil kira kepentingan pelanggan.", ru: "Да, в экстренных или особых обстоятельствах Mzar по своему усмотрению может сделать исключение из правил отмены в интересах клиента." }),
		},
		{
			id: "10",
			question: mzPick(__loc, { ar: "هل تُسترد الرسوم الإدارية؟", en: "Are administrative fees refundable?", fr: "Les frais administratifs sont-ils remboursables ?", tr: "İdari ücretler iade edilir mi?", ur: "کیا انتظامی فیس واپس ہوتی ہے؟", ms: "Adakah yuran pentadbiran boleh dikembalikan?", ru: "Возвращаются ли административные сборы?" }),
			answer: mzPick(__loc, { ar: "الرسوم الإدارية (إن وُجدت) تُسترد فقط إذا تم الإلغاء من طرف مزار أو في حال لم تبدأ إجراءات تنفيذ الرحلة.", en: "Administrative fees (if any) are refundable only if Mzar cancels the experience or if the experience has not yet started.", fr: "Les frais administratifs (le cas échéant) ne sont remboursables que si Mzar annule l'expérience ou si celle-ci n'a pas encore commencé.", tr: "İdari ücretler (varsa) yalnızca Mzar deneyimi iptal ederse veya deneyim henüz başlamadıysa iade edilir.", ur: "انتظامی فیس (اگر ہو) صرف اسی صورت میں واپس ہوگی جب مزار تجربہ منسوخ کرے یا تجربہ ابھی شروع نہ ہوا ہو۔", ms: "Yuran pentadbiran (jika ada) hanya dikembalikan jika Mzar membatalkan pengalaman atau jika pengalaman belum bermula.", ru: "Административные сборы (если есть) возвращаются, только если Mzar отменит программу или она ещё не началась." }),
		},
	];

	return (
		<section className="bg-[#f5f2ed] py-20 md:py-32">
			<div className="container mx-auto max-w-5xl px-6 lg:px-8">
				<div className="mb-16 text-center">
					<h2 className="mb-4 text-4xl text-[#0d5940] md:text-5xl">
						{mzPick(__loc, { ar: "التفاصيل الكاملة", en: "Detailed Information", fr: "Informations détaillées", tr: "Ayrıntılı bilgiler", ur: "تفصیلی معلومات", ms: "Maklumat Terperinci", ru: "Подробная информация" })}
					</h2>
					<p className="mx-auto max-w-2xl text-xl text-[#718096]">
						{mzPick(__loc, { ar: "كل ما تحتاج معرفته عن سياسة الحجز والإلغاء", en: "Everything you need to know about the booking and cancellation policy", fr: "Tout ce qu'il faut savoir sur la politique de réservation et d'annulation", tr: "Rezervasyon ve iptal politikası hakkında bilmeniz gereken her şey", ur: "بُکنگ اور منسوخی کی پالیسی کے بارے میں ضروری معلومات", ms: "Semua yang perlu anda tahu tentang polisi tempahan dan pembatalan", ru: "Всё, что нужно знать о правилах бронирования и отмены" })}
					</p>
				</div>

				<div className="space-y-4">
					{policyItems.map((item) => {
						const isOpen = openId === item.id;
						return (
							<div
								key={item.id}
								className="overflow-hidden rounded-3xl border-2 border-transparent bg-white transition-all duration-300 hover:border-[#c9a961] hover:shadow-lg"
							>
								<button
									onClick={() => toggleItem(item.id)}
									className="flex w-full items-start justify-between gap-6 px-8 py-6 text-start"
								>
									<h3 className="flex-1 text-2xl text-[#0d5940]">
										{item.question}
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
												<p className="text-xl leading-relaxed text-[#4a5568]">
													{item.answer}
												</p>
											</div>
										</motion.div>
									)}
								</AnimatePresence>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
