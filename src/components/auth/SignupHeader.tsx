
import React from "react";
import { Link } from "react-router-dom";
import { Shield } from "lucide-react";

const SignupHeader: React.FC = () => {
  return (
    <div className="sm:mx-auto sm:w-full sm:max-w-md animate-fade-in">
      <div className="flex justify-center">
        <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-legal-600 to-legal-700 flex items-center justify-center shadow-lg hover:scale-105 transition-transform duration-300">
          <Shield className="text-white h-8 w-8" />
        </div>
      </div>
      <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
        Create a new account
      </h2>
      <p className="mt-2 text-center text-sm text-gray-600">
        Or{' '}
        <Link to="/login" className="font-medium text-legal-600 hover:text-legal-500 transition-colors duration-300">
          sign in to your existing account
        </Link>
      </p>
    </div>
  );
};

export default SignupHeader;
