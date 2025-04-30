
import React from "react";
import { useLocation, Link } from "react-router-dom";
import { CheckCircle, XCircle, AlertCircle, ArrowLeft } from "lucide-react";

const ResultsDisplay: React.FC = () => {
  const location = useLocation();
  const { verificationResult, documentType, documentId } = location.state || {};

  if (!verificationResult) {
    return (
      <div className="max-w-2xl mx-auto py-12 px-4 text-center">
        <AlertCircle className="h-12 w-12 text-amber-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">No verification data available</h2>
        <p className="text-gray-600 mb-6">Please verify a document to see results.</p>
        <Link
          to="/verify"
          className="inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-legal-600 hover:bg-legal-700"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Verification
        </Link>
      </div>
    );
  }

  const { isValid, details } = verificationResult;

  const formatDocumentType = (type: string) => {
    return type
      .split("_")
      .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <div className={`p-6 ${isValid ? 'bg-green-50' : 'bg-red-50'}`}>
          <div className="flex items-center">
            {isValid ? (
              <CheckCircle className="h-12 w-12 text-green-500 mr-4" />
            ) : (
              <XCircle className="h-12 w-12 text-red-500 mr-4" />
            )}
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Document {isValid ? "Verified" : "Verification Failed"}
              </h1>
              <p className="text-gray-600">
                {isValid
                  ? "Your document has been successfully verified."
                  : "We found some issues with your document."}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 px-6 py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-medium text-gray-500">Document Type</h3>
              <p className="mt-1 text-lg font-semibold text-gray-900">
                {formatDocumentType(documentType || "Unknown")}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">Document ID</h3>
              <p className="mt-1 text-lg font-semibold text-gray-900">
                {documentId || "Unknown"}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">Verification Date</h3>
              <p className="mt-1 text-lg font-semibold text-gray-900">
                {details?.verifiedAt
                  ? new Date(details.verifiedAt).toLocaleString()
                  : "N/A"}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">Confidence Score</h3>
              <p className="mt-1 text-lg font-semibold text-gray-900">
                {details?.confidence || 0}%
              </p>
            </div>
          </div>
        </div>

        {!isValid && details?.issues && details.issues.length > 0 && (
          <div className="border-t border-gray-200 px-6 py-4">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Issues Found</h3>
            <ul className="list-disc pl-5 space-y-1">
              {details.issues.map((issue: string, i: number) => (
                <li key={i} className="text-red-600">
                  {issue}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="border-t border-gray-200 px-6 py-4 bg-gray-50 flex justify-between">
          <Link
            to="/verify"
            className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            Verify Another Document
          </Link>
          <Link
            to="/dashboard"
            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-legal-600 hover:bg-legal-700"
          >
            View Verification History
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ResultsDisplay;
