import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, User } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import ProfileDropdown from "./ProfileDropdown";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const { user, signOut, profile } = useAuth();
  const navigate = useNavigate();

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleSignOut = async () => {
    await signOut();
    setProfileDropdownOpen(false);
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <img 
                src="/lovable-uploads/30f77999-f05f-41b0-b2f6-4df6dd043e06.png" 
                alt="Legal Lens Logo" 
                className="h-12 w-auto object-contain"
              />
              <span className="ml-2 text-xl font-bold text-gray-900">Legal Lens</span>
            </Link>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-4">
            <Link to="/" className="text-gray-700 hover:text-legal-600 px-3 py-2 text-sm font-medium">
              Home
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-legal-600 px-3 py-2 text-sm font-medium">
              About Us
            </Link>
            <Link to="/how-it-works" className="text-gray-700 hover:text-legal-600 px-3 py-2 text-sm font-medium">
              How it Works
            </Link>
            <Link to="/verify" className="text-gray-700 hover:text-legal-600 px-3 py-2 text-sm font-medium">
              Verify Docs
            </Link>
            <Link to="/bulk-verify" className="text-gray-700 hover:text-legal-600 px-3 py-2 text-sm font-medium">
              Bulk Verify
            </Link>
            <Link to="/pricing" className="text-gray-700 hover:text-legal-600 px-3 py-2 text-sm font-medium">
              Pricing & Plans
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-legal-600 px-3 py-2 text-sm font-medium">
              Contact Us
            </Link>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-2">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center space-x-2 text-gray-700 hover:text-legal-600 px-3 py-2 text-sm font-medium"
                >
                  <User className="h-5 w-5" />
                  <span>{profile?.first_name || user.email?.split('@')[0] || 'User'}</span>
                </button>
                
                <ProfileDropdown
                  isOpen={profileDropdownOpen}
                  onClose={() => setProfileDropdownOpen(false)}
                  onSignOut={handleSignOut}
                />
              </div>
            ) : (
              <>
                <Link to="/login" className="text-legal-600 hover:text-legal-700 px-3 py-2 text-sm font-medium">
                  Login
                </Link>
                <Link to="/signup" className="bg-legal-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-legal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-legal-500">
                  Sign Up
                </Link>
              </>
            )}
          </div>
          <div className="flex items-center sm:hidden">
            <button
              onClick={toggleMobileMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-legal-500"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden">
          <div className="pt-2 pb-3 space-y-1">
            <Link
              to="/"
              className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-legal-300 hover:text-gray-800"
              onClick={toggleMobileMenu}
            >
              Home
            </Link>
            <Link
              to="/about"
              className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-legal-300 hover:text-gray-800"
              onClick={toggleMobileMenu}
            >
              About Us
            </Link>
            <Link
              to="/how-it-works"
              className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-legal-300 hover:text-gray-800"
              onClick={toggleMobileMenu}
            >
              How it Works
            </Link>
            <Link
              to="/verify"
              className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-legal-300 hover:text-gray-800"
              onClick={toggleMobileMenu}
            >
              Verify Docs
            </Link>
            <Link
              to="/bulk-verify"
              className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-legal-300 hover:text-gray-800"
              onClick={toggleMobileMenu}
            >
              Bulk Verify
            </Link>
            <Link
              to="/pricing"
              className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-legal-300 hover:text-gray-800"
              onClick={toggleMobileMenu}
            >
              Pricing & Plans
            </Link>
            <Link
              to="/contact"
              className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-legal-300 hover:text-gray-800"
              onClick={toggleMobileMenu}
            >
              Contact Us
            </Link>
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-legal-300 hover:text-gray-800"
                  onClick={toggleMobileMenu}
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    handleSignOut();
                    toggleMobileMenu();
                  }}
                  className="block w-full text-left pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-legal-300 hover:text-gray-800"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-legal-600 hover:bg-gray-50 hover:border-legal-300 hover:text-legal-700"
                  onClick={toggleMobileMenu}
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="block pl-3 pr-4 py-2 border-l-4 border-legal-600 bg-legal-50 text-base font-medium text-legal-700"
                  onClick={toggleMobileMenu}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
