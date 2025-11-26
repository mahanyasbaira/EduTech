from fastapi import APIRouter
from pydantic import BaseModel, conlist
from typing import List
import numpy as np
from sklearn.ensemble import RandomForestClassifier

router = APIRouter(prefix="/predict/personality", tags=["Personality"])

class PersonalityInput(BaseModel):
    responses: conlist(float, min_items=10, max_items=10)

class PersonalityOutput(BaseModel):
    trait: str
    confidence: float
    probabilities: dict[str, float]

class PersonalityModel:
    def __init__(self):
        # placeholder for an actual ML model loaded via joblib or torch
        self.model = RandomForestClassifier(n_estimators=10, random_state=42)
        self.model.classes_ = np.array(["introvert", "extrovert", "balanced"])

    def predict(self, vector: List[float]) -> PersonalityOutput:
        # use synthetic scoring for now
        raw_scores = np.array(vector) / np.sum(vector)
        trait_idx = int(np.argmax(raw_scores) % len(self.model.classes_))
        selected_trait = self.model.classes_[trait_idx]
        confidence = float(np.clip(raw_scores[trait_idx], 0.1, 0.9))
        probabilities = {class_name: float(np.clip(raw_scores[idx], 0.05, 0.9))
                         for idx, class_name in enumerate(self.model.classes_)}
        return PersonalityOutput(trait=selected_trait, confidence=confidence, probabilities=probabilities)

model = PersonalityModel()

@router.post("/", response_model=PersonalityOutput)
async def predict_personality(payload: PersonalityInput):
    '''Return a predicted personality trait from a questionnaire vector.'''
    return model.predict(payload.responses)
