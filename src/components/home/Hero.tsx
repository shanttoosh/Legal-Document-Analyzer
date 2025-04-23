
import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div className="bg-gradient-to-br from-white to-legal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl">
              <span className="block">Document Verification</span>
              <span className="block text-legal-600">Made Simple and Secure</span>
            </h1>
            <p className="mt-6 text-xl text-gray-500 max-w-3xl">
              Legal Lens uses advanced technology to verify the authenticity of your confidential documents like Aadhaar cards, passports, and more - keeping your data safe and secure.
            </p>
            <div className="mt-10">
              <div className="rounded-md shadow">
                <Link
                  to="/verify"
                  className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-legal-600 hover:bg-legal-700 md:py-4 md:text-lg md:px-10"
                >
                  Verify Document Now
                </Link>
              </div>
              <div className="mt-3 sm:mt-0 sm:ml-3">
                <Link
                  to="/about"
                  className="w-full flex items-center justify-center px-8 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
          <div className="mt-12 lg:mt-0 lg:ml-8">
            <div className="aspect-w-5 aspect-h-3 rounded-lg shadow-xl overflow-hidden bg-white p-6">
              <div className="relative h-full flex flex-col justify-center items-center space-y-6">
                <div className="w-full h-32 bg-legal-100 rounded-lg flex items-center justify-center">
                  <svg className="w-16 h-16 text-legal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div className="w-full h-10 bg-legal-100 rounded flex items-center justify-center">
                  <div className="w-3/4 h-4 bg-legal-300 rounded"></div>
                </div>
                <div className="w-full h-10 bg-legal-100 rounded flex items-center justify-center">
                  <div className="w-4/5 h-4 bg-legal-300 rounded"></div>
                </div>
                <div className="w-full h-10 bg-legal-100 rounded flex items-center justify-center">
                  <div className="w-2/3 h-4 bg-legal-300 rounded"></div>
                </div>
                <div className="absolute top-4 right-4 h-10 w-10 bg-legal-500 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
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
