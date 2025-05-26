
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import SignupHeader from "./SignupHeader";
import FormField from "./FormField";
import UserTypeSelect from "./UserTypeSelect";
import PasswordField from "./PasswordField";
import TermsCheckbox from "./TermsCheckbox";
import SignupButton from "./SignupButton";

const SignupForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: 'individual',
    agreeToTerms: false
  });
  
  const [passwordError, setPasswordError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [fieldFocus, setFieldFocus] = useState<string | null>(null);
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;
    
    setFormData(prevState => ({
      ...prevState,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear password error when user makes changes
    if (name === 'password' || name === 'confirmPassword') {
      setPasswordError('');
    }
  };

  const validatePasswords = () => {
    if (formData.password !== formData.confirmPassword) {
      setPasswordError('Passwords do not match');
      return false;
    }
    
    if (formData.password.length < 8) {
      setPasswordError('Password must be at least 8 characters');
      return false;
    }
    
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validatePasswords()) {
      return;
    }

    if (!formData.agreeToTerms) {
      toast({
        title: "Error",
        description: "Please agree to the terms and conditions",
        variant: "destructive"
      });
      return;
    }
    
    setIsLoading(true);
    
    try {
      await signUp(formData.email, formData.password);
      // Success is handled in AuthContext with toast
    } catch (error: any) {
      // Error is handled in AuthContext with toast
      console.error('Signup error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-legal-50/30">
      <SignupHeader />

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md animate-fade-in" style={{ animationDelay: '200ms' }}>
        <div className="bg-white/80 backdrop-blur-sm py-8 px-4 shadow-xl border border-white/20 sm:rounded-2xl sm:px-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-6">
              <FormField
                id="name"
                name="name"
                label="Full Name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                onFocus={() => setFieldFocus('name')}
                onBlur={() => setFieldFocus(null)}
                required
                autoComplete="name"
                helpText="Enter your full legal name"
                fieldFocus={fieldFocus}
              />

              <FormField
                id="email"
                name="email"
                label="Email address"
                type="email"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => setFieldFocus('email')}
                onBlur={() => setFieldFocus(null)}
                required
                autoComplete="email"
                helpText="We'll use this for account verification"
                fieldFocus={fieldFocus}
              />

              <UserTypeSelect
                value={formData.userType}
                onChange={handleChange}
              />

              <PasswordField
                id="password"
                name="password"
                label="Password"
                value={formData.password}
                onChange={handleChange}
                onFocus={() => setFieldFocus('password')}
                onBlur={() => setFieldFocus(null)}
                showPassword={showPassword}
                onTogglePassword={() => setShowPassword(!showPassword)}
                error={passwordError}
                showStrength={true}
                required
                autoComplete="new-password"
              />

              <PasswordField
                id="confirmPassword"
                name="confirmPassword"
                label="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                showPassword={showConfirmPassword}
                onTogglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
                error={passwordError}
                confirmPassword={formData.password}
                required
                autoComplete="new-password"
              />

              <TermsCheckbox
                checked={formData.agreeToTerms}
                onChange={handleChange}
              />

              <SignupButton isLoading={isLoading} />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignupForm;
