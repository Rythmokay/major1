from database import Base
from sqlalchemy import Column, String, Integer, Text, DateTime
from datetime import datetime

class Article(Base):
    __tablename__ = "articles"

    id         = Column(Integer, primary_key=True, index=True)
    user_id    = Column(String, index=True)        # Clerk user ID
    topic      = Column(String)
    length     = Column(Integer)
    content    = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)