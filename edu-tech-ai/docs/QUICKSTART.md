# EduTech AI - Quick Start Guide

This guide will help you get the EduTech AI platform running locally in under 10 minutes.

## Prerequisites Checklist

- [ ] Node.js 18+ installed
- [ ] Python 3.9+ installed
- [ ] Docker Desktop installed (optional, for full stack)
- [ ] Git installed

## Quick Start (5 Steps)

### 1. Clone and Setup

```bash
git clone <repository-url>
cd edu-tech-ai
./devops/local-setup.sh
```

### 2. Configure Environment

Copy and edit environment files:

```bash
# Backend
cp backend/.env.example backend/.env
# Edit backend/.env and add your Firebase and OpenAI keys

# AI Engine
cp ai-engine/.env.example ai-engine/.env
# Edit ai-engine/.env and add your OpenAI key
```

**Minimum Required Variables:**

```env
# backend/.env
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_client_email
FIREBASE_PRIVATE_KEY=your_private_key
JWT_SECRET=your_32_character_secret_here
OPENAI_API_KEY=sk-your_openai_key

# ai-engine/.env
OPENAI_API_KEY=sk-your_openai_key
```

### 3. Run Local Services

```bash
./devops/local-run.sh
```

This starts:
- Backend API on http://localhost:5000
- AI Engine on http://localhost:8000
- Admin Dashboard on http://localhost:3001

### 4. Test the APIs

Open `docs/local-test-api.http` in VS Code (with REST Client extension) or use curl:

```bash
# Health checks
curl http://localhost:5000/health
curl http://localhost:8000/health

# View API docs
open http://localhost:8000/docs
```

### 5. Access Services

- **Backend API:** http://localhost:5000
- **AI Engine Docs:** http://localhost:8000/docs
- **Admin Dashboard:** http://localhost:3001

## Alternative: Docker Full Stack

For a complete environment with databases:

```bash
cd devops/docker
cp .env.example .env
docker compose up --build
```

Access via Nginx Gateway:
- API: http://localhost/api/
- AI Engine: http://localhost/ai/
- Admin: http://localhost/admin/
- MinIO Console: http://localhost:9001

## Getting Firebase Credentials

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create/Select your project
3. Enable **Authentication** → Email/Password
4. Go to **Project Settings** → **Service Accounts**
5. Click **Generate New Private Key**
6. Copy the JSON values to your `.env` file

## Getting OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com)
2. Sign up or log in
3. Go to **API Keys**
4. Create new secret key
5. Copy to `OPENAI_API_KEY` in both `.env` files

## Common Issues

### Port Already in Use

```bash
# Kill processes on required ports
lsof -ti :5000 | xargs kill -9
lsof -ti :8000 | xargs kill -9
lsof -ti :3001 | xargs kill -9
```

### Dependencies Not Installing

```bash
# Backend
cd backend && rm -rf node_modules && npm install

# AI Engine
cd ai-engine && rm -rf venv && python3 -m venv venv && source venv/bin/activate && pip install -r requirements.txt

# Admin Dashboard
cd admin-dashboard && rm -rf node_modules && npm install
```

### Environment Variables Not Loading

Make sure `.env` files (not `.env.example`) exist in:
- `backend/.env`
- `ai-engine/.env`
- `admin-dashboard/.env.local`

## Next Steps

1. **Create a student account:**
   ```bash
   # Use local-test-api.http or:
   curl -X POST http://localhost:5000/api/v1/auth/signup \
     -H "Content-Type: application/json" \
     -d '{"email":"test@edutech.com","password":"Test123!","displayName":"Test User"}'
   ```

2. **Test AI predictions:**
   ```bash
   curl -X POST http://localhost:8000/career/predict \
     -H "Content-Type: application/json" \
     -d '{"interests":["technology"],"skills":["python"],"personality_traits":["analytical"],"academic_scores":{"math":95}}'
   ```

3. **Explore Admin Dashboard:**
   - Open http://localhost:3001
   - Login with admin credentials

## Development Workflow

1. **Make code changes** in your IDE
2. **Services auto-reload** (hot reload enabled)
3. **Test endpoints** using `docs/local-test-api.http`
4. **Check logs:**
   ```bash
   tail -f logs/backend.log
   tail -f logs/ai-engine.log
   tail -f logs/admin-dashboard.log
   ```

## Stopping Services

Press `Ctrl+C` in the terminal running `local-run.sh`

Or manually:
```bash
# Kill all EduTech processes
pkill -f edutech
```

For Docker:
```bash
cd devops/docker
docker compose down
```

## Production Deployment

See [AWS Deployment Guide](../devops/aws-deployment/README.md) for production setup.

## Need Help?

- Check [Main README](../README.md) for detailed documentation
- Review [Troubleshooting](../README.md#troubleshooting) section
- Check API documentation at http://localhost:8000/docs
- Create an issue on GitHub

---

**You're all set! Happy coding! 🚀**
