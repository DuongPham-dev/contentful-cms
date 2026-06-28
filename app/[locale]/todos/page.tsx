'use client';

import Header from '@/app/components/Header';
import MainLayout from '@/app/components/MainLayout';
import Sidebar from '@/app/components/Sidebar';

interface Todo {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
}

const sampleTodos: Todo[] = [
  {
    id: 1,
    title: 'Setup Contentful API',
    description: 'Connect to Contentful and retrieve content',
    completed: false,
    priority: 'high',
  },
  {
    id: 2,
    title: 'Build content components',
    description: 'Create reusable components for content rendering',
    completed: false,
    priority: 'high',
  },
  {
    id: 3,
    title: 'Implement caching',
    description: 'Add caching layer for content queries',
    completed: false,
    priority: 'medium',
  },
  {
    id: 4,
    title: 'Add error handling',
    description: 'Handle content fetch errors gracefully',
    completed: false,
    priority: 'medium',
  },
  {
    id: 5,
    title: 'Write documentation',
    description: 'Document content models and integration',
    completed: false,
    priority: 'low',
  },
];

export default function TodosPage({ params }: { params: { locale: string } }) {
  const { locale } = params;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20';
      case 'medium':
        return 'text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/20';
      case 'low':
        return 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20';
      default:
        return 'text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-900/20';
    }
  };

  return (
    <html lang={locale}>
      <body className="dark">
        <MainLayout>
          <Header locale={locale} />
          <Sidebar locale={locale} />
          <main className="flex-1 overflow-auto bg-white dark:bg-neutral-950">
            <div className="p-8">
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">
                  Content Management Todos
                </h1>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Track and manage your Contentful CMS integration tasks
                </p>
              </div>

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
                    {sampleTodos.map((todo) => (
                      <tr
                        key={todo.id}
                        className="border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800/50 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm font-medium text-neutral-900 dark:text-white">
                          {todo.title}
                        </td>
                        <td className="px-6 py-4 text-sm text-neutral-600 dark:text-neutral-400">
                          {todo.description}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(
                              todo.priority
                            )}`}
                          >
                            {todo.priority}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                              todo.completed
                                ? 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20'
                                : 'text-neutral-600 dark:text-neutral-400 bg-neutral-200 dark:bg-neutral-700'
                            }`}
                          >
                            {todo.completed ? 'Done' : 'Pending'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {sampleTodos.length}
                  </div>
                  <div className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                    Total Tasks
                  </div>
                </div>
                <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                  <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                    {sampleTodos.filter((t) => !t.completed).length}
                  </div>
                  <div className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                    In Progress
                  </div>
                </div>
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {sampleTodos.filter((t) => t.completed).length}
                  </div>
                  <div className="text-sm text-green-700 dark:text-green-300 mt-1">
                    Completed
                  </div>
                </div>
              </div>
            </div>
          </main>
        </MainLayout>
      </body>
    </html>
  );
}
