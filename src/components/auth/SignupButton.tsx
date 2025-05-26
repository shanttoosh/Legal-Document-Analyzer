
import React from "react";
import { Shield } from "lucide-react";

interface SignupButtonProps {
  isLoading: boolean;
}

const SignupButton: React.FC<SignupButtonProps> = ({ isLoading }) => {
  return (
    <div>
      <button
        type="submit"
        disabled={isLoading}
        className={`group relative w-full flex justify-center py-3 px-4 border border-transparent rounded-xl text-sm font-medium text-white bg-gradient-to-r from-legal-600 to-legal-700 hover:from-legal-700 hover:to-legal-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-legal-500 transform transition-all duration-300 ${
          isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:scale-105 hover:shadow-xl'
        }`}
      >
        {isLoading ? (
          <>
            <div className="spinner mr-3"></div>
            Creating account...
          </>
        ) : (
          <span className="flex items-center">
            Sign up
            <Shield className="ml-2 h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
          </span>
        )}
      </button>
    </div>
  );
};

export default SignupButton;
