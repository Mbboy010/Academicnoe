import React from 'react';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">Future Minds Academy</h3>
            <p className="text-sm leading-relaxed text-slate-400">
              Empowering the next generation of leaders through excellence in education, innovation, and character development.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-yellow-500 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-yellow-500 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-yellow-500 transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about" className="hover:text-yellow-500 transition-colors">About Us</Link></li>
              <li><Link to="/academics" className="hover:text-yellow-500 transition-colors">Academics</Link></li>
              <li><Link to="/admissions" className="hover:text-yellow-500 transition-colors">Admissions</Link></li>
              <li><Link to="/portal" className="hover:text-yellow-500 transition-colors">Student Portal</Link></li>
            </ul>
          </div>

          {/* Academics */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Departments</h4>
            <ul className="space-y-3 text-sm">
              <li>Science & Technology</li>
              <li>Mathematics</li>
              <li>Arts & Humanities</li>
              <li>Physical Education</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin size={18} className="mr-3 text-yellow-500 flex-shrink-0 mt-0.5" />
                <span>123 Scholar Way, Knowledge City, ED 90210</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-3 text-yellow-500 flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-3 text-yellow-500 flex-shrink-0" />
                <span>admissions@futureminds.edu</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Future Minds Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;