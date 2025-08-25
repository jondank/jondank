from fastapi import APIRouter, HTTPException, Query, Depends
from typing import Optional, List
from bson import ObjectId
from datetime import datetime
import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
from pathlib import Path

from models.artwork import Artwork, ArtworkCreate, ArtworkUpdate

# Load environment variables
ROOT_DIR = Path(__file__).parent.parent
load_dotenv(ROOT_DIR / '.env')

router = APIRouter(prefix="/artworks", tags=["artworks"])

# Database connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

@router.get("/", response_model=List[Artwork])
async def get_artworks(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    category: Optional[str] = None,
    featured: Optional[bool] = None,
    in_stock: Optional[bool] = None
):
    """Get all artworks with filtering and pagination"""
    filter_dict = {}
    
    if category:
        filter_dict["category"] = category
    if featured is not None:
        filter_dict["featured"] = featured
    if in_stock is not None:
        filter_dict["in_stock"] = in_stock
    
    cursor = db.artworks.find(filter_dict).skip(skip).limit(limit).sort("created_at", -1)
    artworks = await cursor.to_list(length=limit)
    
    # Convert ObjectId to string for each artwork
    for artwork in artworks:
        artwork["id"] = str(artwork["_id"])
    
    return [Artwork(**artwork) for artwork in artworks]

@router.post("/", response_model=Artwork)
async def create_artwork(artwork: ArtworkCreate):
    """Create a new artwork"""
    artwork_dict = artwork.dict()
    artwork_dict["created_at"] = datetime.utcnow()
    artwork_dict["updated_at"] = datetime.utcnow()
    
    result = await db.artworks.insert_one(artwork_dict)
    
    created_artwork = await db.artworks.find_one({"_id": result.inserted_id})
    created_artwork["id"] = str(created_artwork["_id"])
    return Artwork(**created_artwork)

@router.get("/{artwork_id}", response_model=Artwork)
async def get_artwork(artwork_id: str):
    """Get a single artwork by ID"""
    if not ObjectId.is_valid(artwork_id):
        raise HTTPException(status_code=400, detail="Invalid artwork ID")
    
    artwork = await db.artworks.find_one({"_id": ObjectId(artwork_id)})
    if not artwork:
        raise HTTPException(status_code=404, detail="Artwork not found")
    
    artwork["id"] = str(artwork["_id"])
    return Artwork(**artwork)

@router.put("/{artwork_id}", response_model=Artwork)
async def update_artwork(artwork_id: str, artwork_update: ArtworkUpdate):
    """Update an artwork"""
    if not ObjectId.is_valid(artwork_id):
        raise HTTPException(status_code=400, detail="Invalid artwork ID")
    
    update_dict = {k: v for k, v in artwork_update.dict().items() if v is not None}
    if not update_dict:
        raise HTTPException(status_code=400, detail="No fields to update")
    
    update_dict["updated_at"] = datetime.utcnow()
    
    result = await db.artworks.update_one(
        {"_id": ObjectId(artwork_id)},
        {"$set": update_dict}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Artwork not found")
    
    updated_artwork = await db.artworks.find_one({"_id": ObjectId(artwork_id)})
    updated_artwork["id"] = str(updated_artwork["_id"])
    return Artwork(**updated_artwork)

@router.delete("/{artwork_id}")
async def delete_artwork(artwork_id: str):
    """Delete an artwork"""
    if not ObjectId.is_valid(artwork_id):
        raise HTTPException(status_code=400, detail="Invalid artwork ID")
    
    result = await db.artworks.delete_one({"_id": ObjectId(artwork_id)})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Artwork not found")
    
    return {"message": "Artwork deleted successfully"}

@router.get("/categories/list")
async def get_categories():
    """Get list of all categories"""
    categories = await db.artworks.distinct("category")
    return {"categories": categories}