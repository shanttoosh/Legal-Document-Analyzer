
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    name: 'AI-Powered Verification',
    description: 'Our advanced machine learning algorithms detect even the most sophisticated document forgeries with 99.8% accuracy.',
    icon: (
      <svg className="w-6 h-6 text-legal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    badge: 'AI',
    color: 'from-purple-500 to-indigo-600',
  },
  {
    name: 'Military-Grade Encryption',
    description: 'Your documents are protected with AES-256 encryption and zero-knowledge architecture. We never store your data.',
    icon: (
      <svg className="w-6 h-6 text-legal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    badge: 'Secure',
    color: 'from-green-500 to-emerald-600',
  },
  {
    name: 'Lightning Fast Results',
    description: 'Get comprehensive verification results in under 10 seconds. Real-time processing with instant feedback.',
    icon: (
      <svg className="w-6 h-6 text-legal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    badge: 'Fast',
    color: 'from-yellow-500 to-orange-600',
  },
  {
    name: 'Global Compliance',
    description: 'Meets GDPR, SOC2, ISO 27001 standards. Trusted by government agencies and Fortune 500 companies.',
    icon: (
      <svg className="w-6 h-6 text-legal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    badge: 'Certified',
    color: 'from-blue-500 to-cyan-600',
  },
  {
    name: 'Multi-Document Support',
    description: 'Verify Aadhaar, PAN cards, passports, driving licenses, and 50+ other document types with specialized algorithms.',
    icon: (
      <svg className="w-6 h-6 text-legal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
      </svg>
    ),
    badge: 'Versatile',
    color: 'from-red-500 to-pink-600',
  },
  {
    name: 'Detailed Analytics',
    description: 'Comprehensive reports with confidence scores, tampering detection, and forensic analysis with visual highlights.',
    icon: (
      <svg className="w-6 h-6 text-legal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 00-2-2z" />
      </svg>
    ),
    badge: 'Analytics',
    color: 'from-indigo-500 to-purple-600',
  },
];

const Features = () => {
  return (
    <div className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center animate-fade-in">
          <Badge variant="secondary" className="mb-4 px-4 py-1 text-legal-600 bg-legal-100/50">
            ✨ Features
          </Badge>
          <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight mb-4">
            Everything you need for
            <span className="block text-legal-600 gradient-heading">document verification</span>
          </h2>
          <p className="max-w-3xl mx-auto text-xl text-gray-500 leading-relaxed">
            Our platform combines cutting-edge AI with enterprise-grade security to provide 
            the most comprehensive document verification solution available.
          </p>
        </div>

        <div className="mt-20">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card 
                key={feature.name} 
                className="group relative overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-white/80 backdrop-blur-sm animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                
                <CardContent className="p-8 relative">
                  <div className="flex items-start justify-between mb-6">
                    <div className={`p-4 rounded-2xl bg-gradient-to-br ${feature.color} transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                      <div className="text-white">
                        {feature.icon}
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs font-semibold">
                      {feature.badge}
                    </Badge>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-legal-700 transition-colors duration-300">
                    {feature.name}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Animated border */}
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-legal-400 to-legal-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-20 text-center animate-fade-in" style={{ animationDelay: '600ms' }}>
          <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-8">
            Trusted by leading organizations
          </p>
          <div className="flex justify-center items-center space-x-12 opacity-60">
            {['Government', 'Banks', 'Fintech', 'Healthcare', 'Education'].map((org) => (
              <div key={org} className="text-gray-400 font-medium hover:text-legal-600 transition-colors duration-300 cursor-pointer">
                {org}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
