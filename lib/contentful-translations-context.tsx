'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useLanguage, type Language } from './language-context';
import { contentfulClient } from './contentful';

export interface TranslationEntry {
  key: string;
  value: string;
  'en-US': string;
  'vi-VN': string;
}

interface ContentfulTranslationsContextType {
  translations: TranslationEntry[];
  isLoading: boolean;
  error: string | null;
  getTranslation: (key: string) => string;
}

const ContentfulTranslationsContext = createContext<ContentfulTranslationsContextType | undefined>(
  undefined
);

export function ContentfulTranslationsProvider({ children }: { children: ReactNode }) {
  const { language } = useLanguage();
  const [translations, setTranslations] = useState<TranslationEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTranslations() {
      try {
        setIsLoading(true);
        setError(null);

        const entries = await contentfulClient.getEntries({
          content_type: 'translation',
        });

        const translationData = entries.items.map((item: any) => ({
          key: item.fields.key,
          value: item.fields.value,
          'en-US': item.fields['en-US'] || '',
          'vi-VN': item.fields['vi-VN'] || '',
        }));

        setTranslations(translationData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch translations');
        console.error('Error fetching translations:', err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchTranslations();
  }, []);

  const getTranslation = (key: string): string => {
    const entry = translations.find((t) => t.key === key);
    if (!entry) {
      console.warn(`Translation key not found: ${key}`);
      return key;
    }

    const text = entry[language];
    return text || entry['en-US'] || key;
  };

  return (
    <ContentfulTranslationsContext.Provider
      value={{
        translations,
        isLoading,
        error,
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
      'useContentfulTranslations must be used within ContentfulTranslationsProvider'
    );
  }
  return context;
}

export function useContentfulText(key: string): string {
  const { getTranslation } = useContentfulTranslations();
  return getTranslation(key);
}
