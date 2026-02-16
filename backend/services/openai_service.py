import os
import openai
from typing import Dict, List
import asyncio

class OpenAIService:
    def __init__(self):
        self.api_key = os.getenv("OPENAI_API_KEY")
        self.client = openai.AsyncOpenAI(api_key=self.api_key) if self.api_key else None

    async def generate_comment(self, persona: Dict, video_context: str) -> str:
        if not self.client:
            return f"[Mock] {persona['name']} says: This video is... interesting. (No API Key)"

        system_prompt = f"""
        You are a YouTube commenter with the following persona:
        Name: {persona['name']}
        Role: {persona['role']}
        Personality: {persona['description']}
        
        Style Instructions:
        {persona['prompt']}
        
        Task:
        Write a single YouTube comment about the following video context.
        Keep it short (1-3 sentences).
        Do not use hashtags unless the persona demands it.
        """

        try:
            response = await self.client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": f"Video Context: {video_context[:2000]}..."} # Truncate context
                ],
                temperature=0.7,
                max_tokens=100
            )
            return response.choices[0].message.content
        except Exception as e:
            print(f"Error generating comment: {e}")
            return f"Error: Could not generate comment for {persona['name']}"
