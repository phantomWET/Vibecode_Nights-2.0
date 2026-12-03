import os
from typing import Annotated

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field

app = FastAPI(title="Study Room Finder")
origins = ["http://localhost:3000"]
origins.extend(
    origin.strip()
    for origin in os.getenv("CORS_ORIGINS", "").split(",")
    if origin.strip()
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


class RecommendationRequest(BaseModel):
    group_size: Annotated[int, Field(strict=True, ge=1, le=12)]


class Room(BaseModel):
    id: str
    name: str
    capacity: int


class RecommendationResponse(BaseModel):
    room: Room | None


AVAILABLE_ROOMS = (
    Room(id="birch", name="Birch", capacity=2),
    Room(id="cedar", name="Cedar", capacity=4),
    Room(id="maple", name="Maple", capacity=6),
)


@app.exception_handler(RequestValidationError)
async def invalid_input(request: Request, error: RequestValidationError):
    if request.url.path != "/api/recommendations":
        from fastapi.exception_handlers import request_validation_exception_handler

        return await request_validation_exception_handler(request, error)
    return JSONResponse(
        status_code=400,
        content={
            "error": {
                "code": "INVALID_GROUP_SIZE",
                "message": "Enter a whole number from 1 to 12.",
            }
        },
    )


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.post(
    "/api/recommendations",
    response_model=RecommendationResponse,
    responses={400: {"description": "Invalid group size"}},
)
def recommend(payload: RecommendationRequest):
    room = min(
        (room for room in AVAILABLE_ROOMS if room.capacity >= payload.group_size),
        key=lambda room: room.capacity,
        default=None,
    )
    return RecommendationResponse(room=room)
