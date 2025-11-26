# Edu-Tech AI

Edu-Tech AI is a career guidance platform for 10th and 12th students combining a Node.js backend, Python AI microservices, Flutter mobile app, and a React + Next.js admin dashboard. This monorepo follows the prescribed architecture with strong typing, modular services, and cloud-ready integrations.

## Table of Contents

- [Architecture Overview](#architecture-overview)
- [Prerequisites](#prerequisites)
- [Local Development Setup](#local-development-setup)
- [Running Locally](#running-locally)
- [Docker Setup](#docker-setup)
- [Testing](#testing)
- [Troubleshooting](#troubleshooting)
- [Project Structure](#project-structure)

## Architecture Overview

The platform consists of the following services:

- **Backend**: Node.js + Express + TypeScript REST API
- **AI Engine**: FastAPI + Python machine learning microservice
- **Admin Dashboard**: Next.js admin panel
- **Frontend**: Flutter mobile application
- **Databases**: PostgreSQL, MongoDB, Redis
- **Storage**: MinIO (S3-compatible)
- **Gateway**: Nginx reverse proxy

## Prerequisites

Before setting up the project locally, ensure you have the following installed:

- **Node.js** 18+ ([Download](https://nodejs.org))
- **Python** 3.9+ ([Download](https://python.org))
- **Docker** & **Docker Compose** ([Download](https://www.docker.com/get-started))
- **Flutter** 3.16+ (Optional, for mobile development) ([Download](https://flutter.dev))
- **Git** ([Download](https://git-scm.com))

### Check Versions

```bash
node --version   # Should be v18.x or higher
npm --version    # Should be 9.x or higher
python3 --version # Should be 3.9 or higher
docker --version  # Should be 20.x or higher
flutter --version # Should be 3.16.x or higher (optional)
```

## Local Development Setup

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd edu-tech-ai
```

### Step 2: Run Setup Script

The automated setup script will install all dependencies and create necessary directories:

```bash
./devops/local-setup.sh
```

This script will:
- Validate all required tools are installed
- Install backend dependencies (npm)
- Install AI engine dependencies (pip)
- Install admin dashboard dependencies (npm)
- Install Flutter dependencies (flutter pub get)
- Create required folders (logs, tmp, volumes)
- Copy .env.example files to .env

### Step 3: Configure Environment Variables

After running the setup script, you need to configure your environment variables.

#### Backend Configuration

Edit `backend/.env` and update the following:

```bash
# Firebase Authentication
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_CLIENT_EMAIL=your_firebase_client_email
FIREBASE_PRIVATE_KEY=your_firebase_private_key

# JWT Secret
JWT_SECRET=your_secure_jwt_secret_minimum_32_characters

# OpenAI API
OPENAI_API_KEY=sk-your_openai_api_key_here

# External APIs (Optional)
COURSERA_API_KEY=your_coursera_api_key
UDEMY_CLIENT_ID=your_udemy_client_id
GOOGLE_MAPS_API_KEY=your_google_maps_api_key
STRIPE_SECRET_KEY=sk_test_your_stripe_key
RAZORPAY_KEY_ID=rzp_test_your_razorpay_key
```

#### AI Engine Configuration

Edit `ai-engine/.env` and update:

```bash
# OpenAI API
OPENAI_API_KEY=sk-your_openai_api_key_here

# Optional: Other AI services
ANTHROPIC_API_KEY=your_anthropic_key
HUGGINGFACE_API_KEY=your_huggingface_key
```

#### Admin Dashboard Configuration

Edit `admin-dashboard/.env.local` and update:

```bash
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id

# NextAuth
NEXTAUTH_SECRET=your_nextauth_secret_minimum_32_characters
```

#### Flutter Configuration

Edit `frontend-flutter/lib/env.dart` and update:

```dart
static const String firebaseApiKey = 'your_firebase_api_key_here';
static const String firebaseProjectId = 'your_firebase_project_id';
static const String googleMapsApiKey = 'your_google_maps_api_key_here';
```

## Running Locally

### Option 1: Run All Services with Script (Recommended)

This will start the backend, AI engine, and admin dashboard:

```bash
./devops/local-run.sh
```

Services will be available at:
- Backend API: http://localhost:5000
- AI Engine API: http://localhost:8000
- AI Engine Docs: http://localhost:8000/docs
- Admin Dashboard: http://localhost:3001
- Socket.IO: http://localhost:5001

To stop all services, press `Ctrl+C`.

### Option 2: Run Services Individually

#### Start Backend

```bash
cd backend
npm run dev
```

#### Start AI Engine

```bash
cd ai-engine
source venv/bin/activate  # On Windows: venv\Scripts\activate
python main.py
```

#### Start Admin Dashboard

```bash
cd admin-dashboard
npm run dev
```

#### Start Flutter App (Mobile)

```bash
cd frontend-flutter
flutter run
```

## Docker Setup

For a complete containerized environment with all dependencies (PostgreSQL, MongoDB, Redis, MinIO):

### Step 1: Configure Docker Environment

```bash
cd devops/docker
cp .env.example .env
```

Update `devops/docker/.env` with your configuration.

### Step 2: Start All Services

```bash
cd devops/docker
docker compose up --build
```

This will start:
- PostgreSQL (port 5432)
- MongoDB (port 27017)
- Redis (port 6379)
- MinIO (port 9000, console: 9001)
- Backend (port 5000)
- AI Engine (port 8000)
- Admin Dashboard (port 3001)
- Nginx Gateway (port 80)

### Step 3: Access Services

- API Gateway: http://localhost (Nginx)
- Backend API: http://localhost/api/
- AI Engine: http://localhost/ai/
- Admin Dashboard: http://localhost/admin/
- MinIO Console: http://localhost:9001

### Step 4: Stop All Services

```bash
docker compose down
```

To remove volumes as well:

```bash
docker compose down -v
```

## Testing

### Test API Endpoints

Use the provided HTTP file for testing:

```bash
# Open in VS Code with REST Client extension
code docs/local-test-api.http
```

Or use curl:

```bash
# Health check
curl http://localhost:5000/health

# AI Engine health
curl http://localhost:8000/health

# Test authentication
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@edutech.com","password":"TestPassword123!"}'
```

### Run Backend Tests

```bash
cd backend
npm test
```

### Run AI Engine Tests

```bash
cd ai-engine
source venv/bin/activate
pytest
```

## Troubleshooting

### Port Already in Use

If you get "port already in use" errors:

```bash
# Find and kill process on port 5000
lsof -ti :5000 | xargs kill -9

# Or use the local-run.sh script which handles this automatically
./devops/local-run.sh
```

### Database Connection Issues

Ensure PostgreSQL, MongoDB, and Redis are running:

**With Docker:**
```bash
cd devops/docker
docker compose up postgres mongodb redis -d
```

**Without Docker:**
Install and start services locally or use cloud services (AWS RDS, MongoDB Atlas, etc.)

### AI Engine Not Starting

Check if dependencies are installed:

```bash
cd ai-engine
source venv/bin/activate
pip install -r requirements.txt
```

### Environment Variables Not Loading

Ensure .env files are in the correct locations:
- `backend/.env`
- `ai-engine/.env`
- `admin-dashboard/.env.local`
- `frontend-flutter/lib/env.dart`

### MinIO Not Accessible

Create default bucket:

```bash
# Access MinIO console at http://localhost:9001
# Login with credentials from .env (default: minioadmin/minioadmin123)
# Create bucket named: edutech-uploads
```

### Firebase Authentication Issues

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project or select existing
3. Enable Authentication > Sign-in method > Email/Password
4. Go to Project Settings > Service Accounts
5. Generate new private key
6. Copy credentials to .env files

### Module Not Found Errors

```bash
# Backend
cd backend && npm install

# AI Engine
cd ai-engine && pip install -r requirements.txt

# Admin Dashboard
cd admin-dashboard && npm install

# Flutter
cd frontend-flutter && flutter pub get
```

### Docker Build Fails

Clear Docker cache and rebuild:

```bash
docker system prune -a
cd devops/docker
docker compose build --no-cache
docker compose up
```

## Project Structure

```
edu-tech-ai/
├── backend/                 # Node.js + Express backend
│   ├── src/
│   │   ├── config/         # Database configurations
│   │   ├── controllers/    # Request handlers
│   │   ├── models/         # Data models
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── middleware/     # Auth, validation
│   │   └── utils/          # Utilities (AI client, JWT, etc.)
│   ├── tests/              # Unit and integration tests
│   └── package.json
│
├── ai-engine/              # FastAPI + Python AI microservice
│   ├── api/                # API routes
│   ├── career_model/       # Career prediction model
│   ├── emotion_detection/  # Emotion analysis
│   ├── nlp_chat/          # Chatbot
│   ├── personality_model/ # Personality prediction
│   ├── recommender/       # Course recommendations
│   ├── main.py            # FastAPI app
│   └── requirements.txt
│
├── admin-dashboard/        # Next.js admin panel
│   ├── components/        # React components
│   ├── pages/            # Next.js pages
│   ├── utils/            # Utilities
│   └── package.json
│
├── frontend-flutter/       # Flutter mobile app
│   ├── lib/
│   │   ├── screens/      # UI screens
│   │   ├── widgets/      # Reusable widgets
│   │   ├── services/     # API services
│   │   └── env.dart      # Environment config
│   └── pubspec.yaml
│
├── database/              # Database schemas and migrations
│
├── devops/
│   ├── docker/           # Docker configurations
│   │   ├── docker-compose.yml
│   │   ├── Dockerfile.*
│   │   └── nginx/        # Nginx config
│   ├── aws-deployment/   # AWS deployment scripts
│   ├── github-actions/   # CI/CD workflows
│   ├── local-setup.sh    # Setup script
│   └── local-run.sh      # Run script
│
├── docs/                 # Documentation
│   └── local-test-api.http  # API test requests
│
└── README.md
```

## Additional Resources

- [Backend API Documentation](./backend/README.md)
- [AI Engine Documentation](./ai-engine/README.md)
- [Admin Dashboard Documentation](./admin-dashboard/README.md)
- [Flutter App Documentation](./frontend-flutter/README.md)
- [API Testing Guide](./docs/local-test-api.http)

## Support

For issues and questions:
- Create an issue in the repository
- Contact: support@edutech.com

## License

[Your License Here]
