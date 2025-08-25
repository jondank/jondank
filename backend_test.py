#!/usr/bin/env python3
"""
SUPERARKET Backend API Test Suite
Tests all backend API endpoints for the SUPERARKET art platform
"""

import requests
import json
import sys
from datetime import datetime, timedelta
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv('/app/frontend/.env')

# Get the backend URL from environment
BACKEND_URL = os.getenv('REACT_APP_BACKEND_URL', 'https://creative-hub-112.preview.emergentagent.com')
BASE_URL = f"{BACKEND_URL}/api"

# Admin credentials
ADMIN_USERNAME = "admin"
ADMIN_PASSWORD = "superarket2025"

class Colors:
    GREEN = '\033[92m'
    RED = '\033[91m'
    YELLOW = '\033[93m'
    BLUE = '\033[94m'
    ENDC = '\033[0m'
    BOLD = '\033[1m'

def print_test_header(test_name):
    print(f"\n{Colors.BLUE}{Colors.BOLD}=== {test_name} ==={Colors.ENDC}")

def print_success(message):
    print(f"{Colors.GREEN}✅ {message}{Colors.ENDC}")

def print_error(message):
    print(f"{Colors.RED}❌ {message}{Colors.ENDC}")

def print_warning(message):
    print(f"{Colors.YELLOW}⚠️  {message}{Colors.ENDC}")

def print_info(message):
    print(f"{Colors.BLUE}ℹ️  {message}{Colors.ENDC}")

class SuperarketAPITester:
    def __init__(self):
        self.base_url = BASE_URL
        self.admin_token = None
        self.test_results = {
            'passed': 0,
            'failed': 0,
            'warnings': 0
        }
        self.created_resources = {
            'artworks': [],
            'events': [],
            'collections': [],
            'artists': []
        }

    def make_request(self, method, endpoint, data=None, headers=None, expected_status=200):
        """Make HTTP request and handle response"""
        url = f"{self.base_url}{endpoint}"
        
        try:
            if method.upper() == 'GET':
                response = requests.get(url, headers=headers, timeout=30)
            elif method.upper() == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=30)
            elif method.upper() == 'PUT':
                response = requests.put(url, json=data, headers=headers, timeout=30)
            elif method.upper() == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=30)
            else:
                raise ValueError(f"Unsupported HTTP method: {method}")
            
            if response.status_code == expected_status:
                self.test_results['passed'] += 1
                return response
            else:
                self.test_results['failed'] += 1
                print_error(f"Expected status {expected_status}, got {response.status_code}")
                print_error(f"Response: {response.text}")
                return None
                
        except requests.exceptions.RequestException as e:
            self.test_results['failed'] += 1
            print_error(f"Request failed: {str(e)}")
            return None

    def test_health_endpoints(self):
        """Test health check endpoints"""
        print_test_header("Health Check Endpoints")
        
        # Test GET /api/
        print_info("Testing GET /api/")
        response = self.make_request('GET', '/')
        if response:
            data = response.json()
            if 'message' in data and 'status' in data:
                print_success("Root endpoint working correctly")
            else:
                print_warning("Root endpoint response format unexpected")
        
        # Test GET /api/health
        print_info("Testing GET /api/health")
        response = self.make_request('GET', '/health')
        if response:
            data = response.json()
            if data.get('status') == 'healthy':
                print_success("Health endpoint working correctly")
            else:
                print_warning(f"Health status: {data.get('status')}")

    def test_admin_endpoints(self):
        """Test admin authentication and dashboard"""
        print_test_header("Admin Endpoints")
        
        # Test admin login
        print_info("Testing POST /api/admin/login")
        login_data = {
            "username": ADMIN_USERNAME,
            "password": ADMIN_PASSWORD
        }
        
        response = self.make_request('POST', '/admin/login', data=login_data)
        if response:
            data = response.json()
            if 'access_token' in data and 'token_type' in data:
                self.admin_token = data['access_token']
                print_success("Admin login successful")
            else:
                print_error("Admin login response missing token")
                return
        else:
            print_error("Admin login failed")
            return
        
        # Test admin dashboard
        print_info("Testing GET /api/admin/dashboard")
        headers = {"Authorization": f"Bearer {self.admin_token}"}
        response = self.make_request('GET', '/admin/dashboard', headers=headers)
        if response:
            data = response.json()
            required_keys = ['overview', 'featured', 'recent_activity', 'events']
            if all(key in data for key in required_keys):
                print_success("Admin dashboard working correctly")
            else:
                print_warning("Admin dashboard response format unexpected")

    def test_artworks_endpoints(self):
        """Test artworks CRUD operations"""
        print_test_header("Artworks Endpoints")
        
        # Test GET /api/artworks
        print_info("Testing GET /api/artworks")
        response = self.make_request('GET', '/artworks')
        if response:
            artworks = response.json()
            if isinstance(artworks, list):
                print_success(f"Retrieved {len(artworks)} artworks")
            else:
                print_warning("Artworks response is not a list")
        
        # Test GET /api/artworks with filters
        print_info("Testing GET /api/artworks with filters")
        response = self.make_request('GET', '/artworks?featured=true&limit=5')
        if response:
            artworks = response.json()
            print_success(f"Retrieved {len(artworks)} featured artworks")
        
        # Test POST /api/artworks
        print_info("Testing POST /api/artworks")
        artwork_data = {
            "title": "Test Artwork",
            "artist": "Test Artist",
            "price": 1500.00,
            "category": "painting",
            "image": "https://example.com/test-artwork.jpg",
            "description": "A beautiful test artwork",
            "in_stock": True,
            "featured": False,
            "medium": "Oil on canvas",
            "dimensions": {"width": 60, "height": 80, "unit": "cm"}
        }
        
        response = self.make_request('POST', '/artworks', data=artwork_data, expected_status=200)
        if response:
            artwork = response.json()
            if 'id' in artwork:
                artwork_id = artwork['id']
                self.created_resources['artworks'].append(artwork_id)
                print_success(f"Created artwork with ID: {artwork_id}")
                
                # Test GET /api/artworks/{id}
                print_info(f"Testing GET /api/artworks/{artwork_id}")
                response = self.make_request('GET', f'/artworks/{artwork_id}')
                if response:
                    retrieved_artwork = response.json()
                    if retrieved_artwork.get('title') == artwork_data['title']:
                        print_success("Retrieved artwork by ID successfully")
                    else:
                        print_warning("Retrieved artwork data doesn't match")
                
                # Test PUT /api/artworks/{id}
                print_info(f"Testing PUT /api/artworks/{artwork_id}")
                update_data = {
                    "title": "Updated Test Artwork",
                    "price": 1800.00
                }
                response = self.make_request('PUT', f'/artworks/{artwork_id}', data=update_data)
                if response:
                    updated_artwork = response.json()
                    if updated_artwork.get('title') == update_data['title']:
                        print_success("Updated artwork successfully")
                    else:
                        print_warning("Artwork update didn't apply correctly")
            else:
                print_error("Created artwork response missing ID")

    def test_events_endpoints(self):
        """Test events CRUD operations and registration"""
        print_test_header("Events Endpoints")
        
        # Test GET /api/events
        print_info("Testing GET /api/events")
        response = self.make_request('GET', '/events')
        if response:
            events = response.json()
            if isinstance(events, list):
                print_success(f"Retrieved {len(events)} events")
            else:
                print_warning("Events response is not a list")
        
        # Test POST /api/events
        print_info("Testing POST /api/events")
        future_date = (datetime.now() + timedelta(days=30)).strftime("%Y-%m-%d")
        event_data = {
            "title": "Test Art Exhibition",
            "description": "A wonderful test exhibition",
            "date": future_date,
            "time": "18:00",
            "location": "Test Gallery",
            "image": "https://example.com/test-event.jpg",
            "max_attendees": 50,
            "status": "upcoming"
        }
        
        response = self.make_request('POST', '/events', data=event_data, expected_status=200)
        if response:
            event = response.json()
            if 'id' in event:
                event_id = event['id']
                self.created_resources['events'].append(event_id)
                print_success(f"Created event with ID: {event_id}")
                
                # Test GET /api/events/{id}
                print_info(f"Testing GET /api/events/{event_id}")
                response = self.make_request('GET', f'/events/{event_id}')
                if response:
                    retrieved_event = response.json()
                    if retrieved_event.get('title') == event_data['title']:
                        print_success("Retrieved event by ID successfully")
                    else:
                        print_warning("Retrieved event data doesn't match")
                
                # Test POST /api/events/{id}/register
                print_info(f"Testing POST /api/events/{event_id}/register")
                registration_data = {
                    "email": "test@example.com",
                    "name": "Test User"
                }
                response = self.make_request('POST', f'/events/{event_id}/register', data=registration_data)
                if response:
                    result = response.json()
                    if 'message' in result:
                        print_success("Event registration successful")
                    else:
                        print_warning("Event registration response unexpected")
            else:
                print_error("Created event response missing ID")

    def test_collections_endpoints(self):
        """Test collections CRUD operations"""
        print_test_header("Collections Endpoints")
        
        # Test GET /api/collections
        print_info("Testing GET /api/collections")
        response = self.make_request('GET', '/collections')
        if response:
            collections = response.json()
            if isinstance(collections, list):
                print_success(f"Retrieved {len(collections)} collections")
            else:
                print_warning("Collections response is not a list")
        
        # Test POST /api/collections
        print_info("Testing POST /api/collections")
        collection_data = {
            "title": "Test Collection",
            "description": "A test collection of artworks",
            "image": "https://example.com/test-collection.jpg",
            "featured": False,
            "artwork_ids": []
        }
        
        response = self.make_request('POST', '/collections', data=collection_data, expected_status=200)
        if response:
            collection = response.json()
            if 'id' in collection:
                collection_id = collection['id']
                self.created_resources['collections'].append(collection_id)
                print_success(f"Created collection with ID: {collection_id}")
                
                # Test GET /api/collections/{id}
                print_info(f"Testing GET /api/collections/{collection_id}")
                response = self.make_request('GET', f'/collections/{collection_id}')
                if response:
                    retrieved_collection = response.json()
                    if retrieved_collection.get('title') == collection_data['title']:
                        print_success("Retrieved collection by ID successfully")
                    else:
                        print_warning("Retrieved collection data doesn't match")
            else:
                print_error("Created collection response missing ID")

    def test_artists_endpoints(self):
        """Test artists CRUD operations"""
        print_test_header("Artists Endpoints")
        
        # Test GET /api/artists
        print_info("Testing GET /api/artists")
        response = self.make_request('GET', '/artists')
        if response:
            artists = response.json()
            if isinstance(artists, list):
                print_success(f"Retrieved {len(artists)} artists")
            else:
                print_warning("Artists response is not a list")
        
        # Test POST /api/artists
        print_info("Testing POST /api/artists")
        artist_data = {
            "name": "Test Artist",
            "specialty": "Contemporary Painting",
            "location": "New York, NY",
            "bio": "A talented test artist",
            "image": "https://example.com/test-artist.jpg",
            "featured": False,
            "social_links": {
                "website": "https://testartist.com",
                "instagram": "@testartist"
            }
        }
        
        response = self.make_request('POST', '/artists', data=artist_data, expected_status=200)
        if response:
            artist = response.json()
            if 'id' in artist:
                artist_id = artist['id']
                self.created_resources['artists'].append(artist_id)
                print_success(f"Created artist with ID: {artist_id}")
                
                # Test GET /api/artists/{id}
                print_info(f"Testing GET /api/artists/{artist_id}")
                response = self.make_request('GET', f'/artists/{artist_id}')
                if response:
                    retrieved_artist = response.json()
                    if retrieved_artist.get('name') == artist_data['name']:
                        print_success("Retrieved artist by ID successfully")
                    else:
                        print_warning("Retrieved artist data doesn't match")
            else:
                print_error("Created artist response missing ID")

    def test_newsletter_endpoints(self):
        """Test newsletter subscription endpoints"""
        print_test_header("Newsletter Endpoints")
        
        # Test POST /api/newsletter/subscribe
        print_info("Testing POST /api/newsletter/subscribe")
        subscription_data = {
            "email": "newsletter.test@example.com"
        }
        
        response = self.make_request('POST', '/newsletter/subscribe', data=subscription_data)
        if response:
            result = response.json()
            if 'message' in result:
                print_success("Newsletter subscription successful")
            else:
                print_warning("Newsletter subscription response unexpected")
        
        # Test GET /api/newsletter/stats
        print_info("Testing GET /api/newsletter/stats")
        response = self.make_request('GET', '/newsletter/stats')
        if response:
            stats = response.json()
            required_keys = ['active_subscribers', 'unsubscribed', 'total']
            if all(key in stats for key in required_keys):
                print_success("Newsletter stats retrieved successfully")
            else:
                print_warning("Newsletter stats response format unexpected")

    def cleanup_test_data(self):
        """Clean up test data created during testing"""
        print_test_header("Cleanup Test Data")
        
        # Delete created artworks
        for artwork_id in self.created_resources['artworks']:
            print_info(f"Deleting artwork {artwork_id}")
            response = self.make_request('DELETE', f'/artworks/{artwork_id}', expected_status=200)
            if response:
                print_success(f"Deleted artwork {artwork_id}")
        
        # Delete created events
        for event_id in self.created_resources['events']:
            print_info(f"Deleting event {event_id}")
            response = self.make_request('DELETE', f'/events/{event_id}', expected_status=200)
            if response:
                print_success(f"Deleted event {event_id}")
        
        # Delete created collections
        for collection_id in self.created_resources['collections']:
            print_info(f"Deleting collection {collection_id}")
            response = self.make_request('DELETE', f'/collections/{collection_id}', expected_status=200)
            if response:
                print_success(f"Deleted collection {collection_id}")
        
        # Delete created artists
        for artist_id in self.created_resources['artists']:
            print_info(f"Deleting artist {artist_id}")
            response = self.make_request('DELETE', f'/artists/{artist_id}', expected_status=200)
            if response:
                print_success(f"Deleted artist {artist_id}")

    def run_all_tests(self):
        """Run all API tests"""
        print(f"{Colors.BOLD}SUPERARKET Backend API Test Suite{Colors.ENDC}")
        print(f"Testing backend at: {self.base_url}")
        print("=" * 60)
        
        try:
            # Run all test suites
            self.test_health_endpoints()
            self.test_admin_endpoints()
            self.test_artworks_endpoints()
            self.test_events_endpoints()
            self.test_collections_endpoints()
            self.test_artists_endpoints()
            self.test_newsletter_endpoints()
            
            # Cleanup
            self.cleanup_test_data()
            
        except Exception as e:
            print_error(f"Test suite failed with error: {str(e)}")
            self.test_results['failed'] += 1
        
        # Print final results
        self.print_test_summary()

    def print_test_summary(self):
        """Print test results summary"""
        print_test_header("Test Results Summary")
        
        total_tests = self.test_results['passed'] + self.test_results['failed']
        
        print(f"Total Tests: {total_tests}")
        print_success(f"Passed: {self.test_results['passed']}")
        print_error(f"Failed: {self.test_results['failed']}")
        
        if self.test_results['warnings'] > 0:
            print_warning(f"Warnings: {self.test_results['warnings']}")
        
        success_rate = (self.test_results['passed'] / total_tests * 100) if total_tests > 0 else 0
        print(f"\nSuccess Rate: {success_rate:.1f}%")
        
        if self.test_results['failed'] == 0:
            print_success("🎉 All tests passed!")
        else:
            print_error("❌ Some tests failed. Check the output above for details.")

if __name__ == "__main__":
    tester = SuperarketAPITester()
    tester.run_all_tests()