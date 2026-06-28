import React from 'react';

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex h-screen w-full bg-white dark:bg-black">
      {/* Sidebar placeholder - will be filled by child */}
      <aside className="w-60 flex-shrink-0 border-r border-gray-200 dark:border-gray-800 bg-slate-50 dark:bg-slate-950">
        {/* Sidebar content goes here */}
      </aside>

      {/* Main content area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header placeholder - will be filled by child */}
        <header className="h-16 flex-shrink-0 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-black">
          {/* Header content goes here */}
        </header>

        {/* Main scrollable content */}
        <main className="flex-1 overflow-auto bg-white dark:bg-black">
          {children}
        </main>
      </div>
    </div>
  );
}
