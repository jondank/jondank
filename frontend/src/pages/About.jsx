import React from 'react';
import { mockArtists } from '../data/mock';
import { MapPin, Award, Users, Globe, Heart, Eye } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Users, number: '200+', label: 'Emerging Artists' },
    { icon: Globe, number: '15', label: 'Global Cities' },
    { icon: Award, number: '50+', label: 'Gallery Partners' },
    { icon: Heart, number: '1000+', label: 'Curated Works' }
  ];

  const corePillars = [
    {
      title: 'Accessibility',
      description: 'Making exceptional art accessible to everyone, breaking down traditional barriers between artists and art lovers.',
      icon: '🌍'
    },
    {
      title: 'Quality',
      description: 'Maintaining the highest standards in curation, ensuring every piece meets our criteria for artistic excellence.',
      icon: '⭐'
    },
    {
      title: 'Community',
      description: 'Building connections between artists, collectors, and enthusiasts to foster a thriving creative ecosystem.',
      icon: '🤝'
    },
    {
      title: 'Innovation',
      description: 'Embracing new technologies and platforms to showcase art in revolutionary ways and reach global audiences.',
      icon: '🚀'
    }
  ];

  const team = [
    {
      name: 'Sarah Mitchell',
      role: 'Founder & Creative Director',
      bio: 'Former MoMA curator with 15 years of experience in contemporary art',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face'
    },
    {
      name: 'David Chen',
      role: 'Head of Partnerships',
      bio: 'Built relationships with over 100 galleries across 20 countries',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face'
    },
    {
      name: 'Maria Rodriguez',
      role: 'Digital Strategy Director',
      bio: 'Leading digital transformation in the art world for the past decade',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face'
    }
  ];

  return (
    <div className="pt-16 bg-black text-white">
      {/* Hero Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-light mb-6">
            ABOUT SUPERARKET
          </h1>
          <p className="text-xl font-medium uppercase tracking-wide mb-8 text-gray-300">
            PROMOTING EMERGING TALENT, POWERED BY ESTABLISHED ARTISTS, COLLABORATING WITH INDEPENDENT GALLERIES
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-light mb-8">Our Mission</h2>
              <div className="space-y-6 text-lg leading-relaxed">
                <p className="text-gray-300">
                  SUPERARKET exists to democratize access to exceptional art while championing the next generation of artistic talent. We believe that great art shouldn't be confined to exclusive circles or inaccessible price points.
                </p>
                <p className="text-gray-300">
                  Our platform bridges the gap between emerging artists seeking recognition and art lovers looking for authentic, meaningful pieces that speak to them personally.
                </p>
                <p className="text-gray-300">
                  Through careful curation, fair pricing, and innovative presentation, we're building a sustainable ecosystem where creativity thrives and artistic careers flourish.
                </p>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop" 
                alt="Art Gallery"
                className="w-full rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-light text-center mb-16 uppercase tracking-wide">Impact by Numbers</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center">
                  <IconComponent size={48} className="mx-auto mb-4 text-gray-400" />
                  <div className="text-4xl font-light mb-2">{stat.number}</div>
                  <div className="text-sm uppercase tracking-wide text-gray-400">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Pillars Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-light text-center mb-16 uppercase tracking-wide">Core Pillars</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {corePillars.map((pillar, index) => (
              <div key={index} className="text-center p-6 bg-gray-900 rounded-lg">
                <div className="text-4xl mb-6">{pillar.icon}</div>
                <h3 className="text-xl font-medium mb-4 uppercase tracking-wide">{pillar.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Experience Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-light mb-8 uppercase tracking-wide">The Experience</h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Every interaction with SUPERARKET is designed to be memorable, meaningful, and transformative
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Discover',
                description: 'Explore curated collections that tell stories and showcase emerging talent from around the world',
                image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=300&fit=crop'
              },
              {
                title: 'Connect',
                description: 'Engage with artists, attend exclusive events, and become part of a vibrant creative community',
                image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop'
              },
              {
                title: 'Collect',
                description: 'Build meaningful collections that reflect your taste and support the artists you believe in',
                image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=400&h=300&fit=crop'
              }
            ].map((experience, index) => (
              <div key={index} className="text-center">
                <div className="aspect-[4/3] overflow-hidden rounded-lg mb-6">
                  <img 
                    src={experience.image} 
                    alt={experience.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-medium mb-4 uppercase tracking-wide">{experience.title}</h3>
                <p className="text-gray-400 leading-relaxed">{experience.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-light mb-8 uppercase tracking-wide">Our Team</h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Meet the passionate individuals behind SUPERARKET's mission to democratize exceptional art
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-6">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-medium mb-2">{member.name}</h3>
                <p className="text-gray-400 mb-4 uppercase tracking-wide text-sm">{member.role}</p>
                <p className="text-gray-300 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Growth Strategy Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-light mb-8 uppercase tracking-wide">Growth Strategy</h2>
          <div className="max-w-4xl mx-auto space-y-8">
            <p className="text-lg text-gray-300">
              Our growth is driven by three key strategies: expanding our network of curator partnerships, 
              developing innovative digital experiences, and building sustainable support systems for emerging artists.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="p-6 bg-black rounded-lg">
                <h3 className="text-lg font-medium mb-4 uppercase tracking-wide">Partnerships</h3>
                <p className="text-gray-400 text-sm">Collaborating with galleries, institutions, and cultural organizations worldwide</p>
              </div>
              <div className="p-6 bg-black rounded-lg">
                <h3 className="text-lg font-medium mb-4 uppercase tracking-wide">Technology</h3>
                <p className="text-gray-400 text-sm">Leveraging AR, VR, and AI to create immersive art experiences</p>
              </div>
              <div className="p-6 bg-black rounded-lg">
                <h3 className="text-lg font-medium mb-4 uppercase tracking-wide">Community</h3>
                <p className="text-gray-400 text-sm">Building a global network of artists, collectors, and art enthusiasts</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-light mb-6">Join Our Movement</h3>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Be part of the revolution that's making exceptional art accessible to everyone while supporting emerging talent
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="border border-white px-8 py-3 uppercase tracking-wide text-sm hover:bg-white hover:text-black transition-all duration-300">
              Explore Artworks
            </button>
            <button className="bg-white text-black px-8 py-3 uppercase tracking-wide text-sm hover:bg-gray-200 transition-all duration-300">
              Subscribe Newsletter
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;