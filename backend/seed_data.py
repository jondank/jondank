import asyncio
import os
import sys
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
from datetime import datetime

# Load environment variables
load_dotenv()

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Sample data
sample_artworks = [
    {
        "title": "Urban Reflections",
        "artist": "Maya Chen",
        "price": 256.0,
        "category": "Photography",
        "image": "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=600&fit=crop",
        "description": "A stunning capture of city life through reflective surfaces, exploring the intersection of urban architecture and human presence.",
        "in_stock": True,
        "featured": True,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "title": "Ethereal Landscapes",
        "artist": "Alex Rivera",
        "price": 189.0,
        "category": "Digital Art",
        "image": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=600&fit=crop",
        "description": "Digital compositions that blur the line between reality and imagination, creating dreamlike natural environments.",
        "in_stock": True,
        "featured": True,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "title": "Abstract Emotions",
        "artist": "Sofia Andersson",
        "price": 342.0,
        "category": "Painting",
        "image": "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600&h=600&fit=crop",
        "description": "Bold abstract paintings that translate human emotions into vibrant color compositions and dynamic forms.",
        "in_stock": True,
        "featured": True,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "title": "Midnight Series #3",
        "artist": "Jordan Kim",
        "price": 298.0,
        "category": "Photography",
        "image": "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=600&h=600&fit=crop",
        "description": "Nocturnal urban photography capturing the mysterious beauty of cities after dark.",
        "in_stock": True,
        "featured": False,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "title": "Geometric Harmony",
        "artist": "Elena Volkov",
        "price": 423.0,
        "category": "Mixed Media",
        "image": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=600&fit=crop",
        "description": "Mixed media works exploring the relationship between geometric precision and organic form.",
        "in_stock": True,
        "featured": True,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "title": "Temporal Fragments",
        "artist": "Marcus Thompson",
        "price": 156.0,
        "category": "Digital Art",
        "image": "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=600&fit=crop",
        "description": "Digital art series examining the concept of time through fragmented visual narratives.",
        "in_stock": False,
        "featured": False,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "title": "Ocean Whispers",
        "artist": "Aria Nakamura",
        "price": 267.0,
        "category": "Photography",
        "image": "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600&h=600&fit=crop",
        "description": "Intimate seascape photography capturing the subtle moods and movements of coastal waters.",
        "in_stock": True,
        "featured": True,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "title": "Neon Dreams",
        "artist": "Kai Rodriguez",
        "price": 378.0,
        "category": "Mixed Media",
        "image": "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=600&h=600&fit=crop",
        "description": "Neon-infused mixed media pieces exploring themes of technology, youth, and modern urban culture.",
        "in_stock": True,
        "featured": True,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
]

sample_events = [
    {
        "title": "Emerging Voices: Contemporary Art Showcase",
        "description": "A curated exhibition featuring breakthrough works from our newest artists across multiple mediums.",
        "date": "March 15, 2025",
        "time": "7:00 PM - 10:00 PM",
        "location": "SUPERARKET Gallery, Brooklyn",
        "image": "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=400&fit=crop",
        "max_attendees": 100,
        "current_attendees": 87,
        "status": "upcoming",
        "registrations": [],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "title": "Digital Frontiers: VR Art Experience",
        "description": "Immerse yourself in virtual reality artworks that push the boundaries of digital creativity.",
        "date": "March 22, 2025",
        "time": "6:30 PM - 9:30 PM",
        "location": "Tech Arts Center, Manhattan",
        "image": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
        "max_attendees": 50,
        "current_attendees": 45,
        "status": "filling-fast",
        "registrations": [],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "title": "Artist Talk: Sofia Andersson",
        "description": "An intimate conversation with rising abstract painter Sofia Andersson about her creative process.",
        "date": "March 28, 2025",
        "time": "7:30 PM - 9:00 PM",
        "location": "SUPERARKET Studio, Queens",
        "image": "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600&h=400&fit=crop",
        "max_attendees": 40,
        "current_attendees": 32,
        "status": "upcoming",
        "registrations": [],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "title": "Photography Workshop: Urban Exploration",
        "description": "Learn advanced techniques for capturing the essence of city life with photographer Maya Chen.",
        "date": "April 5, 2025",
        "time": "10:00 AM - 4:00 PM",
        "location": "Various NYC Locations",
        "image": "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=600&h=400&fit=crop",
        "max_attendees": 20,
        "current_attendees": 15,
        "status": "upcoming",
        "registrations": [],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
]

sample_collections = [
    {
        "title": "Urban Perspectives",
        "description": "Contemporary takes on city life and urban environments",
        "image": "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=600&fit=crop",
        "featured": True,
        "created_by": "admin",
        "artwork_ids": [],
        "artwork_count": 0,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "title": "Digital Horizons",
        "description": "Cutting-edge digital art and new media expressions",
        "image": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
        "featured": True,
        "created_by": "admin",
        "artwork_ids": [],
        "artwork_count": 0,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "title": "Abstract Narratives",
        "description": "Stories told through color, form, and emotion",
        "image": "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&h=600&fit=crop",
        "featured": False,
        "created_by": "admin",
        "artwork_ids": [],
        "artwork_count": 0,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
]

sample_artists = [
    {
        "name": "Maya Chen",
        "specialty": "Street Photography",
        "location": "New York, USA",
        "bio": "Maya captures the pulse of urban life through her lens, finding beauty in everyday moments and architectural details.",
        "image": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face",
        "featured": True,
        "artwork_count": 0,
        "social_links": {
            "website": "https://mayachen.art",
            "instagram": "@mayachen_photo"
        },
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "name": "Alex Rivera",
        "specialty": "Digital Art",
        "location": "Barcelona, Spain",
        "bio": "A digital native exploring the intersection of technology and nature through immersive digital landscapes.",
        "image": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
        "featured": True,
        "artwork_count": 0,
        "social_links": {
            "website": "https://alexrivera.digital",
            "instagram": "@alex_rivera_art"
        },
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "name": "Sofia Andersson",
        "specialty": "Abstract Painting",
        "location": "Stockholm, Sweden",
        "bio": "Sofia translates emotions into vibrant abstract compositions, working primarily with acrylics and mixed media.",
        "image": "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face",
        "featured": True,
        "artwork_count": 0,
        "social_links": {
            "website": "https://sofiaandersson.se",
            "instagram": "@sofia_abstract"
        },
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
]

async def seed_database():
    """Seed the database with initial data"""
    try:
        print("Starting database seeding...")
        
        # Clear existing data
        await db.artworks.delete_many({})
        await db.events.delete_many({})
        await db.collections.delete_many({})
        await db.artists.delete_many({})
        print("Cleared existing data")
        
        # Insert artworks
        artwork_result = await db.artworks.insert_many(sample_artworks)
        print(f"Inserted {len(artwork_result.inserted_ids)} artworks")
        
        # Insert events
        event_result = await db.events.insert_many(sample_events)
        print(f"Inserted {len(event_result.inserted_ids)} events")
        
        # Update collections with artwork IDs
        artwork_ids = [str(id) for id in artwork_result.inserted_ids]
        
        # Assign artworks to collections
        sample_collections[0]["artwork_ids"] = artwork_ids[:3]  # Urban Perspectives
        sample_collections[0]["artwork_count"] = 3
        sample_collections[1]["artwork_ids"] = artwork_ids[3:6]  # Digital Horizons
        sample_collections[1]["artwork_count"] = 3
        sample_collections[2]["artwork_ids"] = artwork_ids[6:]   # Abstract Narratives
        sample_collections[2]["artwork_count"] = 2
        
        # Insert collections
        collection_result = await db.collections.insert_many(sample_collections)
        print(f"Inserted {len(collection_result.inserted_ids)} collections")
        
        # Insert artists
        artist_result = await db.artists.insert_many(sample_artists)
        print(f"Inserted {len(artist_result.inserted_ids)} artists")
        
        # Update artist IDs in artworks
        artist_ids = [str(id) for id in artist_result.inserted_ids]
        artwork_updates = [
            {"filter": {"title": "Urban Reflections"}, "update": {"$set": {"artist_id": artist_ids[0]}}},
            {"filter": {"title": "Ethereal Landscapes"}, "update": {"$set": {"artist_id": artist_ids[1]}}},
            {"filter": {"title": "Abstract Emotions"}, "update": {"$set": {"artist_id": artist_ids[2]}}},
            {"filter": {"title": "Ocean Whispers"}, "update": {"$set": {"artist_id": artist_ids[0]}}},
            {"filter": {"title": "Temporal Fragments"}, "update": {"$set": {"artist_id": artist_ids[1]}}},
            {"filter": {"title": "Neon Dreams"}, "update": {"$set": {"artist_id": artist_ids[2]}}}
        ]
        
        for update in artwork_updates:
            await db.artworks.update_one(update["filter"], update["update"])
        
        print("Updated artwork-artist relationships")
        
        print("✅ Database seeding completed successfully!")
        
    except Exception as e:
        print(f"❌ Error seeding database: {e}")
        sys.exit(1)

if __name__ == "__main__":
    asyncio.run(seed_database())