'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { dict } from './i18n';

const LangContext = createContext({ lang: 'es', setLang: () => {}, t: dict.es });

export function LangProvider({ children }) {
  const [lang, setLangState] = useState('es');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('lang');
      if (saved === 'es' || saved === 'en') setLangState(saved);
      else if (navigator.language && !navigator.language.toLowerCase().startsWith('es')) setLangState('en');
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l) => {
    setLangState(l);
    try {
      localStorage.setItem('lang', l);
    } catch {}
  };

  return <LangContext.Provider value={{ lang, setLang, t: dict[lang] }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
