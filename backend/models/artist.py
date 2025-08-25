from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
from bson import ObjectId

class PyObjectId(ObjectId):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid objectid")
        return ObjectId(v)

    @classmethod
    def __get_pydantic_json_schema__(cls, field_schema):
        field_schema.update(type="string")
        return field_schema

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
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    artwork_count: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}