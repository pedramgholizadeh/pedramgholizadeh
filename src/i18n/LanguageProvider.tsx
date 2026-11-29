'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { copy } from '@/i18n/copy';
import { localizedData } from '@/i18n/localizedData';
import type { Copy, Direction, Locale, LocalizedData } from '@/i18n/types';

interface LanguageContextValue {
  locale: Locale;
  dir: Direction;
  t: Copy;
  data: LocalizedData;
  setLocale: (next: Locale) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'pedram-language';
const supportedLocales: readonly Locale[] = ['en', 'fa', 'ar', 'tr'];
const rtlLocales: readonly Locale[] = ['fa', 'ar'];

function isLocale(value: string | null): value is Locale {
  return value !== null && supportedLocales.includes(value as Locale);
}

function directionFor(locale: Locale): Direction {
  return rtlLocales.includes(locale) ? 'rtl' : 'ltr';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');
  const dir = directionFor(locale);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored)) {
      setLocaleState(stored);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  const setLocale = useCallback((next: Locale) => {
    const scrollY = window.scrollY;
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.scrollTo(0, scrollY);
      });
    });
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({ locale, dir, t: copy[locale], data: localizedData[locale], setLocale }),
    [locale, dir, setLocale],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (context === null) {
    throw new Error('useI18n must be used within a LanguageProvider');
  }
  return context;
}
