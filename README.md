# Demo Hono API with Prisma

A modern web API built with [Hono](https://hono.dev/) framework and [Prisma](https://www.prisma.io/) ORM, featuring TypeScript, environment configuration, and database integration.

## Features

- 🚀 **Hono Framework** - Ultrafast web framework for the edge
- 🗄️ **Prisma ORM** - Type-safe database client
- 🔧 **TypeScript** - Full type safety
- ⚡ **Hot Reload** - Development with `tsx watch`
- 🌍 **Environment Config** - Centralized configuration management
- 📊 **Database Seeding** - Pre-populated sample data
- 🏥 **Health Checks** - API and database health endpoints

## Quick Start

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Environment Setup

Copy the example environment file and configure your settings:

```bash
cp .env.example .env
```

Edit `.env` with your preferred settings. The default configuration uses SQLite for easy development.

### 3. Database Setup

```bash
# Generate Prisma client
npm run db:generate

# Run database migrations
npm run db:migrate

# Seed database with sample data
npm run db:seed
```

### 4. Start Development Server

```bash
npm run dev
```

The server will start at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run db:generate` - Generate Prisma client
- `npm run db:migrate` - Run database migrations
- `npm run db:reset` - Reset database and run migrations
- `npm run db:studio` - Open Prisma Studio (database GUI)
- `npm run db:seed` - Seed database with sample data

## API Endpoints

### Health Checks

- `GET /` - Basic health check
- `GET /health/db` - Database connection check

### Users

- `GET /users` - Get all users (password excluded)
- `POST /users` - Create a new user

### Authentication

- `POST /auth/login` - User login

#### Create User Example

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com", 
    "username": "john_doe",
    "password": "securepassword123",
    "status": "ACTIVE"
  }'
```

#### Login Example

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123"
  }'
```

## Admin Credentials

The seeded admin user credentials are:
- **Email**: `admin@example.com`
- **Password**: `admin123`
- **Username**: `admin`

## Project Structure

```
src/
├── config/
│   └── env.ts          # Environment configuration
├── db/
│   └── client.ts       # Prisma client setup
├── utils/
│   └── logger.ts       # Logging utilities
└── index.ts            # Main application
prisma/
├── schema.prisma       # Database schema
├── seed.ts             # Database seeding
└── migrations/         # Migration files
```

## Database Schema

The project includes the following User model:

- **User** - Admin users with authentication
  - `id` - Auto-incrementing primary key
  - `email` - Unique email address
  - `username` - Unique username
  - `password` - Bcrypt hashed password
  - `status` - User status (ACTIVE, INACTIVE, SUSPENDED)
  - `createdAt` - Creation timestamp
  - `updatedAt` - Last update timestamp

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `NODE_ENV` | Environment mode | `development` |
| `DATABASE_URL` | Database connection string | `file:./dev.db` |
| `JWT_SECRET` | JWT signing secret | `your-secret-key` |

## Database Options

### SQLite (Default)

```env
DATABASE_URL="file:./dev.db"
```

### PostgreSQL

```env
DATABASE_URL="postgresql://username:password@localhost:5432/demo_hono_db?schema=public"
```

Don't forget to change the `provider` in `prisma/schema.prisma` from `sqlite` to `postgresql`.

## Development Tools

- **Prisma Studio** - Visual database browser
  ```bash
  npm run db:studio
  ```

- **Database Reset** - Useful when schema changes require a fresh start
  ```bash
  npm run db:reset
  ```

## Production Deployment

1. Set `NODE_ENV=production` in your environment
2. Configure production database URL
3. Build the application: `npm run build`
4. Start with: `npm start`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and ensure code quality
5. Submit a pull request

## License

MIT License

```
open http://localhost:3000
```
