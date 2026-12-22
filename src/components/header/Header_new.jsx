"use client";

import { pick as mzPick, isRtl as mzIsRtl, dirOf as mzDir } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";
import LanguageSwitcher from "./LanguageSwitcher";
import { Menu, X, Globe, ChevronRight, ChevronLeft, ChevronDown, Search } from "lucide-react";
import SiteSearch from "@/components/site/SiteSearch";
import { experiencePath } from "@/lib/experiences";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useCurrentLocale } from "@/lib/useLocale";
import { trackWhatsAppContactSelected } from "@/lib/analytics";

export default function Header() {
	const __loc = useMzLocale();
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const router = useRouter();
	const {
		locale: lang,
		isAr,
		barePath: bare,
		localizedHref: l,
		getSwitchPath,
	} = useCurrentLocale();

	const [isWhatsModalOpen, setIsWhatsModalOpen] = useState(false);
	const [searchOpen, setSearchOpen] = useState(false);
	const [servicesOpen, setServicesOpen] = useState(false);
	const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

	// One menu for everything bookable ("الخدمات" and "التجارب" merged), Makkah first.
	const serviceItems = [
		{ label: mzPick(__loc, { ar: "جميع التجارب", en: "All experiences", fr: "Toutes les expériences", tr: "Tüm deneyimler", ur: "تمام تجربات", ms: "Semua pengalaman", ru: "Все программы" }), href: l("/all-trips") },
		{ label: mzPick(__loc, { ar: "جولات مكة المكرمة", en: "Makkah tours", fr: "Visites à La Mecque", tr: "Mekke turları", ur: "مکہ مکرمہ کے دورے", ms: "Lawatan Makkah", ru: "Экскурсии по Мекке" }), href: l("/all-trips/makkah") },
		{ label: mzPick(__loc, { ar: "جولات المدينة المنورة", en: "Madinah tours", fr: "Visites à Médine", tr: "Medine turları", ur: "مدینہ منورہ کے دورے", ms: "Lawatan Madinah", ru: "Экскурсии по Медине" }), href: l("/all-trips/madinah") },
		{ label: mzPick(__loc, { ar: "جولات الحرمين الشريفين", en: "Two Holy Mosques tours", fr: "Visites des deux Saintes Mosquées", tr: "İki Harem turları", ur: "حرمین شریفین کے دورے", ms: "Lawatan Dua Tanah Suci", ru: "Экскурсии по двум Священным мечетям" }), href: l("/holy-sanctuaries-tours") },
		{ label: mzPick(__loc, { ar: "جولة معالم مكة بالحافلة", en: "Makkah sightseeing Bus tour", fr: "Circuit en bus touristique de La Mecque", tr: "Mekke şehir turu otobüsü", ur: "مکہ سیاحتی بس ٹور", ms: "Lawatan bas bersiar-siar Makkah", ru: "Обзорный автобусный тур по Мекке" }), href: experiencePath(96, lang) },
		{ label: mzPick(__loc, { ar: "مسارات تاريخية وإثرائية", en: "Historical & enriching trails", fr: "Parcours historiques et enrichissants", tr: "Tarihî ve zenginleştirici rotalar", ur: "تاریخی اور معلوماتی راستے", ms: "Laluan sejarah & pengayaan", ru: "Исторические и познавательные маршруты" }), href: l("/all-trips?type=1") },
		{ label: mzPick(__loc, { ar: "باقات العمرة", en: "Umrah packages", fr: "Forfaits Omra", tr: "Umre paketleri", ur: "عمرہ پیکجز", ms: "Pakej Umrah", ru: "Пакеты умры" }), href: l("/umrah-packages") },
		{ label: mzPick(__loc, { ar: "النقل والاستقبال", en: "Transfers & transportation", fr: "Transferts et transport", tr: "Transfer ve ulaşım", ur: "ٹرانسفر اور ٹرانسپورٹ", ms: "Pemindahan & pengangkutan", ru: "Трансферы и транспорт" }), href: l("/transportation") },
	];

	// Lock body scroll when modal is open
	useEffect(() => {
		if (isWhatsModalOpen) {
			document.body.style.overflow = "hidden";
		} else {
			document.body.style.overflow = "";
		}
		return () => {
			document.body.style.overflow = "";
		};
	}, [isWhatsModalOpen]);

	// Close on Escape key press
	useEffect(() => {
		const handleEscape = (e) => {
			if (e.key === "Escape") {
				setIsWhatsModalOpen(false);
			}
		};
		window.addEventListener("keydown", handleEscape);
		return () => window.removeEventListener("keydown", handleEscape);
	}, []);

	// Don't render the header on custom pages
	if (
		bare === "/saad-alqurashi" ||
		bare === "/saad-new" ||
		bare === "/special-tour" ||
		bare === "/raslania" ||
		bare === "/umrah" ||
		bare === "/mzar-hajjexpo2026" ||
		bare === "/diyafah-athar" ||
		bare === "/diyafah-athar-participation" ||
		bare === "/saira"
	) {
		return null;
	}

	// hide fixed whatsapp on booking pages
	const hideFixedWhats =
		bare === "/book-tour" ||
		bare === "/book-haram" ||
		bare === "/book-madinah" ||
		bare.startsWith("/book-path") ||
		bare.startsWith("/book-tour") ||
		bare.startsWith("/trip-detail");

	let showMenue = true;
	if (bare.startsWith("/hotel/")) {
		showMenue = false;
	}

	let showTopBar = true;
	if (bare === "/mashair" || bare === "/haram") {
		showTopBar = false;
	}

	const openWhatsAppModal = (e) => {
		e.preventDefault();
		setIsWhatsModalOpen(true);
	};

	return (
		<header className="md:sticky md:top-0 md:z-50 w-full">
			{/* Top Bar: one slim row. Contact (sales and customer service), licence, social, language. */}
			{showTopBar && (
				<div className="mz-topbar" dir={mzDir(__loc)}>
					<div className="mz-topbar__in">
						<div className="mz-topbar__contact">
							<span className="mz-topbar__label">{mzPick(__loc, { ar: "المبيعات وخدمة العملاء", en: "Sales & customer service", fr: "Ventes et service client", tr: "Satış ve müşteri hizmetleri", ur: "سیلز اور کسٹمر سروس", ms: "Jualan & khidmat pelanggan", ru: "Продажи и обслуживание клиентов" })}</span>
							<a href="tel:920005785" className="mz-topbar__item" aria-label={mzPick(__loc, { ar: "اتصل بالرقم الموحد 920005785", en: "Call 920005785", fr: "Appeler le 920005785", tr: "920005785'i arayın", ur: "920005785 پر کال کریں", ms: "Hubungi 920005785", ru: "Позвонить 920005785" })}>
								<i className="fa-solid fa-phone" aria-hidden="true"></i>
								<bdi dir="ltr">920005785</bdi>
							</a>
							<a
								href="https://wa.me/966580121025"
								target="_blank"
								rel="noopener noreferrer"
								className="mz-topbar__item"
								onClick={openWhatsAppModal}
								aria-label={mzPick(__loc, { ar: "تواصل عبر واتساب", en: "Chat on WhatsApp", fr: "Discuter sur WhatsApp", tr: "WhatsApp'tan yazın", ur: "واٹس ایپ پر بات کریں", ms: "Sembang di WhatsApp", ru: "Написать в WhatsApp" })}
							>
								<i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
								<span>{mzPick(__loc, { ar: "واتساب", en: "WhatsApp" })}</span>
							</a>
							<a href="mailto:contact@mzarapp.com" className="mz-topbar__item mz-topbar__wide">
								<i className="fa-solid fa-envelope" aria-hidden="true"></i>
								<span>contact@mzarapp.com</span>
							</a>
						</div>
						<div className="mz-topbar__end">
							<span className="mz-topbar__license mz-topbar__wide">
								<i className="fa-solid fa-circle-check" aria-hidden="true"></i>
								{mzPick(__loc, { ar: "مرخّصة من وزارة السياحة", en: "Licensed by the Ministry of Tourism", fr: "Agréé par le ministère du Tourisme", tr: "Turizm Bakanlığı lisanslı", ur: "وزارتِ سیاحت سے لائسنس یافتہ", ms: "Dilesenkan oleh Kementerian Pelancongan", ru: "Лицензия Министерства туризма" })}
							</span>
							<nav className="mz-topbar__social mz-topbar__wide" aria-label={mzPick(__loc, { ar: "حسابات مزار", en: "Mzar social accounts", fr: "Comptes sociaux de Mzar", tr: "Mzar sosyal medya hesapları", ur: "مزار کے سوشل میڈیا اکاؤنٹس", ms: "Akaun media sosial Mzar", ru: "Соцсети Mzar" })}>
								{[
									["https://www.youtube.com/@mzarapp", "fa-youtube", "YouTube"],
									["https://www.instagram.com/mzarapp/", "fa-instagram", "Instagram"],
									["https://x.com/mzarapp", "fa-x-twitter", "X"],
									["https://www.tiktok.com/@mzarapp", "fa-tiktok", "TikTok"],
									["https://www.linkedin.com/company/mzarapp", "fa-linkedin", "LinkedIn"],
									["https://www.facebook.com/mzarapp", "fa-facebook", "Facebook"],
								].map(([href, icon, label]) => (
									<a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
										<i className={`fa-brands ${icon}`} aria-hidden="true"></i>
									</a>
								))}
							</nav>
<LanguageSwitcher variant="topbar" locale={lang} barePath={bare} getSwitchPath={getSwitchPath} />
						</div>
					</div>
				</div>
			)}

			{/* Fixed WhatsApp button */}
			{!hideFixedWhats && (
				<button
					onClick={() => setIsWhatsModalOpen(true)}
					className="fixed-what border-none bg-transparent p-0 outline-none focus:outline-none cursor-pointer"
					aria-label="WhatsApp Channels"
					dir={mzDir(__loc)}
				>
					<i className="fa-brands fa-whatsapp"></i>
				</button>
			)}

			{/* WhatsApp Selection Modal */}
			{isWhatsModalOpen && (
				<div 
					className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm transition-opacity duration-300 whats-fadeIn"
					onClick={() => setIsWhatsModalOpen(false)}
				>
					{/* Custom animations styling */}
					<style dangerouslySetInnerHTML={{__html: `
						@keyframes whatsFadeIn {
							from { opacity: 0; }
							to { opacity: 1; }
						}
						@keyframes whatsScaleUp {
							from { transform: scale(0.95); opacity: 0; }
							to { transform: scale(1); opacity: 1; }
						}
						.whats-fadeIn {
							animation: whatsFadeIn 0.2s ease-out forwards;
						}
						.whats-scaleUp {
							animation: whatsScaleUp 0.25s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
						}
					`}} />

					<div 
						className="bg-white rounded-3xl max-w-sm sm:max-w-md w-full overflow-hidden shadow-2xl transform transition-all duration-300 scale-100 border border-gray-150 whats-scaleUp"
						onClick={(e) => e.stopPropagation()}
						dir={mzDir(__loc)}
					>
						{/* Modal Header */}
						<div className="flex items-center justify-between border-b pb-4 px-6 pt-6 bg-gray-50/50">
							<div className="flex flex-col text-start">
								<h3 className="text-lg font-extrabold text-[#3C6652]">
									{mzPick(__loc, { ar: "تواصل معنا عبر واتساب", en: "Contact us on WhatsApp", fr: "Contactez-nous sur WhatsApp", tr: "WhatsApp'tan bize ulaşın", ur: "واٹس ایپ پر ہم سے رابطہ کریں", ms: "Hubungi kami di WhatsApp", ru: "Напишите нам в WhatsApp" })}
								</h3>
								<p className="text-xs text-gray-500 mt-1">
									{mzPick(__loc, { ar: "كلا الرقمين للمبيعات وخدمة العملاء، اختر أيهما لبدء المحادثة", en: "Both numbers handle sales and customer service. Pick either to start chatting", fr: "Les deux numéros gèrent les ventes et le service client. Choisissez l'un ou l'autre pour discuter", tr: "Her iki numara da satış ve müşteri hizmetleri içindir. Sohbete başlamak için birini seçin", ur: "دونوں نمبر سیلز اور کسٹمر سروس کے لیے ہیں۔ بات شروع کرنے کے لیے کوئی بھی منتخب کریں", ms: "Kedua-dua nombor mengendalikan jualan dan khidmat pelanggan. Pilih mana-mana untuk mula bersembang", ru: "Оба номера — для продаж и обслуживания клиентов. Выберите любой, чтобы начать чат" })}
								</p>
							</div>
							<button 
								onClick={() => setIsWhatsModalOpen(false)}
								className="p-2 text-gray-400 hover:text-[#3C6652] hover:bg-gray-100 rounded-full transition-all duration-300"
								aria-label="Close modal"
							>
								<X size={20} />
							</button>
						</div>

						{/* Modal Body */}
						<div className="p-6 flex flex-col gap-4">
							{/* Option 1 */}
							<a
								href="https://wa.me/966580121025"
								target="_blank"
								rel="noopener noreferrer"
								data-no-whatsapp-intercept
								onClick={(e) => {
									e.stopPropagation();
									setIsWhatsModalOpen(false);
									trackWhatsAppContactSelected({
										line: "support_sales_1",
										number: "966580121025",
										source: "header_modal",
									});
								}}
								className="w-full flex items-center justify-between p-4 bg-[#F8F9FA] hover:bg-[#3C6652]/5 border border-gray-150 hover:border-[#3C6652] rounded-2xl transition-all duration-300 group hover:shadow-md cursor-pointer text-start"
							>
								<div className="flex items-center gap-4">
									<div className="w-12 h-12 rounded-full bg-[#25D366]/10 flex items-center justify-center text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white transition-all duration-300 shadow-md">
										<i className="fa-brands fa-whatsapp text-2xl"></i>
									</div>
									<div className="text-start">
										<span className="block text-sm font-bold text-gray-800">
											{mzPick(__loc, { ar: "المبيعات وخدمة العملاء", en: "Sales & customer service", fr: "Ventes et service client", tr: "Satış ve müşteri hizmetleri", ur: "سیلز اور کسٹمر سروس", ms: "Jualan & khidmat pelanggan", ru: "Продажи и обслуживание клиентов" })}
										</span>
										<span className="block text-xs text-gray-500 mt-1 font-mono tracking-wider" dir="ltr">
											+966 58 012 1025
										</span>
									</div>
								</div>
								<div className="w-8 h-8 rounded-full bg-gray-100 group-hover:bg-[#3C6652] flex items-center justify-center transition-all duration-300">
									{isAr ? (
										<ChevronLeft className="w-4 h-4 text-gray-400 group-hover:text-white transition-all duration-300 transform group-hover:-translate-x-1" />
									) : (
										<ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-white transition-all duration-300 transform group-hover:translate-x-1" />
									)}
								</div>
							</a>

							{/* Option 2 */}
							<a
								href="https://wa.me/966549177484"
								target="_blank"
								rel="noopener noreferrer"
								data-no-whatsapp-intercept
								onClick={(e) => {
									e.stopPropagation();
									setIsWhatsModalOpen(false);
									trackWhatsAppContactSelected({
										line: "support_sales_2",
										number: "966549177484",
										source: "header_modal",
									});
								}}
								className="w-full flex items-center justify-between p-4 bg-[#F8F9FA] hover:bg-[#3C6652]/5 border border-gray-150 hover:border-[#3C6652] rounded-2xl transition-all duration-300 group hover:shadow-md cursor-pointer text-start"
							>
								<div className="flex items-center gap-4">
									<div className="w-12 h-12 rounded-full bg-[#25D366]/10 flex items-center justify-center text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white transition-all duration-300 shadow-md">
										<i className="fa-brands fa-whatsapp text-2xl"></i>
									</div>
									<div className="text-start">
										<span className="block text-sm font-bold text-gray-800">
											{mzPick(__loc, { ar: "المبيعات وخدمة العملاء", en: "Sales & customer service", fr: "Ventes et service client", tr: "Satış ve müşteri hizmetleri", ur: "سیلز اور کسٹمر سروس", ms: "Jualan & khidmat pelanggan", ru: "Продажи и обслуживание клиентов" })}
										</span>
										<span className="block text-xs text-gray-500 mt-1 font-mono tracking-wider" dir="ltr">
											+966 54 917 7484
										</span>
									</div>
								</div>
								<div className="w-8 h-8 rounded-full bg-gray-100 group-hover:bg-[#3C6652] flex items-center justify-center transition-all duration-300">
									{isAr ? (
										<ChevronLeft className="w-4 h-4 text-gray-400 group-hover:text-white transition-all duration-300 transform group-hover:-translate-x-1" />
									) : (
										<ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-white transition-all duration-300 transform group-hover:translate-x-1" />
									)}
								</div>
							</a>
						</div>
					</div>
				</div>
			)}

			{/* Main Header */}
			<div
				className="bg-white shadow-md"
				dir={mzDir(__loc)}
			>
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div
						className={`flex items-center ${showMenue ? "justify-between" : "justify-center"} h-20`}
					>
						{/* Logo */}
						<div className="flex-shrink-0">
							<Link href={l("/")}>
								<Image
									src="/Home/header-logo.png"
									alt="logo"
									width={138}
									height={46}
									priority
								/>
							</Link>
						</div>

						{/* Desktop Navigation */}
						{showMenue && (
							<nav
								className="hidden lg:flex items-center gap-8"
								style={{ fontWeight: 500 }}
							>
								<a
									href={l("/")}
									className="text-[#3C6652] hover:text-[#867957] transition-colors"
								>
									{mzPick(__loc, { ar: "الرئيسية", en: "Home", fr: "Accueil", tr: "Ana sayfa", ur: "ہوم", ms: "Utama", ru: "Главная" })}
								</a>

								{/* Services Dropdown (الخدمات) */}
								<div
									className="relative py-2"
									onMouseEnter={() => setServicesOpen(true)}
									onMouseLeave={() => setServicesOpen(false)}
								>
									<button
										type="button"
										onClick={() => setServicesOpen(!servicesOpen)}
										className="flex items-center gap-1.5 text-[#3C6652] hover:text-[#867957] transition-colors focus:outline-none"
									>
										<span>{mzPick(__loc, { ar: "التجارب", en: "Experiences", fr: "Expériences", tr: "Deneyimler", ur: "تجربات", ms: "Pengalaman", ru: "Программы" })}</span>
										<ChevronDown
											size={16}
											className={`transition-transform duration-200 ${
												servicesOpen ? "rotate-180" : ""
											}`}
										/>
									</button>

									{/* Dropdown Menu */}
									<div
										className={`absolute top-full ${
											mzIsRtl(__loc) ? "right-0" : "left-0"
										} pt-2 w-64 transition-all duration-200 z-50 ${
											servicesOpen
												? "opacity-100 visible translate-y-0"
												: "opacity-0 invisible -translate-y-2 pointer-events-none"
										}`}
									>
										<div className="bg-white rounded-2xl shadow-xl border border-gray-150 p-2 flex flex-col gap-1">
											{serviceItems.map((item, idx) => (
												<Link
													key={idx}
													href={item.href}
													onClick={() => setServicesOpen(false)}
													className="flex items-center justify-between px-4 py-2.5 rounded-xl hover:bg-[#3C6652]/5 text-gray-800 hover:text-[#3C6652] transition-colors text-sm font-semibold group/item text-start"
												>
													<span>{item.label}</span>
													{isAr ? (
														<ChevronLeft
															size={14}
															className="opacity-0 group-hover/item:opacity-100 text-[#3C6652] transition-opacity"
														/>
													) : (
														<ChevronRight
															size={14}
															className="opacity-0 group-hover/item:opacity-100 text-[#3C6652] transition-opacity"
														/>
													)}
												</Link>
											))}
										</div>
									</div>
								</div>

								<a
									href={l("/about-us")}
									className="text-[#3C6652] hover:text-[#867957] transition-colors"
								>
									{mzPick(__loc, { ar: "عن مزار", en: "About Mzar", fr: "À propos de Mzar", tr: "Mzar hakkında", ur: "مزار کے بارے میں", ms: "Tentang Mzar", ru: "О Mzar" })}
								</a>
								<a
									href={l("/places")}
									className="text-[#3C6652] hover:text-[#867957] transition-colors"
								>
									{mzPick(__loc, { ar: "المعالم", en: "Landmarks", fr: "Lieux", tr: "Mekânlar", ur: "مقامات", ms: "Mercu tanda", ru: "Достопримечательности" })}
								</a>
								<a
									href={l("/blogs")}
									className="text-[#3C6652] hover:text-[#867957] transition-colors"
								>
									{mzPick(__loc, { ar: "المقالات", en: "Articles", fr: "Articles", tr: "Makaleler", ur: "مضامین", ms: "Artikel", ru: "Статьи" })}
								</a>
								<a
									href={l("/contact-us")}
									className="text-[#3C6652] hover:text-[#867957] transition-colors"
								>
									{mzPick(__loc, { ar: "تواصل معنا", en: "Contact Us", fr: "Nous contacter", tr: "Bize ulaşın", ur: "ہم سے رابطہ کریں", ms: "Hubungi Kami", ru: "Связаться с нами" })}
								</a>
							</nav>
						)}

						{/* Desktop CTA */}
						{showMenue && (
							<div className="hidden lg:flex items-center gap-4">
								<button
									type="button"
									onClick={() => setSearchOpen((v) => !v)}
									aria-expanded={searchOpen}
									aria-controls="site-search-panel"
									aria-label={mzPick(__loc, { ar: "البحث في الموقع", en: "Search the site", fr: "Rechercher sur le site", tr: "Sitede ara", ur: "سائٹ میں تلاش کریں", ms: "Cari di laman", ru: "Поиск по сайту" })}
									className="text-[#3C6652] hover:text-[#867957] transition-colors p-2 rounded-full"
								>
									<Search size={20} />
								</button>
								<a
									href={l("/all-trips")}
									className="bg-[#3C6652] text-white px-8 py-3 rounded-lg hover:bg-[#1E3A5F] transition-all shadow-md hover:shadow-lg"
									style={{ fontWeight: 500 }}
								>
									{mzPick(__loc, { ar: "احجز الآن", en: "Book Now", fr: "Réserver", tr: "Hemen rezervasyon yap", ur: "ابھی بُک کریں", ms: "Tempah Sekarang", ru: "Забронировать" })}
								</a>
								{!showTopBar && <LanguageSwitcher variant="menu" locale={lang} barePath={bare} getSwitchPath={getSwitchPath} />}
							</div>
						)}

						{/* Mobile search + menu buttons */}
						{showMenue && (
							<button
								type="button"
								className="lg:hidden text-[#3C6652] ms-auto me-3"
								onClick={() => setSearchOpen((v) => !v)}
								aria-expanded={searchOpen}
								aria-controls="site-search-panel"
								aria-label={mzPick(__loc, { ar: "البحث في الموقع", en: "Search the site", fr: "Rechercher sur le site", tr: "Sitede ara", ur: "سائٹ میں تلاش کریں", ms: "Cari di laman", ru: "Поиск по сайту" })}
							>
								<Search size={24} />
							</button>
						)}
						{showMenue && (
							<button
								className="lg:hidden text-[#3C6652]"
								onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
							>
								{mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
							</button>
						)}
					</div>

					{searchOpen && (
						<div id="site-search-panel" className="py-4 border-t">
							<SiteSearch lang={lang} variant="panel" autoFocus />
						</div>
					)}

					{/* Mobile Navigation */}
					{mobileMenuOpen && (
						<div className="lg:hidden py-4 border-t text-center">
							<nav className="flex flex-col gap-4" style={{ fontWeight: 500 }}>
								<a
									href={l("/")}
									className="text-[#3C6652] hover:text-[#857856] transition-colors"
								>
									{mzPick(__loc, { ar: "الرئيسية", en: "Home", fr: "Accueil", tr: "Ana sayfa", ur: "ہوم", ms: "Utama", ru: "Главная" })}
								</a>

								{/* Mobile Services Accordion */}
								<div className="flex flex-col items-center">
									<button
										type="button"
										onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
										className="flex items-center justify-center gap-1.5 text-[#3C6652] hover:text-[#857856] transition-colors focus:outline-none"
									>
										<span>{mzPick(__loc, { ar: "التجارب", en: "Experiences", fr: "Expériences", tr: "Deneyimler", ur: "تجربات", ms: "Pengalaman", ru: "Программы" })}</span>
										<ChevronDown
											size={16}
											className={`transition-transform duration-200 ${
												mobileServicesOpen ? "rotate-180" : ""
											}`}
										/>
									</button>

									{mobileServicesOpen && (
										<div className="flex flex-col gap-1.5 py-2 px-3 bg-gray-50/90 rounded-2xl my-2 w-full max-w-xs mx-auto border border-gray-150">
											{serviceItems.map((item, idx) => (
												<Link
													key={idx}
													href={item.href}
													onClick={() => {
														setMobileServicesOpen(false);
														setMobileMenuOpen(false);
													}}
													className="text-sm font-semibold text-gray-700 hover:text-[#3C6652] hover:bg-white py-2 px-3 rounded-xl transition-colors text-center"
												>
													{item.label}
												</Link>
											))}
										</div>
									)}
								</div>

								<a
									href={l("/about-us")}
									className="text-[#3C6652] hover:text-[#857856] transition-colors"
								>
									{mzPick(__loc, { ar: "عن مزار", en: "About Mzar", fr: "À propos de Mzar", tr: "Mzar hakkında", ur: "مزار کے بارے میں", ms: "Tentang Mzar", ru: "О Mzar" })}
								</a>
								<a
									href={l("/places")}
									className="text-[#3C6652] hover:text-[#857856] transition-colors"
								>
									{mzPick(__loc, { ar: "المعالم", en: "Landmarks", fr: "Lieux", tr: "Mekânlar", ur: "مقامات", ms: "Mercu tanda", ru: "Достопримечательности" })}
								</a>
								<a
									href={l("/blogs")}
									className="text-[#3C6652] hover:text-[#857856] transition-colors"
								>
									{mzPick(__loc, { ar: "المقالات", en: "Articles", fr: "Articles", tr: "Makaleler", ur: "مضامین", ms: "Artikel", ru: "Статьи" })}
								</a>
								<a
									href={l("/contact-us")}
									className="text-[#3C6652] hover:text-[#857856] transition-colors"
								>
									{mzPick(__loc, { ar: "تواصل معنا", en: "Contact Us", fr: "Nous contacter", tr: "Bize ulaşın", ur: "ہم سے رابطہ کریں", ms: "Hubungi Kami", ru: "Связаться с нами" })}
								</a>
								<a
									href={l("/all-trips")}
									className="bg-[#3C6652] text-white px-6 py-3 rounded-lg hover:bg-[#1E3A5F] transition-colors"
									style={{ fontWeight: 500 }}
								>
									{mzPick(__loc, { ar: "احجز الآن", en: "Book Now", fr: "Réserver", tr: "Hemen rezervasyon yap", ur: "ابھی بُک کریں", ms: "Tempah Sekarang", ru: "Забронировать" })}
								</a>
								{/* <LanguageSwitcher variant="menu" locale={lang} barePath={bare} getSwitchPath={getSwitchPath} /> */}
							</nav>
						</div>
					)}
				</div>
			</div>
		</header>
	);
}
