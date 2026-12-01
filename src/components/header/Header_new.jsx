"use client";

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
		{ label: isAr ? "جميع التجارب" : "All experiences", href: l("/all-trips") },
		{ label: isAr ? "جولات مكة المكرمة" : "Makkah tours", href: l("/all-trips?city_id=1") },
		{ label: isAr ? "جولات المدينة المنورة" : "Madinah tours", href: l("/all-trips?city_id=2") },
		{ label: isAr ? "جولات الحرمين الشريفين" : "Two Holy Mosques tours", href: l("/holy-sanctuaries-tours") },
		{ label: isAr ? "جولة معالم مكة بالحافلة" : "Makkah sightseeing Bus tour", href: experiencePath(96, lang) },
		{ label: isAr ? "مسارات تاريخية وإثرائية" : "Historical & enriching trails", href: l("/all-trips?type=1") },
		{ label: isAr ? "باقات العمرة" : "Umrah packages", href: l("/umrah-packages") },
		{ label: isAr ? "النقل والاستقبال" : "Transfers & transportation", href: l("/transportation") },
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

	// Switch language by navigating to the same bare path under the other locale
	const switchLang = () => {
		if (bare.startsWith("/blog/")) {
		return ;
	}
		const nextLang = isAr ? "en" : "ar";
		const nextPath = getSwitchPath(nextLang);
		// router.push(nextPath);
		window.location.href = nextPath;
	};

	const openWhatsAppModal = (e) => {
		e.preventDefault();
		setIsWhatsModalOpen(true);
	};

	return (
		<header className="md:sticky md:top-0 md:z-50 w-full">
			{/* Top Bar */}
			{showTopBar && (
				<div
					className="bg-[#3C6652] text-white py-2"
					dir={isAr ? "rtl" : "ltr"}
				>
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<div className="flex flex-col md:flex-row items-center justify-between text-sm">
							<div className="flex items-center justify-center gap-2 flex-wrap mb-2 md:mb-0">
								<a
									href="mailto:contact@mzarapp.com"
									className="flex items-center gap-1 hover:underline"
								>
									<i className="fa-solid fa-envelope"></i>
									contact@mzarapp.com
								</a>
								<a
									href="tel:920005785"
									className="flex items-center gap-1 hover:underline"
								>
									<i className="fa-solid fa-phone"></i>
									920005785
								</a>
								<a
									href="https://wa.me/+966580121025"
									target="_blank"
									rel="noopener noreferrer"
									className="flex items-center gap-1 hover:underline"
									onClick={openWhatsAppModal}
								>
									<i className="fa-brands fa-whatsapp"></i>
									+966580121025
								</a>
								{/* second number */}
								<a
									href="https://wa.me/+966549177484"
									target="_blank"
									rel="noopener noreferrer"
									className="flex items-center gap-1 hover:underline"
									onClick={openWhatsAppModal}
								>
									<i className="fa-brands fa-whatsapp"></i>
									+966549177484
								</a>
							</div>
							<div className="flex flex-col md:flex-row items-center gap-3 md:gap-6">
								<div className="flex items-center gap-4">
									<a
										href="https://www.youtube.com/@mzarapp"
										target="_blank"
										rel="noopener noreferrer"
									>
										<i className="fa-brands fa-youtube text-white"></i>
									</a>
									<a
										href="https://www.instagram.com/mzarapp/"
										target="_blank"
										rel="noopener noreferrer"
									>
										<i className="fa-brands fa-instagram text-white"></i>
									</a>
									<a
										href="https://www.facebook.com/mzarapp"
										target="_blank"
										rel="noopener noreferrer"
									>
										<i className="fa-brands fa-facebook text-white"></i>
									</a>
									<a
										href="https://www.linkedin.com/company/mzarapp"
										target="_blank"
										rel="noopener noreferrer"
									>
										<i className="fa-brands fa-linkedin text-white"></i>
									</a>
									<a
										href="https://www.tiktok.com/@mzarapp"
										target="_blank"
										rel="noopener noreferrer"
									>
										<i className="fa-brands fa-tiktok text-white"></i>
									</a>
									<a
										href="https://x.com/mzarapp"
										target="_blank"
										rel="noopener noreferrer"
									>
										<i className="fa-brands fa-x-twitter text-white"></i>
									</a>
								</div>
								<div className="flex items-start gap-2">
									<button
										className="flex items-center gap-2 px-3 py-1 bg-transparent hover:text-[#E7D3AF] transition-colors rounded"
										onClick={switchLang}
										aria-label={
											isAr ? "Switch to English" : "التبديل إلى العربية"
										}
										aria-pressed={isAr}
									>
										<Globe size={18} />
										<span className="font-medium text-base">
											{isAr ? "العربية" : "EN"}
										</span>
									</button>
								</div>
							</div>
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
					dir={isAr ? "ltr" : "rtl"}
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
						dir={isAr ? "rtl" : "ltr"}
					>
						{/* Modal Header */}
						<div className="flex items-center justify-between border-b pb-4 px-6 pt-6 bg-gray-50/50">
							<div className="flex flex-col text-start">
								<h3 className="text-lg font-extrabold text-[#3C6652]">
									{isAr ? "تواصل معنا عبر واتساب" : "Contact us on WhatsApp"}
								</h3>
								<p className="text-xs text-gray-500 mt-1">
									{isAr ? "اختر أحد أرقامنا المتاحة لبدء المحادثة" : "Select one of our active lines to start chatting"}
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
											{isAr ? "الدعم والمبيعات 1" : "Support & Sales 1"}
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
											{isAr ? "الدعم والمبيعات 2" : "Support & Sales 2"}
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
				dir={isAr ? "rtl" : "ltr"}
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
									{isAr ? "الرئيسية" : "Home"}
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
										<span>{isAr ? "التجارب" : "Experiences"}</span>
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
											isAr ? "right-0" : "left-0"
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
									{isAr ? "عن مزار" : "About Mzar"}
								</a>
								<a
									href={l("/places")}
									className="text-[#3C6652] hover:text-[#867957] transition-colors"
								>
									{isAr ? "المعالم" : "Landmarks"}
								</a>
								<a
									href={l("/blogs")}
									className="text-[#3C6652] hover:text-[#867957] transition-colors"
								>
									{isAr ? "المقالات" : "Articles"}
								</a>
								<a
									href={l("/contact-us")}
									className="text-[#3C6652] hover:text-[#867957] transition-colors"
								>
									{isAr ? "تواصل معنا" : "Contact Us"}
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
									aria-label={isAr ? "البحث في الموقع" : "Search the site"}
									className="text-[#3C6652] hover:text-[#867957] transition-colors p-2 rounded-full"
								>
									<Search size={20} />
								</button>
								<a
									href={l("/all-trips")}
									className="bg-[#3C6652] text-white px-8 py-3 rounded-lg hover:bg-[#1E3A5F] transition-all shadow-md hover:shadow-lg"
									style={{ fontWeight: 500 }}
								>
									{isAr ? "احجز الآن" : "Book Now"}
								</a>
								{!showTopBar && (
									<button
										className="flex items-center gap-2 px-3 py-1 bg-transparent hover:text-[#E7D3AF] transition-colors rounded"
										onClick={switchLang}
										aria-pressed={isAr}
									>
										<Globe size={18} />
										<span className="font-medium text-base">
											{isAr ? "العربية" : "EN"}
										</span>
									</button>
								)}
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
								aria-label={isAr ? "البحث في الموقع" : "Search the site"}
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
									{isAr ? "الرئيسية" : "Home"}
								</a>

								{/* Mobile Services Accordion */}
								<div className="flex flex-col items-center">
									<button
										type="button"
										onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
										className="flex items-center justify-center gap-1.5 text-[#3C6652] hover:text-[#857856] transition-colors focus:outline-none"
									>
										<span>{isAr ? "التجارب" : "Experiences"}</span>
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
									{isAr ? "عن مزار" : "About Mzar"}
								</a>
								<a
									href={l("/places")}
									className="text-[#3C6652] hover:text-[#857856] transition-colors"
								>
									{isAr ? "المعالم" : "Landmarks"}
								</a>
								<a
									href={l("/blogs")}
									className="text-[#3C6652] hover:text-[#857856] transition-colors"
								>
									{isAr ? "المقالات" : "Articles"}
								</a>
								<a
									href={l("/contact-us")}
									className="text-[#3C6652] hover:text-[#857856] transition-colors"
								>
									{isAr ? "تواصل معنا" : "Contact Us"}
								</a>
								<a
									href={l("/all-trips")}
									className="bg-[#3C6652] text-white px-6 py-3 rounded-lg hover:bg-[#1E3A5F] transition-colors"
									style={{ fontWeight: 500 }}
								>
									{isAr ? "احجز الآن" : "Book Now"}
								</a>
								{!showTopBar && (
									<button
										className="flex items-center justify-center gap-2 px-3 py-1 bg-transparent hover:text-[#E7D3AF] transition-colors rounded"
										onClick={switchLang}
										aria-pressed={isAr}
									>
										<Globe size={18} />
										<span className="font-medium text-base">
											{isAr ? "العربية" : "EN"}
										</span>
									</button>
								)}
							</nav>
						</div>
					)}
				</div>
			</div>
		</header>
	);
}
