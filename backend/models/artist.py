from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class SocialLinks(BaseModel):
    website: Optional[str] = None
    instagram: Optional[str] = None
    twitter: Optional[str] = None

class ArtistBase(BaseModel):
    name: str
    specialty: str
    location: str
    bio: Optional[str] = None
    image: Optional[str] = None
    featured: bool = False
    social_links: Optional[SocialLinks] = None

class ArtistCreate(ArtistBase):
    pass

class ArtistUpdate(BaseModel):
    name: Optional[str] = None
    specialty: Optional[str] = None
    location: Optional[str] = None
    bio: Optional[str] = None
    image: Optional[str] = None
    featured: Optional[bool] = None
    social_links: Optional[SocialLinks] = None

class Artist(ArtistBase):
    id: str = Field(alias="_id")
    artwork_count: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True