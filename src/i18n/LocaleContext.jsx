"use client";

import { createContext, useContext } from "react";
import { DEFAULT_LOCALE } from "./locales";

const LocaleContext = createContext(DEFAULT_LOCALE);

export function LocaleProvider({ locale, children }) {
	return <LocaleContext.Provider value={locale || DEFAULT_LOCALE}>{children}</LocaleContext.Provider>;
}

// The page's language, for client components.
export function useMzLocale() {
	return useContext(LocaleContext);
}
