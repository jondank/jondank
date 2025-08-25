import React, { useState } from 'react';
import { useArtworks } from '../hooks/useAPI';
import { LoadingGrid } from '../components/LoadingSpinner';
import { ErrorSection } from '../components/ErrorMessage';
import { Heart, Eye, ArrowRight, Filter, Grid, List } from 'lucide-react';

const Artworks = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [filterCategory, setFilterCategory] = useState('all');

  const categories = ['all', 'Photography', 'Digital Art', 'Painting', 'Mixed Media'];
  
  const params = filterCategory === 'all' ? {} : { category: filterCategory };
  const { data: artworks = [], loading, error, refetch } = useArtworks(params);

  if (loading) {
    return (
      <div className="pt-16 bg-black min-h-screen">
        <div className="bg-gray-900 py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-light text-white mb-6">
              ALL ARTWORKS
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Discover exceptional pieces from our curated collection of emerging artists worldwide
            </p>
          </div>
        </div>
        <div className="container mx-auto px-4 py-12">
          <LoadingGrid />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-16 bg-black min-h-screen">
        <div className="container mx-auto px-4 py-12">
          <ErrorSection error={error} onRetry={refetch} />
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 bg-black min-h-screen">
      {/* Header */}
      <div className="bg-gray-900 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-light text-white mb-6">
            ALL ARTWORKS
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Discover exceptional pieces from our curated collection of emerging artists worldwide
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Filters and View Controls */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 space-y-4 md:space-y-0">
          {/* Category Filter */}
          <div className="flex items-center space-x-4">
            <Filter size={20} className="text-white" />
            <select 
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="bg-gray-900 text-white px-4 py-2 border border-gray-700 focus:border-white outline-none"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 ${viewMode === 'grid' ? 'text-white bg-gray-700' : 'text-gray-400'} hover:text-white transition-colors`}
            >
              <Grid size={20} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 ${viewMode === 'list' ? 'text-white bg-gray-700' : 'text-gray-400'} hover:text-white transition-colors`}
            >
              <List size={20} />
            </button>
          </div>
        </div>

        {/* Results Count */}
        <p className="text-gray-400 mb-8">
          Showing {artworks.length} {artworks.length === 1 ? 'artwork' : 'artworks'}
        </p>

        {/* Artworks Grid/List */}
        <div className={viewMode === 'grid' 
          ? 'grid md:grid-cols-2 lg:grid-cols-4 gap-8' 
          : 'space-y-8'
        }>
          {artworks.map((artwork) => (
            <div key={artwork.id} className={`group cursor-pointer ${
              viewMode === 'list' ? 'flex bg-gray-900 rounded-lg overflow-hidden' : ''
            }`}>
              {viewMode === 'grid' ? (
                // Grid View
                <div className="bg-gray-900 rounded-lg overflow-hidden hover:bg-gray-800 transition-colors duration-300">
                  <div className="relative aspect-square overflow-hidden">
                    <img 
                      src={artwork.image} 
                      alt={artwork.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-4">
                        <button className="bg-white text-black p-2 rounded-full hover:bg-gray-100 transition-colors">
                          <Heart size={16} />
                        </button>
                        <button className="bg-white text-black p-2 rounded-full hover:bg-gray-100 transition-colors">
                          <Eye size={16} />
                        </button>
                      </div>
                    </div>
                    
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded">
                      <span className="text-sm font-medium text-black">From ${artwork.price}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="mb-3">
                      <h3 className="font-medium text-lg mb-1 text-white">{artwork.title}</h3>
                      <p className="text-sm text-gray-400">by {artwork.artist}</p>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="text-xs uppercase tracking-wide text-gray-500">
                        {artwork.category}
                      </div>
                      <button className="text-sm text-white hover:text-gray-300 transition-colors flex items-center">
                        View <ArrowRight size={14} className="ml-1" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                // List View
                <>
                  <div className="w-1/3 relative">
                    <img 
                      src={artwork.image} 
                      alt={artwork.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="w-2/3 p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-medium text-white mb-2">{artwork.title}</h3>
                          <p className="text-gray-400">by {artwork.artist}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-medium text-white">From ${artwork.price}</div>
                          <div className="text-xs uppercase tracking-wide text-gray-500">{artwork.category}</div>
                        </div>
                      </div>
                      <p className="text-gray-300 mb-4">{artwork.description}</p>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex space-x-2">
                        <button className="bg-gray-800 text-white p-2 rounded hover:bg-gray-700 transition-colors">
                          <Heart size={16} />
                        </button>
                        <button className="bg-gray-800 text-white p-2 rounded hover:bg-gray-700 transition-colors">
                          <Eye size={16} />
                        </button>
                      </div>
                      <button className="text-white hover:text-gray-300 transition-colors flex items-center">
                        View Details <ArrowRight size={16} className="ml-1" />
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-16">
          <button className="border border-white text-white px-8 py-3 uppercase tracking-wide text-sm hover:bg-white hover:text-black transition-all duration-300">
            Load More Artworks
          </button>
        </div>
      </div>
    </div>
  );
};

export default Artworks;