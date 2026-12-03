"use client";

/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import { languages, translate } from "./translations";

const LANGUAGE_STORAGE_KEY = "expo-brand-wakers-language";
const LANGUAGE_CHANGE_EVENT = "expo-brand-wakers-language-change";
const LanguageContext = createContext(null);

function getLanguageSnapshot() {
  const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  return languages.some(({ code }) => code === savedLanguage) ? savedLanguage : "en";
}

function getServerLanguageSnapshot() {
  return "en";
}

function subscribeToLanguage(listener) {
  window.addEventListener(LANGUAGE_CHANGE_EVENT, listener);
  window.addEventListener("storage", listener);     
  return () => {
    window.removeEventListener(LANGUAGE_CHANGE_EVENT, listener);
    window.removeEventListener("storage", listener); 
  };
}

export function LanguageProvider({ children }) {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getLanguageSnapshot,
    getServerLanguageSnapshot,
  );

  useEffect(() => {
    const isArabic = language === "ar";
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
  }, [language]);

  const setLanguage = useCallback((nextLanguage) => {
    if (!languages.some(({ code }) => code === nextLanguage)) {
      throw new Error(`Unsupported language: ${nextLanguage}`);
    }
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
    window.dispatchEvent(new Event(LANGUAGE_CHANGE_EVENT));
  }, []);

  const t = useCallback((text) => translate(text, language), [language]);
  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
