from pydantic import BaseModel, Field
from typing import Optional, List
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
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    artwork_ids: List[str] = []
    artwork_count: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}