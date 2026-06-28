import type { Metadata } from 'next';
import type React from 'react';

export const metadata: Metadata = {
  title: 'Contentful CMS Test',
  description: 'Test your Contentful CMS connection',
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <html lang={locale}>
      <body>
        {children}
      </body>
    </html>
  );
}
