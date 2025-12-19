from fastapi import FastAPI, Request, Form, Depends
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from fastapi.responses import HTMLResponse
from typing import List
from pydantic import BaseModel
from datetime import datetime
from database import Score, get_db, create_tables
from sqlalchemy.orm import Session
import os

# Pydantic models for API
class ScoreCreate(BaseModel):
    name: str
    score: int

class ScoreResponse(BaseModel):
    id: int
    name: str
    score: int
    created_at: datetime

# Create tables on startup
create_tables()

# FastAPI app
app = FastAPI(title="Birthday Wishes Game")

# Mount static files
app.mount("/static", StaticFiles(directory="static"), name="static")

# Jinja2 templates
templates = Jinja2Templates(directory="templates")

@app.get("/", response_class=HTMLResponse)
async def home(request: Request):
    return templates.TemplateResponse("index.html", {"request": request})

@app.post("/api/scores")
async def save_score(score_data: ScoreCreate, db: Session = Depends(get_db)):
    new_score = Score(name=score_data.name, score=score_data.score)
    db.add(new_score)
    db.commit()
    db.refresh(new_score)
    return {"message": "Score saved successfully", "id": new_score.id}

@app.get("/api/scores")
async def get_leaderboard(db: Session = Depends(get_db)) -> List[ScoreResponse]:
    scores = db.query(Score).order_by(Score.score.desc()).limit(10).all()
    return [ScoreResponse(id=s.id, name=s.name, score=s.score, created_at=s.created_at) for s in scores]

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
