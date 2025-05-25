
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Turnstile } from '@marsidev/react-turnstile';
import { Input } from "../../components/ui/input";
import { useAuth } from "../../contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Eye, EyeOff, CheckCircle, XCircle, Shield } from "lucide-react";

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
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [captchaError, setCaptchaError] = useState<string | null>(null);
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

  const getPasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
  };

  const passwordStrength = getPasswordStrength(formData.password);
  const passwordMatch = formData.password && formData.confirmPassword && formData.password === formData.confirmPassword;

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

    if (!captchaToken) {
      toast({
        title: "Error",
        description: "Please complete the captcha verification",
        variant: "destructive"
      });
      return;
    }
    
    setIsLoading(true);
    
    try {
      await signUp(formData.email, formData.password, captchaToken);
      // Redirect to home page after successful signup
      navigate('/');
    } catch (error) {
      // Error is handled in AuthContext
      // Reset captcha on error
      setCaptchaToken(null);
      setCaptchaError("Please try the captcha again");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCaptchaSuccess = (token: string) => {
    setCaptchaToken(token);
    setCaptchaError(null);
    console.log('Captcha success:', token);
  };

  const handleCaptchaError = () => {
    setCaptchaToken(null);
    setCaptchaError("Captcha failed to load. Please refresh the page and try again.");
    console.error('Captcha error occurred');
  };

  const handleCaptchaExpire = () => {
    setCaptchaToken(null);
    setCaptchaError("Captcha expired. Please complete it again.");
    console.log('Captcha expired');
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-legal-50/30">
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

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md animate-fade-in" style={{ animationDelay: '200ms' }}>
        <div className="bg-white/80 backdrop-blur-sm py-8 px-4 shadow-xl border border-white/20 sm:rounded-2xl sm:px-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-6">
              <div className="group">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFieldFocus('name')}
                    onBlur={() => setFieldFocus(null)}
                    className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-legal-500 focus:border-legal-500 transition-all duration-300 group-hover:border-legal-400"
                  />
                  {fieldFocus === 'name' && (
                    <div className="absolute -bottom-6 left-0 text-xs text-legal-600 animate-fade-in">
                      Enter your full legal name
                    </div>
                  )}
                </div>
              </div>

              <div className="group">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email address
                </label>
                <div className="relative">
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFieldFocus('email')}
                    onBlur={() => setFieldFocus(null)}
                    className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-legal-500 focus:border-legal-500 transition-all duration-300 group-hover:border-legal-400"
                  />
                  {fieldFocus === 'email' && (
                    <div className="absolute -bottom-6 left-0 text-xs text-legal-600 animate-fade-in">
                      We'll use this for account verification
                    </div>
                  )}
                </div>
              </div>

              <div className="group">
                <label htmlFor="userType" className="block text-sm font-medium text-gray-700 mb-2">
                  Account Type
                </label>
                <select
                  id="userType"
                  name="userType"
                  value={formData.userType}
                  onChange={handleChange}
                  className="block w-full px-4 py-3 text-base border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-legal-500 focus:border-legal-500 transition-all duration-300 hover:border-legal-400"
                >
                  <option value="individual">Individual / Business</option>
                  <option value="government">Government Staff</option>
                </select>
              </div>

              <div className="group">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    onFocus={() => setFieldFocus('password')}
                    onBlur={() => setFieldFocus(null)}
                    className={`appearance-none block w-full px-4 py-3 pr-12 border rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-legal-500 focus:border-legal-500 transition-all duration-300 group-hover:border-legal-400 ${
                      passwordError ? 'border-red-300' : 'border-gray-300'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-300"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                
                {formData.password && (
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
                )}
              </div>

              <div className="group">
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`appearance-none block w-full px-4 py-3 pr-12 border rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-legal-500 focus:border-legal-500 transition-all duration-300 group-hover:border-legal-400 ${
                      passwordError ? 'border-red-300' : 'border-gray-300'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-300"
                  >
                    {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                  
                  {formData.confirmPassword && (
                    <div className="absolute -right-10 top-1/2 transform -translate-y-1/2">
                      {passwordMatch ? (
                        <CheckCircle className="h-5 w-5 text-green-500 animate-scale-in" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-500 animate-scale-in" />
                      )}
                    </div>
                  )}
                </div>
                {passwordError && (
                  <p className="mt-2 text-sm text-red-600 animate-fade-in">{passwordError}</p>
                )}
              </div>

              <div className="flex items-start space-x-3 group">
                <input
                  id="terms"
                  name="agreeToTerms"
                  type="checkbox"
                  checked={formData.agreeToTerms}
                  onChange={handleChange}
                  required
                  className="h-4 w-4 mt-1 text-legal-600 focus:ring-legal-500 border-gray-300 rounded transition-colors duration-300"
                />
                <label htmlFor="terms" className="text-sm text-gray-900 leading-relaxed">
                  I agree to the{' '}
                  <a href="#" className="text-legal-600 hover:text-legal-500 transition-colors duration-300 underline">
                    Terms and Conditions
                  </a>
                  {' '}and{' '}
                  <a href="#" className="text-legal-600 hover:text-legal-500 transition-colors duration-300 underline">
                    Privacy Policy
                  </a>
                </label>
              </div>

              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">
                  Security Verification
                </label>
                <div className="flex justify-center p-6 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50 hover:border-legal-300 transition-colors duration-300">
                  <Turnstile
                    siteKey={import.meta.env.PROD ? "YOUR_ACTUAL_SITE_KEY_HERE" : "1x00000000000000000000AA"}
                    onSuccess={handleCaptchaSuccess}
                    onError={handleCaptchaError}
                    onExpire={handleCaptchaExpire}
                  />
                </div>
                {captchaError && (
                  <p className="text-sm text-red-600 animate-fade-in">{captchaError}</p>
                )}
                {captchaToken && (
                  <p className="text-sm text-green-600 flex items-center animate-fade-in">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Security verification completed
                  </p>
                )}
              </div>

              <div>
                <button
                  type="submit"
                  disabled={isLoading || !captchaToken}
                  className={`group relative w-full flex justify-center py-3 px-4 border border-transparent rounded-xl text-sm font-medium text-white bg-gradient-to-r from-legal-600 to-legal-700 hover:from-legal-700 hover:to-legal-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-legal-500 transform transition-all duration-300 ${
                    (isLoading || !captchaToken) ? 'opacity-70 cursor-not-allowed' : 'hover:scale-105 hover:shadow-xl'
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
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignupForm;
