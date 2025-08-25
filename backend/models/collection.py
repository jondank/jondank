from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

class CollectionBase(BaseModel):
    title: str
    description: str
    image: str
    featured: bool = False
    created_by: Optional[str] = "admin"

class CollectionCreate(CollectionBase):
    artwork_ids: List[str] = []

class CollectionUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    image: Optional[str] = None
    featured: Optional[bool] = None
    artwork_ids: Optional[List[str]] = None

class Collection(CollectionBase):
    id: str = Field(alias="_id")
    artwork_ids: List[str] = []
    artwork_count: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True