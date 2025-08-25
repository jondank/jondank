from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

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
    id: str = Field(alias="_id")
    current_attendees: int = 0
    registrations: List[EventRegistration] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True

class EventRegister(BaseModel):
    email: str
    name: str