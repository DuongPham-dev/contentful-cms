"use client";

import { createContext, useContext, ReactNode } from "react";
import { useLanguage } from "./language-context";

export interface TranslationEntry {
  key: string;
  value: string;
  "en-US": string;
  "vi-VN": string;
}

interface ContentfulTranslationsContextType {
  translations: TranslationEntry[];
  isLoading: boolean;
  error: string | null;
  getTranslation: (key: string) => string;
}

const ContentfulTranslationsContext = createContext<
  ContentfulTranslationsContextType | undefined
>(undefined);

export function ContentfulTranslationsProvider({
  children,
  initialTranslations = [],
  initialError = null,
}: {
  children: ReactNode;
  initialTranslations?: TranslationEntry[];
  initialError?: string | null;
}) {
  const { language } = useLanguage();

  console.log({
    initialTranslations,
  });

  const getTranslation = (key: string): string => {
    const entry = initialTranslations.find(
      (t: TranslationEntry) => t.key === key,
    );
    if (!entry) {
      console.warn(`Translation key not found: ${key}`);
      return key;
    }

    const text = entry[language as "en-US" | "vi-VN"];

    return text || entry["en-US"] || key;
  };

  return (
    <ContentfulTranslationsContext.Provider
      value={{
        translations: initialTranslations,
        isLoading: false,
        error: initialError,
        getTranslation,
      }}
    >
      {children}
    </ContentfulTranslationsContext.Provider>
  );
}

export function useContentfulTranslations() {
  const context = useContext(ContentfulTranslationsContext);
  if (!context) {
    throw new Error(
      "useContentfulTranslations must be used within ContentfulTranslationsProvider",
    );
  }
  return context;
}

export function useContentfulText(key: string): string {
  const { getTranslation } = useContentfulTranslations();
  return getTranslation(key);
}
