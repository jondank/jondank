# SUPERARKET - API Contracts & Integration Plan

## Overview
This document outlines the API contracts, backend implementation plan, and integration strategy for the SUPERARKET website.

## Current Mock Data (Located in `/app/frontend/src/data/mock.js`)

### 1. Artworks
- **Mock Data**: `mockArtworks` - 8 sample artworks with various categories
- **Fields**: id, title, artist, price, category, image, description, inStock, featured
- **Usage**: Featured on homepage, artworks page with filtering capabilities

### 2. Events
- **Mock Data**: `mockEvents` - 4 sample events 
- **Fields**: id, title, description, date, time, location, image, attendees, status, month, day
- **Usage**: Homepage events section, dedicated events page with filtering

### 3. Collections
- **Mock Data**: `mockCollections` - 3 sample collections
- **Fields**: id, title, description, artworkCount, image, featured
- **Usage**: Collections page showcasing curated artwork groups

### 4. Artists
- **Mock Data**: `mockArtists` - 3 sample artists
- **Fields**: id, name, specialty, location, bio, image, artworks, featured
- **Usage**: About page and artist showcases

## API Endpoints to Implement

### Artworks API
```
GET /api/artworks - Get all artworks with pagination & filtering
POST /api/artworks - Create new artwork (admin)
GET /api/artworks/:id - Get single artwork
PUT /api/artworks/:id - Update artwork (admin)
DELETE /api/artworks/:id - Delete artwork (admin)
```

### Events API  
```
GET /api/events - Get all events with filtering
POST /api/events - Create new event (admin)
GET /api/events/:id - Get single event
PUT /api/events/:id - Update event (admin)
DELETE /api/events/:id - Delete event (admin)
POST /api/events/:id/register - Register for event
```

### Collections API
```
GET /api/collections - Get all collections
POST /api/collections - Create collection (admin)
GET /api/collections/:id - Get collection with artworks
PUT /api/collections/:id - Update collection (admin)
DELETE /api/collections/:id - Delete collection (admin)
```

### Artists API
```
GET /api/artists - Get all artists
POST /api/artists - Create artist profile (admin)
GET /api/artists/:id - Get artist with artworks
PUT /api/artists/:id - Update artist (admin)
DELETE /api/artists/:id - Delete artist (admin)
```

### Admin API
```
POST /api/admin/login - Admin authentication
GET /api/admin/dashboard - Admin dashboard stats
GET /api/admin/users - Manage newsletter subscribers
```

### Newsletter API
```
POST /api/newsletter/subscribe - Subscribe to newsletter
GET /api/newsletter/subscribers - Get subscribers (admin)
```

## Database Models (MongoDB)

### Artwork Model
```javascript
{
  _id: ObjectId,
  title: String (required),
  artist: String (required),
  artistId: ObjectId (ref: Artist),
  price: Number (required),
  category: String (enum: ['Photography', 'Digital Art', 'Painting', 'Mixed Media']),
  image: String (required),
  description: String,
  inStock: Boolean (default: true),
  featured: Boolean (default: false),
  dimensions: { width: Number, height: Number },
  medium: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Event Model  
```javascript
{
  _id: ObjectId,
  title: String (required),
  description: String (required),
  date: Date (required),
  time: String (required),
  location: String (required),
  image: String (required),
  maxAttendees: Number,
  currentAttendees: Number (default: 0),
  status: String (enum: ['upcoming', 'filling-fast', 'sold-out']),
  registrations: [{ email: String, name: String, registeredAt: Date }],
  createdAt: Date,
  updatedAt: Date
}
```

### Collection Model
```javascript
{
  _id: ObjectId,
  title: String (required),
  description: String (required),
  artworks: [{ type: ObjectId, ref: 'Artwork' }],
  image: String (required),
  featured: Boolean (default: false),
  createdBy: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Artist Model
```javascript
{
  _id: ObjectId,
  name: String (required),
  specialty: String (required),
  location: String (required),
  bio: String,
  image: String,
  featured: Boolean (default: false),
  socialLinks: {
    website: String,
    instagram: String,
    twitter: String
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Newsletter Model
```javascript
{
  _id: ObjectId,
  email: String (required, unique),
  subscribedAt: Date (default: Date.now),
  active: Boolean (default: true)
}
```

## Frontend Integration Plan

### 1. Replace Mock Data
- Remove imports from `mock.js`
- Create API service functions in `/app/frontend/src/services/api.js`
- Update components to use real API calls

### 2. Add Loading States
- Implement loading spinners for data fetching
- Add error handling for failed API calls
- Show skeleton loaders during data loading

### 3. Admin Interface
- Create admin login page
- Build admin dashboard for managing:
  - Artworks (CRUD operations)
  - Events (CRUD + registration management)
  - Collections (CRUD operations) 
  - Artists (CRUD operations)
  - Newsletter subscribers

### 4. Form Handling
- Newsletter subscription forms
- Event registration forms
- Contact forms

### 5. State Management (if needed)
- Consider Redux/Context for complex state
- Implement user authentication state
- Manage admin session state

## Security Considerations

### Authentication
- JWT tokens for admin authentication
- Protected admin routes
- Role-based access control

### Data Validation
- Input validation on both frontend and backend
- Image upload validation and processing
- Rate limiting for API endpoints

### CORS & Security Headers
- Configure CORS for frontend domain
- Add security headers
- Input sanitization

## File Upload Strategy
- AWS S3 or similar for artwork images
- Image optimization and resizing
- CDN integration for performance

## Deployment Considerations
- Environment variables for API URLs
- Database connection strings
- Image upload configurations
- Email service for newsletter

## Testing Strategy
- Unit tests for API endpoints
- Integration tests for database operations
- Frontend component testing
- E2E testing for critical user flows

## Performance Optimizations
- Image lazy loading
- API response caching
- Database indexing on frequently queried fields
- Pagination for large datasets

This contract serves as the blueprint for seamlessly transitioning from the current frontend-only implementation to a full-stack application with robust backend functionality.