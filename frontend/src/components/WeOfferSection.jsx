import React from 'react';
import { ArrowRight } from 'lucide-react';

const WeOfferSection = () => {
  const offerings = [
    {
      id: 1,
      title: 'ART PRINTS & ORIGINALS',
      description: 'Hand-selected artworks from emerging and established artists around the globe',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop',
      features: ['Limited Edition Prints', 'Original Pieces', 'Museum-Grade Materials', 'Certificate of Authenticity']
    },
    {
      id: 2,
      title: 'PREMIUM MERCH & COLLECTIBLES',
      description: 'Exclusive merchandise and collectibles that bridge art and lifestyle',
      image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600&h=400&fit=crop',
      features: ['Artist Collaborations', 'Limited Releases', 'Premium Materials', 'Collector Items']
    },
    {
      id: 3,
      title: 'EXPERIENTIAL ART & EVENTS',
      description: 'Immersive experiences that bring art to life through curated events and installations',
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=400&fit=crop',
      features: ['Gallery Openings', 'Artist Talks', 'Pop-up Exhibitions', 'Interactive Installations']
    }
  ];

  return (
    <section className="py-20 bg-black text-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-light mb-6">
            WE OFFER
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Three pillars of artistic excellence that define our commitment to emerging talent and art lovers worldwide
          </p>
        </div>

        {/* Offerings Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {offerings.map((offering, index) => (
            <div 
              key={offering.id} 
              className="group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden mb-6 aspect-[4/3]">
                <img 
                  src={offering.image} 
                  alt={offering.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h3 className="text-xl font-medium uppercase tracking-wide">
                  {offering.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {offering.description}
                </p>
                
                {/* Features List */}
                <ul className="space-y-2">
                  {offering.features.map((feature, featureIndex) => (
                    <li 
                      key={featureIndex}
                      className="flex items-center text-sm text-gray-400"
                    >
                      <ArrowRight size={14} className="mr-2 text-white" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button className="group/btn flex items-center text-white hover:text-gray-300 transition-colors duration-200 mt-6">
                  <span className="text-sm uppercase tracking-wide mr-2">
                    Explore {offering.title.split(' ')[0]}
                  </span>
                  <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform duration-200" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <button className="border border-white px-8 py-3 uppercase tracking-wide text-sm hover:bg-white hover:text-black transition-all duration-300">
            VIEW ALL OFFERINGS
          </button>
        </div>
      </div>
    </section>
  );
};

export default WeOfferSection;