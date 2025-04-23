
import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="h-8 w-8 rounded-full bg-legal-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">L</span>
              </span>
              <span className="ml-2 text-xl font-bold text-gray-900">Legal Lens</span>
            </Link>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-legal-600 px-3 py-2 text-sm font-medium">
              Home
            </Link>
            <Link to="/verify" className="text-gray-700 hover:text-legal-600 px-3 py-2 text-sm font-medium">
              Verify Document
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-legal-600 px-3 py-2 text-sm font-medium">
              About Us
            </Link>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center">
            <button className="bg-legal-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-legal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-legal-500">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
