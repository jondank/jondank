from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

class ArtworkBase(BaseModel):
    title: str
    artist: str
    artist_id: Optional[str] = None
    price: float
    category: str
    image: str
    description: Optional[str] = None
    in_stock: bool = True
    featured: bool = False
    dimensions: Optional[dict] = None
    medium: Optional[str] = None

class ArtworkCreate(ArtworkBase):
    pass

class ArtworkUpdate(BaseModel):
    title: Optional[str] = None
    artist: Optional[str] = None
    artist_id: Optional[str] = None
    price: Optional[float] = None
    category: Optional[str] = None
    image: Optional[str] = None
    description: Optional[str] = None
    in_stock: Optional[bool] = None
    featured: Optional[bool] = None
    dimensions: Optional[dict] = None
    medium: Optional[str] = None

class Artwork(ArtworkBase):
    id: str = Field(alias="_id")
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True