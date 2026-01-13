# Development Commands

Quick reference guide for common development commands in the NSCC SkillPath backend project.

## Table of Contents

1. [Server Commands](#server-commands)
2. [Database Commands](#database-commands)
3. [Code Quality Commands](#code-quality-commands)
4. [Docker Commands](#docker-commands)
5. [Common Workflows](#common-workflows)

## Server Commands

### Start Development Server

```bash
# Start with auto-reload (watch mode)
pnpm run dev

# Start production server
pnpm start
```

### Environment Setup

```bash
# Copy environment file
cp .env.example .env

# Edit environment variables
# Windows: notepad .env
# Mac/Linux: nano .env
```

## Database Commands

### Prisma Client

```bash
# Generate Prisma Client (after schema changes)
pnpm run db:generate
```

### Migrations

```bash
# Create and apply a new migration (development)
pnpm run db:migrate

# Apply migrations in production
pnpm run db:migrate:deploy

# Reset database (WARNING: deletes all data)
pnpm run db:reset
```

### Database Management

```bash
# Open Prisma Studio (database GUI)
pnpm run db:studio

# Seed database with initial data
pnpm run db:seed
```

### Migration Workflow

1. **Modify** `server/src/db/prisma/schema.prisma`
2. **Create migration**: `pnpm run db:migrate`
3. **Review** the generated migration file in `server/src/db/prisma/migrations/`
4. **Test** the migration locally
5. **Commit** both schema and migration files

## Code Quality Commands

### Linting

```bash
# Check for linting errors
pnpm run lint

# Auto-fix linting errors
pnpm run lint:fix
```

### Formatting

```bash
# Format code with Prettier
pnpm run format
```

### Combined Check

```bash
# Run both linting and formatting
pnpm run lint && pnpm run format
```

## Docker Commands

### Start Services

```bash
# Start all services (MySQL + Server)
docker-compose up -d

# Start with logs visible
docker-compose up

# Start specific service
docker-compose up mysql
```

### Stop Services

```bash
# Stop all services
docker-compose down

# Stop and remove volumes (WARNING: deletes database data)
docker-compose down -v
```

### View Logs

```bash
# View all logs
docker-compose logs

# View server logs
docker-compose logs -f server

# View MySQL logs
docker-compose logs -f mysql

# View last 100 lines
docker-compose logs --tail=100 server
```

### Rebuild Services

```bash
# Rebuild server container
docker-compose build server

# Rebuild and restart
docker-compose up -d --build server
```

### Database Access

```bash
# Connect to MySQL container
docker-compose exec mysql mysql -u root -proot skillpath

# Or use MySQL Workbench
# Host: localhost
# Port: 3306
# Username: root
# Password: root
# Database: skillpath
```

## Common Workflows

### Initial Setup

```bash
# 1. Install dependencies
pnpm install

# 2. Copy environment file
cp .env.example .env

# 3. Start Docker services
docker-compose up -d

# 4. Generate Prisma Client
pnpm run db:generate

# 5. Run migrations
pnpm run db:migrate

# 6. Seed database (optional)
pnpm run db:seed

# 7. Start development server
pnpm run dev
```

### Adding a New Feature Module

```bash
# 1. Create module files in src/modules/[module-name]/
#    - [module].routes.js
#    - [module].controller.js
#    - [module].service.js
#    - [module].schemas.js

# 2. Update Prisma schema if needed
#    Edit: src/db/prisma/schema.prisma

# 3. Generate Prisma Client
pnpm run db:generate

# 4. Create migration
pnpm run db:migrate

# 5. Register routes in src/routes/index.js

# 6. Test the new endpoints
```

### Database Schema Changes

```bash
# 1. Edit Prisma schema
#    Edit: src/db/prisma/schema.prisma

# 2. Create migration
pnpm run db:migrate

# 3. Review migration file
#    Check: src/db/prisma/migrations/[timestamp]_[name]/migration.sql

# 4. Test migration
#    If issues, reset: pnpm run db:reset

# 5. Commit schema and migration files
```

### Debugging

```bash
# View server logs
docker-compose logs -f server

# View database logs
docker-compose logs -f mysql

# Check server health
curl http://localhost:3000/api/health

# Open Prisma Studio to inspect database
pnpm run db:studio
```

### Production Deployment

```bash
# 1. Build Docker image
docker-compose build server

# 2. Set production environment variables
#    Update: .env or docker-compose.yml

# 3. Start services
docker-compose up -d

# 4. Run migrations
docker-compose exec server pnpm run db:migrate:deploy

# 5. Verify deployment
curl http://your-domain/api/health
```

## Troubleshooting

### Port Already in Use

```bash
# Find process using port 3000
# Windows:
netstat -ano | findstr :3000

# Mac/Linux:
lsof -i :3000

# Kill process (replace PID)
# Windows:
taskkill /PID [PID] /F

# Mac/Linux:
kill -9 [PID]
```

### Database Connection Issues

```bash
# Check if MySQL is running
docker-compose ps

# Restart MySQL
docker-compose restart mysql

# Check MySQL logs
docker-compose logs mysql

# Verify connection string in .env
# Should be: mysql://root:root@localhost:3306/skillpath
```

### Prisma Client Not Generated

```bash
# Delete node_modules and reinstall
rm -rf node_modules
pnpm install

# Regenerate Prisma Client
pnpm run db:generate
```

### Migration Issues

```bash
# Reset database (WARNING: deletes all data)
pnpm run db:reset

# Or manually fix migration
# 1. Edit migration file
# 2. Mark as applied: pnpm exec prisma migrate resolve --applied [migration-name]
```

## Quick Reference

| Task | Command |
|------|---------|
| Start dev server | `pnpm run dev` |
| Start Docker | `docker-compose up -d` |
| Run migrations | `pnpm run db:migrate` |
| Seed database | `pnpm run db:seed` |
| Open Prisma Studio | `pnpm run db:studio` |
| Lint code | `pnpm run lint` |
| Format code | `pnpm run format` |
| View server logs | `docker-compose logs -f server` |
| Reset database | `pnpm run db:reset` |

