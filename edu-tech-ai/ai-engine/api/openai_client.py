import httpx
import os

OPENAI_URL = os.getenv("OPENAI_API_URL", "https://api.openai.com/v1/chat/completions")
OPENAI_KEY = os.getenv("OPENAI_API_KEY")

if not OPENAI_KEY:
    raise RuntimeError("OPENAI_API_KEY is required for AI client")

async def proxy_to_openai(messages, session_id: str):
    async with httpx.AsyncClient(timeout=15) as client:
        response = await client.post(
            OPENAI_URL,
            json={
                "model": "gpt-5.1-codex-mini",
                "messages": messages,
                "metadata": {"session_id": session_id}
            },
            headers={"Authorization": f"Bearer {OPENAI_KEY}", "Content-Type": "application/json"}
        )
    response.raise_for_status()
    return response.json()
