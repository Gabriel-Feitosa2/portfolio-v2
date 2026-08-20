import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, LocalizedString } from '../types';
import { translations } from '../i18n/translations';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (section: keyof typeof translations.pt) => any;
  getLocalized: (obj: LocalizedString) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    // 1. Check localStorage first
    const saved = localStorage.getItem('user_portfolio_lang') as Language | null;
    if (saved === 'pt' || saved === 'en') {
      return saved;
    }

    // 2. Auto-detect from browser navigator
    if (typeof navigator !== 'undefined') {
      const browserLang = (navigator.languages && navigator.languages.length > 0)
        ? navigator.languages[0]
        : navigator.language;

      if (browserLang && browserLang.toLowerCase().startsWith('pt')) {
        return 'pt';
      }
    }

    return 'en';
  });

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem('user_portfolio_lang', newLang);
    document.documentElement.lang = newLang === 'pt' ? 'pt-BR' : 'en';
  };

  const toggleLang = () => {
    setLang(lang === 'pt' ? 'en' : 'pt');
  };

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  }, [lang]);

  const t = (section: keyof typeof translations.pt) => {
    return translations[lang][section] || translations.en[section];
  };

  const getLocalized = (obj: LocalizedString): string => {
    if (!obj) return '';
    return obj[lang] || obj.en || obj.pt || '';
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t, getLocalized }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
