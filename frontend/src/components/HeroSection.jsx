import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowDown } from 'lucide-react';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&h=800&fit=crop&crop=center',
      title: 'CURATED ART FROM EMERGING TALENT',
      subtitle: 'Art that speaks, at prices that make sense',
      cta: 'EXPLORE ARTWORKS'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=1200&h=800&fit=crop&crop=center',
      title: 'EXPERIENTIAL ART & EVENTS', 
      subtitle: 'Where art meets experience, where creativity finds community',
      cta: 'VIEW EVENTS'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=1200&h=800&fit=crop&crop=center',
      title: 'PREMIUM MERCH & COLLECTIBLES',
      subtitle: 'Exclusive pieces that bridge art and lifestyle',  
      cta: 'SHOP COLLECTION'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-screen overflow-hidden bg-black">
      {/* Background Image */}
      <div className="absolute inset-0">
        <div
          className="w-full h-full bg-cover bg-center transition-all duration-1000 ease-in-out transform"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${slides[currentSlide].image})`
          }}
        />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white px-4 max-w-4xl z-20">
          <div className="mb-8">
            <p className="text-sm md:text-base uppercase tracking-[0.2em] mb-4 opacity-90">
              {slides[currentSlide].title}
            </p>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-light leading-tight mb-6">
              {slides[currentSlide].subtitle}
            </h1>
            <button className="border border-white px-8 py-3 uppercase tracking-wide text-sm hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105">
              {slides[currentSlide].cta}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors duration-200 z-30"
      >
        <ChevronLeft size={40} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors duration-200 z-30"
      >
        <ChevronRight size={40} />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-30">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentSlide === index ? 'bg-white' : 'bg-white/40'
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 right-6 text-white text-sm uppercase tracking-wide z-30">
        <div className="flex items-center space-x-2">
          <span>Navigate to next section</span>
          <ArrowDown size={16} className="animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;