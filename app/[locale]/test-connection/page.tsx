"use client";

import { useContentfulTranslations } from "@/lib/contentful-translations-context";

export default function TestConnectionPage() {
  const { getTranslation } = useContentfulTranslations();

  const handleTestConnection = () => {
    alert("Test Connection button clicked - functionality to be implemented");
  };

  const handleClear = () => {
    alert("Clear button clicked - functionality to be implemented");
  };

  return (
    <div className="flex h-screen w-full bg-white dark:bg-black">
      {/* Sidebar */}

      {/* Main content area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}

        {/* Main scrollable content */}
        <main className="flex-1 overflow-auto bg-white dark:bg-black p-8">
          <div className="max-w-3xl mx-auto">
            {/* Page heading */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50 mb-3">
                {getTranslation("test_connection.hdg")}
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400">
                {getTranslation("test_connection.desc")}
              </p>
            </div>

            {/* Form section - placeholder */}
            <div className="mb-8 p-6 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg bg-slate-50 dark:bg-slate-950">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mb-4">
                {getTranslation("test_connection.form.title")}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                📝 {getTranslation("test_connection.form.desc")}
              </p>
              {/* Placeholder input area */}
              <div className="space-y-4">
                <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-md animate-pulse"></div>
                <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-md animate-pulse"></div>
                <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-md animate-pulse"></div>
              </div>
            </div>

            {/* Status section - placeholder */}
            <div className="mb-8 p-6 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg bg-slate-50 dark:bg-slate-950">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mb-4">
                {getTranslation("test_connection.status.title")}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                ✨ {getTranslation("test_connection.status.desc")}
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleTestConnection}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {getTranslation("test_connection.btn.try_connection")}
              </button>
              <button
                onClick={handleClear}
                className="px-6 py-3 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-50 font-medium rounded-lg transition-colors"
              >
                {getTranslation("btn.clear")}
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
