FROM node:20-alpine

# Install pnpm
RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install --frozen-lockfile --prod

# Copy application code
COPY . .

# Generate Prisma Client
RUN pnpm exec prisma generate

# Expose port
EXPOSE 3000

# Start application
CMD ["pnpm", "start"]

