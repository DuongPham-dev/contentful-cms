import Link from 'next/link';

interface SidebarProps {
  locale?: string;
}

export default function Sidebar({ locale = 'en' }: SidebarProps) {
  return (
    <aside className="w-60 flex-shrink-0 border-r border-gray-200 dark:border-gray-800 bg-slate-50 dark:bg-slate-950 flex flex-col">
      {/* Logo/Branding area */}
      <div className="px-6 py-6 border-b border-gray-200 dark:border-gray-800">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">
          CMS
        </h2>
      </div>

      {/* Navigation menu */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        <Link
          href={`/${locale}/test-connection`}
          className="flex items-center px-4 py-3 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-slate-50 font-medium transition-colors hover:bg-slate-300 dark:hover:bg-slate-700"
        >
          Test Connection
        </Link>

        <Link
          href={`/${locale}/todos`}
          className="flex items-center px-4 py-3 rounded-lg text-slate-600 dark:text-slate-400 font-medium transition-colors hover:bg-slate-200 dark:hover:bg-slate-800"
        >
          Todos
        </Link>

        {/* Placeholder for future menu items */}
        <div className="pt-4 space-y-2 opacity-50">
          <div className="flex items-center px-4 py-3 rounded-lg text-slate-600 dark:text-slate-400 text-sm">
            Settings (Coming soon)
          </div>
        </div>
      </nav>

      {/* Footer area */}
      <div className="px-4 py-4 border-t border-gray-200 dark:border-gray-800 text-xs text-slate-600 dark:text-slate-400">
        <p>POC v0.1.0</p>
      </div>
    </aside>
  );
}
