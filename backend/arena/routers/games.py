from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from Schemas.games import GameCreate, SeqCheck, GameSubmit
from database import get_db
from models.game import Game_Structure as Game
from Rules.rules import Game as rule
import Rules.rules as gameRule 
from auth import get_current_user

router = APIRouter()

SEED = 12345


@router.post("/")
def create_game(game_data : GameCreate ,db: Session = Depends(get_db), current_user: Session = Depends(get_current_user)):
    new_game = Game(
        user_id=current_user,
        seed=SEED,
        tier= game_data.tier
    )

    db.add(new_game)
    db.commit()
    db.refresh(new_game)

    return {
        "message": "Game created successfully",
        "game_id": new_game.id,
        "tier" : new_game.tier,
        "status": new_game.status
    }

@router.get("/gamelist")
def list_games(db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    games = (
        db.query(Game)
        .filter(Game.user_id == current_user, Game.status == "completed")
        .order_by(Game.created_at.desc())
        .all()
    )

    return [
        {
            "game_id": g.id,
            "tier": g.tier,
            "queries_used": g.queries_used,
            "percentage": round(g.score * 100, 2) if g.score is not None else None,
            "created_at": g.created_at.isoformat(),
        }
        for g in games
    ]

@router.get("/{game_id}")
def get_game(game_id: int, db: Session = Depends(get_db), current_user: Session = Depends(get_current_user)):

    game = db.query(Game).filter(Game.id == game_id, Game.user_id == current_user).first()

    if game is None:
        raise HTTPException(
            status_code=404,
            detail="Game not found"
        )

    return {
        "game_id": game.id,
        "tier": game.tier,
        "queries_used": game.queries_used,
        "status": game.status
    }

@router.post("/{game_id}/query")
def game_query(game_id : int, query : SeqCheck, db: Session = Depends(get_db), current_user: Session = Depends(get_current_user)):
    game = db.query(Game).filter(Game.id == game_id, Game.user_id == current_user).first()
    if game is None:
        raise HTTPException(
            status_code=404,
            detail=f"Game not found"
        )

    if game.status != "active":
        raise HTTPException(
            status_code=400,
            detail = "Game is not active"
        )

    if game.queries_used >= gameRule.MAX_QUERIES:
        raise HTTPException(
            status_code=400,
            detail="Max queries reached"
        )

    created_game_instance = rule(seed=game.seed, tier=game.tier)

    try:
        result = created_game_instance.query(query.seq)
    except ValueError as error:
        raise HTTPException(
            status_code=422,
            detail=str(error)
        )

    game.queries_used += 1
    db.commit()
    db.refresh(game)

    return {
        "game_id": game.id,
        "result": "accepted" if result else "rejected",
        "queries_used": game.queries_used,
        "remaining_queries": 25 - game.queries_used
    }

@router.post("/{game_id}/submit")
def submit_response(game_id : int, submission : GameSubmit, db: Session = Depends(get_db), current_user: Session = Depends(get_current_user)):
    game = db.query(Game).filter(Game.id == game_id, Game.user_id == current_user).first()

    if game is None:
        raise HTTPException(
            status_code=404,
            detail="Game not found"
        )

    if game.status != 'active':
        raise HTTPException(
            status_code=400,
            detail="Game is not active"
        )

    final_score = gameRule.score(submission.code, game.seed, game.tier)
    game.score = final_score
    game.status = "completed"

    db.commit()
    db.refresh(game)

    return{
        "game_id":game.id,
        "status":game.status,
        "score":game.score,
        "percentage":round(game.score*100, 2)
    }