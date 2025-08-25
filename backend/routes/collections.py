from fastapi import APIRouter, HTTPException, Query
from typing import Optional, List
from bson import ObjectId
from datetime import datetime
import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

from models.collection import Collection, CollectionCreate, CollectionUpdate

# Load environment variables
load_dotenv()

router = APIRouter(prefix="/collections", tags=["collections"])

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
async def get_collections(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    featured: Optional[bool] = None
):
    """Get all collections with filtering and pagination"""
    filter_dict = {}
    
    if featured is not None:
        filter_dict["featured"] = featured
    
    cursor = db.collections.find(filter_dict).skip(skip).limit(limit).sort("created_at", -1)
    collections = await cursor.to_list(length=limit)
    
    # Convert ObjectId to string and calculate artwork count
    for collection in collections:
        collection["id"] = str(collection["_id"])
        del collection["_id"]
        collection["artwork_count"] = len(collection.get("artwork_ids", []))
    
    return collections

@router.post("/")
async def create_collection(collection: CollectionCreate):
    """Create a new collection"""
    collection_dict = collection.dict()
    collection_dict["artwork_count"] = len(collection_dict.get("artwork_ids", []))
    collection_dict["created_at"] = datetime.utcnow()
    collection_dict["updated_at"] = datetime.utcnow()
    
    result = await db.collections.insert_one(collection_dict)
    
    created_collection = await db.collections.find_one({"_id": result.inserted_id})
    return convert_objectid(created_collection)

@router.get("/{collection_id}")
async def get_collection(collection_id: str):
    """Get a single collection by ID"""
    if not ObjectId.is_valid(collection_id):
        raise HTTPException(status_code=400, detail="Invalid collection ID")
    
    collection = await db.collections.find_one({"_id": ObjectId(collection_id)})
    if not collection:
        raise HTTPException(status_code=404, detail="Collection not found")
    
    # Calculate artwork count
    collection["artwork_count"] = len(collection.get("artwork_ids", []))
    
    return convert_objectid(collection)

@router.get("/{collection_id}/artworks")
async def get_collection_artworks(collection_id: str):
    """Get artworks in a collection"""
    if not ObjectId.is_valid(collection_id):
        raise HTTPException(status_code=400, detail="Invalid collection ID")
    
    collection = await db.collections.find_one({"_id": ObjectId(collection_id)})
    if not collection:
        raise HTTPException(status_code=404, detail="Collection not found")
    
    artwork_ids = [ObjectId(id) for id in collection.get("artwork_ids", []) if ObjectId.is_valid(id)]
    
    if not artwork_ids:
        return {"artworks": []}
    
    cursor = db.artworks.find({"_id": {"$in": artwork_ids}})
    artworks = await cursor.to_list(length=None)
    
    # Convert ObjectIds to strings
    for artwork in artworks:
        artwork["id"] = str(artwork["_id"])
        del artwork["_id"]
    
    return {"artworks": artworks}

@router.put("/{collection_id}")
async def update_collection(collection_id: str, collection_update: CollectionUpdate):
    """Update a collection"""
    if not ObjectId.is_valid(collection_id):
        raise HTTPException(status_code=400, detail="Invalid collection ID")
    
    update_dict = {k: v for k, v in collection_update.dict().items() if v is not None}
    if not update_dict:
        raise HTTPException(status_code=400, detail="No fields to update")
    
    # Update artwork count if artwork_ids changed
    if "artwork_ids" in update_dict:
        update_dict["artwork_count"] = len(update_dict["artwork_ids"])
    
    update_dict["updated_at"] = datetime.utcnow()
    
    result = await db.collections.update_one(
        {"_id": ObjectId(collection_id)},
        {"$set": update_dict}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Collection not found")
    
    updated_collection = await db.collections.find_one({"_id": ObjectId(collection_id)})
    updated_collection["artwork_count"] = len(updated_collection.get("artwork_ids", []))
    
    return convert_objectid(updated_collection)

@router.delete("/{collection_id}")
async def delete_collection(collection_id: str):
    """Delete a collection"""
    if not ObjectId.is_valid(collection_id):
        raise HTTPException(status_code=400, detail="Invalid collection ID")
    
    result = await db.collections.delete_one({"_id": ObjectId(collection_id)})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Collection not found")
    
    return {"message": "Collection deleted successfully"}