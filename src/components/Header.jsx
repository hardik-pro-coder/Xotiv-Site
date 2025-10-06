import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import logo from '../assets/logo.png'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-12 h-12">
              <img src={logo} alt="" />
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              About us
            </a>
            <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              Services
            </a>
            <a href="#careers" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              Careers
            </a>
            <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              Contact Us
            </a>
            <button className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all">
              Get A Free Quote
            </button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3">
            <a href="#about" className="block text-gray-700 hover:text-blue-600 transition-colors font-medium">
              About us
            </a>
            <a href="#services" className="block text-gray-700 hover:text-blue-600 transition-colors font-medium">
              Services
            </a>
            <a href="#careers" className="block text-gray-700 hover:text-blue-600 transition-colors font-medium">
              Careers
            </a>
            <a href="#contact" className="block text-gray-700 hover:text-blue-600 transition-colors font-medium">
              Contact Us
            </a>
            <button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-2.5 rounded-lg font-medium">
              Get A Free Quote
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}