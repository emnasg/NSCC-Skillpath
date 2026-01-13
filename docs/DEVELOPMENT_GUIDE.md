# Development Guide

This guide outlines the coding standards, architecture patterns, and best practices for the NSCC SkillPath backend project.

## Table of Contents

1. [Project Structure](#project-structure)
2. [Coding Standards](#coding-standards)
3. [Architecture Patterns](#architecture-patterns)
4. [Module Development](#module-development)
5. [Database Guidelines](#database-guidelines)
6. [API Design](#api-design)
7. [Error Handling](#error-handling)
8. [Testing Guidelines](#testing-guidelines)

## Project Structure

The backend follows a modular, MVC-like architecture with a service layer:

```
server/src/
  ├── app.js                    # Express app configuration
  ├── server.js                 # Server entry point
  │
  ├── config/                   # Configuration files
  │   ├── env.js                # Environment variables
  │   ├── cors.js               # CORS configuration
  │   └── logger.js             # Logger configuration
  │
  ├── db/                       # Database related
  │   ├── prisma/
  │   │   ├── schema.prisma     # Prisma schema
  │   │   └── migrations/       # Database migrations
  │   ├── prismaClient.js       # Prisma client instance
  │   └── seed.js               # Database seed script
  │
  ├── common/                   # Shared utilities
  │   ├── constants/            # Application constants
  │   ├── errors/               # Custom error classes
  │   ├── middleware/           # Express middleware
  │   └── utils/                # Utility functions
  │
  ├── modules/                  # Feature modules
  │   └── [module-name]/
  │       ├── [module].routes.js
  │       ├── [module].controller.js
  │       ├── [module].service.js
  │       └── [module].schemas.js
  │
  └── routes/                   # Route definitions
      └── index.js
```

## Coding Standards

### File Naming

- Use **kebab-case** for file names: `users.controller.js`, `auth.middleware.js`
- Use **camelCase** for variable and function names: `getUserById`, `createUser`
- Use **PascalCase** for class names: `ApiError`, `BadRequestError`
- Use **UPPER_SNAKE_CASE** for constants: `MAX_RETRY_COUNT`, `DEFAULT_PAGE_SIZE`

### Code Style

- Use **ES Modules** (`import`/`export`) exclusively
- Always use **async/await** instead of promises
- Use **arrow functions** for callbacks and short functions
- Use **const** by default, **let** only when reassignment is needed
- Never use **var**

### Example

```javascript
// ✅ Good
import { getUserById } from './users.service.js';
import { sendSuccess } from '../../common/utils/response.js';

export const getUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await getUserById(id);
    return sendSuccess(res, 'User retrieved successfully', user);
  } catch (error) {
    next(error);
  }
};

// ❌ Bad
const getUserById = require('./users.service');
const { sendSuccess } = require('../../common/utils/response');

function getUser(req, res) {
  getUserById(req.params.id).then(user => {
    res.json(user);
  }).catch(err => {
    res.status(500).json({ error: err.message });
  });
}
```

## Architecture Patterns

### Layer Responsibilities

#### Routes (`*.routes.js`)
- Define HTTP endpoints
- Apply middleware (auth, validation, rate limiting)
- Call controllers
- **No business logic**

```javascript
router.post(
  '/',
  apiLimiter,
  validate(createUserSchema),
  userController.createUser
);
```

#### Controllers (`*.controller.js`)
- Extract data from request (`req.body`, `req.params`, `req.query`)
- Call service functions
- Return standardized responses using `sendSuccess`, `sendCreated`, etc.
- **No business logic**

```javascript
export const createUser = async (req, res, next) => {
  try {
    const userData = req.body;
    const user = await userService.createUser(userData);
    return sendCreated(res, 'User created successfully', user);
  } catch (error) {
    next(error);
  }
};
```

#### Services (`*.service.js`)
- Contain all business logic
- Interact with database via Prisma
- Handle data transformations
- Throw custom errors (`ApiError` subclasses)

```javascript
export const createUser = async (userData) => {
  const { email, username, password } = userData;

  // Business logic
  const existingUser = await prisma.user.findFirst({
    where: { OR: [{ email }, { username }] },
  });

  if (existingUser) {
    throw new ConflictError('User already exists');
  }

  const hashedPassword = await hashPassword(password);
  return await prisma.user.create({ data: { ...userData, password: hashedPassword } });
};
```

#### Schemas (`*.schemas.js`)
- Define Zod validation schemas
- Validate request body, query, and params
- Export schemas for use in routes

```javascript
export const createUserSchema = z.object({
  body: z.object({
    email: z.string().email(),
    username: z.string().min(3).max(30),
    password: z.string().min(8),
  }),
});
```

## Module Development

### Creating a New Module

1. **Create module folder** in `src/modules/`
2. **Create four files**:
   - `[module].routes.js` - Route definitions
   - `[module].controller.js` - Request handlers
   - `[module].service.js` - Business logic
   - `[module].schemas.js` - Validation schemas

3. **Register routes** in `src/routes/index.js`

4. **Update Prisma schema** if new models are needed

5. **Run migrations**: `pnpm run db:migrate`

### Module Template

```javascript
// [module].routes.js
import express from 'express';
import * as controller from './[module].controller.js';
import * as schemas from './[module].schemas.js';
import { validate } from '../../common/middleware/validate.middleware.js';
import { authenticate } from '../../common/middleware/auth.middleware.js';

const router = express.Router();

router.post('/', authenticate, validate(schemas.createSchema), controller.create);
router.get('/', authenticate, validate(schemas.listSchema), controller.list);
router.get('/:id', authenticate, validate(schemas.getSchema), controller.get);
router.put('/:id', authenticate, validate(schemas.updateSchema), controller.update);
router.delete('/:id', authenticate, validate(schemas.deleteSchema), controller.delete);

export default router;
```

## Database Guidelines

### Prisma Schema

- Use **camelCase** for model names: `User`, `SessionRequest`
- Use **camelCase** for field names: `firstName`, `createdAt`
- Use **@@map** to map to database table names (snake_case): `@@map("users")`
- Always include `createdAt` and `updatedAt` timestamps
- Use `@default(cuid())` for IDs (better than UUID for MySQL)
- Use `@default(now())` for `createdAt`
- Use `@updatedAt` for `updatedAt`

### Migrations

- Always create migrations for schema changes: `pnpm run db:migrate`
- Review migration files before applying
- Never edit existing migrations (create new ones instead)
- Use descriptive migration names

### Queries

- Always use `select` to specify fields (never use `*`)
- Exclude sensitive fields (passwords, tokens) from responses
- Use transactions for multi-step operations
- Use `findUnique` for single record lookups by unique fields
- Use `findFirst` for single record lookups with conditions
- Use `findMany` for multiple records

## API Design

### RESTful Conventions

- Use HTTP methods correctly:
  - `GET` - Retrieve resources
  - `POST` - Create resources
  - `PUT` - Update resources (full update)
  - `PATCH` - Partial updates (if needed)
  - `DELETE` - Delete resources

- Use proper status codes:
  - `200` - Success
  - `201` - Created
  - `400` - Bad Request
  - `401` - Unauthorized
  - `403` - Forbidden
  - `404` - Not Found
  - `409` - Conflict
  - `500` - Internal Server Error

### Response Structure

All API responses follow this structure:

```javascript
// Success
{
  "success": true,
  "message": "User created successfully",
  "data": { ... },
  "meta": { ... } // Optional (pagination, etc.)
}

// Error
{
  "success": false,
  "message": "Validation Error",
  "errors": [ ... ] // Optional (validation errors)
}
```

## Error Handling

### Custom Errors

Use custom error classes from `common/errors/ApiError.js`:

```javascript
import { NotFoundError, ConflictError, BadRequestError } from '../errors/ApiError.js';

if (!user) {
  throw new NotFoundError('User not found');
}

if (existingUser) {
  throw new ConflictError('User already exists');
}
```

### Error Middleware

Errors are automatically handled by `error.middleware.js`. Always use `next(error)` in controllers and services:

```javascript
export const getUser = async (req, res, next) => {
  try {
    // ... code
  } catch (error) {
    next(error); // Pass to error middleware
  }
};
```

## Testing Guidelines

### Unit Tests

- Test services in isolation
- Mock Prisma client
- Test error cases

### Integration Tests

- Test API endpoints
- Use test database
- Clean up after tests

### Test Structure

```
tests/
  ├── unit/
  │   └── modules/
  │       └── users/
  │           └── users.service.test.js
  └── integration/
      └── api/
          └── users.test.js
```

## Best Practices

1. **Always validate input** using Zod schemas
2. **Never trust user input** - validate and sanitize
3. **Use transactions** for multi-step database operations
4. **Log important events** using the logger
5. **Handle errors gracefully** - never expose internal errors to clients
6. **Use environment variables** for configuration
7. **Keep functions small and focused** - single responsibility
8. **Write self-documenting code** - use descriptive names
9. **Comment complex logic** - explain why, not what
10. **Follow DRY principle** - don't repeat yourself

## Code Review Checklist

- [ ] Follows naming conventions
- [ ] Uses ES modules
- [ ] Proper error handling
- [ ] Input validation with Zod
- [ ] No business logic in controllers
- [ ] Proper use of Prisma (select fields, transactions)
- [ ] Standardized API responses
- [ ] Proper logging
- [ ] No hardcoded values (use constants/env vars)
- [ ] Security best practices (no password in logs, etc.)

