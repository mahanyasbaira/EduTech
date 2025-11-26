from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import logging

logger = logging.getLogger("nlp_chat")
logger.setLevel(logging.INFO)

from ..api.openai_client import proxy_to_openai

class ChatRequest(BaseModel):
    session_id: str
    messages: list[dict]

class ChatResponse(BaseModel):
    response: str

@router.post("/ai", response_model=ChatResponse)
async def chat_with_ai(payload: ChatRequest):
    '''Proxy to GPT-5 or Gemini for NLP chat experience.'''
    data = await proxy_to_openai(payload.messages, payload.session_id)
    assistant_message = next((choice["message"] for choice in data.get("choices", []) if choice.get("message")), {})
    if not assistant_message:
        raise HTTPException(status_code=502, detail="Empty GPT response")
    return ChatResponse(response=assistant_message.get("content", ""))
