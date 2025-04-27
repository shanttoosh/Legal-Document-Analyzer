
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FileText, User, Settings, LogOut, Calendar, List, Home } from "lucide-react";
import VerificationHistory from "./VerificationHistory";
import UserProfile from "./UserProfile";
import BulkVerification from "../verify/BulkVerification";

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState("history");
  const navigate = useNavigate();

  const handleLogout = () => {
    // Here you would typically handle logout with a backend
    console.log("User logged out");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-md h-screen">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center">
              <span className="h-8 w-8 rounded-full bg-legal-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">L</span>
              </span>
              <span className="ml-2 text-lg font-bold text-gray-900">Legal Lens</span>
            </div>
          </div>
          <div className="py-4">
            <Link
              to="/"
              className="w-full flex items-center px-4 py-2 text-sm font-medium text-gray-600 hover:text-legal-600 hover:bg-gray-50"
            >
              <Home className="mr-3 h-5 w-5" />
              Home
            </Link>
            <button 
              onClick={() => setActiveTab("history")} 
              className={`w-full flex items-center px-4 py-2 text-sm font-medium ${
                activeTab === "history" 
                  ? "text-legal-600 bg-legal-50" 
                  : "text-gray-600 hover:text-legal-600 hover:bg-gray-50"
              }`}
            >
              <List className="mr-3 h-5 w-5" />
              Verification History
            </button>
            <button 
              onClick={() => setActiveTab("bulk")} 
              className={`w-full flex items-center px-4 py-2 text-sm font-medium ${
                activeTab === "bulk" 
                  ? "text-legal-600 bg-legal-50" 
                  : "text-gray-600 hover:text-legal-600 hover:bg-gray-50"
              }`}
            >
              <FileText className="mr-3 h-5 w-5" />
              Bulk Verification
            </button>
            <button 
              onClick={() => setActiveTab("profile")} 
              className={`w-full flex items-center px-4 py-2 text-sm font-medium ${
                activeTab === "profile" 
                  ? "text-legal-600 bg-legal-50" 
                  : "text-gray-600 hover:text-legal-600 hover:bg-gray-50"
              }`}
            >
              <User className="mr-3 h-5 w-5" />
              My Profile
            </button>
            <button 
              onClick={() => setActiveTab("settings")} 
              className={`w-full flex items-center px-4 py-2 text-sm font-medium ${
                activeTab === "settings" 
                  ? "text-legal-600 bg-legal-50" 
                  : "text-gray-600 hover:text-legal-600 hover:bg-gray-50"
              }`}
            >
              <Settings className="mr-3 h-5 w-5" />
              Settings
            </button>
            <hr className="my-4 border-gray-200" />
            <button 
              onClick={handleLogout}
              className="w-full flex items-center px-4 py-2 text-sm font-medium text-gray-600 hover:text-legal-600 hover:bg-gray-50"
            >
              <LogOut className="mr-3 h-5 w-5" />
              Logout
            </button>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 p-8">
          {activeTab === "history" && <VerificationHistory />}
          {activeTab === "bulk" && <BulkVerification />}
          {activeTab === "profile" && <UserProfile />}
          {activeTab === "settings" && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Settings</h2>
              <div className="bg-white shadow overflow-hidden sm:rounded-lg p-6">
                <p className="text-gray-500">Settings interface coming soon...</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
