
import React from "react";
import { Link } from "react-router-dom";

interface TermsCheckboxProps {
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const TermsCheckbox: React.FC<TermsCheckboxProps> = ({ checked, onChange }) => {
  return (
    <div className="flex items-start space-x-3 group">
      <input
        id="terms"
        name="agreeToTerms"
        type="checkbox"
        checked={checked}
        onChange={onChange}
        required
        className="h-4 w-4 mt-1 text-legal-600 focus:ring-legal-500 border-gray-300 rounded transition-colors duration-300"
      />
      <label htmlFor="terms" className="text-sm text-gray-900 leading-relaxed">
        I agree to the{' '}
        <Link to="/terms-of-service" className="text-legal-600 hover:text-legal-500 transition-colors duration-300 underline">
          Terms and Conditions
        </Link>
        {' '}and{' '}
        <Link to="/privacy-policy" className="text-legal-600 hover:text-legal-500 transition-colors duration-300 underline">
          Privacy Policy
        </Link>
      </label>
    </div>
  );
};

export default TermsCheckbox;
