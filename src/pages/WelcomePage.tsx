
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight, Shield, Zap, Users, CheckCircle } from "lucide-react";

const WelcomePage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  const steps = [
    {
      icon: Shield,
      title: "Welcome to Legal Lens",
      description: "Your trusted partner for AI-powered document verification",
      detail: "Verify Aadhaar cards, PAN cards, and Driving Licenses with 99%+ accuracy"
    },
    {
      icon: Zap,
      title: "Lightning Fast Verification",
      description: "Get instant results in seconds, not minutes",
      detail: "Our advanced OCR technology processes documents in real-time"
    },
    {
      icon: Users,
      title: "Enterprise-Grade Security",
      description: "Your data is protected with bank-level encryption",
      detail: "We follow strict security protocols to keep your information safe"
    }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [currentStep, steps.length]);

  const handleContinue = () => {
    navigate('/pricing');
  };

  const handleSkip = () => {
    navigate('/pricing');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-legal-50 via-white to-legal-100 flex items-center justify-center px-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="h-20 w-20 rounded-3xl bg-gradient-to-br from-legal-600 to-legal-700 flex items-center justify-center shadow-2xl animate-scale-in">
              <Shield className="text-white h-10 w-10" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4 animate-fade-in">
            Welcome to Legal Lens
          </h1>
          <p className="text-xl text-gray-600 animate-fade-in" style={{ animationDelay: '200ms' }}>
            Let's show you what makes us special
          </p>
        </div>

        <div className="relative">
          {/* Progress Bar */}
          <div className="flex justify-center mb-12">
            <div className="flex space-x-2">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 w-16 rounded-full transition-all duration-500 ${
                    index <= currentStep ? 'bg-legal-600' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Feature Steps */}
          <div className="relative h-96 overflow-hidden">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-700 transform ${
                    index === currentStep
                      ? 'translate-x-0 opacity-100'
                      : index < currentStep
                      ? '-translate-x-full opacity-0'
                      : 'translate-x-full opacity-0'
                  }`}
                >
                  <div className="text-center">
                    <div className="flex justify-center mb-8">
                      <div className="h-24 w-24 rounded-2xl bg-legal-100 flex items-center justify-center animate-scale-in">
                        <Icon className="h-12 w-12 text-legal-600" />
                      </div>
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                      {step.title}
                    </h2>
                    <p className="text-xl text-gray-600 mb-6">
                      {step.description}
                    </p>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                      {step.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          <button
            onClick={handleSkip}
            className="px-6 py-3 text-gray-600 hover:text-gray-800 transition-colors duration-300"
          >
            Skip intro
          </button>
          <button
            onClick={handleContinue}
            className="group relative px-8 py-3 bg-gradient-to-r from-legal-600 to-legal-700 text-white rounded-xl font-medium hover:from-legal-700 hover:to-legal-800 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
          >
            <span className="flex items-center">
              Get Started
              <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          </button>
        </div>

        {/* Success Indicators */}
        {currentStep === steps.length - 1 && (
          <div className="mt-12 flex justify-center animate-fade-in">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center space-x-3">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <span className="text-green-800 font-medium">You're all set to start verifying documents!</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WelcomePage;
