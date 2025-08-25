from fastapi import APIRouter, HTTPException, Query
from typing import List
from bson import ObjectId
from datetime import datetime
import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

from models.newsletter import Newsletter, NewsletterSubscribe

# Load environment variables
load_dotenv()

router = APIRouter(prefix="/newsletter", tags=["newsletter"])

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

@router.post("/subscribe")
async def subscribe_newsletter(subscription: NewsletterSubscribe):
    """Subscribe to newsletter"""
    # Check if email already exists
    existing = await db.newsletter.find_one({"email": subscription.email})
    if existing:
        if existing.get("active"):
            raise HTTPException(status_code=400, detail="Email already subscribed")
        else:
            # Reactivate subscription
            await db.newsletter.update_one(
                {"email": subscription.email},
                {"$set": {"active": True, "subscribed_at": datetime.utcnow()}}
            )
            return {"message": "Subscription reactivated successfully"}
    
    # Create new subscription
    subscription_dict = {
        "email": subscription.email,
        "subscribed_at": datetime.utcnow(),
        "active": True
    }
    
    result = await db.newsletter.insert_one(subscription_dict)
    
    return {"message": "Successfully subscribed to newsletter"}

@router.get("/subscribers")
async def get_subscribers(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    active: bool = Query(True)
):
    """Get newsletter subscribers (admin only)"""
    filter_dict = {"active": active}
    
    cursor = db.newsletter.find(filter_dict).skip(skip).limit(limit).sort("subscribed_at", -1)
    subscribers = await cursor.to_list(length=limit)
    
    # Convert ObjectIds to strings
    for subscriber in subscribers:
        subscriber["id"] = str(subscriber["_id"])
        del subscriber["_id"]
    
    return subscribers

@router.post("/unsubscribe/{email}")
async def unsubscribe_newsletter(email: str):
    """Unsubscribe from newsletter"""
    result = await db.newsletter.update_one(
        {"email": email},
        {"$set": {"active": False}}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Email not found in subscriptions")
    
    return {"message": "Successfully unsubscribed from newsletter"}

@router.get("/stats")
async def get_newsletter_stats():
    """Get newsletter subscription statistics"""
    total_subscribers = await db.newsletter.count_documents({"active": True})
    total_unsubscribed = await db.newsletter.count_documents({"active": False})
    
    return {
        "active_subscribers": total_subscribers,
        "unsubscribed": total_unsubscribed,
        "total": total_subscribers + total_unsubscribed
    }