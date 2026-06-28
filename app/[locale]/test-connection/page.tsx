"use client";

import Header from "@/app/components/Header";
import Sidebar from "@/app/components/Sidebar";

export default function TestConnectionPage({
  params,
}: {
  params: { locale: string };
}) {
  const { locale } = params;

  const handleTestConnection = () => {
    alert("Test Connection button clicked - functionality to be implemented");
  };

  const handleClear = () => {
    alert("Clear button clicked - functionality to be implemented");
  };

  return (
    <div className="flex h-screen w-full bg-white dark:bg-black">
      {/* Sidebar */}
      <Sidebar locale={locale} />

      {/* Main content area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <Header locale={locale} />

        {/* Main scrollable content */}
        <main className="flex-1 overflow-auto bg-white dark:bg-black p-8">
          <div className="max-w-3xl mx-auto">
            {/* Page heading */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50 mb-3">
                Test Contentful Connection
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400">
                This page allows you to test the connection to your Contentful
                CMS instance. Enter your credentials below and click &quot;Test
                Connection&quot; to verify the connection works.
              </p>
            </div>

            {/* Form section - placeholder */}
            <div className="mb-8 p-6 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg bg-slate-50 dark:bg-slate-950">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mb-4">
                Connection Form
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                📝 Form area - to be implemented with actual input fields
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
                Connection Status
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                ✨ Status area - to be implemented with connection results
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleTestConnection}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Test Connection
              </button>
              <button
                onClick={handleClear}
                className="px-6 py-3 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-50 font-medium rounded-lg transition-colors"
              >
                Clear
              </button>
            </div>

            {/* Help text */}
            <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-950 border-l-4 border-blue-500 rounded">
              <p className="text-sm text-blue-900 dark:text-blue-100">
                <strong>Note:</strong> All buttons and forms are non-functional
                placeholders. This is a UI-only proof of concept. Implementation
                to be added in future phases.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
