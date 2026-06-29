'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';

export function Header() {
  const params = useParams();
  const locale = params.locale as string;

  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black">
      <nav className="max-w-3xl mx-auto px-4 py-4">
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
      </nav>
    </header>
  );
}
