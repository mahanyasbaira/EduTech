from fastapi import APIRouter
from pydantic import BaseModel
from transformers import pipeline

router = APIRouter(prefix="/analyze/emotion", tags=["Emotion"])

class EmotionRequest(BaseModel):
    content: str

class EmotionResponse(BaseModel):
    emotion: str
    confidence: float

# Lazy-load the BERT-based emotion pipeline during module import
emotion_pipeline = pipeline("sentiment-analysis", model="nlptown/bert-base-multilingual-uncased-sentiment")

@router.post("/", response_model=EmotionResponse)
async def analyze_emotion(payload: EmotionRequest):
    '''Analyze emotional tone with a BERT based classifier.'''
    prediction = emotion_pipeline(payload.content[:512])[0]
    return EmotionResponse(emotion=prediction["label"], confidence=float(prediction["score"]))
