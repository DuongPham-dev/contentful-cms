'use client';

import '@/lib/i18n';
import { LanguageProvider } from '@/lib/language-context';
import { ContentfulTranslationsProvider } from '@/lib/contentful-translations-context';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <ContentfulTranslationsProvider>{children}</ContentfulTranslationsProvider>
    </LanguageProvider>
  );
}
