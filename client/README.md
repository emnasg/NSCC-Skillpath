# NSCC SkillPath - Frontend

React + Vite frontend application for NSCC SkillPath.

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **TanStack Query (React Query)** - Data fetching and caching
- **Axios** - HTTP client
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **Tailwind CSS** - Styling
- **Shadcn UI** - UI component library
- **Sonner** - Toast notifications

## Getting Started

### Prerequisites

- Node.js 18+ and pnpm (or npm/yarn)

### Installation

```bash
# Install dependencies
pnpm install
```

### Environment Variables

Create a `.env` file in the `client` directory:

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

### Development

```bash
# Start development server
pnpm dev
```

The app will be available at `http://localhost:3001`

### Build

```bash
# Build for production
pnpm build
```

### Preview Production Build

```bash
# Preview production build
pnpm preview
```

## Project Structure

```
client/
  src/
    api/              # Axios configuration
    auth/             # Authentication context and hooks
    components/       # Reusable components
      ui/             # Shadcn UI components
      layout/         # Layout components
      providers/      # Context providers
    features/         # Feature-based modules
      auth/           # Authentication feature
      profile/        # User profile feature
      skills/         # Skills feature
      matching/       # Matching feature
      sessions/       # Sessions feature
      rewards/        # Rewards feature
      admin/          # Admin feature
    pages/            # Page components
    routes/           # Route configuration
    styles/           # Global styles
    utils/            # Utility functions
```

## Architecture

### Feature-Based Structure

Each feature module follows a consistent structure:

```
features/[feature-name]/
  api.js              # API functions
  hooks.js            # React Query hooks
  components/         # Feature-specific components
  pages/              # Feature pages
```

### Authentication

Authentication is handled via:
- `AuthProvider` - Context provider for auth state
- `useAuth` - Hook to access auth state
- `ProtectedRoute` - Route wrapper for protected pages

### Theme

Dark/Light theme support:
- `ThemeProvider` - Context provider for theme
- `useTheme` - Hook to access theme state
- Theme toggle component in header

### Toast Notifications

Centralized toast system via `utils/toast.js`:
- `toast.success()`
- `toast.error()`
- `toast.info()`
- `toast.warning()`
- `toast.loading()`

## Coding Standards

- Use **ES Modules** (`import`/`export`)
- Use **functional components** with hooks
- Use **camelCase** for variables and functions
- Use **PascalCase** for components
- Use **kebab-case** for file names
- Always validate forms with Zod schemas
- Use React Query for all data fetching
- Centralize API calls in feature `api.js` files

## Development Guidelines

See `docs/FRONTEND_DEVELOPMENT_GUIDE.md` for detailed development guidelines.

