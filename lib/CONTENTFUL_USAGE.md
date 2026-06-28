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
