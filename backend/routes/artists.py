from fastapi import APIRouter, HTTPException, Query
from typing import Optional, List
from bson import ObjectId
from datetime import datetime
import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

from models.artist import Artist, ArtistCreate, ArtistUpdate

# Load environment variables
load_dotenv()

router = APIRouter(prefix="/artists", tags=["artists"])

# Database connection
mongo_url = os.environ.get('MONGO_URL', 'mongodb://localhost:27017')
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'test_database')]

def convert_objectid(doc):
    """Convert MongoDB ObjectId to string"""
    if doc and "_id" in doc:
        doc["id"] = str(doc["_id"])
        del doc["_id"]
    return doc

@router.get("/")
async def get_artists(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    featured: Optional[bool] = None
):
    """Get all artists with filtering and pagination"""
    filter_dict = {}
    
    if featured is not None:
        filter_dict["featured"] = featured
    
    cursor = db.artists.find(filter_dict).skip(skip).limit(limit).sort("created_at", -1)
    artists = await cursor.to_list(length=limit)
    
    # Convert ObjectId to string and calculate artwork count
    for artist in artists:
        artist_id = str(artist["_id"])
        artist["id"] = artist_id
        del artist["_id"]
        artwork_count = await db.artworks.count_documents({"artist_id": artist_id})
        artist["artwork_count"] = artwork_count
    
    return artists

@router.post("/")
async def create_artist(artist: ArtistCreate):
    """Create a new artist"""
    artist_dict = artist.dict()
    artist_dict["artwork_count"] = 0
    artist_dict["created_at"] = datetime.utcnow()
    artist_dict["updated_at"] = datetime.utcnow()
    
    result = await db.artists.insert_one(artist_dict)
    
    created_artist = await db.artists.find_one({"_id": result.inserted_id})
    return convert_objectid(created_artist)

@router.get("/{artist_id}")
async def get_artist(artist_id: str):
    """Get a single artist by ID"""
    if not ObjectId.is_valid(artist_id):
        raise HTTPException(status_code=400, detail="Invalid artist ID")
    
    artist = await db.artists.find_one({"_id": ObjectId(artist_id)})
    if not artist:
        raise HTTPException(status_code=404, detail="Artist not found")
    
    # Calculate artwork count
    artwork_count = await db.artworks.count_documents({"artist_id": artist_id})
    artist["artwork_count"] = artwork_count
    
    return convert_objectid(artist)

@router.get("/{artist_id}/artworks")
async def get_artist_artworks(artist_id: str):
    """Get artworks by an artist"""
    if not ObjectId.is_valid(artist_id):
        raise HTTPException(status_code=400, detail="Invalid artist ID")
    
    # Check if artist exists
    artist = await db.artists.find_one({"_id": ObjectId(artist_id)})
    if not artist:
        raise HTTPException(status_code=404, detail="Artist not found")
    
    cursor = db.artworks.find({"artist_id": artist_id})
    artworks = await cursor.to_list(length=None)
    
    # Convert ObjectIds to strings
    for artwork in artworks:
        artwork["id"] = str(artwork["_id"])
        del artwork["_id"]
    
    return {"artworks": artworks}

@router.put("/{artist_id}")
async def update_artist(artist_id: str, artist_update: ArtistUpdate):
    """Update an artist"""
    if not ObjectId.is_valid(artist_id):
        raise HTTPException(status_code=400, detail="Invalid artist ID")
    
    update_dict = {k: v for k, v in artist_update.dict().items() if v is not None}
    if not update_dict:
        raise HTTPException(status_code=400, detail="No fields to update")
    
    update_dict["updated_at"] = datetime.utcnow()
    
    result = await db.artists.update_one(
        {"_id": ObjectId(artist_id)},
        {"$set": update_dict}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Artist not found")
    
    updated_artist = await db.artists.find_one({"_id": ObjectId(artist_id)})
    
    # Calculate artwork count
    artwork_count = await db.artworks.count_documents({"artist_id": artist_id})
    updated_artist["artwork_count"] = artwork_count
    
    return convert_objectid(updated_artist)

@router.delete("/{artist_id}")
async def delete_artist(artist_id: str):
    """Delete an artist"""
    if not ObjectId.is_valid(artist_id):
        raise HTTPException(status_code=400, detail="Invalid artist ID")
    
    result = await db.artists.delete_one({"_id": ObjectId(artist_id)})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Artist not found")
    
    return {"message": "Artist deleted successfully"}