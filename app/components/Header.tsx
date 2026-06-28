interface HeaderProps {
  locale?: string;
}

export default function Header({ locale }: HeaderProps) {
  return (
    <header className="h-16 flex items-center px-8 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-black">
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Contentful CMS Test
        </h1>
      </div>
    </header>
  );
}
