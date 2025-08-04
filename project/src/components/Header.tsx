import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-black/95 backdrop-blur-sm' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center">
              <span className="text-black font-bold text-xl">Z</span>
            </div>
            <div>
              <h1 className="text-white font-bold text-xl tracking-wider">ZETT DETAILING</h1>
              <p className="text-gray-400 text-xs">Premium Auto Care</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-white hover:text-yellow-400 transition-colors font-medium">Home</a>
            <a href="#services" className="text-white hover:text-yellow-400 transition-colors font-medium">Services</a>
            <a href="#packages" className="text-white hover:text-yellow-400 transition-colors font-medium">Packages</a>
            <a href="#gallery" className="text-white hover:text-yellow-400 transition-colors font-medium">Gallery</a>
            <a href="#contact" className="text-white hover:text-yellow-400 transition-colors font-medium">Contact</a>
          </nav>

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-gray-300">
              <Phone className="w-4 h-4" />
              <span className="text-sm">+40 123 456 789</span>
            </div>
            <button className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-2 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/25">
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-800">
            <nav className="flex flex-col space-y-4 mt-4">
              <a href="#home" className="text-white hover:text-yellow-400 transition-colors">Home</a>
              <a href="#services" className="text-white hover:text-yellow-400 transition-colors">Services</a>
              <a href="#packages" className="text-white hover:text-yellow-400 transition-colors">Packages</a>
              <a href="#gallery" className="text-white hover:text-yellow-400 transition-colors">Gallery</a>
              <a href="#contact" className="text-white hover:text-yellow-400 transition-colors">Contact</a>
              <button className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold transition-colors w-full mt-4">
                Book Now
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;