# NSCC SkillPath - Copilot Code Generation Instructions

## Project Overview
- **Framework**: React with Vite
- **Styling**: Tailwind CSS with custom theme
- **UI Library**: shadcn/ui components
- **Project Goal**: Skill-swapping platform with gamification

## Component Structure

### File Organization
```
src/
├── components/
│   ├── ui/          (shadcn/ui imported components)
│   ├── layout/      (Header, Footer, Navigation)
│   └── features/    (Feature-specific components)
├── features/        (Feature modules with pages, hooks)
├── auth/            (Authentication logic)
└── hooks/           (Custom React hooks)
```

### Naming Conventions
- **Components**: PascalCase (e.g., `DashboardPage`, `Header`)
- **Files**: Match component names (e.g., `DashboardPage.jsx`), use single quotes.
- **Hooks**: camelCase with `use` prefix (e.g., `useAuth`)
- **Utilities**: camelCase (e.g., `calculateScore`)

## Styling Standards

### Tailwind CSS Usage
- Use Tailwind utility classes for all styling
- Prefer utility classes over custom CSS
- Use responsive prefixes: `md:`, `lg:`, `xl:`
- Custom colors use hex notation in brackets: `bg-[#e4f5fe]`
- Spacing: Use Tailwind's spacing scale (px-4, py-8, gap-4)

### Theme Colors
- Primary background: `#e4f5fe` (light blue)
- Text dark: `#00000099` (semi-transparent black)
- Use semantic color names when available (background, foreground, muted-foreground)

### Typography
- Font family: Mulish (with optical sizing enabled)
- Font weights: Use `font-medium`, `font-bold`, `font-black`
- Tracking: Use tracking utilities for letter spacing (e.g., `tracking-tight`, `tracking-[-0.10px]`)
- Line height: Use leading utilities or custom values (e.g., `leading-[1.18]`)

## shadcn/ui Component Usage

### Card Components
Always structure cards consistently:
```jsx
<Card>
  <CardHeader>
    <CardTitle>Title Here</CardTitle>
    <CardDescription>Subtitle or description</CardDescription>
  </CardHeader>
  <CardContent>
    {/* Main content */}
  </CardContent>
</Card>
```

### Import Pattern
```jsx
import { ComponentName } from "../../../components/ui/component-name.jsx";
```

## Component Guidelines

### Page Components
- Location: `src/features/[feature]/pages/`
- Export as named export
- Use semantic HTML (`<main>`, `<section>`, `<article>`)
- Always include responsive grid layouts for cards

### Layout Components
- Location: `src/components/layout/`
- Reusable across multiple pages
- Include TypeScript prop interfaces when applicable

### UI Components
- All shadcn/ui components in `src/components/ui/`
- Import from relative paths using `../../../` pattern
- Maintain consistent spacing with `container`, `mx-auto`, `px-4`

## Data Display Patterns

### Cards Grid Layout
```jsx
<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
  {/* Cards here */}
</div>
```

### Text Hierarchy
- Headings: `className="text-[40px] font-black tracking-tight leading-[1.18]"`
- Subheadings: `className="font-medium text-[#00000099] text-xl"`
- Body text: `className="text-sm"`

### Conditional Rendering
Use ternary operators for single conditions:
```jsx
{user?.firstName && user?.lastName
  ? `${user.firstName} ${user.lastName}`
  : user?.username || "N/A"}
```

## Authentication & Hooks

### useAuth Hook
- Location: `src/auth/useAuth.js`
- Returns: `{ user, login, logout, isAuthenticated }`
- Always destructure: `const { user } = useAuth();`

### Custom Hooks
- Create in `src/hooks/`
- Export as named exports
- Use `use` prefix

## Best Practices

1. **Responsive Design**: Always include mobile-first approach with responsive prefixes
2. **Spacing**: Use consistent gap/padding with Tailwind's spacing scale
3. **Accessibility**: Use semantic HTML and proper heading hierarchy
4. **Performance**: Use lazy loading for routes and code splitting
5. **Type Safety**: Add JSDoc comments for prop types when not using TypeScript
6. **Error Handling**: Show fallback UI (e.g., "N/A") for missing data

## Import Patterns

### Relative Imports
Use relative paths from the component location:
```jsx
// From feature page
import { Header } from "../../../components/layout/Header.jsx";
import { Card } from "../../../components/ui/card.jsx";
```

### Extension Handling
Always include `.jsx` or `.js` extension in imports

## Code Style

- Use arrow functions for components
- Destructure props at the top of components
- Keep components focused and under 200 lines when possible
- Use `className` prop for styling (not inline styles unless necessary)
- Prefer `style={{ fontOpticalSizing: 'auto' }}` only for dynamic values

## MCP (Model Context Protocol) Instructions

### Context Awareness
When generating code, consider:
1. Current user authentication state via `useAuth()`
2. Responsive design requirements
3. shadcn/ui component availability
4. Tailwind color and spacing system

### Code Generation Priority
1. Use shadcn/ui components when available
2. Apply Tailwind utilities consistently
3. Follow established naming conventions
4. Maintain file organization structure
5. Ensure responsive grid layouts for card-based UIs

### Validation Rules
- Every component must have proper imports
- Relative import paths must be correct
- Tailwind classes must be valid
- shadcn/ui components must be properly imported
- No inline CSS unless absolutely necessary

## Design to Code

- use icons from heroicons react.
- From Context7, use this https://context7.com/tailwindlabs/heroicons for icon library
- use #004780 as the default primary color and color for focus/active state.
- From Context7, use this https://context7.com/dicebear/dicebear for profile avatars,and the already installed package.
