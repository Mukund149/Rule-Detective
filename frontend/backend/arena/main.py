from fastapi import FastAPI, HTTPException, Path, Query
from pydantic import BaseModel, field_validator, Field
from database import Base, engine
from models.game import Game_Structure as Game
from routers import games

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Rule Detective",
    description= "Backend for the rule detective"
)

@app.get("/")
def root():
    return {"message" : "Rule detective arena is running"}

app.include_router(
    games.router,
    prefix="/games"
)
