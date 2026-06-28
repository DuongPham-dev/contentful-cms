import type { Metadata } from 'next';
import type React from 'react';

export const metadata: Metadata = {
  title: 'Contentful CMS Test',
  description: 'Test your Contentful CMS connection',
};

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  return (
    <html lang={params.locale}>
      <body>
        {children}
      </body>
    </html>
  );
}
