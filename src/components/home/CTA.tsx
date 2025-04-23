
import React from "react";
import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <div className="bg-legal-700">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          <span className="block">Ready to verify your documents?</span>
          <span className="block text-legal-200">Start using Legal Lens today.</span>
        </h2>
        <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
          <div className="inline-flex rounded-md shadow">
            <Link
              to="/verify"
              className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-legal-700 bg-white hover:bg-legal-50"
            >
              Get started
            </Link>
          </div>
          <div className="ml-3 inline-flex rounded-md shadow">
            <Link
              to="/about"
              className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-legal-600 hover:bg-legal-500"
            >
              Learn more
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CTA;
