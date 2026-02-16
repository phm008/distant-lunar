# AI Video Review Comment Generator

A web application that simulates a YouTube comment section for video reviews using AI personas.

## Project Structure
- `frontend/`: Next.js 14+ application (UI)
- `backend/`: FastAPI application (API)

## Prerequisites
- Node.js (LTS)
- Python 3.10+
- OpenAI API Key

## Setup & Run

### Backend
```bash
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn main:app --reload
```
API running at: http://localhost:8000

### Frontend
```bash
cd frontend
npm install
npm run dev
```
App running at: http://localhost:3000

## Features
- **Video Review**: Paste a YouTube URL to analyze.
- **Personas**: Select AI personas to generate comments.
- **Tiers**: Demo mode for Free/Paid/Premium features.
- **Premium**: Threaded replies, analysis reports, whisper integration.
