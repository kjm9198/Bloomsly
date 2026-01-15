"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo } from "react";
import { Locale, getTranslation, Translations } from "@/lib/i18n";
import { Track } from "@/lib/tracks";

interface I18nContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Translations;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

// Map track to locale for convenience
export const trackToLocale: Record<Track, Locale> = {
  english: 'en',
  vietnamese: 'vi',
  polish: 'pl',
  cs: 'en', // CS uses English UI
};

// Map locale to display info
export const localeInfo: Record<Locale, { name: string; nativeName: string; flag: string }> = {
  en: { name: 'English', nativeName: 'English', flag: '🇬🇧' },
  vi: { name: 'Vietnamese', nativeName: 'Tiếng Việt', flag: '🇻🇳' },
  pl: { name: 'Polish', nativeName: 'Polski', flag: '🇵🇱' },
};

interface I18nProviderProps {
  children: ReactNode;
  defaultLocale?: Locale;
}

// Get initial locale from localStorage (client-side only)
function getInitialLocale(): Locale {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('preferredLocale') as Locale | null;
    if (saved && ['en', 'vi', 'pl'].includes(saved)) {
      return saved;
    }
  }
  return 'en';
}

export function I18nProvider({ children, defaultLocale }: I18nProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(() => defaultLocale || getInitialLocale());
  
  const t = useMemo(() => getTranslation(locale), [locale]);

  // Sync to localStorage when locale changes
  useEffect(() => {
    localStorage.setItem('preferredLocale', locale);
  }, [locale]);

  // Auto-detect browser language on first load if no saved preference
  useEffect(() => {
    const saved = localStorage.getItem('preferredLocale') as Locale | null;
    if (!saved && typeof navigator !== 'undefined') {
      const browserLang = navigator.language.split('-')[0] as Locale;
      if (['en', 'vi', 'pl'].includes(browserLang)) {
        setLocaleState(browserLang);
      }
    }
  }, []);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
  };

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}

// Hook to get translations without the full context (for server components fallback)
export function useTranslations(locale?: Locale) {
  return getTranslation(locale || 'en');
}
