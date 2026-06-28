# Contentful SSR Setup Implementation Plan

> **For agentic workers:** Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Set up a server-side Contentful client that stores credentials in `.env.local` and is ready to use in Server Components and Server Actions.

**Architecture:** A single `lib/contentful.ts` module exports a configured Contentful SDK client initialized with environment variables. This client is imported and used directly in Server Components and Server Actions for data fetching.

**Tech Stack:** Next.js 16, Contentful SDK (v11.12.6), TypeScript, environment variables

## Global Constraints

- Store sensitive credentials (Space ID, Access Token) in `.env.local`
- Use Server Components / Server Actions only (no client-side calls)
- TypeScript with proper typing

---

## File Structure

```
contentful-cms/
├── .env.local                          (new)
├── .gitignore                          (modify)
├── lib/
│   └── contentful.ts                   (new)
└── app/
    └── test-connection/
        └── page.tsx                    (reference for future usage)
```

---

### Task 1: Create `.env.local` with placeholder Contentful credentials

**Files:**
- Create: `.env.local`

**Interfaces:**
- Produces: Environment variables `CONTENTFUL_SPACE_ID` and `CONTENTFUL_ACCESS_TOKEN` accessible via `process.env`

- [ ] **Step 1: Create `.env.local` file**

Create `/Users/duongphamtan/Documents/Personal/contentful-cms/.env.local` with:

```
CONTENTFUL_SPACE_ID=your_space_id_here
CONTENTFUL_ACCESS_TOKEN=your_access_token_here
```

- [ ] **Step 2: Verify file was created**

Run: `test -f /Users/duongphamtan/Documents/Personal/contentful-cms/.env.local && echo "✓ .env.local created" || echo "✗ Failed"`

Expected: `✓ .env.local created`

- [ ] **Step 3: Commit**

```bash
cd /Users/duongphamtan/Documents/Personal/contentful-cms
git add .env.local
git commit -m "feat: add .env.local placeholder for Contentful credentials"
```

---

### Task 2: Ensure `.env.local` is in `.gitignore`

**Files:**
- Modify: `.gitignore`

**Interfaces:**
- Consumes: `.env.local` file from Task 1
- Produces: Git will ignore `.env.local` to prevent credential leaks

- [ ] **Step 1: Check current `.gitignore` content**

Read `/Users/duongphamtan/Documents/Personal/contentful-cms/.gitignore`

- [ ] **Step 2: Add `.env.local` to `.gitignore` if not present**

If `.env.local` is not already in `.gitignore`, add it:

```
.env.local
```

(If `.gitignore` doesn't exist or is empty, create it with just `.env.local`)

- [ ] **Step 3: Verify `.env.local` is ignored**

Run: `cd /Users/duongphamtan/Documents/Personal/contentful-cms && git status | grep -q ".env.local" && echo "✗ Still tracked" || echo "✓ Properly ignored"`

Expected: `✓ Properly ignored`

- [ ] **Step 4: Commit if modified**

```bash
cd /Users/duongphamtan/Documents/Personal/contentful-cms
git add .gitignore
git commit -m "feat: add .env.local to .gitignore"
```

---

### Task 3: Create `lib/contentful.ts` with Contentful client initialization

**Files:**
- Create: `lib/contentful.ts`

**Interfaces:**
- Consumes: `process.env.CONTENTFUL_SPACE_ID` and `process.env.CONTENTFUL_ACCESS_TOKEN` from `.env.local`
- Produces: Exported `contentfulClient` object with Contentful SDK methods (ready for import in Server Components/Actions)

- [ ] **Step 1: Create `lib` directory if it doesn't exist**

Run: `mkdir -p /Users/duongphamtan/Documents/Personal/contentful-cms/lib`

- [ ] **Step 2: Create `lib/contentful.ts` with Contentful client initialization**

Create `/Users/duongphamtan/Documents/Personal/contentful-cms/lib/contentful.ts` with:

```typescript
import { createClient } from 'contentful';

const spaceId = process.env.CONTENTFUL_SPACE_ID;
const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN;

if (!spaceId || !accessToken) {
  throw new Error(
    'Missing Contentful credentials. Please add CONTENTFUL_SPACE_ID and CONTENTFUL_ACCESS_TOKEN to .env.local'
  );
}

export const contentfulClient = createClient({
  space: spaceId,
  accessToken: accessToken,
});
```

- [ ] **Step 3: Verify file was created**

Run: `test -f /Users/duongphamtan/Documents/Personal/contentful-cms/lib/contentful.ts && echo "✓ lib/contentful.ts created" || echo "✗ Failed"`

Expected: `✓ lib/contentful.ts created`

- [ ] **Step 4: Verify TypeScript syntax by building**

Run: `cd /Users/duongphamtan/Documents/Personal/contentful-cms && npm run build 2>&1 | head -20`

Expected: No TypeScript errors in `lib/contentful.ts` (warnings about unused exports are fine at this stage)

- [ ] **Step 5: Commit**

```bash
cd /Users/duongphamtan/Documents/Personal/contentful-cms
git add lib/contentful.ts
git commit -m "feat: add Contentful client initialization for server-side use"
```

---

### Task 4: Create example usage documentation

**Files:**
- Create: `lib/CONTENTFUL_USAGE.md`

**Interfaces:**
- Consumes: `contentfulClient` from `lib/contentful.ts`
- Produces: Documentation showing how to use the client in Server Components and Server Actions

- [ ] **Step 1: Create usage documentation**

Create `/Users/duongphamtan/Documents/Personal/contentful-cms/lib/CONTENTFUL_USAGE.md` with:

```markdown
# Contentful Client Usage

## Setup

The Contentful client is initialized in `lib/contentful.ts` and uses environment variables from `.env.local`:
- `CONTENTFUL_SPACE_ID`
- `CONTENTFUL_ACCESS_TOKEN`

## Usage in Server Components

```typescript
import { contentfulClient } from '@/lib/contentful';

export default async function Page() {
  const entries = await contentfulClient.getEntries();
  
  return (
    <div>
      {entries.items.map(item => (
        <div key={item.sys.id}>{item.fields.title}</div>
      ))}
    </div>
  );
}
```

## Usage in Server Actions

```typescript
'use server';

import { contentfulClient } from '@/lib/contentful';

export async function fetchContentfulData() {
  const entries = await contentfulClient.getEntries();
  return entries.items;
}
```

## Real Credentials

Replace the placeholder values in `.env.local` with your actual Contentful Space ID and Access Token:

```
CONTENTFUL_SPACE_ID=your_actual_space_id
CONTENTFUL_ACCESS_TOKEN=your_actual_access_token
```

Get these from your Contentful dashboard under Settings > API Keys.
```

- [ ] **Step 2: Verify file was created**

Run: `test -f /Users/duongphamtan/Documents/Personal/contentful-cms/lib/CONTENTFUL_USAGE.md && echo "✓ Documentation created" || echo "✗ Failed"`

Expected: `✓ Documentation created`

- [ ] **Step 3: Commit**

```bash
cd /Users/duongphamtan/Documents/Personal/contentful-cms
git add lib/CONTENTFUL_USAGE.md
git commit -m "docs: add Contentful client usage guide"
```

---

## Summary

After completing all 4 tasks, you will have:
- ✓ `.env.local` with placeholder Contentful credentials (git-ignored)
- ✓ `lib/contentful.ts` exporting a configured Contentful client
- ✓ `.gitignore` updated to prevent credential leaks
- ✓ Documentation on how to use the client in Server Components and Server Actions

The setup is ready for you to add real Contentful credentials and start building data-fetching logic.
