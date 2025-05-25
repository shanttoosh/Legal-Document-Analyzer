
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTA = () => {
  return (
    <div className="relative bg-gradient-to-br from-legal-700 via-legal-600 to-legal-800 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      {/* Floating shapes */}
      <div className="absolute top-1/4 left-10 w-20 h-20 bg-white/10 rounded-full animate-bounce opacity-60"></div>
      <div className="absolute bottom-1/4 right-10 w-16 h-16 bg-white/10 rounded-lg rotate-45 animate-pulse opacity-40"></div>
      <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-white/10 rounded-full animate-ping opacity-30"></div>

      <div className="relative max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:py-20 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">
          <div className="animate-fade-in">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              <span className="block">Ready to verify your</span>
              <span className="block text-legal-200">documents securely?</span>
            </h2>
            <p className="mt-4 text-lg text-legal-100 leading-relaxed">
              Join thousands of organizations worldwide who trust Legal Lens for their document verification needs. Start your free trial today.
            </p>

            {/* Benefits list */}
            <div className="mt-8 space-y-4">
              {[
                { icon: Shield, text: "Enterprise-grade security" },
                { icon: Zap, text: "Instant verification results" },
              ].map((benefit, index) => (
                <div 
                  key={benefit.text}
                  className="flex items-center space-x-3 animate-fade-in"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <benefit.icon className="w-5 h-5 text-legal-200" />
                  <span className="text-legal-100">{benefit.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 lg:mt-0 animate-fade-in" style={{ animationDelay: '300ms' }}>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="group bg-white text-legal-700 hover:bg-legal-50 hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl px-8 py-4 text-lg font-semibold"
              >
                <Link to="/verify">
                  <span className="flex items-center">
                    Get Started Free
                    <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Button>
              
              <Button
                asChild
                variant="outline"
                size="lg"
                className="group border-2 border-white text-white hover:bg-white hover:text-legal-700 hover:scale-105 transition-all duration-300 px-8 py-4 text-lg font-semibold"
              >
                <Link to="/about">
                  <span className="flex items-center">
                    Learn More
                    <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="mt-8 flex items-center space-x-6 text-legal-200">
              <div className="text-sm">
                <div className="font-semibold">Free Trial</div>
                <div className="text-legal-300">No credit card required</div>
              </div>
              <div className="text-sm">
                <div className="font-semibold">24/7 Support</div>
                <div className="text-legal-300">Expert assistance</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CTA;
