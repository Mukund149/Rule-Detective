import os
from pathlib import Path

from clerk_backend_api import Clerk
from clerk_backend_api.security.types import AuthenticateRequestOptions
from dotenv import load_dotenv
from fastapi import HTTPException, Request


PROJECT_ROOT = Path(__file__).resolve().parents[1]
load_dotenv(PROJECT_ROOT / ".env.local")


def get_current_user(request: Request) -> str:
    secret_key = os.getenv("CLERK_SECRET_KEY")
    if not secret_key:
        raise RuntimeError("CLERK_SECRET_KEY is not configured")

    with Clerk(bearer_auth=secret_key) as clerk:
        request_state = clerk.authenticate_request(
            request,
            AuthenticateRequestOptions(),
        )

    if not request_state.is_signed_in:
        raise HTTPException(
            status_code=401,
            detail=request_state.message or "Unauthorized",
            headers={"WWW-Authenticate": "Bearer"},
        )

    payload = request_state.payload
    user_id = payload.get("sub") if payload else None
    if not user_id:
        raise HTTPException(
            status_code=401,
            detail="Authenticated token missing subject",
            headers={"WWW-Authenticate": "Bearer"},
        )

    return user_id
