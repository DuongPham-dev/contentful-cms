'use client';

import { ContentfulTranslationsProvider, type TranslationEntry } from '@/lib/contentful-translations-context';
import { LanguageProvider } from '@/lib/language-context';

export function ClientProviders({
  children,
  translations,
}: {
  children: React.ReactNode;
  translations: TranslationEntry[];
}) {
  return (
    <LanguageProvider>
      <ContentfulTranslationsProvider initialTranslations={translations}>
        {children}
      </ContentfulTranslationsProvider>
    </LanguageProvider>
  );
}
