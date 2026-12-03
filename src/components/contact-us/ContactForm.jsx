"use client";

import { pick as mzPick } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";
import { useState } from "react";
import { Send, Shield } from "lucide-react";
import { API_BASE_URL_NEW } from "@/lib/apiConfig";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import Image from "next/image";

export function ContactForm({ isAr, InquiryType }) {
	const __loc = useMzLocale();
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		phone: "",
		inquiryType: "",
		message: "",
	});
	const [loading, setLoading] = useState(false);

	// new: status message shown in the form (type: 'success' | 'error' | '')
	const [status, setStatus] = useState({ text: "", type: "" });
	const { executeRecaptcha } = useGoogleReCaptcha();

	const validate = () => {
		if (!formData.name.trim()) {
			setStatus({
				text: mzPick(__loc, { ar: "الرجاء إدخال الاسم الكامل", en: "Please enter your full name", fr: "Veuillez saisir votre nom complet", tr: "Lütfen adınızı ve soyadınızı girin", ur: "براہ کرم اپنا پورا نام درج کریں", ms: "Sila masukkan nama penuh anda", ru: "Введите полное имя" }),
				type: "error",
			});
			return false;
		}
		if (!formData.email.trim()) {
			setStatus({
				text: mzPick(__loc, { ar: "الرجاء إدخال البريد الإلكتروني", en: "Please enter your email address", fr: "Veuillez saisir votre adresse e-mail", tr: "Lütfen e-posta adresinizi girin", ur: "براہ کرم اپنا ای میل ایڈریس درج کریں", ms: "Sila masukkan alamat e-mel anda", ru: "Введите адрес электронной почты" }),
				type: "error",
			});
			return false;
		}
		if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
			setStatus({
				text: mzPick(__loc, { ar: "الرجاء إدخال بريد إلكتروني صالح", en: "Please enter a valid email", fr: "Veuillez saisir une adresse e-mail valide", tr: "Lütfen geçerli bir e-posta girin", ur: "براہ کرم درست ای میل درج کریں", ms: "Sila masukkan e-mel yang sah", ru: "Введите корректный адрес почты" }),
				type: "error",
			});
			return false;
		}
		if (!formData.phone.trim()) {
			setStatus({
				text: mzPick(__loc, { ar: "الرجاء إدخال رقم الجوال", en: "Please enter your phone number", fr: "Veuillez saisir votre numéro de téléphone", tr: "Lütfen telefon numaranızı girin", ur: "براہ کرم اپنا فون نمبر درج کریں", ms: "Sila masukkan nombor telefon anda", ru: "Введите номер телефона" }),
				type: "error",
			});
			return false;
		}
		if (!formData.inquiryType) {
			setStatus({
				text: mzPick(__loc, { ar: "الرجاء اختيار نوع الاستفسار", en: "Please select an inquiry type", fr: "Veuillez choisir un type de demande", tr: "Lütfen bir talep türü seçin", ur: "براہ کرم استفسار کی قسم منتخب کریں", ms: "Sila pilih jenis pertanyaan", ru: "Выберите тип обращения" }),
				type: "error",
			});
			return false;
		}
		if (!formData.message.trim()) {
			setStatus({
				text: mzPick(__loc, { ar: "الرجاء كتابة الرسالة", en: "Please write your message", fr: "Veuillez écrire votre message", tr: "Lütfen mesajınızı yazın", ur: "براہ کرم اپنا پیغام لکھیں", ms: "Sila tulis mesej anda", ru: "Напишите сообщение" }),
				type: "error",
			});
			return false;
		}
		// clear any previous error before submit
		setStatus({ text: "", type: "" });
		return true;
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!validate()) return;

		if (!executeRecaptcha) {
			setStatus({
				text: mzPick(__loc, { ar: "خدمة الكابتشا غير متاحة حالياً", en: "Captcha not available", fr: "Captcha indisponible", tr: "Captcha kullanılamıyor", ur: "کیپچا دستیاب نہیں", ms: "Captcha tidak tersedia", ru: "Капча недоступна" }),
				type: "error",
			});
			return;
		}

		setLoading(true);
		try {
			const token = await executeRecaptcha("contact_form");
			if (!token) {
				setStatus({
					text: mzPick(__loc, { ar: "يرجى التحقق من الكابتشا", en: "Please complete captcha", fr: "Veuillez compléter le captcha", tr: "Lütfen captcha'yı tamamlayın", ur: "براہ کرم کیپچا مکمل کریں", ms: "Sila lengkapkan captcha", ru: "Пройдите проверку капчи" }),
					type: "error",
				});
				setLoading(false);
				return;
			}

			const res = await fetch("/api/contact-submit", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					name: formData.name,
					email: formData.email,
					phone: formData.phone,
					inquiryType: formData.inquiryType,
					message: formData.message,
					lang: __loc,
					captcha_token: token,
				}),
			});

			const json = await res.json();
			if (!res.ok || !json?.status) {
				setStatus({
					text: mzPick(__loc, { ar: "فشل التحقق من الكابتشا أو الإرسال", en: "Captcha verification or send failed", fr: "La vérification du captcha ou l'envoi a échoué", tr: "Captcha doğrulaması veya gönderim başarısız oldu", ur: "کیپچا کی تصدیق یا پیغام بھیجنا ناکام ہو گیا", ms: "Pengesahan captcha atau penghantaran gagal", ru: "Ошибка проверки капчи или отправки" }),
					type: "error",
				});
				return;
			}

			setFormData({
				name: "",
				email: "",
				phone: "",
				inquiryType: "",
				message: "",
			});
			const successMsg =
				json?.message || (mzPick(__loc, { ar: "تم الإرسال بنجاح", en: "Sent successfully", fr: "Envoyé avec succès", tr: "Başarıyla gönderildi", ur: "کامیابی سے بھیج دیا گیا", ms: "Berjaya dihantar", ru: "Успешно отправлено" }));
			const ref = json?.data?.ref_no ? ` (${json.data.ref_no})` : "";
			let refText = mzPick(__loc, { ar: "المرجع", en: "reference", fr: "référence", tr: "referans", ur: "حوالہ", ms: "rujukan", ru: "номер" });
			setStatus({
				text: `${successMsg} ${ref ? `, ${refText} ${ref}` : ""}`,
				type: "success",
			});
		} catch (err) {
			setStatus({
				text: mzPick(__loc, { ar: "حدث خطأ في الاتصال", en: "Network error", fr: "Erreur réseau", tr: "Ağ hatası", ur: "نیٹ ورک کی خرابی", ms: "Ralat rangkaian", ru: "Ошибка сети" }),
				type: "error",
			});
		} finally {
			setLoading(false);
		}
	};

	const handleChange = (e) => {
		// clear status on user change (helps remove old errors)
		if (status.type) setStatus({ text: "", type: "" });
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	// console.log("InquiryType Data:", InquiryType);

	return (
		<section id="contact-us-form" className="bg-[#f5f2ed] py-20 md:py-28">
			<div className="container mx-auto max-w-7xl px-6 lg:px-8">
				<div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
					{/* Right: Form */}
					<div className="order-2 lg:order-1">
						<h2 className="mb-4 text-4xl text-[#0d5940] md:text-5xl">
							{mzPick(__loc, { ar: "أرسل لنا رسالة", en: "Send Us a Message", fr: "Envoyez-nous un message", tr: "Bize mesaj gönderin", ur: "ہمیں پیغام بھیجیں", ms: "Hantar Mesej kepada Kami", ru: "Напишите нам" })}
						</h2>
						<p className="mb-6 text-xl text-[#718096]">
							{mzPick(__loc, { ar: "املأ النموذج وسنقوم بالرد عليك في أسرع وقت.", en: "Fill out the form, and we will respond as soon as possible", fr: "Remplissez le formulaire et nous vous répondrons dans les plus brefs délais", tr: "Formu doldurun, en kısa sürede yanıt verelim", ur: "فارم پُر کریں، ہم جلد از جلد جواب دیں گے", ms: "Isi borang dan kami akan membalas secepat mungkin", ru: "Заполните форму, и мы ответим как можно скорее" })}
						</p>

						<form onSubmit={handleSubmit} className="space-y-6">
							{/* Name */}
							<div>
								<label
									htmlFor="name"
									className="mb-2 block text-xl text-[#4a5568]"
								>
									{mzPick(__loc, { ar: "الاسم الكامل", en: "Full Name", fr: "Nom complet", tr: "Ad soyad", ur: "پورا نام", ms: "Nama Penuh", ru: "Полное имя" })}
								</label>
								<input
									type="text"
									id="name"
									name="name"
									value={formData.name}
									onChange={handleChange}
									className="w-full rounded-2xl border-2 border-[#e2e8f0] bg-white px-6 py-4 text-xl text-[#1a1a1a] transition-colors focus:border-[#c9a961] focus:outline-none"
									placeholder={
										mzPick(__loc, { ar: "أدخل اسمك الكامل", en: "Enter your full name", fr: "Saisissez votre nom complet", tr: "Adınızı ve soyadınızı girin", ur: "اپنا پورا نام درج کریں", ms: "Masukkan nama penuh anda", ru: "Введите полное имя" })
									}
								/>
							</div>

							{/* Email */}
							<div>
								<label
									htmlFor="email"
									className="mb-2 block text-xl text-[#4a5568]"
								>
									{mzPick(__loc, { ar: "البريد الإلكتروني", en: "Email Address", fr: "Adresse e-mail", tr: "E-posta adresi", ur: "ای میل ایڈریس", ms: "Alamat E-mel", ru: "Электронная почта" })}
								</label>
								<input
									type="email"
									id="email"
									name="email"
									value={formData.email}
									onChange={handleChange}
									className="w-full rounded-2xl border-2 border-[#e2e8f0] bg-white px-6 py-4 text-xl text-[#1a1a1a] transition-colors focus:border-[#c9a961] focus:outline-none"
									placeholder="example@email.com"
								/>
							</div>

							{/* Phone */}
							<div>
								<label
									htmlFor="phone"
									className="mb-2 block text-xl text-[#4a5568]"
								>
									{mzPick(__loc, { ar: "رقم الجوال", en: "Phone Number", fr: "Numéro de téléphone", tr: "Telefon numarası", ur: "فون نمبر", ms: "Nombor Telefon", ru: "Номер телефона" })}
								</label>
								<input
									type="tel"
									id="phone"
									name="phone"
									value={formData.phone}
									onChange={handleChange}
									className="w-full rounded-2xl border-2 border-[#e2e8f0] bg-white px-6 py-4 text-xl text-[#1a1a1a] transition-colors focus:border-[#c9a961] focus:outline-none"
									placeholder="+966 5XX XXX XXX"
								/>
							</div>

							{/* Inquiry Type */}
							<div>
								<label
									htmlFor="inquiryType"
									className="mb-2 block text-xl text-[#4a5568]"
								>
									{mzPick(__loc, { ar: "نوع الاستفسار", en: "Inquiry Type", fr: "Type de demande", tr: "Talep türü", ur: "استفسار کی قسم", ms: "Jenis Pertanyaan", ru: "Тип обращения" })}
								</label>
								<select
									id="inquiryType"
									name="inquiryType"
									value={formData.inquiryType}
									onChange={handleChange}
									className="w-full rounded-2xl border-2 border-[#e2e8f0] bg-white px-6 py-4 text-xl text-[#1a1a1a] transition-colors focus:border-[#c9a961] focus:outline-none"
								>
									<option value="">
										{mzPick(__loc, { ar: "اختر نوع الاستفسار", en: "Select Inquiry Type", fr: "Choisir le type de demande", tr: "Talep türünü seçin", ur: "استفسار کی قسم منتخب کریں", ms: "Pilih Jenis Pertanyaan", ru: "Выберите тип обращения" })}
									</option>
									{Array.isArray(InquiryType) &&
										InquiryType.map((it) => (
											<option key={it.id} value={it.id}>
												{it.name}
											</option>
										))}
								</select>
							</div>

							{/* Message */}
							<div>
								<label
									htmlFor="message"
									className="mb-2 block text-xl text-[#4a5568]"
								>
									{mzPick(__loc, { ar: "الرسالة", en: "Message", fr: "Message", tr: "Mesaj", ur: "پیغام", ms: "Mesej", ru: "Сообщение" })}
								</label>
								<textarea
									id="message"
									name="message"
									value={formData.message}
									onChange={handleChange}
									rows={6}
									className="w-full resize-none rounded-2xl border-2 border-[#e2e8f0] bg-white px-6 py-4 text-xl text-[#1a1a1a] transition-colors focus:border-[#c9a961] focus:outline-none"
									placeholder={
										mzPick(__loc, { ar: "اكتب رسالتك هنا...", en: "Write your message here...", fr: "Écrivez votre message ici…", tr: "Mesajınızı buraya yazın...", ur: "اپنا پیغام یہاں لکھیں...", ms: "Tulis mesej anda di sini...", ru: "Напишите сообщение здесь…" })
									}
								/>
							</div>

							{/* Status message (replaces toast) */}
							{status.text && (
								<div
									className={`mb-6 rounded-lg px-4 py-3 text-sm ${
										status.type === "success"
											? "bg-green-50 text-green-800"
											: "bg-red-50 text-red-800"
									}`}
									role="status"
									aria-live="polite"
								>
									{status.text}
								</div>
							)}

							{/* Submit Button */}
							<button
								type="submit"
								disabled={loading}
								className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#0d5940] px-8 py-5 text-xl text-white transition-all duration-300 hover:bg-[#116149] hover:shadow-xl disabled:opacity-60"
							>
								<span>
									{isAr
										? "إرسال الرسالة"
										: loading
										? "Sending..."
										: "Send Message"}
								</span>
								<Send className="h-6 w-6 transition-transform group-hover:translate-x-1" />
							</button>

							{/* Privacy Note */}
							<div className="flex items-center justify-center gap-2 text-center">
								<Shield className="h-5 w-5 text-[#c9a961]" />
								<p className="text-lg text-[#718096]">
									{mzPick(__loc, { ar: "جميع بياناتك محفوظة بسرية تامة", en: "All your information is kept strictly confidential ", fr: "Toutes vos informations restent strictement confidentielles ", tr: "Tüm bilgileriniz kesinlikle gizli tutulur ", ur: "آپ کی تمام معلومات مکمل طور پر خفیہ رکھی جاتی ہیں ", ms: "Semua maklumat anda dirahsiakan sepenuhnya ", ru: "Все ваши данные строго конфиденциальны " })}
								</p>
							</div>
						</form>
					</div>

					{/* Left: Illustration */}
					<div className="order-1 flex items-center justify-center lg:order-2">
						<div className="overflow-hidden rounded-3xl shadow-lg">
							<img
								src="/contact-us/contact-form.webp"
								alt={mzPick(__loc, { ar: "دعم العملاء", en: "Customer Support", fr: "Service client", tr: "Müşteri desteği", ur: "کسٹمر سپورٹ", ms: "Khidmat Pelanggan", ru: "Служба поддержки" })}
								className="h-full w-full object-cover"
								loading="lazy"
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
