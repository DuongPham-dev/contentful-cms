# Contentful Translations Context Usage Guide

## Overview
The `ContentfulTranslationsProvider` fetches translation entries from Contentful and provides them to your components through React Context. Translations automatically switch based on the current language from `useLanguage()`.

## Setup

### 1. Create a Translation Content Type in Contentful
Create a content type called `translation` with these fields:
- **key** (Entry title / Short text) - The unique identifier for the translation
- **value** (Long text) - Optional default/fallback value
- **en-US** (Long text) - English translation
- **vi-VN** (Long text) - Vietnamese translation

### 2. Component is already set up
The `ContentfulTranslationsProvider` is already added to `app/providers.tsx`, so you just need to use the hooks in your client components.

## Usage

### Get Translation by Key
```tsx
'use client';

import { useContentfulText } from '@/lib/contentful-translations-context';

export function MyComponent() {
  const homeTitle = useContentfulText('home_title');
  
  return <h1>{homeTitle}</h1>;
}
```

### Get All Translations & Status
```tsx
'use client';

import { useContentfulTranslations } from '@/lib/contentful-translations-context';

export function TranslationStatus() {
  const { translations, isLoading, error, getTranslation } = useContentfulTranslations();
  
  if (isLoading) return <p>Loading translations...</p>;
  if (error) return <p>Error: {error}</p>;
  
  const welcomeText = getTranslation('welcome_message');
  
  return (
    <div>
      <p>Total translations: {translations.length}</p>
      <p>{welcomeText}</p>
    </div>
  );
}
```

## How It Works

1. **Automatic Language Switching**: When user changes language via `useLanguage().setLanguage()`, the translations automatically update because `useContentfulText` depends on the current language.

2. **Fallback Logic**: If translation for current language is missing, it falls back to English (`en-US`), then to the key itself.

3. **Caching**: Translations are fetched once on component mount and cached in state. To refresh, you would need to add a manual refresh function.

## Example Contentful Entry

```json
{
  "key": "welcome_message",
  "value": "",
  "en-US": "Welcome to our application",
  "vi-VN": "Chào mừng bạn đến ứng dụng của chúng tôi"
}
```

## Error Handling

If a key is not found in Contentful:
- A warning is logged to the console
- The key itself is returned as a fallback

If Contentful fetch fails:
- Error is stored in the context
- Translations array remains empty
- You can check the `error` property from `useContentfulTranslations()`
