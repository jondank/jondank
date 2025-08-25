import React from 'react';
import { useCollections } from '../hooks/useAPI';
import { LoadingSection } from '../components/LoadingSpinner';
import { ErrorSection } from '../components/ErrorMessage';
import { ArrowRight, Image } from 'lucide-react';

const Collections = () => {
  const { data: collections = [], loading, error, refetch } = useCollections();

  if (loading) {
    return (
      <div className="pt-16 bg-black min-h-screen text-white">
        <div className="bg-gray-900 py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-light mb-6">COLLECTIONS</h1>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Curated series that showcase thematic explorations and artistic dialogues between emerging talents
            </p>
          </div>
        </div>
        <LoadingSection />
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-16 bg-black min-h-screen text-white">
        <div className="container mx-auto px-4 py-12">
          <ErrorSection error={error} onRetry={refetch} />
        </div>
      </div>
    );
  }
  return (
    <div className="pt-16 bg-black min-h-screen text-white">
      {/* Header */}
      <div className="bg-gray-900 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-light mb-6">
            COLLECTIONS
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Curated series that showcase thematic explorations and artistic dialogues between emerging talents
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Featured Collections */}
        <div className="mb-16">
          <h2 className="text-2xl font-light mb-8 uppercase tracking-wide">Featured Collections</h2>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {collections.filter(collection => collection.featured).map((collection) => (
              <div key={collection.id} className="group cursor-pointer">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg mb-6">
                  <img 
                    src={collection.image} 
                    alt={collection.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
                  
                  {/* Overlay Content */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/95 backdrop-blur-sm p-6 rounded">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-xl font-medium text-black">{collection.title}</h3>
                        <span className="text-sm text-gray-600 flex items-center">
                          <Image size={14} className="mr-1" />
                          {collection.artworkCount}
                        </span>
                      </div>
                      <p className="text-gray-700 text-sm mb-4">{collection.description}</p>
                      <button className="flex items-center text-black hover:text-gray-600 transition-colors">
                        <span className="text-sm uppercase tracking-wide mr-2">Explore Collection</span>
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* All Collections Grid */}
        <div>
          <h2 className="text-2xl font-light mb-8 uppercase tracking-wide">All Collections</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collections.map((collection) => (
              <div key={collection.id} className="group cursor-pointer">
                <div className="bg-gray-900 rounded-lg overflow-hidden hover:bg-gray-800 transition-colors duration-300">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img 
                      src={collection.image} 
                      alt={collection.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
                    
                    {/* Artwork Count Badge */}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded">
                      <span className="text-sm font-medium text-black flex items-center">
                        <Image size={14} className="mr-1" />
                        {collection.artworkCount}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-medium mb-3">{collection.title}</h3>
                    <p className="text-gray-400 mb-4 text-sm leading-relaxed">{collection.description}</p>
                    
                    <button className="flex items-center text-white hover:text-gray-300 transition-colors group/btn">
                      <span className="text-sm uppercase tracking-wide mr-2">View Collection</span>
                      <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Create Collection CTA */}
        <div className="mt-16 text-center bg-gray-900 rounded-lg p-12">
          <h3 className="text-3xl font-light mb-6">Curate Your Own Collection</h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Create personalized collections from our artworks and share your unique aesthetic vision with the community
          </p>
          <button className="border border-white px-8 py-3 uppercase tracking-wide text-sm hover:bg-white hover:text-black transition-all duration-300">
            Start Collecting
          </button>
        </div>
      </div>
    </div>
  );
};

export default Collections;