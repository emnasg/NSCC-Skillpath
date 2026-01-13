# NSCC SkillPath - Backend API

Backend API for NSCC SkillPath platform built with Node.js, Express, and Prisma.

## Tech Stack

- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js
- **ORM**: Prisma
- **Database**: MySQL
- **Validation**: Zod
- **Security**: Helmet, CORS, Rate Limiting, HPP
- **Logging**: Pino
- **Authentication**: JWT (Access + Refresh tokens)

## Project Structure

```
server/
  src/
    app.js                 # Express app configuration
    server.js              # Server entry point
    
    config/                # Configuration files
      env.js               # Environment variables
      cors.js              # CORS configuration
      logger.js            # Logger configuration
    
    db/                    # Database related
      prisma/
        schema.prisma      # Prisma schema
        migrations/        # Database migrations
      prismaClient.js      # Prisma client instance
      seed.js              # Database seed script
    
    common/                # Shared utilities
      constants/           # Application constants
      errors/              # Custom error classes
      middleware/          # Express middleware
      utils/               # Utility functions
    
    modules/               # Feature modules
      users/               # User module
        users.routes.js
        users.controller.js
        users.service.js
        users.schemas.js
    
    routes/                # Route definitions
      index.js
    
  Dockerfile
  package.json
  .env.example
```

## Getting Started

### Prerequisites

- Node.js 20+
- Docker and Docker Compose
- MySQL Workbench (optional, for database management)

### Installation

1. Install dependencies:
```bash
pnpm install
```

2. Copy environment file:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration

4. Generate Prisma Client:
```bash
pnpm run db:generate
```

5. Run database migrations:
```bash
pnpm run db:migrate
```

6. Seed database (optional):
```bash
pnpm run db:seed
```

### Running the Server

**Development:**
```bash
pnpm run dev
```

**Production:**
```bash
pnpm start
```

### Docker Setup

**Start services:**
```bash
docker-compose up -d
```

**Stop services:**
```bash
docker-compose down
```

**View logs:**
```bash
docker-compose logs -f server
```

## API Endpoints

### Users

- `POST /api/users` - Create a new user
- `GET /api/users` - Get all users (with pagination)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Health Check

- `GET /api/health` - Server health check

## Database Management

### Prisma Commands

- `pnpm run db:generate` - Generate Prisma Client
- `pnpm run db:migrate` - Run migrations (development)
- `pnpm run db:migrate:deploy` - Deploy migrations (production)
- `pnpm run db:seed` - Seed database
- `pnpm run db:studio` - Open Prisma Studio
- `pnpm run db:reset` - Reset database

## Code Quality

- `pnpm run lint` - Run ESLint
- `pnpm run lint:fix` - Fix ESLint errors
- `pnpm run format` - Format code with Prettier

## Environment Variables

See `.env.example` for all required environment variables.

## License

ISC

