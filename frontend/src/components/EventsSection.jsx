import React from 'react';
import { useEvents } from '../hooks/useAPI';
import { LoadingSection } from './LoadingSpinner';
import { ErrorSection } from './ErrorMessage';
import { Calendar, MapPin, Users, ArrowRight, Clock } from 'lucide-react';

const EventsSection = () => {
  const { data: events, loading, error } = useEvents();
  const upcomingEvents = events ? events.slice(0, 3) : [];

  if (loading) return <LoadingSection />;
  if (error) return <ErrorSection error={error} />;

  return (
    <section className="py-20 bg-black text-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-light mb-6">
            UPCOMING EVENTS
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Immerse yourself in our curated art experiences and connect with the creative community
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {upcomingEvents.map((event, index) => (
            <div key={event.id} className="group cursor-pointer">
              <div className="bg-gray-900 rounded-lg overflow-hidden hover:bg-gray-800 transition-colors duration-300">
                {/* Event Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Date Badge */}
                  <div className="absolute top-4 left-4 bg-white text-black px-3 py-2 rounded">
                    <div className="text-xs font-medium uppercase">{event.month}</div>
                    <div className="text-lg font-bold">{event.day}</div>
                  </div>
                  
                  {/* Status Badge */}
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded text-xs font-medium uppercase ${
                      event.status === 'upcoming' 
                        ? 'bg-green-500 text-white' 
                        : 'bg-yellow-500 text-black'
                    }`}>
                      {event.status}
                    </span>
                  </div>
                </div>

                {/* Event Content */}
                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="text-xl font-medium mb-2">{event.title}</h3>
                    <p className="text-sm text-gray-400">{event.description}</p>
                  </div>

                  {/* Event Details */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-sm text-gray-300">
                      <Calendar size={16} className="mr-3" />
                      {event.date} • {event.time}
                    </div>
                    <div className="flex items-center text-sm text-gray-300">
                      <MapPin size={16} className="mr-3" />
                      {event.location}
                    </div>
                    <div className="flex items-center text-sm text-gray-300">
                      <Users size={16} className="mr-3" />
                      {event.attendees} attending
                    </div>
                  </div>

                  {/* CTA */}
                  <button className="w-full border border-white py-2 text-sm uppercase tracking-wide hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center group">
                    <span>Learn More</span>
                    <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 text-center bg-gray-900 rounded-lg p-8">
          <h3 className="text-2xl font-light mb-4">Stay Updated</h3>
          <p className="text-gray-300 mb-6">Get notified about upcoming events and exclusive previews</p>
          
          <div className="max-w-md mx-auto flex">
            <input 
              type="email" 
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 bg-black border border-gray-700 focus:border-white outline-none text-white"
            />
            <button className="bg-white text-black px-6 py-3 uppercase text-sm tracking-wide hover:bg-gray-200 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;