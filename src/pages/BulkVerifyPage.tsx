
import React from "react";
import Layout from "../components/layout/Layout";
import BulkVerification from "../components/verify/BulkVerification";
import { useAuth } from "../contexts/AuthContext";
import { Link } from "react-router-dom";
import { Crown, Shield } from "lucide-react";

const BulkVerifyPage: React.FC = () => {
  const { user, isAdmin } = useAuth();

  // Show upgrade prompt for non-pro users (admin always has access)
  if (user && !isAdmin) {
    return (
      <Layout>
        <div className="min-h-screen bg-gray-50 py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <Crown className="mx-auto h-16 w-16 text-yellow-500 mb-4" />
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Bulk Verification - Pro Feature
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Bulk document verification is available for Pro users only. 
                Upgrade your plan to process multiple documents at once.
              </p>
              <div className="bg-white rounded-lg shadow-md p-8 mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Pro Features Include:</h3>
                <ul className="text-left space-y-3 text-gray-600">
                  <li className="flex items-center">
                    <Shield className="h-5 w-5 text-green-500 mr-3" />
                    Bulk document verification (up to 100 files at once)
                  </li>
                  <li className="flex items-center">
                    <Shield className="h-5 w-5 text-green-500 mr-3" />
                    Priority processing and faster results
                  </li>
                  <li className="flex items-center">
                    <Shield className="h-5 w-5 text-green-500 mr-3" />
                    Detailed verification reports and analytics
                  </li>
                  <li className="flex items-center">
                    <Shield className="h-5 w-5 text-green-500 mr-3" />
                    API access for integration
                  </li>
                  <li className="flex items-center">
                    <Shield className="h-5 w-5 text-green-500 mr-3" />
                    24/7 priority support
                  </li>
                </ul>
              </div>
              <div className="space-x-4">
                <Link
                  to="/pricing"
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-legal-600 hover:bg-legal-700"
                >
                  Upgrade to Pro
                </Link>
                <Link
                  to="/verify"
                  className="inline-flex items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                >
                  Single Document Verification
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  // Show login prompt for non-authenticated users
  if (!user) {
    return (
      <Layout>
        <div className="min-h-screen bg-gray-50 py-12">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Shield className="mx-auto h-16 w-16 text-legal-600 mb-4" />
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Sign In Required
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Please sign in to access bulk document verification.
            </p>
            <div className="space-x-4">
              <Link
                to="/login"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-legal-600 hover:bg-legal-700"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                Create Account
              </Link>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  // Show bulk verification for admin users
  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <BulkVerification />
        </div>
      </div>
    </Layout>
  );
};

export default BulkVerifyPage;
