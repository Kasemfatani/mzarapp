import { cookies, headers } from "next/headers";

import { LOCALE_PREFIX_REGEX, DEFAULT_LOCALE, LOCALES, isLocale, isRtl } from "@/i18n/locales";

function isSupportedLocale(value) {
	return isLocale(value);
}

export function stripLocalePrefix(pathname) {
	if (!pathname) {
		return "/";
	}

	return pathname.replace(LOCALE_PREFIX_REGEX, "/").replace(/\/$/, "") || "/";
}

/** @returns {string} */
export function getServerLocale() {
	const reqHeaders = headers();
	const headerLocale = reqHeaders.get("x-locale");
	if (isSupportedLocale(headerLocale)) {
		return headerLocale;
	}

	const cookieLang = cookies().get("lang")?.value;
	if (isSupportedLocale(cookieLang)) {
		return cookieLang;
	}

	const acceptLanguage = (reqHeaders.get("accept-language") ?? "").toLowerCase();
	for (const part of acceptLanguage.split(",")) {
		const code = part.trim().slice(0, 2);
		if (LOCALES.includes(code)) return code;
	}
	return DEFAULT_LOCALE;
}
