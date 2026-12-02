"use client";

import { dirOf as mzDir } from "@/i18n/locales";
import HeroSection from "./components/HeroSection";
import GallerySection from "./components/GallerySection";
import { useCurrentLocale } from "@/lib/useLocale";
  
import { useState, useEffect } from 'react';


export default function Gallary() {
  const { locale } = useCurrentLocale();
  const language = locale;

  // useEffect(() => {
  //   const storedLang = localStorage.getItem('lang');
  //   if (storedLang) {
  //     setLanguage(storedLang);
  //   } else {
  //     // Default to Arabic if no language is set
  //     localStorage.setItem('lang', 'ar');
  //   }
  // }, []);

  return (
    <main className="min-h-screen flex flex-col items-stretch" dir={mzDir(language)}>
      <HeroSection />
      <GallerySection />
    </main>
    
  );
}
