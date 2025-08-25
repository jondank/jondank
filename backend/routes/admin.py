from fastapi import APIRouter, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel
from typing import Optional
import os
import jwt
from datetime import datetime, timedelta
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
from pathlib import Path

# Load environment variables
ROOT_DIR = Path(__file__).parent.parent
load_dotenv(ROOT_DIR / '.env')

router = APIRouter(prefix="/admin", tags=["admin"])

# Database connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Security
security = HTTPBearer()
SECRET_KEY = os.getenv("SECRET_KEY", "superarket_secret_key_2025")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 1440  # 24 hours

class AdminLogin(BaseModel):
    username: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str

# Simple hardcoded admin credentials for MVP
ADMIN_USERNAME = "admin"
ADMIN_PASSWORD = "superarket2025"

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise HTTPException(status_code=401, detail="Invalid authentication credentials")
        return username
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid authentication credentials")

@router.post("/login", response_model=Token)
async def admin_login(admin: AdminLogin):
    """Admin login"""
    if admin.username != ADMIN_USERNAME or admin.password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Incorrect username or password")
    
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": admin.username}, expires_delta=access_token_expires
    )
    
    return {"access_token": access_token, "token_type": "bearer"}

@router.get("/dashboard")
async def get_dashboard_stats(current_user: str = Depends(verify_token)):
    """Get admin dashboard statistics"""
    
    # Get counts for each collection
    artworks_count = await db.artworks.count_documents({})
    events_count = await db.events.count_documents({})
    collections_count = await db.collections.count_documents({})
    artists_count = await db.artists.count_documents({})
    subscribers_count = await db.newsletter.count_documents({"active": True})
    
    # Get featured counts
    featured_artworks = await db.artworks.count_documents({"featured": True})
    featured_events = await db.events.count_documents({"status": "upcoming"})
    featured_collections = await db.collections.count_documents({"featured": True})
    featured_artists = await db.artists.count_documents({"featured": True})
    
    # Get recent activity (last 7 days)
    week_ago = datetime.utcnow() - timedelta(days=7)
    recent_artworks = await db.artworks.count_documents({"created_at": {"$gte": week_ago}})
    recent_events = await db.events.count_documents({"created_at": {"$gte": week_ago}})
    recent_subscribers = await db.newsletter.count_documents({"subscribed_at": {"$gte": week_ago}})
    
    # Event registrations
    events_cursor = db.events.find({}, {"current_attendees": 1, "max_attendees": 1})
    events = await events_cursor.to_list(length=None)
    total_registrations = sum(event.get("current_attendees", 0) for event in events)
    
    return {
        "overview": {
            "artworks": artworks_count,
            "events": events_count,
            "collections": collections_count,
            "artists": artists_count,
            "subscribers": subscribers_count
        },
        "featured": {
            "artworks": featured_artworks,
            "upcoming_events": featured_events,
            "collections": featured_collections,
            "artists": featured_artists
        },
        "recent_activity": {
            "new_artworks": recent_artworks,
            "new_events": recent_events,
            "new_subscribers": recent_subscribers
        },
        "events": {
            "total_registrations": total_registrations,
            "total_events": events_count
        }
    }

@router.get("/verify")
async def verify_admin_token(current_user: str = Depends(verify_token)):
    """Verify admin token"""
    return {"message": "Token is valid", "user": current_user}