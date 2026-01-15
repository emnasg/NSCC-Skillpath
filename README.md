# NSCC SkillPath

NSCC SkillPath is a student-to-student learning platform where you help someone in your strong area and get help in your weak area, plus earn rewards for consistent effort.

## Project Overview

**One-liner**: A student-to-student learning platform where you help someone in your strong area and get help in your weak area, plus earn rewards for consistent effort.

### What problem it solves
- Students get stuck (React/SQL/UI/Resume) and don't want to pay for tutors
- Asking for help feels awkward or "I'm behind"
- Discord/WhatsApp help is unstructured
- Students do have skills - just not in everything

## Project Structure

```
nscc-skillpath/
  ├── server/          # Backend API (Node.js + Express + Prisma)
  ├── client/          # Frontend (React + Vite)
  ├── docs/            # Documentation
  ├── docker/          # Docker configuration
  └── docker-compose.yml
```

## Quick Start

### Backend Setup

**Note:** This project uses [pnpm](https://pnpm.io/) as the package manager. Make sure you have pnpm installed:
```bash
npm install -g pnpm
# or
corepack enable
```

1. **Navigate to server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start MySQL with Docker:**
   ```bash
   # From project root
   docker-compose -f docker-compose.dev.yml up -d
   ```

5. **Set up database:**
   ```bash
   # Generate Prisma Client
   pnpm run db:generate

   # Run migrations
   pnpm run db:migrate

   # Seed database (optional)
   pnpm run db:seed
   ```

6. **Start development server:**
   ```bash
   pnpm run dev
   ```

The API will be available at `http://localhost:3000`

### Frontend Setup

1. **Navigate to client directory:**
   ```bash
   cd client
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Set up environment variables:**
   ```bash
   # Create .env file
   echo "VITE_API_BASE_URL=http://localhost:3000/api" > .env
   ```

4. **Start development server:**
   ```bash
   pnpm dev
   ```

The frontend will be available at `http://localhost:3001`

For more details, see [Frontend README](client/README.md)

### API Endpoints

- **Health Check**: `GET /api/health`
- **Users**:
  - `POST /api/users` - Create user
  - `GET /api/users` - List users (with pagination)
  - `GET /api/users/:id` - Get user by ID
  - `PUT /api/users/:id` - Update user
  - `DELETE /api/users/:id` - Delete user

## Documentation

- **[Backend Development Guide](docs/DEVELOPMENT_GUIDE.md)** - Backend coding standards, architecture patterns, and best practices
- **[Frontend Development Guide](docs/FRONTEND_DEVELOPMENT_GUIDE.md)** - Frontend coding standards, architecture patterns, and best practices
- **[Development Commands](docs/DEV_COMMANDS.md)** - Quick reference for common commands
- **[Git Workflow](docs/GIT_WORKFLOW.md)** - Branch naming, commit messages, and PR process
- **[Backend README](server/README.md)** - Backend-specific documentation
- **[Frontend README](client/README.md)** - Frontend-specific documentation

## Tech Stack

### Backend
- Node.js (ES modules) + Express
- Prisma ORM + Prisma Migrate
- MySQL Database
- Validation: Zod
- Security: Helmet, CORS, Rate Limiting, HPP
- Logging: Pino
- Authentication: JWT (Access + Refresh tokens)

### Frontend
- React 18 + Vite
- React Router v6
- React Query (TanStack Query) + Axios
- React Hook Form + Zod Resolver
- Tailwind CSS + Shadcn UI
- Dark/Light Theme Support
- Sonner (Toast Notifications)

## Resources

- **User Flow Diagram**: [Lucid Chart](https://lucid.app/lucidchart/3c2fe8e5-8daf-4545-9e47-7bfc17be1886/edit?invitationId=inv_e7544004-532b-466e-9ed0-2d61640af0d1&page=0_0#)
- **Figma Design**: [Figma](https://www.figma.com/design/ySzmt5Lk3oyMctzHOysLRU/Webapp?node-id=7-2&t=gviWNCetsvFxdbf5-1)

## License

ISC

