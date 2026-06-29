/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useLanguage } from "@/lib/language-context";

interface ClientProps {
  defaultAcceptLang: string;
  todos: any[];
}

export default function ClientPage({ todos }: ClientProps) {
  const { language: acceptLanguage } = useLanguage();

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20";
      case "medium":
        return "text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/20";
      case "low":
        return "text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20";
      default:
        return "text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-900/20";
    }
  };

  return (
    <main className="flex-1 overflow-auto bg-white dark:bg-neutral-950">
      <div className="p-8">
        <div className="mb-8"></div>

        <div className="bg-neutral-50 dark:bg-neutral-900 rounded-lg border border-neutral-200 dark:border-neutral-800 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-800">
                <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-900 dark:text-white">
                  Task
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-900 dark:text-white">
                  Description
                </th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-neutral-900 dark:text-white">
                  Priority
                </th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-neutral-900 dark:text-white">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {todos.map((todo) => (
                <tr
                  key={`${todo.fields.title[acceptLanguage]}`}
                  className="border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800/50 transition-colors"
                >
                  <td className="px-6 py-4 text-sm font-medium text-neutral-900 dark:text-white">
                    {`${todo.fields.title[acceptLanguage]}`}
                  </td>
                  <td className="px-6 py-4 text-sm text-neutral-600 dark:text-neutral-400">
                    {`${todo.fields.description[acceptLanguage]}`}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(
                        `${todo.fields.priority[acceptLanguage]}`,
                      )}`}
                    >
                      {`${todo.fields.priority[acceptLanguage]}`}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium text-neutral-600 dark:text-neutral-400 bg-neutral-200 dark:bg-neutral-700`}
                    >
                      {`${todo.fields.status[acceptLanguage]}`}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
