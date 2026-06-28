# i18n Routing Restructure Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restructure Next.js app router to support language-prefixed routes (`/en`, `/vi`) with middleware-based locale validation.

**Architecture:** Implement a `[locale]` dynamic segment at the app root, add middleware to validate and redirect invalid locales, move existing routes under the locale segment, and update components to accept and pass locale as a prop.

**Tech Stack:** Next.js 16.2.9, React 19, TypeScript 5, middleware API

## Global Constraints

- Supported locales: `en` (English), `vi` (Vietnamese)
- Default locale: `en`
- Middleware redirects invalid/missing locales to `/en` with original path
- Middleware skips static assets (`/_next/`, `/public/`, `/api/`, file extensions)
- HTML `lang` attribute must match current locale for SEO/accessibility
- No translation strings added yet—structure only
- All internal links must include locale prefix (`/${locale}/...`)

---

## File Structure

**Create:**
- `middleware.ts` — Locale validation and redirect logic
- `[locale]/layout.tsx` — Locale-aware layout wrapper
- `[locale]/page.tsx` — Locale-aware home page

**Move:**
- `test-connection/page.tsx` → `[locale]/test-connection/page.tsx`

**Update:**
- `components/Header.tsx` — Add locale prop
- `components/Sidebar.tsx` — Add locale prop, update links
- `layout.tsx` — Update root layout

**Delete:**
- `page.tsx` — Old home page (replaced by `[locale]/page.tsx`)

---

## Task 1: Create Middleware for Locale Validation

**Files:**
- Create: `middleware.ts` (in project root, same level as `package.json`)

**Interfaces:**
- Produces: `middleware` function exported as default that handles NextRequest and returns NextResponse

- [ ] **Step 1: Create middleware.ts file**

Create file `middleware.ts` in project root (NOT in `app/` folder):

```typescript
import { NextRequest, NextResponse } from 'next/server';

const SUPPORTED_LOCALES = ['en', 'vi'];
const DEFAULT_LOCALE = 'en';

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Skip static assets and API routes
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/public') ||
    pathname.startsWith('/api') ||
    /\.(json|png|svg|ico|jpg|jpeg|gif|webp|js|css)$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  // Extract locale from pathname (e.g., /en/... or /vi/...)
  const segments = pathname.split('/').filter(Boolean);
  const locale = segments[0];

  // If no locale or invalid locale, redirect to /en + original path
  if (!locale || !SUPPORTED_LOCALES.includes(locale)) {
    const redirectPath = `/${DEFAULT_LOCALE}${pathname}`;
    return NextResponse.redirect(new URL(redirectPath, request.url));
  }

  return NextResponse.next();
}

// Configure middleware to run on all paths except static assets
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|public).*)',
  ],
};
```

- [ ] **Step 2: Verify file is created**

Run: `ls -la middleware.ts`
Expected: File exists in project root

- [ ] **Step 3: Commit**

```bash
git add middleware.ts
git commit -m "feat: add middleware for locale validation and redirects"
```

---

## Task 2: Create [locale] Directory and Layout

**Files:**
- Create: `app/[locale]/layout.tsx`

**Interfaces:**
- Consumes: `params: { locale: string }` from Next.js dynamic route
- Produces: LocaleLayout component that wraps all child routes, sets HTML lang attribute

- [ ] **Step 1: Create [locale] directory**

Run: `mkdir -p app/[locale]`
Expected: Directory created

- [ ] **Step 2: Create locale-aware layout**

Create file `app/[locale]/layout.tsx`:

```typescript
import type { Metadata } from 'next';
import type React from 'react';

export const metadata: Metadata = {
  title: 'Contentful CMS Test',
  description: 'Test your Contentful CMS connection',
};

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  return (
    <html lang={params.locale}>
      <body>
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Verify file is created**

Run: `ls -la app/[locale]/layout.tsx`
Expected: File exists

- [ ] **Step 4: Commit**

```bash
git add app/[locale]/layout.tsx
git commit -m "feat: add [locale] layout with HTML lang attribute support"
```

---

## Task 3: Create Locale-Aware Home Page

**Files:**
- Create: `app/[locale]/page.tsx`

**Interfaces:**
- Consumes: `params: { locale: string }` from Next.js dynamic route
- Produces: Home page component that receives locale param

- [ ] **Step 1: Create locale home page**

Create file `app/[locale]/page.tsx`:

```typescript
export default function LocaleHome({
  params,
}: {
  params: { locale: string };
}) {
  const { locale } = params;

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Contentful CMS Test
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Welcome to the Contentful CMS test application. Select an option below to get started.
          </p>
        </div>
      </main>
    </div>
  );
}
```

- [ ] **Step 2: Verify file is created**

Run: `ls -la app/[locale]/page.tsx`
Expected: File exists

- [ ] **Step 3: Commit**

```bash
git add app/[locale]/page.tsx
git commit -m "feat: add locale-aware home page"
```

---

## Task 4: Move Test Connection Page to [locale]

**Files:**
- Move: `app/test-connection/page.tsx` → `app/[locale]/test-connection/page.tsx`

**Interfaces:**
- Consumes: `params: { locale: string }` from Next.js dynamic route
- Produces: TestConnectionPage component that receives locale param

- [ ] **Step 1: Create [locale]/test-connection directory**

Run: `mkdir -p app/[locale]/test-connection`
Expected: Directory created

- [ ] **Step 2: Read existing test-connection page**

Read: `app/test-connection/page.tsx` (reference for next step)

- [ ] **Step 3: Create new test-connection page with locale support**

Create file `app/[locale]/test-connection/page.tsx`:

```typescript
'use client';

import Header from '@/app/components/Header';
import Sidebar from '@/app/components/Sidebar';

export default function TestConnectionPage({
  params,
}: {
  params: { locale: string };
}) {
  const { locale } = params;

  const handleTestConnection = () => {
    alert('Test Connection button clicked - functionality to be implemented');
  };

  const handleClear = () => {
    alert('Clear button clicked - functionality to be implemented');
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

- [ ] **Step 4: Verify new file exists**

Run: `ls -la app/[locale]/test-connection/page.tsx`
Expected: File exists

- [ ] **Step 5: Delete old test-connection directory**

Run: `rm -rf app/test-connection`
Expected: Directory removed

- [ ] **Step 6: Commit**

```bash
git add app/[locale]/test-connection/page.tsx
git rm -r app/test-connection
git commit -m "feat: move test-connection page to [locale] segment with locale prop"
```

---

## Task 5: Update Header Component to Accept Locale

**Files:**
- Modify: `app/components/Header.tsx`

**Interfaces:**
- Consumes: `locale: string` prop
- Produces: Header component with locale prop interface

- [ ] **Step 1: Update Header component**

Modify file `app/components/Header.tsx`:

```typescript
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
```

- [ ] **Step 2: Verify file is updated**

Run: `grep -n "interface HeaderProps" app/components/Header.tsx`
Expected: Interface definition found

- [ ] **Step 3: Commit**

```bash
git add app/components/Header.tsx
git commit -m "feat: add locale prop to Header component"
```

---

## Task 6: Update Sidebar Component with Locale

**Files:**
- Modify: `app/components/Sidebar.tsx`

**Interfaces:**
- Consumes: `locale: string` prop
- Produces: Sidebar component with locale prop and locale-aware links

- [ ] **Step 1: Update Sidebar component**

Modify file `app/components/Sidebar.tsx`:

```typescript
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

- [ ] **Step 2: Verify file is updated**

Run: `grep -n "interface SidebarProps" app/components/Sidebar.tsx`
Expected: Interface definition found

- [ ] **Step 3: Verify locale is used in link**

Run: `grep -n "\/${locale}\/test-connection" app/components/Sidebar.tsx`
Expected: Locale-aware link found

- [ ] **Step 4: Commit**

```bash
git add app/components/Sidebar.tsx
git commit -m "feat: add locale prop to Sidebar and update links with locale prefix"
```

---

## Task 7: Update Root Layout

**Files:**
- Modify: `app/layout.tsx`

**Interfaces:**
- Consumes: Current root layout props
- Produces: Updated root layout without locale-specific logic

- [ ] **Step 1: Update root layout**

Modify file `app/layout.tsx`:

```typescript
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Contentful CMS Test',
  description: 'Test your Contentful CMS connection',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {children}
    </>
  );
}
```

Note: The `<html>` and `<body>` tags are now managed by `app/[locale]/layout.tsx`, so the root layout only wraps children without those tags.

- [ ] **Step 2: Verify file is updated**

Run: `head -30 app/layout.tsx`
Expected: Root layout updated, no locale-specific logic

- [ ] **Step 3: Commit**

```bash
git add app/layout.tsx
git commit -m "refactor: simplify root layout, move html/body to [locale] layout"
```

---

## Task 8: Delete Old Home Page

**Files:**
- Delete: `app/page.tsx`

**Interfaces:**
- (No new interfaces—this is cleanup)

- [ ] **Step 1: Delete old home page**

Run: `rm app/page.tsx`
Expected: File deleted

- [ ] **Step 2: Verify deletion**

Run: `ls app/page.tsx 2>&1`
Expected: "No such file or directory" error

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: remove old app/page.tsx, now using [locale]/page.tsx"
```

---

## Task 9: Verify Routing Works

**Files:**
- No files created/modified

**Interfaces:**
- (Verification only)

- [ ] **Step 1: Start dev server**

Run: `npm run dev`
Expected: Server starts on http://localhost:3000

- [ ] **Step 2: Test redirect from root**

Open browser: `http://localhost:3000/`
Expected: Redirects to `http://localhost:3000/en/` and page loads

- [ ] **Step 3: Test English locale home**

Open browser: `http://localhost:3000/en`
Expected: Page loads with "Contentful CMS Test" heading

- [ ] **Step 4: Test Vietnamese locale home**

Open browser: `http://localhost:3000/vi`
Expected: Page loads with same content

- [ ] **Step 5: Test English test-connection page**

Open browser: `http://localhost:3000/en/test-connection`
Expected: Page loads with sidebar, header, and test connection form

- [ ] **Step 6: Test Vietnamese test-connection page**

Open browser: `http://localhost:3000/vi/test-connection`
Expected: Page loads correctly

- [ ] **Step 7: Test invalid locale redirect**

Open browser: `http://localhost:3000/fr/test-connection`
Expected: Redirects to `http://localhost:3000/en/test-connection`

- [ ] **Step 8: Test navigation link**

On `/en/test-connection` page, click "Test Connection" link in sidebar
Expected: Link works, stays on `/en/test-connection` or navigates correctly

- [ ] **Step 9: Verify HTML lang attribute**

On `/en` page: Open DevTools → Inspect `<html>` tag
Expected: `<html lang="en">` present

On `/vi` page: Open DevTools → Inspect `<html>` tag
Expected: `<html lang="vi">` present

- [ ] **Step 10: Stop dev server**

Run: `Ctrl+C` to stop server
Expected: Server stops gracefully

---

## Self-Review Checklist

**Spec Coverage:**
- ✓ Middleware created with locale validation logic
- ✓ Middleware redirects invalid/missing locales to `/en`
- ✓ Middleware skips static assets
- ✓ `[locale]` dynamic segment created
- ✓ `[locale]/layout.tsx` sets HTML lang attribute
- ✓ `[locale]/page.tsx` created for home
- ✓ Test connection page moved to `[locale]/test-connection/`
- ✓ Header component updated with locale prop
- ✓ Sidebar component updated with locale prop and locale-aware links
- ✓ Root layout updated
- ✓ Old `app/page.tsx` deleted
- ✓ All URLs redirect/load correctly
- ✓ Navigation links include locale prefix

**Placeholder Scan:**
- ✓ No "TBD", "TODO", or incomplete sections
- ✓ All code steps include complete implementations
- ✓ All file paths are exact
- ✓ All verification steps have clear expected outcomes

**Type Consistency:**
- ✓ `locale: string` prop used consistently across components
- ✓ `params: { locale: string }` type used in all page/layout components
- ✓ Interface names are descriptive (HeaderProps, SidebarProps)

**Completeness:**
- ✓ All 9 tasks are independent and testable
- ✓ Each task produces a verifiable deliverable
- ✓ Commits are frequent and descriptive
- ✓ Verification step checks all success criteria from spec
