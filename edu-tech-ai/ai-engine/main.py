from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from personality_model.predictor import router as personality_router
from career_model.career import router as career_router
from recommender.skills import router as skill_router
from nlp_chat.chat import router as chat_router
from emotion_detection.emotion import router as emotion_router

app = FastAPI(
    title="Edu-Tech AI Engine",
    description="Microservices that expose personality, career, recommendation, chat, and emotion APIs",
    version="0.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(personality_router)
app.include_router(career_router)
app.include_router(skill_router)
app.include_router(chat_router)
app.include_router(emotion_router)

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "ai-engine"}

if __name__ == "__main__":
    import uvicorn
    import os
    
    host = os.getenv("HOST", "0.0.0.0")
    port = int(os.getenv("PORT", 8000))
    reload = os.getenv("RELOAD", "True").lower() == "true"
    
    uvicorn.run(
        "main:app",
        host=host,
        port=port,
        reload=reload,
        log_level="info"
    )
