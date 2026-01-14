// ============================================
// Interface Language Configuration
// Languages for UI and explanations - NOT learning tracks
// Code examples always remain in English
// ============================================

export type InterfaceLanguage = 'en' | 'vi' | 'pl';

export interface LanguageConfig {
  code: InterfaceLanguage;
  name: string;
  nativeName: string;
  flag: string;
  shortName: string;
}

export const LANGUAGES: Record<InterfaceLanguage, LanguageConfig> = {
  en: {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    flag: '🇬🇧',
    shortName: 'EN',
  },
  vi: {
    code: 'vi',
    name: 'Vietnamese',
    nativeName: 'Tiếng Việt',
    flag: '🇻🇳',
    shortName: 'VI',
  },
  pl: {
    code: 'pl',
    name: 'Polish',
    nativeName: 'Polski',
    flag: '🇵🇱',
    shortName: 'PL',
  },
};

export const ALL_LANGUAGES: InterfaceLanguage[] = ['en', 'vi', 'pl'];

export function getLanguageConfig(lang: InterfaceLanguage): LanguageConfig {
  return LANGUAGES[lang];
}

// Default language
export const DEFAULT_LANGUAGE: InterfaceLanguage = 'en';

// Theme for the platform - single CS track
export const PLATFORM_THEME = {
  heroBg: 'from-slate-800 via-teal-900 to-emerald-900',
  accent: 'from-green-500 to-teal-600',
  primaryColor: 'emerald',
  icon: '🌱',
  name: 'Sproutsly',
};
