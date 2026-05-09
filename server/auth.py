import os
import httpx
from jose import jwt, JWTError
from fastapi import HTTPException, Security
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

bearer_scheme = HTTPBearer()

async def get_clerk_public_keys():
    url = os.getenv("CLERK_JWKS_URL")
    async with httpx.AsyncClient() as client:
        r = await client.get(url)
        return r.json()

async def verify_clerk_token(credentials: HTTPAuthorizationCredentials = Security(bearer_scheme)):
    token = credentials.credentials
    try:
        jwks = await get_clerk_public_keys()
        # Decode without verification first to get the kid
        header = jwt.get_unverified_header(token)
        # Find matching key
        key = next((k for k in jwks["keys"] if k["kid"] == header["kid"]), None)
        if not key:
            raise HTTPException(status_code=401, detail="Invalid token key")

        payload = jwt.decode(token, key, algorithms=["RS256"])
        return payload  # contains user ID in payload["sub"]
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid or expired token")