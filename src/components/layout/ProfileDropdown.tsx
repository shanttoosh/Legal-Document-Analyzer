
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { User, LogOut, Settings } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";

interface ProfileDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onSignOut: () => void;
}

const ProfileDropdown: React.FC<ProfileDropdownProps> = ({ isOpen, onClose, onSignOut }) => {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { profile, user } = useAuth();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      ref={dropdownRef}
      className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200"
    >
      <div className="px-4 py-2 border-b border-gray-100">
        <p className="text-sm font-medium text-gray-900">
          {profile?.first_name || user?.email?.split('@')[0] || 'User'}
        </p>
        <p className="text-sm text-gray-500">{user?.email}</p>
      </div>
      <Link
        to="/dashboard"
        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
        onClick={onClose}
      >
        <div className="flex items-center">
          <Settings className="h-4 w-4 mr-2" />
          Dashboard
        </div>
      </Link>
      <button
        onClick={onSignOut}
        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
      >
        <div className="flex items-center">
          <LogOut className="h-4 w-4 mr-2" />
          Sign Out
        </div>
      </button>
    </div>
  );
};

export default ProfileDropdown;
