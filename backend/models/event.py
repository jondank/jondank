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

class EventRegistration(BaseModel):
    email: str
    name: str
    registered_at: datetime = Field(default_factory=datetime.utcnow)

class EventBase(BaseModel):
    title: str
    description: str
    date: str
    time: str
    location: str
    image: str
    max_attendees: Optional[int] = None
    status: str = "upcoming"

class EventCreate(EventBase):
    pass

class EventUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    date: Optional[str] = None
    time: Optional[str] = None
    location: Optional[str] = None
    image: Optional[str] = None
    max_attendees: Optional[int] = None
    status: Optional[str] = None

class Event(EventBase):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    current_attendees: int = 0
    registrations: List[EventRegistration] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class EventRegister(BaseModel):
    email: str
    name: str