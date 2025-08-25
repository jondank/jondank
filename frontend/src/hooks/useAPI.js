import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';

// Custom hook for API data fetching with loading and error states
export const useAPI = (apiCall, dependencies = [], immediate = true) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async (...args) => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiCall(...args);
      setData(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'An error occurred');
      console.error('API Error:', err);
    } finally {
      setLoading(false);
    }
  }, [apiCall]);

  useEffect(() => {
    if (immediate) {
      fetchData();
    }
  }, dependencies);

  const refetch = useCallback(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch, fetchData };
};

// Hook for artworks
export const useArtworks = (params = {}) => {
  return useAPI(() => api.artworks.getAll(params), [JSON.stringify(params)]);
};

// Hook for events  
export const useEvents = (params = {}) => {
  return useAPI(() => api.events.getAll(params), [JSON.stringify(params)]);
};

// Hook for collections
export const useCollections = (params = {}) => {
  return useAPI(() => api.collections.getAll(params), [JSON.stringify(params)]);
};

// Hook for artists
export const useArtists = (params = {}) => {
  return useAPI(() => api.artists.getAll(params), [JSON.stringify(params)]);
};

// Hook for single artwork
export const useArtwork = (id) => {
  return useAPI(() => api.artworks.getById(id), [id], !!id);
};

// Hook for single event
export const useEvent = (id) => {
  return useAPI(() => api.events.getById(id), [id], !!id);
};

// Hook for single collection
export const useCollection = (id) => {
  return useAPI(() => api.collections.getById(id), [id], !!id);
};

// Hook for single artist
export const useArtist = (id) => {
  return useAPI(() => api.artists.getById(id), [id], !!id);
};

// Hook for admin dashboard
export const useDashboard = () => {
  return useAPI(() => api.admin.getDashboard(), []);
};

// Hook for newsletter stats
export const useNewsletterStats = () => {
  return useAPI(() => api.newsletter.getStats(), []);
};