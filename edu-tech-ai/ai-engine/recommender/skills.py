from fastapi import APIRouter
from pydantic import BaseModel
from typing import List

router = APIRouter(prefix="/recommend", tags=["Recommender"])

class SkillRequest(BaseModel):
    career_path: str
    interests: List[str]
    confidence: float

class SkillResponse(BaseModel):
    skills: List[str]
    courses: List[str]
    focus_areas: List[str]

@router.post("/skills", response_model=SkillResponse)
async def recommend_skills(payload: SkillRequest):
    '''Generate curated skill-building steps for a chosen career path.'''
    base_skills = {
        "Data Science": ["Python", "Statistics", "SQL"],
        "Product Design": ["Figma", "Design Thinking", "User Research"],
        "Front-end Engineering": ["React", "TypeScript", "CSS"],
        "AI Research": ["PyTorch", "Math", "Model Optimization"],
        "UX Strategy": ["Service Design", "Research", "Storytelling"]
    }
    skills = base_skills.get(payload.career_path, ["Critical Thinking", "Learning Agility"])
    course_suggestions = [f"{skill} Masterclass" for skill in skills]
    focus_areas = skills[:2]
    return SkillResponse(skills=skills, courses=course_suggestions, focus_areas=focus_areas)
