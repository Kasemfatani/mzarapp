"use client";

import { pick as mzPick } from "@/i18n/locales";
import { useMzLocale } from "@/i18n/LocaleContext";
import { useEffect } from "react";
import { useCurrentLocale } from "@/lib/useLocale";

const WHATSAPP_NUMBER = "966580121025";

export default function WhatsAppBookingRedirect() {
	const __loc = useMzLocale();
	const { isAr } = useCurrentLocale();

	useEffect(() => {
		const handleGlobalClick = (e) => {
			const anchor = e.target.closest("a");
			if (!anchor || !anchor.href) return;

			if (
				anchor.hasAttribute("data-no-intercept") ||
				anchor.closest("[data-no-whatsapp-intercept]")
			) {
				return;
			}

			const rawHref = anchor.getAttribute("href") || "";
			let pathname = "";
			try {
				pathname = new URL(anchor.href, window.location.origin).pathname;
			} catch {
				pathname = rawHref.split("?")[0];
			}

			const isBookMadinah = pathname.startsWith("/book-madinah") || rawHref.includes("book-madinah");
			const isBookHaram = pathname.startsWith("/book-haram") || rawHref.includes("book-haram");
			const isBookTour = pathname.startsWith("/book-tour") || rawHref.includes("book-tour");
			const isBookPath = pathname.startsWith("/book-path") || rawHref.includes("book-path");

			if (!isBookMadinah && !isBookHaram && !isBookTour && !isBookPath) {
				return;
			}

			e.preventDefault();
			e.stopPropagation();

			const card =
				anchor.closest("article, .group, [class*='card'], .ready-cont, section, .container") ||
				document;
			const titleEl = card.querySelector(
				"h1, h2, h3, h4, .title, [class*='title'], [class*='name']",
			);
			const extractedName = titleEl
				? titleEl.textContent.trim().replace(/\s+/g, " ")
				: "";

			let message = "";
			if (isBookMadinah) {
				message = mzPick(__loc, { ar: "السلام عليكم، أرغب بحجز جولة المسجد النبوي الإثرائية", en: "Hello, I would like to book the Prophet's Mosque Tour", fr: "Bonjour, je souhaite réserver la visite de la Mosquée du Prophète", tr: "Merhaba, Mescid-i Nebevî turunu rezerve etmek istiyorum", ur: "السلام علیکم، میں مسجد نبوی کا دورہ بُک کرنا چاہتا ہوں", ms: "Assalamualaikum, saya ingin menempah Lawatan Masjid Nabawi", ru: "Здравствуйте, хочу забронировать экскурсию по Мечети Пророка" });
			} else if (isBookHaram) {
				message = mzPick(__loc, { ar: "السلام عليكم، أرغب بحجز جولة المسجد الحرام الإثرائية", en: "Hello, I would like to book the Grand Mosque Tour", fr: "Bonjour, je souhaite réserver la visite de la Grande Mosquée", tr: "Merhaba, Mescid-i Haram turunu rezerve etmek istiyorum", ur: "السلام علیکم، میں مسجد الحرام کا دورہ بُک کرنا چاہتا ہوں", ms: "Assalamualaikum, saya ingin menempah Lawatan Masjidil Haram", ru: "Здравствуйте, хочу забронировать экскурсию по Заповедной мечети" });
			} else if (isBookTour) {
				message = mzPick(__loc, { ar: extractedName
						? `السلام عليكم، أرغب بحجز جولة ${extractedName}`
						: "السلام عليكم، أرغب بحجز جولة سياحية", en: extractedName
					? `Hello, I would like to book the ${extractedName} tour`
					: "Hello, I would like to book a tour", fr: extractedName
					? `Bonjour, je souhaite réserver la visite ${extractedName}`
					: "Bonjour, je souhaite réserver une visite", tr: extractedName
					? `Merhaba, ${extractedName} turunu rezerve etmek istiyorum`
					: "Merhaba, bir tur rezerve etmek istiyorum", ur: extractedName
					? `السلام علیکم، میں ${extractedName} کا دورہ بُک کرنا چاہتا ہوں`
					: "السلام علیکم، میں ایک دورہ بُک کرنا چاہتا ہوں", ms: extractedName
					? `Assalamualaikum, saya ingin menempah lawatan ${extractedName}`
					: "Assalamualaikum, saya ingin menempah lawatan", ru: extractedName
					? `Здравствуйте, хочу забронировать тур «${extractedName}»`
					: "Здравствуйте, хочу забронировать экскурсию" });
			} else if (isBookPath) {
				message = mzPick(__loc, { ar: extractedName
						? `السلام عليكم، أرغب بحجز مسار ${extractedName}`
						: "السلام عليكم، أرغب بحجز مسار إثرائي", en: extractedName
					? `Hello, I would like to book the ${extractedName} trail`
					: "Hello, I would like to book a trail experience", fr: extractedName
					? `Bonjour, je souhaite réserver le parcours ${extractedName}`
					: "Bonjour, je souhaite réserver un parcours", tr: extractedName
					? `Merhaba, ${extractedName} rotasını rezerve etmek istiyorum`
					: "Merhaba, bir rota deneyimi rezerve etmek istiyorum", ur: extractedName
					? `السلام علیکم، میں ${extractedName} کا راستہ بُک کرنا چاہتا ہوں`
					: "السلام علیکم، میں ایک راستے کا تجربہ بُک کرنا چاہتا ہوں", ms: extractedName
					? `Assalamualaikum, saya ingin menempah laluan ${extractedName}`
					: "Assalamualaikum, saya ingin menempah pengalaman laluan", ru: extractedName
					? `Здравствуйте, хочу забронировать маршрут «${extractedName}»`
					: "Здравствуйте, хочу забронировать маршрут" });
			}

			const targetUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
			window.open(targetUrl, "_blank", "noopener,noreferrer");
		};

		document.addEventListener("click", handleGlobalClick);
		return () => document.removeEventListener("click", handleGlobalClick);
	}, [isAr]);

	return null;
}
