'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useLanguage, type Language } from '@/lib/language-context';

export function Header() {
  const params = useParams();
  const locale = params.locale as string;
  const { language, setLanguage } = useLanguage();

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
  };

  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black">
      <nav className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex gap-6">
          <Link
            href={`/${locale}`}
            className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
          >
            Home
          </Link>
          <Link
            href={`/${locale}/test-connection`}
            className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
          >
            Test Connection
          </Link>
          <Link
            href={`/${locale}/todos`}
            className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
          >
            Todos
          </Link>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => handleLanguageChange('en-US')}
            className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
              language === 'en-US'
                ? 'bg-black text-white dark:bg-white dark:text-black'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'
            }`}
          >
            English
          </button>
          <button
            onClick={() => handleLanguageChange('vi-VN')}
            className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
              language === 'vi-VN'
                ? 'bg-black text-white dark:bg-white dark:text-black'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'
            }`}
          >
            Tiếng Việt
          </button>
        </div>
      </nav>
    </header>
  );
}
