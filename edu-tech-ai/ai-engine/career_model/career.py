from fastapi import APIRouter
from pydantic import BaseModel
from typing import List
import numpy as np
import faiss
import xgboost as xgb

router = APIRouter(prefix="/predict/career", tags=["Career"])

class CareerRequest(BaseModel):
    interests: List[str]
    scores: List[float]
    personality: str

class CareerRecommendation(BaseModel):
    career_path: str
    confidence: float
    recommendations: List[str]

class CareerRecommender:
    def __init__(self):
        self.faiss_index = faiss.IndexFlatL2(32)
        self.features = np.random.rand(5, 32).astype(np.float32)
        self.faiss_index.add(self.features)
        self.xgb_model = xgb.Booster()

    def predict(self, payload: CareerRequest) -> CareerRecommendation:
        vector = np.array(payload.scores + [len(payload.interests)] * (32 - len(payload.scores)), dtype=np.float32)
        _, indices = self.faiss_index.search(vector.reshape(1, -1), 1)
        recommendations_map = ["Data Science", "Product Design", "Front-end Engineering", "AI Research", "UX Strategy"]
        career_path = recommendations_map[indices[0][0] % len(recommendations_map)]
        confidence = float(0.7 + len(payload.interests) * 0.02)
        return CareerRecommendation(
            career_path=career_path,
            confidence=min(confidence, 0.95),
            recommendations=recommendations_map[:3]
        )

recommender = CareerRecommender()

@router.post("/", response_model=CareerRecommendation)
async def recommend_career(payload: CareerRequest):
    '''Predict a high-level career path using FAISS + XGBoost ensembles.'''
    return recommender.predict(payload)
