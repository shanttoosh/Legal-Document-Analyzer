
import React from "react";
import { Calendar, File } from "lucide-react";

const VerificationHistory: React.FC = () => {
  // Mock data for verification history
  const verifications = [
    {
      id: "VER-2023-001",
      documentType: "Aadhaar Card",
      fileName: "aadhaar_card.pdf",
      date: "2023-04-15",
      status: "valid",
      confidence: 98.5
    },
    {
      id: "VER-2023-002",
      documentType: "PAN Card",
      fileName: "pan_card.jpg",
      date: "2023-04-12",
      status: "valid",
      confidence: 97.2
    },
    {
      id: "VER-2023-003",
      documentType: "Driving License",
      fileName: "driving_license.png",
      date: "2023-04-10",
      status: "invalid",
      confidence: 45.8
    },
    {
      id: "VER-2023-004",
      documentType: "Voter ID",
      fileName: "voter_id.pdf",
      date: "2023-04-05",
      status: "valid",
      confidence: 92.7
    },
    {
      id: "VER-2023-005",
      documentType: "Passport",
      fileName: "passport.jpg",
      date: "2023-04-01",
      status: "valid",
      confidence: 99.1
    }
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Verification History</h2>
        <div className="flex space-x-2">
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
            <Calendar className="h-4 w-4 mr-2" />
            Filter by date
          </button>
          <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-legal-600 hover:bg-legal-700">
            <File className="h-4 w-4 mr-2" />
            Export
          </button>
        </div>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ID
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Document Type
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                File Name
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Confidence
              </th>
              <th scope="col" className="relative px-6 py-3">
                <span className="sr-only">View</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {verifications.map((verification) => (
              <tr key={verification.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {verification.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {verification.documentType}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {verification.fileName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {verification.date}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    verification.status === 'valid'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {verification.status === 'valid' ? 'Valid' : 'Invalid'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {verification.confidence}%
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <a href="#" className="text-legal-600 hover:text-legal-900">
                    View
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Verification Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white shadow rounded-lg p-6">
            <div className="text-2xl font-bold text-gray-900">5</div>
            <div className="text-sm text-gray-500">Total Verifications</div>
          </div>
          <div className="bg-white shadow rounded-lg p-6">
            <div className="text-2xl font-bold text-gray-900">4</div>
            <div className="text-sm text-gray-500">Valid Documents</div>
          </div>
          <div className="bg-white shadow rounded-lg p-6">
            <div className="text-2xl font-bold text-red-600">1</div>
            <div className="text-sm text-gray-500">Invalid Documents</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerificationHistory;
