import React from 'react';
import { Star, MapPin, Award } from 'lucide-react';

const CuratorsFirstSection = () => {
  const curators = [
    {
      id: 1,
      name: 'Elena Rodriguez',
      title: 'Contemporary Art Curator',
      location: 'Barcelona',
      gallery: 'Galería Mayoral',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face',
      specialty: 'Emerging European Artists',
      selected: 23
    },
    {
      id: 2,
      name: 'Marcus Chen',
      title: 'Digital Art Specialist',
      location: 'Tokyo',
      gallery: 'Mori Art Museum',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
      specialty: 'Digital & New Media',
      selected: 31
    },
    {
      id: 3,
      name: 'Amara Williams',
      title: 'Photography Curator',
      location: 'New York',
      gallery: 'Aperture Gallery',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face',
      specialty: 'Contemporary Photography',
      selected: 18
    }
  ];

  return (
    <section className="py-20 bg-black text-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-light mb-8">
            CURATOR'S FIRST
          </h2>
          <div className="max-w-4xl mx-auto space-y-4">
            <p className="text-xl font-medium uppercase tracking-wide">
              INDEPENDENT CURATORS AND EXPERTS FROM TOP GALLERIES CHOOSE EMERGING ARTISTS FROM GLOBAL ART CAPITALS FOR SUPERARKET.
            </p>
            <p className="text-lg text-gray-300">
              Our curators bring decades of expertise from the world's most prestigious galleries and institutions. They scout, select, and champion the next generation of artistic talent.
            </p>
          </div>
        </div>

        {/* Curators Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {curators.map((curator) => (
            <div key={curator.id} className="group cursor-pointer">
              <div className="bg-gray-900 p-6 rounded-lg hover:bg-gray-800 transition-colors duration-300">
                {/* Curator Image */}
                <div className="relative mb-6">
                  <div className="w-24 h-24 mx-auto rounded-full overflow-hidden">
                    <img 
                      src={curator.image} 
                      alt={curator.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -top-2 -right-2 bg-white text-black rounded-full p-1">
                    <Star size={16} fill="currentColor" />
                  </div>
                </div>

                {/* Curator Info */}
                <div className="text-center space-y-3">
                  <h3 className="text-xl font-medium">{curator.name}</h3>
                  <p className="text-sm text-gray-300">{curator.title}</p>
                  
                  <div className="flex items-center justify-center space-x-4 text-sm text-gray-400">
                    <div className="flex items-center">
                      <MapPin size={14} className="mr-1" />
                      {curator.location}
                    </div>
                    <div className="flex items-center">
                      <Award size={14} className="mr-1" />
                      {curator.selected} Selected
                    </div>
                  </div>

                  <p className="text-xs uppercase tracking-wide text-gray-500 border-t border-gray-700 pt-3">
                    {curator.gallery}
                  </p>
                  <p className="text-sm font-medium text-white">
                    {curator.specialty}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-4 gap-8">
          {[
            { step: '01', title: 'SCOUT', desc: 'Global search for emerging talent in art capitals' },
            { step: '02', title: 'SELECT', desc: 'Expert curation based on artistic merit and potential' },
            { step: '03', title: 'SUPPORT', desc: 'Provide platform and resources for artist growth' },
            { step: '04', title: 'SHOWCASE', desc: 'Present curated works to art enthusiasts worldwide' }
          ].map((item, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-light mb-4 text-gray-500">{item.step}</div>
              <h4 className="text-lg font-medium uppercase tracking-wide mb-2">{item.title}</h4>
              <p className="text-sm text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button className="border border-white px-8 py-3 uppercase tracking-wide text-sm hover:bg-white hover:text-black transition-all duration-300">
            MEET OUR CURATORS
          </button>
        </div>
      </div>
    </section>
  );
};

export default CuratorsFirstSection;