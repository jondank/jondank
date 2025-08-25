from fastapi import APIRouter, HTTPException, Query
from typing import Optional, List
from bson import ObjectId
from datetime import datetime
import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
from pathlib import Path

from models.event import Event, EventCreate, EventUpdate, EventRegister

# Load environment variables
ROOT_DIR = Path(__file__).parent.parent
load_dotenv(ROOT_DIR / '.env')

router = APIRouter(prefix="/events", tags=["events"])

# Database connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

@router.get("/", response_model=List[Event])
async def get_events(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    status: Optional[str] = None
):
    """Get all events with filtering and pagination"""
    filter_dict = {}
    
    if status:
        filter_dict["status"] = status
    
    cursor = db.events.find(filter_dict).skip(skip).limit(limit).sort("date", 1)
    events = await cursor.to_list(length=limit)
    
    # Convert ObjectId to string for each event
    for event in events:
        event["id"] = str(event["_id"])
    
    return [Event(**event) for event in events]

@router.post("/", response_model=Event)
async def create_event(event: EventCreate):
    """Create a new event"""
    event_dict = event.dict()
    event_dict["current_attendees"] = 0
    event_dict["registrations"] = []
    event_dict["created_at"] = datetime.utcnow()
    event_dict["updated_at"] = datetime.utcnow()
    
    result = await db.events.insert_one(event_dict)
    
    created_event = await db.events.find_one({"_id": result.inserted_id})
    created_event["id"] = str(created_event["_id"])
    return Event(**created_event)

@router.get("/{event_id}", response_model=Event)
async def get_event(event_id: str):
    """Get a single event by ID"""
    if not ObjectId.is_valid(event_id):
        raise HTTPException(status_code=400, detail="Invalid event ID")
    
    event = await db.events.find_one({"_id": ObjectId(event_id)})
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    
    event["id"] = str(event["_id"])
    return Event(**event)

@router.put("/{event_id}", response_model=Event)
async def update_event(event_id: str, event_update: EventUpdate):
    """Update an event"""
    if not ObjectId.is_valid(event_id):
        raise HTTPException(status_code=400, detail="Invalid event ID")
    
    update_dict = {k: v for k, v in event_update.dict().items() if v is not None}
    if not update_dict:
        raise HTTPException(status_code=400, detail="No fields to update")
    
    update_dict["updated_at"] = datetime.utcnow()
    
    result = await db.events.update_one(
        {"_id": ObjectId(event_id)},
        {"$set": update_dict}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Event not found")
    
    updated_event = await db.events.find_one({"_id": ObjectId(event_id)})
    updated_event["id"] = str(updated_event["_id"])
    return Event(**updated_event)

@router.delete("/{event_id}")
async def delete_event(event_id: str):
    """Delete an event"""
    if not ObjectId.is_valid(event_id):
        raise HTTPException(status_code=400, detail="Invalid event ID")
    
    result = await db.events.delete_one({"_id": ObjectId(event_id)})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Event not found")
    
    return {"message": "Event deleted successfully"}

@router.post("/{event_id}/register")
async def register_for_event(event_id: str, registration: EventRegister):
    """Register for an event"""
    if not ObjectId.is_valid(event_id):
        raise HTTPException(status_code=400, detail="Invalid event ID")
    
    event = await db.events.find_one({"_id": ObjectId(event_id)})
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    
    # Check if user already registered
    existing_registration = next(
        (reg for reg in event.get("registrations", []) if reg["email"] == registration.email),
        None
    )
    if existing_registration:
        raise HTTPException(status_code=400, detail="Already registered for this event")
    
    # Check if event is full
    if event.get("max_attendees") and event.get("current_attendees", 0) >= event["max_attendees"]:
        raise HTTPException(status_code=400, detail="Event is full")
    
    # Add registration
    registration_dict = registration.dict()
    registration_dict["registered_at"] = datetime.utcnow()
    
    result = await db.events.update_one(
        {"_id": ObjectId(event_id)},
        {
            "$push": {"registrations": registration_dict},
            "$inc": {"current_attendees": 1},
            "$set": {"updated_at": datetime.utcnow()}
        }
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Event not found")
    
    return {"message": "Successfully registered for event"}