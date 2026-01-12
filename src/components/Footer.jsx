import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Brand Section */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Communi<span className="text-blue-500">Serve</span>
          </h2>
          <p className="text-sm leading-relaxed text-gray-400">
            Building stronger neighborhoods by connecting local professionals 
            with those who need a helping hand. Reliable, verified, and local.
          </p>
          <div className="flex space-x-4 pt-2">
            <a href="#" className="hover:text-blue-500 transition-colors"><i className="fab fa-facebook-f"></i></a>
            <a href="#" className="hover:text-blue-500 transition-colors"><i className="fab fa-twitter"></i></a>
            <a href="#" className="hover:text-blue-500 transition-colors"><i className="fab fa-instagram"></i></a>
          </div>
        </div>

        {/* Client Links */}
        <div>
          <h3 className="text-white font-semibold mb-6 text-lg">Find a Service</h3>
          <ul className="space-y-4 text-sm">
            <li><Link to="/" className="hover:text-white transition-colors">Medical Services</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">Watering & Gardening</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">Tutoring & Education</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">Transport & Logistics</Link></li>
          </ul>
        </div>

        {/* Provider Links */}
        <div>
          <h3 className="text-white font-semibold mb-6 text-lg">For Providers</h3>
          <ul className="space-y-4 text-sm">
            <li><Link to="/register" className="hover:text-white transition-colors">Register as Provider</Link></li>
            <li><Link to="/login" className="hover:text-white transition-colors">Manage Bookings</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">Community Standards</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">Safety Tips</Link></li>
          </ul>
        </div>

        {/* Newsletter / Contact */}
        <div>
          <h3 className="text-white font-semibold mb-6 text-lg">Stay Updated</h3>
          <p className="text-sm text-gray-400 mb-4">Get the latest community updates.</p>
          <div className="flex flex-col space-y-2">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-gray-800 border border-gray-700 rounded-md px-4 py-2 text-sm focus:outline-none focus:border-blue-500 transition-colors"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md text-sm font-medium transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 border-t border-gray-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
        <p>&copy; 2025 CommuniServe Platform. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
          <a href="#" className="hover:text-white">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;