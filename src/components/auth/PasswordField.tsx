
import React from "react";
import { Input } from "../ui/input";
import { Eye, EyeOff, CheckCircle, XCircle } from "lucide-react";
import PasswordStrengthIndicator from "./PasswordStrengthIndicator";

interface PasswordFieldProps {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  showPassword: boolean;
  onTogglePassword: () => void;
  error?: string;
  showStrength?: boolean;
  confirmPassword?: string;
  autoComplete?: string;
  required?: boolean;
}

const PasswordField: React.FC<PasswordFieldProps> = ({
  id,
  name,
  label,
  value,
  onChange,
  onFocus,
  onBlur,
  showPassword,
  onTogglePassword,
  error,
  showStrength = false,
  confirmPassword,
  autoComplete = "new-password",
  required = false
}) => {
  const passwordMatch = value && confirmPassword && value === confirmPassword;
  const isConfirmField = name === 'confirmPassword';

  return (
    <div className="group">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <div className="relative">
        <Input
          id={id}
          name={name}
          type={showPassword ? "text" : "password"}
          autoComplete={autoComplete}
          required={required}
          value={value}
          onChange={onChange}
          onFocus={onFocus}
          onBlur={onBlur}
          className={`appearance-none block w-full px-4 py-3 pr-12 border rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-legal-500 focus:border-legal-500 transition-all duration-300 group-hover:border-legal-400 ${
            error ? 'border-red-300' : 'border-gray-300'
          }`}
        />
        <button
          type="button"
          onClick={onTogglePassword}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-300"
        >
          {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
        </button>
        
        {isConfirmField && value && (
          <div className="absolute -right-10 top-1/2 transform -translate-y-1/2">
            {passwordMatch ? (
              <CheckCircle className="h-5 w-5 text-green-500 animate-scale-in" />
            ) : (
              <XCircle className="h-5 w-5 text-red-500 animate-scale-in" />
            )}
          </div>
        )}
      </div>
      
      {showStrength && <PasswordStrengthIndicator password={value} />}
      
      {error && (
        <p className="mt-2 text-sm text-red-600 animate-fade-in">{error}</p>
      )}
    </div>
  );
};

export default PasswordField;
