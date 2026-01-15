# Frontend Development Guide

This guide outlines the coding standards, architecture patterns, and best practices for the NSCC SkillPath frontend project.

## Table of Contents

1. [Project Structure](#project-structure)
2. [Coding Standards](#coding-standards)
3. [Architecture Patterns](#architecture-patterns)
4. [Feature Development](#feature-development)
5. [State Management](#state-management)
6. [API Integration](#api-integration)
7. [Form Handling](#form-handling)
8. [Styling Guidelines](#styling-guidelines)
9. [Error Handling](#error-handling)
10. [Best Practices](#best-practices)

## Project Structure

The frontend follows a feature-based modular architecture:

```
client/src/
  ├── main.jsx              # Application entry point
  ├── App.jsx               # Root component with providers
  │
  ├── api/                  # API configuration
  │   └── axios.js          # Axios instance with interceptors
  │
  ├── auth/                 # Authentication
  │   ├── AuthProvider.jsx  # Auth context provider
  │   └── useAuth.js        # Auth hook
  │
  ├── components/           # Reusable components
  │   ├── ui/               # Shadcn UI components
  │   ├── layout/           # Layout components (Header, etc.)
  │   └── providers/        # Context providers (Theme, Query)
  │
  ├── features/             # Feature modules
  │   └── [feature-name]/
  │       ├── api.js        # API functions
  │       ├── hooks.js      # React Query hooks
  │       ├── components/   # Feature-specific components
  │       └── pages/        # Feature pages
  │
  ├── pages/                # Page components
  │   ├── Home.jsx
  │   └── NotFound.jsx
  │
  ├── routes/               # Routing configuration
  │   ├── AppRoutes.jsx     # Route definitions
  │   └── ProtectedRoute.jsx # Route protection wrapper
  │
  ├── styles/               # Global styles
  │   └── globals.css       # Tailwind and theme variables
  │
  └── utils/                # Utility functions
      ├── constants.js      # Application constants
      ├── validators.js     # Zod validation schemas
      ├── cn.js             # Tailwind class merger
      └── toast.js          # Toast notification utility
```

## Coding Standards

### File Naming

- Use **kebab-case** for file names: `login-form.jsx`, `user-profile.jsx`
- Use **PascalCase** for component names: `LoginForm`, `UserProfile`
- Use **camelCase** for variable and function names: `getUserById`, `handleSubmit`
- Use **UPPER_SNAKE_CASE** for constants: `API_BASE_URL`, `STORAGE_KEYS`

### Code Style

- Use **ES Modules** (`import`/`export`) exclusively
- Use **functional components** with hooks
- Use **arrow functions** for callbacks and short functions
- Use **const** by default, **let** only when reassignment is needed
- Never use **var**

### Example

```jsx
// ✅ Good
import { useState } from 'react';
import { useLogin } from '../hooks.js';
import { Button } from '../../../components/ui/button.jsx';

export const LoginForm = () => {
  const [email, setEmail] = useState('');
  const { mutate: login } = useLogin();

  const handleSubmit = (e) => {
    e.preventDefault();
    login({ email, password });
  };

  return (
    <form onSubmit={handleSubmit}>
      <Button type="submit">Login</Button>
    </form>
  );
};

// ❌ Bad
import React, { Component } from 'react';

class LoginForm extends Component {
  constructor(props) {
    super(props);
    this.state = { email: '' };
  }

  handleSubmit = () => {
    // ...
  };

  render() {
    return <form onSubmit={this.handleSubmit}>...</form>;
  }
}
```

## Architecture Patterns

### Feature-Based Structure

Each feature module is self-contained and follows a consistent structure:

```
features/auth/
  ├── api.js              # API functions
  ├── hooks.js            # React Query hooks
  ├── components/         # Feature-specific components
  │   └── LoginForm.jsx
  └── pages/              # Feature pages
      └── LoginPage.jsx
```

### Layer Responsibilities

#### API Layer (`api.js`)
- Define all API calls for the feature
- Use the centralized `apiClient` from `api/axios.js`
- Return promises that resolve to API responses

```jsx
// features/auth/api.js
import apiClient from '../../api/axios.js';

export const authApi = {
  login: async (credentials) => {
    const response = await apiClient.post('/auth/login', credentials);
    return response.data;
  },
};
```

#### Hooks Layer (`hooks.js`)
- Create React Query hooks for data fetching
- Handle success/error states
- Use centralized toast for notifications

```jsx
// features/auth/hooks.js
import { useMutation } from '@tanstack/react-query';
import { authApi } from './api.js';
import { toast } from '../../utils/toast.js';

export const useLogin = () => {
  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (response) => {
      if (response.success) {
        toast.success('Login successful!');
      }
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Login failed');
    },
  });
};
```

#### Components Layer (`components/`)
- Presentational components
- Handle UI logic only
- Use hooks for data fetching

#### Pages Layer (`pages/`)
- Page-level components
- Compose feature components
- Handle routing and layout

## Feature Development

### Creating a New Feature

1. **Create feature folder** in `src/features/[feature-name]/`

2. **Create API file** (`api.js`):
   ```jsx
   import apiClient from '../../api/axios.js';

   export const featureApi = {
     getItems: async () => {
       const response = await apiClient.get('/items');
       return response.data;
     },
   };
   ```

3. **Create hooks file** (`hooks.js`):
   ```jsx
   import { useQuery, useMutation } from '@tanstack/react-query';
   import { featureApi } from './api.js';
   import { toast } from '../../utils/toast.js';

   export const useGetItems = () => {
     return useQuery({
       queryKey: ['items'],
       queryFn: featureApi.getItems,
     });
   };
   ```

4. **Create components** in `components/` folder

5. **Create pages** in `pages/` folder

6. **Add routes** in `routes/AppRoutes.jsx`

### Feature Template

```jsx
// features/[feature]/api.js
import apiClient from '../../api/axios.js';

export const featureApi = {
  // API functions
};

// features/[feature]/hooks.js
import { useQuery, useMutation } from '@tanstack/react-query';
import { featureApi } from './api.js';
import { toast } from '../../utils/toast.js';

export const useFeature = () => {
  // React Query hooks
};

// features/[feature]/components/FeatureComponent.jsx
import { useFeature } from '../hooks.js';

export const FeatureComponent = () => {
  const { data, isLoading } = useFeature();
  // Component logic
};

// features/[feature]/pages/FeaturePage.jsx
import { FeatureComponent } from '../components/FeatureComponent.jsx';

export const FeaturePage = () => {
  return <FeatureComponent />;
};
```

## State Management

### React Query for Server State

- Use React Query for all server state (API data)
- Use local state (`useState`) for UI state only
- Use context only when needed for global UI state (auth, theme)

```jsx
// ✅ Good - React Query for server state
const { data, isLoading } = useQuery({
  queryKey: ['users'],
  queryFn: usersApi.getUsers,
});

// ✅ Good - Local state for UI
const [isOpen, setIsOpen] = useState(false);

// ❌ Bad - Don't use context for server state
const [users, setUsers] = useState([]);
useEffect(() => {
  fetchUsers().then(setUsers);
}, []);
```

### Local State

Use `useState` for:
- Form inputs
- UI toggles (modals, dropdowns)
- Component-specific state

### Context

Use context for:
- Authentication state (`AuthProvider`)
- Theme state (`ThemeProvider`)
- Other truly global UI state

## API Integration

### Axios Configuration

All API calls use the centralized `apiClient` from `api/axios.js`:
- Automatically adds auth token to requests
- Handles 401 errors (logout)
- Consistent error handling

### API Response Structure

Backend returns:
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Handling

```jsx
// In hooks
onError: (error) => {
  const errorMessage = 
    error.response?.data?.message || 
    error.message || 
    'An error occurred';
  toast.error(errorMessage);
}
```

## Form Handling

### React Hook Form + Zod

Always use React Hook Form with Zod validation:

```jsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '../../utils/validators.js';

export const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data) => {
    // Handle form submission
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input {...register('username')} />
      {errors.username && <p>{errors.username.message}</p>}
    </form>
  );
};
```

### Validation Schemas

Define schemas in `utils/validators.js`:

```jsx
// utils/validators.js
import { z } from 'zod';

export const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
});
```

## Styling Guidelines

### Tailwind CSS

- Use Tailwind utility classes
- Use `cn()` utility for conditional classes
- Follow mobile-first approach

```jsx
import { cn } from '../../utils/cn.js';

<div className={cn(
  'flex items-center',
  isActive && 'bg-primary',
  className
)}>
```

### Shadcn UI Components

- Use Shadcn UI components from `components/ui/`
- Extend components when needed
- Maintain consistent styling

### Theme Support

- Use CSS variables for colors
- Support both light and dark themes
- Use theme-aware components

```jsx
// Use theme variables
<div className="bg-background text-foreground">
```

## Error Handling

### Toast Notifications

Use centralized toast utility:

```jsx
import { toast } from '../../utils/toast.js';

// Success
toast.success('Operation successful!');

// Error
toast.error('Something went wrong');

// Info
toast.info('Please check your email');

// Warning
toast.warning('This action cannot be undone');
```

### Error Boundaries

Consider adding error boundaries for better error handling (future enhancement).

## Best Practices

1. **Always validate forms** using Zod schemas
2. **Use React Query** for all data fetching
3. **Centralize API calls** in feature `api.js` files
4. **Use TypeScript-like patterns** with JSDoc comments
5. **Keep components small and focused** - single responsibility
6. **Extract reusable logic** into custom hooks
7. **Use meaningful variable names** - self-documenting code
8. **Handle loading and error states** in all data fetching
9. **Use protected routes** for authenticated pages
10. **Follow the feature-based structure** for new features

## Code Review Checklist

- [ ] Follows naming conventions
- [ ] Uses ES modules
- [ ] Proper error handling with toast
- [ ] Form validation with Zod
- [ ] Uses React Query for data fetching
- [ ] API calls centralized in `api.js`
- [ ] Components are small and focused
- [ ] Proper loading and error states
- [ ] Uses theme variables for colors
- [ ] No hardcoded values (use constants)
- [ ] Follows feature-based structure
- [ ] Proper TypeScript-like JSDoc comments

## Common Patterns

### Loading State

```jsx
const { data, isLoading, error } = useQuery({
  queryKey: ['items'],
  queryFn: itemsApi.getItems,
});

if (isLoading) return <div>Loading...</div>;
if (error) return <div>Error: {error.message}</div>;
return <div>{/* Render data */}</div>;
```

### Mutation with Optimistic Updates

```jsx
const { mutate } = useMutation({
  mutationFn: itemsApi.createItem,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['items'] });
    toast.success('Item created!');
  },
});
```

### Protected Route Usage

```jsx
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <DashboardPage />
    </ProtectedRoute>
  }
/>
```

## Additional Resources

- [React Query Documentation](https://tanstack.com/query/latest)
- [React Hook Form Documentation](https://react-hook-form.com/)
- [Zod Documentation](https://zod.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Shadcn UI Documentation](https://ui.shadcn.com/)

