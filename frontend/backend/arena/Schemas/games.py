from fastapi import FastAPI, HTTPException, Path, Query
from pydantic import BaseModel, field_validator, computed_field, Field
from typing import Annotated

class GameCreate(BaseModel):
    tier : int = Field(..., ge=1, le=4)

class SeqCheck(BaseModel):
    seq : list[Annotated[
        int,
        Field(ge=0, le=99)]] = Field(
        ...,
        min_length=1, 
        max_length=8
    )

class GameSubmit(BaseModel):
    code: str = Field(..., min_length=1)