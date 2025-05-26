
import React from "react";

interface PasswordStrengthIndicatorProps {
  password: string;
}

const PasswordStrengthIndicator: React.FC<PasswordStrengthIndicatorProps> = ({ password }) => {
  const getPasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
  };

  const passwordStrength = getPasswordStrength(password);

  if (!password) return null;

  return (
    <div className="mt-2 animate-fade-in">
      <div className="flex space-x-1">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className={`h-1 w-full rounded-full transition-colors duration-300 ${
              i < passwordStrength 
                ? passwordStrength < 3 ? 'bg-red-400' : passwordStrength < 4 ? 'bg-yellow-400' : 'bg-green-400'
                : 'bg-gray-200'
            }`}
          />
        ))}
      </div>
      <p className="mt-1 text-xs text-gray-500">
        Password strength: {
          passwordStrength < 3 ? 'Weak' : passwordStrength < 4 ? 'Medium' : 'Strong'
        }
      </p>
    </div>
  );
};

export default PasswordStrengthIndicator;
