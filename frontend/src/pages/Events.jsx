import React, { useState } from 'react';
import { useEvents } from '../hooks/useAPI';
import { LoadingSection } from '../components/LoadingSpinner';
import { ErrorSection } from '../components/ErrorMessage';
import { Calendar, MapPin, Users, ArrowRight, Clock, Filter } from 'lucide-react';

const Events = () => {
  const [filterStatus, setFilterStatus] = useState('all');

  const statusOptions = ['all', 'upcoming', 'filling-fast'];
  
  const params = filterStatus === 'all' ? {} : { status: filterStatus };
  const { data: events = [], loading, error, refetch } = useEvents(params);

  if (loading) {
    return (
      <div className="pt-16 bg-black min-h-screen text-white">
        <div className="bg-gray-900 py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-light mb-6">EVENTS</h1>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Immerse yourself in our curated art experiences, connect with artists, and engage with the creative community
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
            EVENTS
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Immerse yourself in our curated art experiences, connect with artists, and engage with the creative community
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Filter Controls */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <Filter size={20} />
            <select 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-gray-900 text-white px-4 py-2 border border-gray-700 focus:border-white outline-none"
            >
              <option value="all">All Events</option>
              <option value="upcoming">Upcoming</option>
              <option value="filling-fast">Filling Fast</option>
            </select>
          </div>

          <p className="text-gray-400">
            {events.length} {events.length === 1 ? 'event' : 'events'} found
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {events.map((event) => (
            <div key={event.id} className="group cursor-pointer">
              <div className="bg-gray-900 rounded-lg overflow-hidden hover:bg-gray-800 transition-colors duration-300 h-full flex flex-col">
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
                      {event.status === 'filling-fast' ? 'Filling Fast' : event.status}
                    </span>
                  </div>
                </div>

                {/* Event Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="mb-4">
                    <h3 className="text-xl font-medium mb-3">{event.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{event.description}</p>
                  </div>

                  {/* Event Details */}
                  <div className="space-y-3 mb-6 flex-1">
                    <div className="flex items-center text-sm text-gray-300">
                      <Calendar size={16} className="mr-3 text-gray-500" />
                      {event.date}
                    </div>
                    <div className="flex items-center text-sm text-gray-300">
                      <Clock size={16} className="mr-3 text-gray-500" />
                      {event.time}
                    </div>
                    <div className="flex items-center text-sm text-gray-300">
                      <MapPin size={16} className="mr-3 text-gray-500" />
                      {event.location}
                    </div>
                    <div className="flex items-center text-sm text-gray-300">
                      <Users size={16} className="mr-3 text-gray-500" />
                      {event.attendees} attending
                    </div>
                  </div>

                  {/* CTA */}
                  <button className="w-full border border-white py-3 text-sm uppercase tracking-wide hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center group/btn">
                    <span>Register Now</span>
                    <ArrowRight size={16} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Event Types */}
        <div className="mb-16">
          <h2 className="text-2xl font-light mb-8 uppercase tracking-wide text-center">Event Types</h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                title: 'Gallery Openings',
                description: 'Exclusive previews of new exhibitions',
                icon: '🎨'
              },
              {
                title: 'Artist Talks',
                description: 'Intimate conversations with creators',
                icon: '💬'
              },
              {
                title: 'Workshops',
                description: 'Hands-on learning experiences',
                icon: '🛠️'
              },
              {
                title: 'Pop-up Shows',
                description: 'Temporary installations and exhibitions',
                icon: '✨'
              }
            ].map((type, index) => (
              <div key={index} className="text-center p-6 bg-gray-900 rounded-lg">
                <div className="text-3xl mb-4">{type.icon}</div>
                <h3 className="text-lg font-medium mb-3">{type.title}</h3>
                <p className="text-sm text-gray-400">{type.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="text-center bg-gray-900 rounded-lg p-12">
          <h3 className="text-3xl font-light mb-6">Never Miss an Event</h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and be the first to know about upcoming exhibitions, artist talks, and exclusive events
          </p>
          
          <div className="max-w-md mx-auto flex">
            <input 
              type="email" 
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 bg-black border border-gray-700 focus:border-white outline-none text-white rounded-l"
            />
            <button className="bg-white text-black px-6 py-3 uppercase text-sm tracking-wide hover:bg-gray-200 transition-colors rounded-r">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Events;