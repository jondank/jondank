from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime
from bson import ObjectId

class PyObjectId(ObjectId):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v, handler=None):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid objectid")
        return ObjectId(v)

    @classmethod
    def __get_pydantic_json_schema__(cls, field_schema):
        field_schema.update(type="string")
        return field_schema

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
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}