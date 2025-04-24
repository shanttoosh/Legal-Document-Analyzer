
import React from "react";
import { FileText, Check, Shield, Users } from "lucide-react";

const HowItWorksContent: React.FC = () => {
  return (
    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            How Legal Lens Works
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Our document verification process is simple, secure, and reliable.
          </p>
        </div>

        <div className="mt-16">
          <div className="space-y-12 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-x-8">
            <div className="relative">
              <div className="relative p-8 bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col">
                <div className="flex-1">
                  <div className="flex items-center justify-center h-16 w-16 rounded-md bg-legal-100 text-legal-600 mx-auto">
                    <FileText className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 text-center mt-4">Upload Your Document</h3>
                  <p className="mt-4 text-base text-gray-500 text-center">
                    Easily upload your document through our secure platform. We accept most common document formats including PDFs, JPGs, and PNGs.
                  </p>
                </div>
                <div className="pt-6 text-center">
                  <span className="rounded-full bg-gray-200 px-3 py-1 text-sm font-semibold text-gray-700">
                    Step 1
                  </span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative p-8 bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col">
                <div className="flex-1">
                  <div className="flex items-center justify-center h-16 w-16 rounded-md bg-legal-100 text-legal-600 mx-auto">
                    <Shield className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 text-center mt-4">Advanced Verification Process</h3>
                  <p className="mt-4 text-base text-gray-500 text-center">
                    Our AI-powered system analyzes your document using multiple verification techniques to ensure authenticity and detect any potential issues.
                  </p>
                </div>
                <div className="pt-6 text-center">
                  <span className="rounded-full bg-gray-200 px-3 py-1 text-sm font-semibold text-gray-700">
                    Step 2
                  </span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative p-8 bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col">
                <div className="flex-1">
                  <div className="flex items-center justify-center h-16 w-16 rounded-md bg-legal-100 text-legal-600 mx-auto">
                    <Check className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 text-center mt-4">Get Instant Results</h3>
                  <p className="mt-4 text-base text-gray-500 text-center">
                    Receive comprehensive verification results within seconds, including a detailed report on the authenticity of your document.
                  </p>
                </div>
                <div className="pt-6 text-center">
                  <span className="rounded-full bg-gray-200 px-3 py-1 text-sm font-semibold text-gray-700">
                    Step 3
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-legal-50 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">For Government Staff</h3>
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-1">
              <div className="flex items-center mb-3">
                <div className="flex-shrink-0">
                  <Users className="h-6 w-6 text-legal-600" />
                </div>
                <div className="ml-3">
                  <h4 className="text-lg font-medium text-gray-900">Bulk Verification</h4>
                </div>
              </div>
              <p className="text-gray-500 ml-9">
                Process multiple documents simultaneously with our bulk verification feature designed specifically for government departments.
              </p>
            </div>
            <div className="flex-1">
              <div className="flex items-center mb-3">
                <div className="flex-shrink-0">
                  <Shield className="h-6 w-6 text-legal-600" />
                </div>
                <div className="ml-3">
                  <h4 className="text-lg font-medium text-gray-900">Advanced Security Features</h4>
                </div>
              </div>
              <p className="text-gray-500 ml-9">
                Government staff get access to enhanced security features including audit trails, user management, and detailed verification logs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorksContent;
