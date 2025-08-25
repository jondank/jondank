#!/usr/bin/env python3

import requests
import json

BASE_URL = "http://localhost:8001"

def test_endpoints():
    print("Testing SUPERARKET API endpoints...")
    
    # Test health check
    try:
        response = requests.get(f"{BASE_URL}/api/health", timeout=5)
        print(f"Health check: {response.status_code} - {response.json()}")
    except Exception as e:
        print(f"Health check failed: {e}")
    
    # Test artworks
    try:
        response = requests.get(f"{BASE_URL}/api/artworks", timeout=5)
        print(f"Artworks: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"  Found {len(data)} artworks")
        else:
            print(f"  Error: {response.text}")
    except Exception as e:
        print(f"Artworks failed: {e}")
    
    # Test events
    try:
        response = requests.get(f"{BASE_URL}/api/events", timeout=5)
        print(f"Events: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"  Found {len(data)} events")
    except Exception as e:
        print(f"Events failed: {e}")

if __name__ == "__main__":
    test_endpoints()