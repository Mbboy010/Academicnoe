import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, GraduationCap } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Academics', path: '/academics' },
    { name: 'Admissions', path: '/admissions' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-blue-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="bg-yellow-500 p-2 rounded-lg group-hover:bg-yellow-400 transition-colors">
              <GraduationCap className="h-8 w-8 text-blue-900" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl tracking-tight">Future Minds</span>
              <span className="text-xs text-blue-200 uppercase tracking-widest">Academy</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors duration-200 hover:text-yellow-400 ${
                  isActive(link.path) ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-blue-100'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/portal"
              className="bg-yellow-500 hover:bg-yellow-400 text-blue-900 px-5 py-2 rounded-full font-semibold text-sm transition-all transform hover:scale-105 shadow-md"
            >
              Student Portal
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-blue-100 hover:text-white focus:outline-none"
            >
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-blue-800 border-t border-blue-700">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive(link.path)
                    ? 'bg-blue-900 text-yellow-400'
                    : 'text-blue-100 hover:bg-blue-700 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/portal"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center mt-4 px-3 py-3 bg-yellow-500 text-blue-900 font-bold rounded-md hover:bg-yellow-400"
            >
              Student Portal
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;