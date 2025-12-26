# api/main.py - Vercel-compatible API for Physical AI & Humanoid Robotics textbook
import json
from fastapi import FastAPI
from mangum import Mangum
from typing import List, Optional
from pydantic import BaseModel

app = FastAPI(title="Physical AI & Humanoid Robotics RAG Chatbot API")

# Pydantic models
class Message(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    message: str
    context: Optional[str] = ""
    history: List[dict] = []

class ChatResponse(BaseModel):
    response: str
    sources: Optional[List[str]] = []

@app.get("/")
async def root():
    return {"message": "Physical AI & Humanoid Robotics RAG Chatbot API"}

@app.post("/api/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    # This is a placeholder response until the full RAG system is implemented
    # The response simulates what the RAG system would return
    response_text = f"I received your message: '{request.message}'. In a full implementation, I would search the textbook content for relevant information and provide an answer based on the Physical AI & Humanoid Robotics material."
    
    # Placeholder sources
    sources = ["module1_ros2_basics", "module2_simulation"]
    
    return ChatResponse(response=response_text, sources=sources)

@app.get("/api/health")
async def health_check():
    return {"status": "healthy"}

# Mangum handler for Vercel serverless functions
handler = Mangum(app)

# For local development
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)