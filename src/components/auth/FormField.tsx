
import React from "react";
import { Input } from "../ui/input";

interface FormFieldProps {
  id: string;
  name: string;
  label: string;
  type: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  required?: boolean;
  autoComplete?: string;
  helpText?: string;
  fieldFocus?: string | null;
}

const FormField: React.FC<FormFieldProps> = ({
  id,
  name,
  label,
  type,
  value,
  onChange,
  onFocus,
  onBlur,
  required = false,
  autoComplete,
  helpText,
  fieldFocus
}) => {
  return (
    <div className="group">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <div className="relative">
        <Input
          id={id}
          name={name}
          type={type}
          autoComplete={autoComplete}
          required={required}
          value={value}
          onChange={onChange}
          onFocus={onFocus}
          onBlur={onBlur}
          className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-legal-500 focus:border-legal-500 transition-all duration-300 group-hover:border-legal-400"
        />
        {fieldFocus === name && helpText && (
          <div className="absolute -bottom-6 left-0 text-xs text-legal-600 animate-fade-in">
            {helpText}
          </div>
        )}
      </div>
    </div>
  );
};

export default FormField;
