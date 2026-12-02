import Image from "next/image";
import { Mail, Phone, MessageCircle, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { experiencePath } from "@/lib/experiences";
import Authorities from "./Authorities";
import { MOT_LICENSE, CR_NUMBER } from "./TrustBar";
import s from "./site.module.css";

function XIcon() {
	return (
		<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
			<path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.2h1.7L7.4 4.7H5.57l11.1 14.5Z" />
		</svg>
	);
}
function TikTokIcon() {
	return (
		<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
			<path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
		</svg>
	);
}

/**
 * Site footer, rendered on the server so its links (experiences, policies, contact) are in the HTML
 * for search engines. Dark green background per the identity; authorities on a light band above it.
 */
export default function SiteFooter({ lang = "ar" }) {
	const isAr = lang === "ar";
	const l = (p) => `/${lang}${p}`;
	const t = (ar, en) => (isAr ? ar : en);

	const experiences = [
		[t("جولات مكة المكرمة", "Makkah tours"), l("/all-trips?city_id=1")],
		[t("جولات المدينة المنورة", "Madinah tours"), l("/all-trips?city_id=2")],
		[t("جولة معالم مكة بالحافلة", "Makkah sightseeing Bus tour"), experiencePath(96, lang)],
		[t("جولة المسجد الحرام", "Grand Mosque guided tour"), experiencePath(88, lang)],
		[t("جولة خاصة في المشاعر المقدسة", "Private holy sites tour"), experiencePath(45, lang)],
		[t("باقات العمرة", "Umrah packages"), l("/umrah-packages")],
		[t("النقل والاستقبال", "Transfers"), l("/transportation")],
	];
	const mzar = [
		[t("عن مزار", "About Mzar"), l("/about-us")],
		[t("حقائق عن مزار", "Facts about Mzar"), l("/facts")],
		[t("معالم مكة والمدينة", "Landmarks of Makkah and Madinah"), l("/places")],
		[t("المقالات", "Articles"), l("/blogs")],
		[t("آراء العملاء", "Customer reviews"), l("/reviews")],
		[t("تواصل معنا", "Contact us"), l("/contact-us")],
	];
	const help = [
		[t("الأسئلة الشائعة", "FAQ"), l("/faq")],
		[t("سياسة الإلغاء", "Cancellation policy"), l("/cancellation-policy")],
		[t("الشروط والأحكام", "Terms and conditions"), l("/terms-and-conditions")],
		[t("سياسة الخصوصية", "Privacy policy"), l("/privacy-policy")],
		[t("حذف الحساب", "Account deletion"), l("/account-deletion")],
	];
	const social = [
		["https://www.instagram.com/mzarapp/", "Instagram", <Instagram key="i" aria-hidden="true" />],
		["https://x.com/mzarapp", "X", <XIcon key="x" />],
		["https://www.tiktok.com/@mzarapp", "TikTok", <TikTokIcon key="t" />],
		["https://www.youtube.com/@mzarapp", "YouTube", <Youtube key="y" aria-hidden="true" />],
		["https://www.linkedin.com/company/mzarapp", "LinkedIn", <Linkedin key="l" aria-hidden="true" />],
		["https://www.facebook.com/mzarapp", "Facebook", <Facebook key="f" aria-hidden="true" />],
	];

	const Col = ({ title, items }) => (
		<nav aria-label={title}>
			<h2 className={s.footerTitle}>{title}</h2>
			<ul className={s.footerList}>
				{items.map(([label, href]) => (
					<li key={href}>
						<a href={href}>{label}</a>
					</li>
				))}
			</ul>
		</nav>
	);

	return (
		<footer className={s.footer} dir={isAr ? "rtl" : "ltr"} lang={lang}>
			<div className={s.footerTrust}>
				<div className={`${s.container} ${s.footerTrustInner}`}>
					<p className={s.footerTrustText} style={{ margin: 0 }}>
						<strong>{t("بالتعاون مع الجهات الرسمية", "In cooperation with the official authorities")}</strong>
						<span>
							{t(
								`مرخّصة من وزارة السياحة، رقم الترخيص ${MOT_LICENSE}`,
								`Licensed by the Ministry of Tourism, licence no. ${MOT_LICENSE}`,
							)}
						</span>
					</p>
					<Authorities lang={lang} />
				</div>
			</div>

			<div className={s.container}>
				<div className={s.footerMain}>
					<div className={s.footerBrand}>
						<a href={l("")} className={s.footerLogo} aria-label={t("مزار، الصفحة الرئيسية", "Mzar home")}>
							<Image src="/Home/header-logo.png" alt={t("مزار", "Mzar")} width={120} height={48} style={{ height: 40, width: "auto" }} />
						</a>
						<p>
							{t(
								"جولات إثرائية مرخّصة في مكة المكرمة والمدينة المنورة، بإرشاد متعدد اللغات يأخذك إلى قصص الأماكن.",
								"Licensed enrichment tours in Makkah and Madinah, with multilingual guidance that brings each place's story to life.",
							)}
						</p>
						<div className={s.social}>
							{social.map(([href, label, icon]) => (
								<a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
									{icon}
								</a>
							))}
						</div>
					</div>
					<Col title={t("التجارب", "Experiences")} items={experiences} />
					<Col title={t("مزار", "Mzar")} items={mzar} />
					<Col title={t("المساعدة والسياسات", "Help and policies")} items={help} />
					<div>
						<h2 className={s.footerTitle}>{t("المبيعات وخدمة العملاء", "Sales & customer service")}</h2>
						<ul className={s.footerList}>
							<li>
								<a href="tel:920005785">
									<Phone width={15} height={15} aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px" }} />{" "}
									<bdi dir="ltr">920005785</bdi>
								</a>
							</li>
							<li>
								<a href="https://wa.me/966580121025" target="_blank" rel="noopener noreferrer">
									<MessageCircle width={15} height={15} aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px" }} />{" "}
									<bdi dir="ltr">+966 58 012 1025</bdi>
								</a>
							</li>
							<li>
								<a href="https://wa.me/966549177484" target="_blank" rel="noopener noreferrer">
									<MessageCircle width={15} height={15} aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px" }} />{" "}
									<bdi dir="ltr">+966 54 917 7484</bdi>
								</a>
							</li>
							<li>
								<a href="mailto:contact@mzarapp.com">
									<Mail width={15} height={15} aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px" }} />{" "}
									contact@mzarapp.com
								</a>
							</li>
						</ul>
						<h2 className={s.footerTitle} style={{ marginTop: 18 }}>
							{t("الدفع", "Payment")}
						</h2>
						<ul className={s.payments} aria-label={t("طرق الدفع المقبولة", "Accepted payment methods")}>
							{[
								["mada", t("مدى", "mada")],
								["visa", "Visa"],
								["mastercard", "Mastercard"],
							].map(([file, label]) => (
								<li key={file}>
									<img src={`/payments/${file}.svg`} alt={label} width={50} height={30} loading="lazy" decoding="async" />
								</li>
							))}
						</ul>
					</div>
				</div>
				<div className={s.footerBottom}>
					<span>
						© {new Date().getFullYear()} {t("مزار", "Mzar")} ·{" "}
						{t(
							`مرخّصة من وزارة السياحة رقم ${MOT_LICENSE} | تنظيم الرحلات السياحية`,
							`Licensed by the Ministry of Tourism no. ${MOT_LICENSE} | Tour organization`,
						)}
					</span>
					<span>{t(`السجل التجاري: ${CR_NUMBER}`, `CR: ${CR_NUMBER}`)}</span>
				</div>
			</div>
		</footer>
	);
}
