import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Search, ShoppingBag, User } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-white/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img 
              src="https://customer-assets.emergentagent.com/job_acac8749-a44e-496b-b7c4-f7b0f3bff155/artifacts/psissidu_SUA_Logo_KOMP_Claim_White.png" 
              alt="SUPERARKET" 
              className="h-8 md:h-10 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/artworks" 
              className="text-white hover:text-gray-300 transition-colors duration-200 text-sm font-medium uppercase tracking-wide"
            >
              ALL ARTWORKS
            </Link>
            <Link 
              to="/collections" 
              className="text-white hover:text-gray-300 transition-colors duration-200 text-sm font-medium uppercase tracking-wide"
            >
              COLLECTIONS
            </Link>
            <Link 
              to="/events" 
              className="text-white hover:text-gray-300 transition-colors duration-200 text-sm font-medium uppercase tracking-wide"
            >
              EVENTS
            </Link>
            <Link 
              to="/about" 
              className="text-white hover:text-gray-300 transition-colors duration-200 text-sm font-medium uppercase tracking-wide"
            >
              ABOUT
            </Link>
          </nav>

          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            <button className="text-white hover:text-gray-300 transition-colors duration-200">
              <Search size={20} />
            </button>
            <button className="text-white hover:text-gray-300 transition-colors duration-200">
              <User size={20} />
            </button>
            <button className="text-white hover:text-gray-300 transition-colors duration-200">
              <ShoppingBag size={20} />
            </button>
            
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white hover:text-gray-300 transition-colors duration-200"
              onClick={toggleMenu}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-sm border-t border-white/10">
            <nav className="flex flex-col space-y-4 py-4">
              <Link 
                to="/artworks" 
                className="text-white hover:text-gray-300 transition-colors duration-200 text-sm font-medium uppercase tracking-wide"
                onClick={() => setIsMenuOpen(false)}
              >
                ALL ARTWORKS
              </Link>
              <Link 
                to="/collections" 
                className="text-white hover:text-gray-300 transition-colors duration-200 text-sm font-medium uppercase tracking-wide"
                onClick={() => setIsMenuOpen(false)}
              >
                COLLECTIONS
              </Link>
              <Link 
                to="/events" 
                className="text-white hover:text-gray-300 transition-colors duration-200 text-sm font-medium uppercase tracking-wide"
                onClick={() => setIsMenuOpen(false)}
              >
                EVENTS
              </Link>
              <Link 
                to="/about" 
                className="text-white hover:text-gray-300 transition-colors duration-200 text-sm font-medium uppercase tracking-wide"
                onClick={() => setIsMenuOpen(false)}
              >
                ABOUT
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;