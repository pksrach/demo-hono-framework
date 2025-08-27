#!/bin/bash

echo "🛑 Stopping Docker containers..."

# Stop containers
docker stop demo-hono-app demo-postgres 2>/dev/null || true

# Remove containers
docker rm demo-hono-app demo-postgres 2>/dev/null || true

# Remove network
docker network rm hono-network 2>/dev/null || true

echo "✅ All containers stopped and removed!"
echo ""
echo "To start again: ./start-docker.sh"
