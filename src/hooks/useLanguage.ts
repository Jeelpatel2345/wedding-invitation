import { useCallback, useEffect, useState } from 'react';
import { en } from '../i18n/en';
import { gu } from '../i18n/gu';
import { Language } from '../types/wedding';

const STORAGE_KEY = 'shubh_vivah_language';

export function useLanguage() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'gu') return saved;
    } catch {
      // ignore storage errors
    }
    return 'en';
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
      document.documentElement.lang = lang === 'gu' ? 'gu' : 'en';
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const toggleLanguage = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'gu' : 'en'));
  }, []);

  const t = lang === 'gu' ? gu : en;

  return { lang, setLang, toggleLanguage, t };
}
