# EduTech AI - Project Structure

```
edu-tech-ai/
│
├── backend/                          # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── app.ts                   # Main application entry
│   │   ├── config/                  # Database configs
│   │   │   ├── postgres.ts
│   │   │   └── mongo.ts
│   │   ├── controllers/             # Request handlers
│   │   │   ├── adminController.ts
│   │   │   ├── parentController.ts
│   │   │   └── ...
│   │   ├── routes/                  # API routes
│   │   │   ├── auth.ts
│   │   │   ├── health.ts           # ✓ Updated with AI health check
│   │   │   ├── studentProfile.ts
│   │   │   ├── collegeFinder.ts
│   │   │   ├── course.ts
│   │   │   ├── skillPath.ts
│   │   │   ├── report.ts
│   │   │   └── payments.ts
│   │   ├── services/                # Business logic
│   │   │   └── studentProfileService.ts
│   │   ├── models/                  # Data models
│   │   │   ├── chatLog.ts
│   │   │   └── roles.ts
│   │   ├── middleware/              # Auth, validation
│   │   │   └── auth.ts
│   │   └── utils/                   # Utilities
│   │       ├── jwt.ts
│   │       └── aiClient.ts         # ✓ NEW: AI Engine client
│   ├── tests/                       # Unit & integration tests
│   ├── .env.example                # ✓ NEW: Environment template
│   ├── package.json
│   └── tsconfig.json
│
├── ai-engine/                       # FastAPI + Python + ML
│   ├── api/                         # API routes
│   ├── career_model/                # Career prediction
│   ├── emotion_detection/           # Emotion analysis
│   ├── nlp_chat/                    # Chatbot
│   ├── personality_model/           # Personality prediction
│   ├── recommender/                 # Course recommendations
│   ├── main.py                     # ✓ Updated with uvicorn runner
│   ├── requirements.txt
│   └── .env.example                # ✓ NEW: Environment template
│
├── admin-dashboard/                 # Next.js + React
│   ├── pages/                       # Next.js pages
│   ├── components/                  # React components
│   ├── utils/                       # Utilities
│   ├── .env.local.example          # ✓ NEW: Environment template
│   └── package.json
│
├── frontend-flutter/                # Flutter mobile app
│   ├── lib/
│   │   ├── screens/                # UI screens
│   │   ├── widgets/                # Reusable widgets
│   │   ├── services/               # API services
│   │   └── env.dart.example        # ✓ NEW: Environment config
│   └── pubspec.yaml
│
├── database/                        # Database schemas
│   └── migrations/
│
├── devops/                          # DevOps configurations
│   ├── docker/
│   │   ├── docker-compose.yml      # ✓ NEW: Full stack compose
│   │   ├── docker-compose.infra.yml # ✓ NEW: Infrastructure only
│   │   ├── .env.example            # ✓ NEW: Docker environment
│   │   ├── Dockerfile.backend      # ✓ NEW: Backend container
│   │   ├── Dockerfile.ai-engine    # ✓ NEW: AI container
│   │   ├── Dockerfile.admin        # ✓ NEW: Admin container
│   │   ├── Dockerfile.flutter-web  # ✓ NEW: Flutter web container
│   │   ├── nginx/
│   │   │   ├── nginx.conf         # ✓ NEW: Main Nginx config
│   │   │   └── conf.d/
│   │   │       └── default.conf   # ✓ NEW: API gateway routing
│   │   └── init-scripts/
│   │       └── postgres/
│   │           └── 01-init.sql    # ✓ NEW: DB initialization
│   ├── aws-deployment/             # AWS deployment scripts
│   ├── github-actions/             # CI/CD workflows
│   ├── local-setup.sh              # ✓ NEW: Automated setup
│   ├── local-run.sh                # ✓ NEW: Start services locally
│   ├── health-check.sh             # ✓ NEW: System health check
│   └── validate-phase4.sh          # ✓ NEW: Validation script
│
├── docs/                            # Documentation
│   ├── local-test-api.http         # ✓ NEW: API test requests
│   ├── QUICKSTART.md               # ✓ NEW: Quick start guide
│   ├── PHASE4-SUMMARY.md           # ✓ NEW: Phase 4 summary
│   └── PROJECT-STRUCTURE.md        # ✓ NEW: This file
│
├── logs/                            # Application logs (created by setup)
├── tmp/                             # Temporary files (created by setup)
├── .dockerignore                   # ✓ NEW: Docker build optimization
├── .gitignore
├── README.md                       # ✓ Updated: Complete documentation
└── package-lock.json
```

## Phase 4 Additions Summary

### Environment Configuration (5 files)
- `backend/.env.example` - Backend environment variables
- `ai-engine/.env.example` - AI engine environment variables
- `devops/docker/.env.example` - Docker environment variables
- `admin-dashboard/.env.local.example` - Admin dashboard environment
- `frontend-flutter/lib/env.dart.example` - Flutter environment

### Docker Infrastructure (9 files)
- `devops/docker/docker-compose.yml` - Full stack
- `devops/docker/docker-compose.infra.yml` - Infrastructure only
- `devops/docker/Dockerfile.backend` - Backend container
- `devops/docker/Dockerfile.ai-engine` - AI container
- `devops/docker/Dockerfile.admin` - Admin container
- `devops/docker/Dockerfile.flutter-web` - Flutter web container
- `devops/docker/nginx/nginx.conf` - Nginx main config
- `devops/docker/nginx/conf.d/default.conf` - Nginx routes
- `devops/docker/init-scripts/postgres/01-init.sql` - DB init

### Scripts & Automation (4 files)
- `devops/local-setup.sh` - Automated setup
- `devops/local-run.sh` - Run services locally
- `devops/health-check.sh` - Health monitoring
- `devops/validate-phase4.sh` - Phase validation

### Documentation & Testing (4 files)
- `docs/local-test-api.http` - API test requests
- `docs/QUICKSTART.md` - Quick start guide
- `docs/PHASE4-SUMMARY.md` - Phase 4 summary
- `docs/PROJECT-STRUCTURE.md` - Project structure

### Code Updates (3 files)
- `backend/src/utils/aiClient.ts` - AI Engine client utility
- `backend/src/routes/health.ts` - Updated health endpoint
- `ai-engine/main.py` - Added uvicorn runner

### Supporting Files (2 files)
- `.dockerignore` - Docker build optimization
- `README.md` - Complete setup documentation

## Total: 27 New/Updated Files

## Services Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Nginx Gateway :80                     │
│              (API Gateway & Load Balancer)               │
└───────────┬──────────────┬──────────────┬───────────────┘
            │              │              │
            ▼              ▼              ▼
    ┌──────────────┐  ┌──────────┐  ┌──────────────┐
    │   Backend    │  │    AI    │  │    Admin     │
    │   :5000      │  │  Engine  │  │  Dashboard   │
    │   :5001      │  │  :8000   │  │    :3001     │
    └──────┬───────┘  └────┬─────┘  └──────────────┘
           │               │
           ▼               ▼
    ┌──────────────────────────────────────┐
    │         Infrastructure Layer         │
    ├──────────────┬──────────┬───────────┤
    │  PostgreSQL  │ MongoDB  │   Redis   │
    │    :5432     │  :27017  │   :6379   │
    └──────────────┴──────────┴───────────┘
    │              MinIO (S3)              │
    │             :9000 :9001              │
    └──────────────────────────────────────┘
```

## Port Mapping

| Service           | Port(s)    | Purpose                    |
|-------------------|------------|----------------------------|
| Backend API       | 5000       | REST API endpoints         |
| Socket.IO         | 5001       | WebSocket connections      |
| AI Engine         | 8000       | ML predictions & AI        |
| Admin Dashboard   | 3001       | Admin panel                |
| Nginx Gateway     | 80, 443    | Reverse proxy              |
| PostgreSQL        | 5432       | Main database              |
| MongoDB           | 27017      | Chat logs & AI context     |
| Redis             | 6379       | Cache & sessions           |
| MinIO             | 9000       | S3-compatible storage      |
| MinIO Console     | 9001       | MinIO web UI               |

## Development Workflows

### Local Development (No Docker)
```bash
./devops/local-setup.sh     # One-time setup
./devops/local-run.sh       # Start all services
./devops/health-check.sh    # Check status
```

### Docker Development (Full Stack)
```bash
cd devops/docker
docker compose up --build   # Start everything
docker compose down         # Stop everything
```

### Docker Development (Databases Only)
```bash
cd devops/docker
docker compose -f docker-compose.infra.yml up -d
# Run backend/AI locally, use containerized databases
```

## Quick Commands Reference

```bash
# Setup
./devops/local-setup.sh

# Run locally
./devops/local-run.sh

# Docker full stack
cd devops/docker && docker compose up --build

# Docker databases only
cd devops/docker && docker compose -f docker-compose.infra.yml up -d

# Health check
./devops/health-check.sh
curl http://localhost:5000/health
curl http://localhost:8000/health

# Validate Phase 4
./devops/validate-phase4.sh

# Test APIs
# Use docs/local-test-api.http in VS Code
```

## Next Steps

1. **Configure credentials** in `.env` files
2. **Run setup script**: `./devops/local-setup.sh`
3. **Start services**: `./devops/local-run.sh`
4. **Test APIs**: Use `docs/local-test-api.http`
5. **Develop features** with hot reload enabled
6. **Deploy to AWS** (see aws-deployment folder)

---

**Phase 4 Complete** ✅ - Ready for local development and testing!
