import React from 'react';
import { useArtworks } from '../hooks/useAPI';
import { LoadingGrid } from './LoadingSpinner';
import { ErrorSection } from './ErrorMessage';
import { Heart, Eye, ArrowRight } from 'lucide-react';

const FeaturedArtworks = () => {
  const { data: artworks, loading, error, refetch } = useArtworks({ featured: true, limit: 8 });

  if (loading) {
    return (
      <section className="py-20 bg-gray-50 text-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-light mb-6">
              FEATURED ARTWORKS
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Discover exceptional pieces from our curated collection of emerging artists
            </p>
          </div>
          <LoadingGrid count={8} />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-20 bg-gray-50 text-black">
        <div className="container mx-auto px-4">
          <ErrorSection error={error} onRetry={refetch} />
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gray-50 text-black">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-light mb-6">
            FEATURED ARTWORKS
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Discover exceptional pieces from our curated collection of emerging artists
          </p>
        </div>

        {/* Artwork Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {artworks?.map((artwork) => (
            <div key={artwork.id} className="group cursor-pointer">
              <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden">
                  <img 
                    src={artwork.image} 
                    alt={artwork.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Overlay */}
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
                  
                  {/* Price Tag */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded">
                    <span className="text-sm font-medium">From ${artwork.price}</span>
                  </div>

                  {/* Stock Status */}
                  {!artwork.in_stock && (
                    <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded text-sm">
                      Sold Out
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="mb-3">
                    <h3 className="font-medium text-lg mb-1">{artwork.title}</h3>
                    <p className="text-sm text-gray-600">by {artwork.artist}</p>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="text-xs uppercase tracking-wide text-gray-500">
                      {artwork.category}
                    </div>
                    <button className="text-sm text-black hover:text-gray-600 transition-colors flex items-center">
                      View <ArrowRight size={14} className="ml-1" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button className="bg-black text-white px-8 py-3 uppercase tracking-wide text-sm hover:bg-gray-800 transition-colors duration-300">
            VIEW ALL ARTWORKS
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedArtworks;