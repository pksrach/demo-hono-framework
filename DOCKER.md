# Docker Setup for Demo Hono API

This guide explains how to build and run the Hono API using Docker.

## Prerequisites

- Docker installed on your system
- Docker Compose installed

## Build and Run Options

### 1. Build Docker Image Only

```bash
# Build the Docker image
npm run docker:build

# Run the container (requires external PostgreSQL)
npm run docker:run
```

### 2. Development with Docker Compose

This will start both the application and PostgreSQL database:

```bash
# Start development environment
npm run docker:dev

# Stop the environment
npm run docker:down
```

Access the application at: `http://localhost:3000`

### 3. Production with Docker Compose

```bash
# Start production environment
npm run docker:prod

# Stop the environment
npm run docker:down:prod
```

## Environment Configuration

For production deployment, create a `.env.docker` file:

```bash
cp .env.docker .env.docker.local
```

Then edit `.env.docker.local` with your production values:

```env
# Application
APP_PORT=3000
NODE_ENV=production

# Database
POSTGRES_USER=your_db_user
POSTGRES_PASSWORD=your_secure_password
POSTGRES_DB=your_db_name
POSTGRES_PORT=5432

# Security
JWT_SECRET=your-super-secure-jwt-secret-for-production
```

Use it with:

```bash
docker-compose --env-file .env.docker.local -f docker-compose.prod.yml up --build
```

## Manual Docker Commands

### Build the image:
```bash
docker build -t demo-hono .
```

### Run with external database:
```bash
docker run -p 3000:3000 \
  -e DATABASE_URL="postgresql://user:password@host:5432/db?schema=public" \
  -e JWT_SECRET="your-secret" \
  demo-hono
```

### Run with Docker network:
```bash
# Create network
docker network create hono-network

# Run PostgreSQL
docker run -d \
  --name postgres \
  --network hono-network \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=demo_hono_db \
  -p 5432:5432 \
  postgres:15-alpine

# Run the application
docker run -d \
  --name demo-hono-app \
  --network hono-network \
  -e DATABASE_URL="postgresql://postgres:postgres@postgres:5432/demo_hono_db?schema=public" \
  -e JWT_SECRET="your-secret" \
  -p 3000:3000 \
  demo-hono
```

## Database Migrations

The Docker setup automatically runs database migrations on startup. If you need to run them manually:

```bash
# Enter the running container
docker exec -it demo-hono-app sh

# Run migrations
npx prisma migrate deploy

# Seed the database
npx prisma db seed
```

## Logs and Debugging

```bash
# View application logs
docker logs demo-hono-app

# View PostgreSQL logs
docker logs demo-hono-postgres

# Enter container for debugging
docker exec -it demo-hono-app sh
```

## Production Deployment

1. Build the image:
   ```bash
   docker build -t demo-hono:latest .
   ```

2. Push to registry (if using one):
   ```bash
   docker tag demo-hono:latest your-registry/demo-hono:latest
   docker push your-registry/demo-hono:latest
   ```

3. Deploy with production compose file:
   ```bash
   docker-compose -f docker-compose.prod.yml up -d
   ```

## Cleanup

```bash
# Stop and remove containers
docker-compose down

# Remove volumes (⚠️ This will delete database data)
docker-compose down -v

# Remove images
docker rmi demo-hono
```

## Default Admin Credentials

- **Email**: admin@example.com
- **Password**: admin123

⚠️ **Important**: Change the admin password in production!
