# API Documentation

## Backend Endpoints
- `POST /api/auth/register` - register user via Firebase token + role
- `POST /api/auth/login` - login via Firebase token
- `GET /api/student/me` - fetch authenticated student profile
- `POST /api/student` - create/update student profile
- `GET /api/college` - search nearby colleges (requires query)
- `GET /api/courses` - recommend courses for a career path
- `GET /api/skill-path` - build structured skill path
- `POST /api/reports` - generate PDF report and upload to S3
- `GET /api/parent` - parent dashboard insights
- `GET /api/admin` - admin operational metrics
- `POST /api/payments/initiate` - start Stripe or Razorpay payment
- `GET /api/chat-logs` - return recent chat history
- WebSocket connection on `/ws` for real-time AI chat exchanges

## AI Microservice Endpoints
- `POST /predict/personality/` - predict personality trait vector
- `POST /predict/career/` - career recommender using FAISS + XGBoost
- `POST /recommend/skills` - curated skills for the chosen path
- `POST /chat/ai` - GPT-5 / Gemini chat proxy
- `POST /analyze/emotion/` - BERT emotion analysis
