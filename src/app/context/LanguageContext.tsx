"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";
import { dictionary } from "../lib/dictionary";

export type Locale = "fr" | "en";

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Always start with "fr" for SSR — matches server and client initial render
  const [locale, setLocaleState] = useState<Locale>("fr");
  // Track if we've loaded from localStorage yet
  const [isReady, setIsReady] = useState(false);

  // Load from localStorage AFTER mount (client-side only)
  useEffect(() => {
    try {
      const saved = localStorage.getItem("transitoo-locale") as Locale | null;
      if (saved === "fr" || saved === "en") {
        setLocaleState(saved);
      }
    } catch {
      // localStorage not available
    }
    setIsReady(true);
  }, []);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    try {
      localStorage.setItem("transitoo-locale", l);
    } catch {
      // localStorage not available
    }
  }, []);

  const t = useCallback(
    (key: string): string => {
      const keys = key.split(".");
      let value: unknown = dictionary[locale];
      for (const k of keys) {
        if (value && typeof value === "object" && k in value) {
          value = (value as Record<string, unknown>)[k];
        } else {
          return key;
        }
      }
      return typeof value === "string" ? value : key;
    },
    [locale]
  );

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}