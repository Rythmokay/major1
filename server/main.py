from fastapi import FastAPI, Depends, HTTPException, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from openai import OpenAI
from sqlalchemy.orm import Session
import os
import json
import re
import base64
import io
from dotenv import load_dotenv
from rembg import remove
from PIL import Image

from database import get_db, engine, Base
from models import Article
from auth import verify_clerk_token

load_dotenv()
Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

hf_client = OpenAI(
    base_url="https://router.huggingface.co/v1",
    api_key=os.getenv("HUGGING_FACE_API")
)


# ─────────────────────────────────────────────
# Pydantic Models
# ─────────────────────────────────────────────

class ArticleRequest(BaseModel):
    topic: str
    length: int

class TitleRequest(BaseModel):
    keyword: str
    category: str


# ─────────────────────────────────────────────
# Article Generation
# ─────────────────────────────────────────────

@app.post("/generate-article")
async def generate_article(
    body: ArticleRequest,
    db: Session = Depends(get_db),
    token_payload: dict = Depends(verify_clerk_token)
):
    user_id = token_payload["sub"]

    prompt = f"""Write a well-structured article about: "{body.topic}".
The article should be approximately {body.length} words.
Include an introduction, main sections with subheadings, and a conclusion.
Write in a clear, professional tone."""

    try:
        response = hf_client.chat.completions.create(
            model="Qwen/Qwen2.5-7B-Instruct",
            messages=[{"role": "user", "content": prompt}],
            max_tokens=body.length * 2
        )
        content = response.choices[0].message.content
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI generation failed: {str(e)}")

    article = Article(
        user_id=user_id,
        topic=body.topic,
        length=body.length,
        content=content
    )
    db.add(article)
    db.commit()
    db.refresh(article)

    return {"id": article.id, "content": content}


# ─────────────────────────────────────────────
# My Articles
# ─────────────────────────────────────────────

@app.get("/my-articles")
async def get_my_articles(
    db: Session = Depends(get_db),
    token_payload: dict = Depends(verify_clerk_token)
):
    user_id = token_payload["sub"]
    articles = (
        db.query(Article)
        .filter(Article.user_id == user_id)
        .order_by(Article.created_at.desc())
        .all()
    )
    return articles


# ─────────────────────────────────────────────
# Title Generation
# ─────────────────────────────────────────────

@app.post("/generate-titles")
async def generate_titles(
    body: TitleRequest,
    db: Session = Depends(get_db),
    token_payload: dict = Depends(verify_clerk_token)
):
    prompt = f"""Generate exactly 8 creative and catchy blog post titles for the keyword: "{body.keyword}" in the "{body.category}" category.
Return ONLY a JSON array of 8 strings, nothing else. No explanation, no markdown, no numbering.
Example format: ["Title 1", "Title 2", "Title 3", "Title 4", "Title 5", "Title 6", "Title 7", "Title 8"]"""

    try:
        response = hf_client.chat.completions.create(
            model="Qwen/Qwen2.5-7B-Instruct",
            messages=[{"role": "user", "content": prompt}],
            max_tokens=500
        )
        raw = response.choices[0].message.content.strip()

        match = re.search(r'\[.*?\]', raw, re.DOTALL)
        if not match:
            raise ValueError("No JSON array found in response")
        titles = json.loads(match.group())

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Title generation failed: {str(e)}")

    return {"titles": titles}


# ─────────────────────────────────────────────
# Background Removal (rembg — CPU, no GPU needed)
# ─────────────────────────────────────────────

@app.post("/remove-background")
async def remove_background(
    file: UploadFile = File(...),
    token_payload: dict = Depends(verify_clerk_token)
):
    if file.content_type not in ("image/jpeg", "image/png", "image/webp"):
        raise HTTPException(
            status_code=400,
            detail="Unsupported file type. Please upload a JPG, PNG, or WEBP image."
        )

    try:
        image_bytes = await file.read()

        input_image = Image.open(io.BytesIO(image_bytes)).convert("RGBA")

        # Runs fully locally on CPU — downloads ~170MB u2net model once on first run
        output_image = remove(input_image)

        output_buffer = io.BytesIO()
        output_image.save(output_buffer, format="PNG")
        output_buffer.seek(0)

        b64 = base64.b64encode(output_buffer.read()).decode("utf-8")
        return {"image": f"data:image/png;base64,{b64}"}

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Background removal failed: {str(e)}"
        )