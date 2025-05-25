
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Shield, CheckCircle, Zap } from "lucide-react";

const Hero = () => {
  return (
    <div className="relative bg-gradient-to-br from-white via-legal-50/30 to-legal-100/50 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-legal-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 -left-32 w-60 h-60 bg-legal-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
          <div className="animate-fade-in">
            {/* Trust indicators */}
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full border border-legal-200/50">
                <Shield className="w-4 h-4 text-legal-600" />
                <span className="text-sm font-medium text-legal-700">Bank-grade Security</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full border border-legal-200/50">
                <Zap className="w-4 h-4 text-legal-600" />
                <span className="text-sm font-medium text-legal-700">Instant Results</span>
              </div>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl">
              <span className="block">Document Verification</span>
              <span className="block text-legal-600 gradient-heading">Made Simple and Secure</span>
            </h1>
            <p className="mt-6 text-xl text-gray-500 max-w-3xl leading-relaxed">
              Legal Lens uses advanced AI and OCR technology to verify the authenticity of your confidential documents like Aadhaar cards, passports, and more - keeping your data safe and secure.
            </p>

            {/* Key benefits */}
            <div className="mt-8 space-y-3">
              {[
                "99.8% accuracy rate",
                "Results in under 10 seconds", 
                "GDPR & SOC2 compliant"
              ].map((benefit, index) => (
                <div key={benefit} className="flex items-center space-x-3 animate-fade-in" style={{ animationDelay: `${index * 200}ms` }}>
                  <CheckCircle className="w-5 h-5 text-legal-600" />
                  <span className="text-gray-700 font-medium">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                to="/verify"
                className="group relative overflow-hidden bg-legal-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:bg-legal-700 hover:scale-105 hover:shadow-xl hover:shadow-legal-600/25 flex items-center justify-center"
              >
                <span className="relative z-10 flex items-center">
                  Verify Document Now
                  <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-legal-600 to-legal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
              <Link
                to="/about"
                className="group border-2 border-legal-200 text-legal-700 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:border-legal-300 hover:bg-legal-50 hover:scale-105 flex items-center justify-center"
              >
                Learn More
                <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="mt-12 lg:mt-0 lg:ml-8 animate-fade-in" style={{ animationDelay: '300ms' }}>
            <div className="relative">
              {/* Floating elements animation */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-legal-100 rounded-2xl rotate-12 animate-bounce opacity-60"></div>
              <div className="absolute -top-2 -right-6 w-16 h-16 bg-legal-200 rounded-full animate-pulse opacity-40"></div>
              <div className="absolute -bottom-4 -left-2 w-20 h-20 bg-legal-300 rounded-xl -rotate-12 animate-bounce delay-500 opacity-50"></div>
              
              <div className="relative aspect-w-5 aspect-h-3 rounded-2xl shadow-2xl overflow-hidden bg-white p-8 transform hover:scale-105 transition-transform duration-500">
                <div className="relative h-full flex flex-col justify-center items-center space-y-6">
                  {/* Document preview with animations */}
                  <div className="w-full h-32 bg-gradient-to-br from-legal-100 to-legal-200 rounded-xl flex items-center justify-center group">
                    <div className="transform transition-transform duration-500 group-hover:scale-110">
                      <Shield className="w-16 h-16 text-legal-600" />
                    </div>
                  </div>
                  
                  {/* Progress bars with staggered animations */}
                  {[
                    { width: 'w-3/4', delay: '0ms' },
                    { width: 'w-4/5', delay: '200ms' },
                    { width: 'w-2/3', delay: '400ms' }
                  ].map((bar, index) => (
                    <div key={index} className="w-full h-4 bg-legal-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r from-legal-400 to-legal-500 rounded-full animate-pulse ${bar.width}`}
                        style={{ animationDelay: bar.delay }}
                      ></div>
                    </div>
                  ))}
                  
                  {/* Success indicator */}
                  <div className="absolute top-6 right-6 h-12 w-12 bg-green-500 rounded-full flex items-center justify-center animate-bounce">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
