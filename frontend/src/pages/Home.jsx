import React from 'react';
import HeroSection from '../components/HeroSection';
import WeOfferSection from '../components/WeOfferSection';
import WeAreSection from '../components/WeAreSection';
import CuratorsFirstSection from '../components/CuratorsFirstSection';
import FeaturedArtworks from '../components/FeaturedArtworks';
import EventsSection from '../components/EventsSection';

const Home = () => {
  return (
    <div>
      <HeroSection />
      <WeOfferSection />
      <WeAreSection />
      <CuratorsFirstSection />
      <FeaturedArtworks />
      <EventsSection />
    </div>
  );
};

export default Home;