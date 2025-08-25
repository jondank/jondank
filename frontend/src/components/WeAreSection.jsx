import React from 'react';

const WeAreSection = () => {
  const stats = [
    { number: '200+', label: 'EMERGING ARTISTS' },
    { number: '50+', label: 'GALLERY PARTNERS' },
    { number: '15', label: 'GLOBAL CITIES' },
    { number: '1000+', label: 'CURATED WORKS' }
  ];

  return (
    <section className="py-20 bg-gray-50 text-black">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-4xl md:text-6xl font-light mb-8">
              WE ARE
            </h2>
            <div className="space-y-6 text-lg leading-relaxed">
              <p className="font-medium text-xl">
                PROMOTING EMERGING TALENT, POWERED BY ESTABLISHED ARTISTS, COLLABORATING WITH INDEPENDENT GALLERIES.
              </p>
              <p className="text-gray-700">
                SUPERARKET is more than a platform—we're a movement dedicated to democratizing access to exceptional art. We believe that emerging talent deserves the same spotlight as established names, and that great art shouldn't be confined to exclusive circles.
              </p>
              <p className="text-gray-700">
                Our mission is to bridge the gap between emerging artists and art lovers, creating a sustainable ecosystem where creativity thrives and collectors discover their next favorite piece.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-8 mt-12">
              {stats.map((stat, index) => (
                <div key={index} className="text-center lg:text-left">
                  <div className="text-3xl font-light mb-2">{stat.number}</div>
                  <div className="text-sm uppercase tracking-wide text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=1000&fit=crop" 
                alt="Art Gallery Interior"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Overlay Quote */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 p-6 backdrop-blur-sm">
              <p className="text-sm italic text-gray-800">
                "Art is not what you see, but what you make others see. We make emerging talent visible to the world."
              </p>
              <p className="text-xs uppercase tracking-wide mt-2 text-gray-600">— SUPERARKET MISSION</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeAreSection;