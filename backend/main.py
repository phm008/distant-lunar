from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from services.youtube_service import YouTubeService
from services.openai_service import OpenAIService

app = FastAPI(title="AI Video Review Comment Generator API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

openai_service = OpenAIService()

class VideoRequest(BaseModel):
    url: str

class Persona(BaseModel):
    id: str
    name: str
    role: str
    description: str
    prompt: str

class GenerateRequest(BaseModel):
    video_id: str
    transcript: str
    personas: List[Persona]

@app.post("/api/analyze-video")
async def analyze_video(request: VideoRequest):
    video_id = YouTubeService.extract_video_id(request.url)
    if not video_id:
        raise HTTPException(status_code=400, detail="Invalid YouTube URL")
    
    transcript = YouTubeService.get_transcript(video_id)
    # If transcript is missing, we should signal frontend to ask for upload,
    # but for now let's just return what we have.
    
    metadata = YouTubeService.get_video_metadata(video_id)
    
    return {
        "video_id": video_id,
        "title": metadata.get("title"),
        "transcript": transcript or "",
        "has_transcript": bool(transcript)
    }

@app.post("/api/generate-comments")
async def generate_comments(request: GenerateRequest):
    results = []
    for persona in request.personas:
        comment_text = await openai_service.generate_comment(persona.dict(), request.transcript)
        results.append({
            "persona_id": persona.id,
            "text": comment_text
        })
    return results

@app.post("/api/generate-reply")
async def generate_reply(request: dict):
    # Expected keys: video_context, parent_comment, user_reply, persona
    persona = request.get("persona")
    video_context = request.get("video_context")
    parent_comment = request.get("parent_comment")
    user_reply = request.get("user_reply")
    
    context_string = f"Video Transcript: {video_context[:1000]}\nParent Comment: {parent_comment}\nUser Input: {user_reply}"
    
    # Customize system prompt for reply
    system_prompt = f"""
    You are {persona['name']} ({persona['role']}).
    A user just replied to your comment on a YouTube video. 
    Respond to them in character. Be snappy and stay true to your personality: {persona['description']}
    """
    
    reply_text = await openai_service.generate_comment(persona, context_string)
    
    return {"text": reply_text}

@app.get("/")
async def root():
    return {"message": "API is running"}
