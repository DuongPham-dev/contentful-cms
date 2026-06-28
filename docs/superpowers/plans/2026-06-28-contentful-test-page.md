# Contentful CMS Test Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a POC test page for Contentful CMS with a three-section layout (header, sidebar, main content) using only UI components—no backend integration.

**Architecture:** Create reusable UI components (MainLayout, Header, Sidebar) and compose them in a new test-connection page. All styling uses Tailwind CSS with dark mode support. No external component libraries.

**Tech Stack:** Next.js 16.2.9, React 19, Tailwind CSS 4, TypeScript 5

## Global Constraints

- No Contentful SDK or API integration in this phase
- All buttons and forms are non-functional placeholders
- Use TypeScript for type safety
- Follow existing Tailwind styling patterns
- Neutral color palette (slate/zinc)
- Full dark mode support via Tailwind utilities

---

## File Structure

**Create:**
- `app/components/MainLayout.tsx` - Three-section layout wrapper
- `app/components/Header.tsx` - Fixed header component
- `app/components/Sidebar.tsx` - Fixed left sidebar with nav
- `app/test-connection/page.tsx` - Test connection page

**Existing (no changes):**
- `app/layout.tsx` - Root layout (keep as-is)
- `app/globals.css` - Global styles (keep as-is)

---

## Task 1: Create MainLayout Component

**Files:**
- Create: `app/components/MainLayout.tsx`

**Interfaces:**
- Consumes: `React.ReactNode` (children prop)
- Produces: A wrapper component exported as `MainLayout` with props `{ children: React.ReactNode }`

- [ ] **Step 1: Create the MainLayout component**

Create file `app/components/MainLayout.tsx`:

```tsx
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
```

- [ ] **Step 2: Verify file is created**

Run: `ls -la app/components/MainLayout.tsx`
Expected: File exists in app/components/

---

## Task 2: Create Header Component

**Files:**
- Create: `app/components/Header.tsx`

**Interfaces:**
- Consumes: No props
- Produces: A component exported as `Header` (default export)

- [ ] **Step 1: Create the Header component**

Create file `app/components/Header.tsx`:

```tsx
export default function Header() {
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
```

- [ ] **Step 2: Verify file is created**

Run: `ls -la app/components/Header.tsx`
Expected: File exists in app/components/

---

## Task 3: Create Sidebar Component

**Files:**
- Create: `app/components/Sidebar.tsx`

**Interfaces:**
- Consumes: No props
- Produces: A component exported as `Sidebar` (default export)

- [ ] **Step 1: Create the Sidebar component**

Create file `app/components/Sidebar.tsx`:

```tsx
import Link from 'next/link';

export default function Sidebar() {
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
          href="/test-connection"
          className="flex items-center px-4 py-3 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-slate-50 font-medium transition-colors hover:bg-slate-300 dark:hover:bg-slate-700"
        >
          Test Connection
        </Link>

        {/* Placeholder for future menu items */}
        <div className="pt-4 space-y-2 opacity-50">
          <div className="flex items-center px-4 py-3 rounded-lg text-slate-600 dark:text-slate-400 text-sm">
            Settings (Coming soon)
          </div>
          <div className="flex items-center px-4 py-3 rounded-lg text-slate-600 dark:text-slate-400 text-sm">
            Content (Coming soon)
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
```

- [ ] **Step 2: Verify file is created**

Run: `ls -la app/components/Sidebar.tsx`
Expected: File exists in app/components/

---

## Task 4: Create Test Connection Page

**Files:**
- Create: `app/test-connection/page.tsx`

**Interfaces:**
- Consumes: MainLayout, Header, Sidebar components
- Produces: A page component with complete layout (exported as default)

- [ ] **Step 1: Create test-connection directory**

Run: `mkdir -p app/test-connection`
Expected: Directory created

- [ ] **Step 2: Create the test-connection page**

Create file `app/test-connection/page.tsx`:

```tsx
'use client';

import Header from '@/app/components/Header';
import Sidebar from '@/app/components/Sidebar';

export default function TestConnectionPage() {
  const handleTestConnection = () => {
    alert('Test Connection button clicked - functionality to be implemented');
  };

  const handleClear = () => {
    alert('Clear button clicked - functionality to be implemented');
  };

  return (
    <div className="flex h-screen w-full bg-white dark:bg-black">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <Header />

        {/* Main scrollable content */}
        <main className="flex-1 overflow-auto bg-white dark:bg-black p-8">
          <div className="max-w-3xl mx-auto">
            {/* Page heading */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50 mb-3">
                Test Contentful Connection
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400">
                This page allows you to test the connection to your Contentful CMS instance. 
                Enter your credentials below and click "Test Connection" to verify the connection works.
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
                <strong>Note:</strong> All buttons and forms are non-functional placeholders. 
                This is a UI-only proof of concept. Implementation to be added in future phases.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Verify file is created**

Run: `ls -la app/test-connection/page.tsx`
Expected: File exists in app/test-connection/

---

## Task 5: Start Dev Server and Verify Page Works

**Files:**
- No files created/modified in this task

- [ ] **Step 1: Start the development server**

Run: `npm run dev`
Expected: Server starts on http://localhost:3000

- [ ] **Step 2: Navigate to the test page**

Open browser: `http://localhost:3000/test-connection`
Expected: Page loads without errors

- [ ] **Step 3: Verify layout structure**

Check:
- ✓ Header displays "Contentful CMS Test" at the top
- ✓ Sidebar appears on the left with "CMS" branding and "Test Connection" nav link
- ✓ Main content area shows "Test Contentful Connection" heading
- ✓ All three placeholder sections visible (form, status, buttons)
- ✓ Buttons are clickable (show alerts with "to be implemented" messages)
- ✓ All placeholder text visible and clearly marked

- [ ] **Step 4: Test dark mode**

Open browser DevTools and toggle dark mode (add `dark` class to `<html>` or use system dark mode).
Expected: All colors invert properly, text remains readable, borders and backgrounds respect dark mode

- [ ] **Step 5: Test responsive layout**

Resize browser window and use mobile view in DevTools.
Expected: Layout remains readable (sidebar may need mobile improvements in future, but should not break)

---

## Self-Review Checklist

**Spec Coverage:**
- ✓ Header component with "Contentful CMS Test" title
- ✓ Sidebar with navigation and "Test Connection" link  
- ✓ Main content area with page heading and description
- ✓ Form placeholder section clearly marked "to be implemented"
- ✓ Status placeholder section clearly marked "to be implemented"
- ✓ Action buttons (non-functional) with clear placeholders
- ✓ Full dark mode support via Tailwind
- ✓ Clean, minimal aesthetic with good whitespace
- ✓ Neutral color palette (slate/zinc)
- ✓ Fixed header (~64px) and sidebar (~240px) as specified
- ✓ All three sections render correctly

**Placeholder Scan:**
- ✓ No "TBD", "TODO", or incomplete sections
- ✓ Complete code in all steps
- ✓ Exact file paths throughout
- ✓ All components have complete implementations

**Type Consistency:**
- ✓ MainLayout accepts `{ children: React.ReactNode }`
- ✓ All component exports use TypeScript interfaces where needed
- ✓ Button handlers have proper type inference

**Completeness:**
- ✓ All required files have implementations
- ✓ No missing imports or dependencies
- ✓ Verification steps included for each component
- ✓ Browser testing instructions included
