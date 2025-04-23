
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

interface ResultsState {
  documentType: string;
  fileName: string;
  fileSize: number;
  result: "valid" | "invalid";
}

const formatSize = (bytes: number): string => {
  if (bytes < 1024) return bytes + " bytes";
  else if (bytes < 1048576) return (bytes / 1024).toFixed(2) + " KB";
  else return (bytes / 1048576).toFixed(2) + " MB";
};

const formatDocumentType = (type: string): string => {
  switch (type) {
    case "aadhaar": return "Aadhaar Card";
    case "pan": return "PAN Card";
    case "passport": return "Passport";
    case "driving": return "Driving License";
    case "voter": return "Voter ID";
    default: return type;
  }
};

const ResultsDisplay: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as ResultsState;

  if (!state) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white shadow overflow-hidden rounded-lg p-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900">No document verification data found</h2>
            <p className="mt-2 text-gray-600">Please upload a document first.</p>
            <button 
              onClick={() => navigate('/verify')} 
              className="mt-4 px-4 py-2 bg-legal-600 text-white rounded-md hover:bg-legal-700"
            >
              Go to Upload
            </button>
          </div>
        </div>
      </div>
    );
  }

  const { documentType, fileName, fileSize, result } = state;

  // Generate random issues for invalid documents (for demo purposes)
  const getRandomIssues = (): string[] => {
    const allIssues = [
      "Photo appears to be altered",
      "QR code validation failed",
      "Document number format is incorrect",
      "Document appears to be expired",
      "Signature mismatch detected",
      "Security features missing",
      "Inconsistent font patterns detected",
      "Document data does not match records"
    ];
    
    // Randomly select 2-3 issues
    const issueCount = Math.floor(Math.random() * 2) + 2;
    const shuffled = [...allIssues].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, issueCount);
  };

  const issues = result === "invalid" ? getRandomIssues() : [];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white shadow overflow-hidden rounded-lg divide-y divide-gray-200">
        <div className="px-4 py-5 sm:px-6">
          <h2 className="text-lg leading-6 font-medium text-gray-900">Document Verification Results</h2>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Detailed analysis of your document verification.
          </p>
        </div>
        
        <div className="px-4 py-5 sm:p-6">
          <div className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start">
            <dt className="text-sm font-medium text-gray-500">Document Type</dt>
            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
              {formatDocumentType(documentType)}
            </dd>
          </div>
          
          <div className="mt-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start">
            <dt className="text-sm font-medium text-gray-500">File Name</dt>
            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
              {fileName}
            </dd>
          </div>
          
          <div className="mt-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start">
            <dt className="text-sm font-medium text-gray-500">File Size</dt>
            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
              {formatSize(fileSize)}
            </dd>
          </div>
          
          <div className="mt-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start">
            <dt className="text-sm font-medium text-gray-500">Verification Status</dt>
            <dd className="mt-1 text-sm sm:mt-0 sm:col-span-2">
              <span className={`inline-flex items-center px-3 py-0.5 rounded-full text-sm font-medium ${
                result === "valid" 
                  ? "bg-green-100 text-green-800" 
                  : "bg-red-100 text-red-800"
              }`}>
                {result === "valid" ? "Valid Document" : "Invalid Document"}
              </span>
            </dd>
          </div>

          {/* Status Summary */}
          <div className="mt-8">
            <div className={`rounded-md p-4 ${
              result === "valid" ? "bg-green-50" : "bg-red-50"
            }`}>
              <div className="flex">
                <div className="flex-shrink-0">
                  {result === "valid" ? (
                    <svg className="h-5 w-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                </div>
                <div className="ml-3">
                  <h3 className={`text-sm font-medium ${
                    result === "valid" ? "text-green-800" : "text-red-800"
                  }`}>
                    {result === "valid" 
                      ? "Document appears to be authentic" 
                      : "Document verification failed"}
                  </h3>
                  <div className="mt-2 text-sm">
                    <p className={result === "valid" ? "text-green-700" : "text-red-700"}>
                      {result === "valid" 
                        ? "All security features match expected patterns, and no signs of tampering were detected." 
                        : "Our verification system has detected issues with this document that indicate it may not be authentic."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Show issues if invalid */}
          {result === "invalid" && (
            <div className="mt-8">
              <h4 className="text-sm font-medium text-gray-900">Issues Detected:</h4>
              <ul className="mt-2 divide-y divide-gray-200">
                {issues.map((issue, index) => (
                  <li key={index} className="py-4 flex">
                    <svg className="h-5 w-5 text-red-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span className="ml-3 text-sm text-gray-700">{issue}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Show recommendations */}
          <div className="mt-8 border-t border-gray-200 pt-6">
            <h4 className="text-sm font-medium text-gray-900">Recommendations:</h4>
            <ul className="mt-2 text-sm text-gray-600 space-y-2">
              {result === "valid" ? (
                <>
                  <li className="flex items-start">
                    <svg className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>This document appears to be authentic and can be used for official purposes.</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>You can download the verification certificate for future reference.</span>
                  </li>
                </>
              ) : (
                <>
                  <li className="flex items-start">
                    <svg className="h-5 w-5 text-red-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>Do not use this document for official purposes as it appears to be invalid.</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-5 w-5 text-red-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>Contact the issuing authority to verify the authenticity of this document.</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-5 w-5 text-red-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>If you believe this is an error, you can request a manual verification.</span>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
        
        <div className="px-4 py-4 sm:px-6 flex justify-between">
          <button
            type="button"
            onClick={() => navigate('/verify')}
            className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-legal-500"
          >
            Verify Another Document
          </button>
          
          <button
            type="button"
            className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-legal-600 hover:bg-legal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-legal-500"
          >
            {result === "valid" ? "Download Certificate" : "Request Manual Verification"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultsDisplay;
