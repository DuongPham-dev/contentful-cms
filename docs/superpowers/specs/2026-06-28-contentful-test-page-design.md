# Contentful CMS Test Page - Design Spec

**Date:** 2026-06-28  
**Scope:** POC - UI only, no Contentful configuration yet  
**Status:** Design approved

---

## Overview

A simple test page for Contentful CMS integration with a basic three-section layout: fixed header, fixed left sidebar, and main content area. This is a proof of concept focused purely on UI structure.

---

## Architecture

### Page Layout Structure
- **Header (top, full-width):** Fixed height ~64px, spans entire width
- **Sidebar (left, fixed):** Width ~240px, full viewport height, fixed position
- **Main Content (right):** Remaining space, scrollable if needed

### Component Hierarchy
```
Layout (root)
├── Header
│   └── Title
├── Sidebar
│   └── Navigation menu
└── MainContent
    └── Test Connection Panel
        ├── Heading
        ├── Description
        ├── Form area (placeholder)
        ├── Status area (placeholder)
        └── Action buttons (placeholder)
```

---

## Detailed Design

### Header
- **Content:** "Contentful CMS Test" title/branding
- **Height:** ~64px
- **Styling:** Subtle background (light/dark mode aware)
- **Purpose:** Visual anchor and app identity

### Sidebar
- **Width:** ~240px (fixed)
- **Navigation items:**
  - "Test Connection" (primary, active state)
  - Placeholder for future menu items (Settings, Content, etc.)
- **Styling:** Neutral background, good contrast
- **Purpose:** Primary navigation hub

### Main Content Area
- **Heading:** "Test Contentful Connection"
- **Description:** Brief explanatory text about page purpose
- **Form Section:** 
  - Placeholder container for connection input fields
  - Marked clearly as "Form area - to be implemented"
  - Reserved space but empty for now
- **Status Section:**
  - Placeholder for connection status display
  - Marked as "Status area - to be implemented"
  - Will show results after connection test
- **Action Buttons:**
  - "Test Connection" button (non-functional)
  - "Clear" button (non-functional)
  - Both marked as placeholders

### Styling & Theme
- **Design System:** Tailwind CSS (existing project setup)
- **Color Palette:** Neutral tones (slate/zinc) for minimal aesthetic
- **Dark Mode:** Full support via Tailwind dark: utilities
- **Spacing:** Consistent padding and margins for breathing room
- **Typography:** Existing Tailwind defaults

---

## File Structure

```
app/
├── layout.tsx (existing, no changes)
├── page.tsx (existing home page)
├── test-connection/
│   └── page.tsx (new test page)
└── components/ (optional, for reusable components)
    ├── Header.tsx (new)
    ├── Sidebar.tsx (new)
    └── MainLayout.tsx (new)
```

---

## Implementation Notes

- This is UI-only; all buttons/forms are non-functional placeholders
- No Contentful SDK integration or API calls in this phase
- Focus on clean, semantic HTML with Tailwind styling
- Use TypeScript for type safety (existing project standard)
- No external component libraries—use Tailwind and basic HTML

---

## Success Criteria

- [ ] Page loads without errors
- [ ] Three-section layout renders correctly (header, sidebar, main)
- [ ] Responsive layout (sidebar visible on desktop, collapsible on mobile)
- [ ] Dark/light mode toggle works
- [ ] All placeholder text clearly indicates "to be implemented"
- [ ] Clean, minimal aesthetic with good whitespace

---

## Future Enhancements (Out of Scope)

- Sidebar collapse/expand on mobile
- Actual Contentful connection form
- Connection status indicators
- Multiple test scenarios
- Settings page
