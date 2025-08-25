import React, { useState } from 'react';
import { Instagram, Twitter, Facebook, Mail, MapPin, Phone } from 'lucide-react';
import api from '../services/api';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [newsletterMessage, setNewsletterMessage] = useState('');

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setNewsletterLoading(true);
    setNewsletterMessage('');

    try {
      await api.newsletter.subscribe({ email });
      setNewsletterMessage('Successfully subscribed to newsletter!');
      setEmail('');
    } catch (error) {
      setNewsletterMessage(error.response?.data?.detail || 'Subscription failed. Please try again.');
    } finally {
      setNewsletterLoading(false);
    }
  };
  return (
    <footer className="bg-black text-white py-16">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mb-12">
          {/* Brand Column */}
          <div>
            <img 
              src="https://customer-assets.emergentagent.com/job_acac8749-a44e-496b-b7c4-f7b0f3bff155/artifacts/psissidu_SUA_Logo_KOMP_Claim_White.png" 
              alt="SUPERARKET" 
              className="h-12 w-auto mb-6"
            />
            <p className="text-gray-400 mb-6 leading-relaxed">
              Promoting emerging talent, powered by established artists, collaborating with independent galleries worldwide.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-medium uppercase tracking-wide mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="/artworks" className="text-gray-400 hover:text-white transition-colors">All Artworks</a></li>
              <li><a href="/collections" className="text-gray-400 hover:text-white transition-colors">Collections</a></li>
              <li><a href="/events" className="text-gray-400 hover:text-white transition-colors">Events</a></li>
              <li><a href="/about" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="/artists" className="text-gray-400 hover:text-white transition-colors">Artists</a></li>
              <li><a href="/curators" className="text-gray-400 hover:text-white transition-colors">Curators</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-medium uppercase tracking-wide mb-6">Support</h4>
            <ul className="space-y-3">
              <li><a href="/help" className="text-gray-400 hover:text-white transition-colors">Help Center</a></li>
              <li><a href="/shipping" className="text-gray-400 hover:text-white transition-colors">Shipping Info</a></li>
              <li><a href="/returns" className="text-gray-400 hover:text-white transition-colors">Returns</a></li>
              <li><a href="/sizing" className="text-gray-400 hover:text-white transition-colors">Sizing Guide</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="/faq" className="text-gray-400 hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-medium uppercase tracking-wide mb-6">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-start">
                <MapPin size={16} className="mr-3 mt-1 text-gray-400" />
                <div className="text-gray-400">
                  <p>123 Art District</p>
                  <p>Creative Quarter</p>
                  <p>New York, NY 10001</p>
                </div>
              </div>
              <div className="flex items-center">
                <Phone size={16} className="mr-3 text-gray-400" />
                <span className="text-gray-400">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <Mail size={16} className="mr-3 text-gray-400" />
                <span className="text-gray-400">hello@superarket.art</span>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          <div className="text-center">
            <h4 className="text-xl font-light mb-4">Join Our Community</h4>
            <p className="text-gray-400 mb-6">Be the first to discover new artists and exclusive events</p>
            
            <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto">
              <div className="flex">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 bg-gray-900 border border-gray-700 focus:border-white outline-none text-white rounded-l"
                  required
                />
                <button 
                  type="submit"
                  disabled={newsletterLoading}
                  className="bg-white text-black px-6 py-3 uppercase text-sm tracking-wide hover:bg-gray-200 transition-colors rounded-r disabled:opacity-50"
                >
                  {newsletterLoading ? 'Subscribing...' : 'Subscribe'}
                </button>
              </div>
              {newsletterMessage && (
                <p className={`text-sm mt-2 ${newsletterMessage.includes('Successfully') ? 'text-green-400' : 'text-red-400'}`}>
                  {newsletterMessage}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p>&copy; 2025 SUPERARKET. All rights reserved.</p>
            <div className="flex space-x-6">
              <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="/terms" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="/cookies" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;