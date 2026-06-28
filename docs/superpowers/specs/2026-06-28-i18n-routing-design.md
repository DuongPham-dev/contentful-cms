# i18n Routing Restructure - Design Spec

**Date:** 2026-06-28  
**Scope:** Restructure Next.js app router to support language prefixes (`/en`, `/vi`)  
**Status:** Design approved

---

## Overview

Restructure the Next.js app router to support internationalization (i18n) through dynamic locale segments. All routes will require a language prefix (`/en` or `/vi`), with middleware handling locale validation and redirects. This sets up the routing foundation for multi-language support without implementing translations yet.

---

## Architecture

### Routing Strategy
- **Pattern:** Dynamic segment `[locale]` at app root level
- **Supported locales:** `en` (English), `vi` (Vietnamese)
- **Default locale:** `en`
- **Validation:** Middleware enforces valid locale, redirects invalid/missing locales to `/en`

### Request Flow
```
User Request
    ↓
Middleware (checks locale validity)
    ├─ No locale prefix → redirect to /en
    ├─ Invalid locale (e.g., /fr) → redirect to /en
    └─ Valid locale (/en, /vi) → pass through
    ↓
App Router matches [locale] segment
    ↓
Route handler or page renders with locale param
```

---

## File Structure

### Current Structure (Before)
```
app/
├── components/
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   └── MainLayout.tsx
├── test-connection/
│   └── page.tsx
├── page.tsx (home)
├── layout.tsx (root)
└── globals.css
```

### New Structure (After)
```
app/
├── [locale]/
│   ├── layout.tsx (NEW - wraps all locale routes)
│   ├── page.tsx (NEW - home for each locale)
│   ├── test-connection/
│   │   └── page.tsx (MOVED from app/test-connection/page.tsx)
│   └── (all other routes go here)
├── components/
│   ├── Header.tsx (UPDATED - receives locale prop)
│   ├── Sidebar.tsx (UPDATED - receives locale prop)
│   └── MainLayout.tsx (unchanged)
├── middleware.ts (NEW - locale validation & redirects)
├── page.tsx (DELETE - redundant with [locale]/page.tsx)
├── layout.tsx (UPDATE - minor changes)
└── globals.css (unchanged)
```

---

## Detailed Design

### Middleware (`app/middleware.ts`)

**Purpose:** Validate locale on every request and redirect if invalid.

**Logic:**
1. Extract pathname from request URL
2. Check if locale segment exists in URL (e.g., `/en/...` or `/vi/...`)
3. If missing or invalid:
   - Skip for static assets (`/_next/`, `/public/`, etc.)
   - Redirect to `/en` + original path
4. If valid (`/en/...` or `/vi/...`), pass through
5. Return response

**Supported locales:** `en`, `vi` (hardcoded)

**Files to skip locale check:**
- `/_next/` (Next.js internals)
- `/public/` (static assets)
- `/api/` (API routes, if any)
- `.json`, `.png`, `.svg`, etc. (static file extensions)

### Layout (`app/[locale]/layout.tsx`)

**Purpose:** Wrap all locale-specific routes with shared layout.

**Props:**
- `params: { locale: string }` — current locale from URL
- `children: React.ReactNode` — child routes

**Responsibilities:**
- Receive `locale` from params
- Set HTML `lang` attribute to locale value (for SEO and accessibility)
- Pass locale to child pages as needed
- Wrap with shared components (Header, Sidebar via MainLayout)

**Structure:**
```tsx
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
        {/* MainLayout or components that need locale */}
        {children}
      </body>
    </html>
  );
}
```

### Page Components (`app/[locale]/page.tsx`, `app/[locale]/test-connection/page.tsx`)

**Changes:**
- Receive `params` prop with `locale` key
- Access locale via `params.locale`
- Pass locale to child components that need it

**Example:**
```tsx
export default function TestConnectionPage({
  params,
}: {
  params: { locale: string };
}) {
  const { locale } = params;
  
  return (
    // Components render here, locale available for translations
  );
}
```

### Component Updates

**Header.tsx, Sidebar.tsx, and other components:**
- Accept `locale` as a prop (optional for now, required when adding translations)
- Use locale for language-specific logic (future translations)

**Navigation Links:**
- All internal links must include locale prefix
- Pattern: `href={`/${locale}/path`}`

**Example (Sidebar.tsx):**
```tsx
export default function Sidebar({ locale }: { locale: string }) {
  return (
    <Link href={`/${locale}/test-connection`}>
      Test Connection
    </Link>
  );
}
```

---

## URL Examples

### Before (Current)
- `http://localhost:3000/` → Home
- `http://localhost:3000/test-connection` → Test page

### After (Restructured)
- `http://localhost:3000/` → Redirects to `/en`
- `http://localhost:3000/en` → English home
- `http://localhost:3000/vi` → Vietnamese home
- `http://localhost:3000/en/test-connection` → English test page
- `http://localhost:3000/vi/test-connection` → Vietnamese test page
- `http://localhost:3000/fr/test-connection` → Redirects to `/en/test-connection` (invalid locale)

---

## Implementation Notes

- No translation strings are added yet—this is routing restructure only
- Hardcoded English text remains unchanged
- Locale param is available in all route components for future i18n implementation
- Middleware handles all redirect logic; components don't need to check locale validity
- Existing styles, components, and functionality remain unchanged

---

## Files to Create/Modify/Delete

### Create
- `app/middleware.ts` — Locale validation middleware
- `app/[locale]/layout.tsx` — Locale-aware layout wrapper
- `app/[locale]/page.tsx` — Locale-aware home page

### Move
- `app/test-connection/page.tsx` → `app/[locale]/test-connection/page.tsx`

### Update
- `app/components/Header.tsx` — Add locale prop
- `app/components/Sidebar.tsx` — Add locale prop, update links to include `/${locale}/`
- `app/layout.tsx` — Remove locale-specific logic (move to `[locale]/layout.tsx`)

### Delete
- `app/page.tsx` — Replaced by `app/[locale]/page.tsx`

---

## Testing Checklist

- [ ] Middleware redirects `/` to `/en`
- [ ] Middleware redirects `/test-connection` to `/en/test-connection`
- [ ] Valid locale routes load: `/en/`, `/vi/`, `/en/test-connection`, `/vi/test-connection`
- [ ] Invalid locale redirects: `/fr/test-connection` → `/en/test-connection`
- [ ] Navigation links work and include locale prefix
- [ ] Static assets load correctly (no middleware interference)
- [ ] HTML `lang` attribute matches current locale

---

## Future Enhancements (Out of Scope)

- Add actual translation strings (JSON, TypeScript constants, or i18n library)
- Language switcher UI component
- Persist user's language preference (localStorage, cookie, or database)
- SEO improvements (canonical URLs, hreflang tags)
- More languages beyond English and Vietnamese
