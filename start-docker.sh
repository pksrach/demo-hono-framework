#!/bin/bash

echo "🐳 Setting up Docker containers for Demo Hono..."

# Clean up existing containers
echo "🧹 Cleaning up existing containers..."
docker stop demo-hono-app demo-postgres 2>/dev/null || true
docker rm demo-hono-app demo-postgres 2>/dev/null || true
docker network rm hono-network 2>/dev/null || true

# Create network
echo "🌐 Creating Docker network..."
docker network create hono-network

# Start PostgreSQL
echo "🗄️ Starting PostgreSQL..."
docker run -d \
  --name demo-postgres \
  --network hono-network \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=demo_hono_db \
  -p 5433:5432 \
  postgres:15-alpine

# Wait for PostgreSQL to be ready
echo "⏳ Waiting for PostgreSQL to be ready..."
sleep 10

# Run the application
echo "🚀 Starting Hono application..."
docker run -d \
  --name demo-hono-app \
  --network hono-network \
  -e DATABASE_URL="postgresql://postgres:postgres@demo-postgres:5432/demo_hono_db?schema=public" \
  -e JWT_SECRET="your-secret-key" \
  -e NODE_ENV="production" \
  -p 3001:3000 \
  demo-hono

# Wait for app to start
sleep 5

echo "✅ Setup complete!"
echo "🌍 Application running at: http://localhost:3001"
echo "🗄️ PostgreSQL running at: localhost:5433"
echo ""
echo "Test commands:"
echo "curl http://localhost:3001/"
echo "curl http://localhost:3001/health/db"
echo ""
echo "To stop:"
echo "./stop-docker.sh"
