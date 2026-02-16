from youtube_transcript_api import YouTubeTranscriptApi
from typing import Optional, List, Dict

class YouTubeService:
    @staticmethod
    def extract_video_id(url: str) -> Optional[str]:
        if "v=" in url:
            return url.split("v=")[1].split("&")[0]
        elif "youtu.be/" in url:
            return url.split("youtu.be/")[1].split("?")[0]
        return None

    @staticmethod
    def get_transcript(video_id: str) -> Optional[str]:
        try:
            transcript_list = YouTubeTranscriptApi.get_transcript(video_id, languages=['ko', 'en'])
            # Combine into a single string
            full_text = " ".join([entry['text'] for entry in transcript_list])
            return full_text
        except Exception as e:
            print(f"Error fetching transcript: {e}")
            return None
    
    @staticmethod
    def get_video_metadata(video_id: str) -> Dict:
        # Placeholder strictly - would need YouTube Data API key for real metadata
        # For MVP, we might skip title extraction or use oEmbed endpoint
        return {"title": "Unknown Video", "channel": "Unknown Channel"}
