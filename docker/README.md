# OmniSuite Docker Setup
# Quick start: docker-compose up -d

# Services that will be available:
# - Web App:        http://localhost:3000
# - API:            http://localhost:4000
# - API Docs:       http://localhost:4000/api/docs
# - Mailhog UI:     http://localhost:8025
# - PostgreSQL:     localhost:5432
# - Redis:          localhost:6379

# === First-Time Setup ===
# 1. Copy .env.example to .env and fill in the values:
#    cp .env.example .env
#
# 2. Start all services:
#    docker-compose up -d
#
# 3. Run database migrations:
#    docker-compose exec api npx prisma migrate dev
#
# 4. Seed the database (optional):
#    docker-compose exec api npx prisma db seed
#
# === Useful Commands ===
# - View logs:        docker-compose logs -f api
# - Restart service:  docker-compose restart api
# - Stop all:         docker-compose down
# - Reset database:   docker-compose down -v && docker-compose up -d
