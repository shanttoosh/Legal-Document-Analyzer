
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { File, Upload, X, Check } from "lucide-react";
import { Input } from "../../components/ui/input";

interface FileWithPreview extends File {
  preview?: string;
  id: string;
}

const BulkVerification: React.FC = () => {
  const [files, setFiles] = useState<FileWithPreview[]>([]);
  const [documentType, setDocumentType] = useState("aadhaar");
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFilesSelected(Array.from(e.dataTransfer.files));
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFilesSelected(Array.from(e.target.files));
    }
  };

  const handleFilesSelected = (selectedFiles: File[]) => {
    const validFiles = selectedFiles.filter(file => {
      const validTypes = ["image/jpeg", "image/jpg", "image/png", "application/pdf"];
      const maxSize = 5 * 1024 * 1024; // 5MB
      
      if (!validTypes.includes(file.type)) {
        alert(`File "${file.name}" is not a valid document type. Please upload JPG, PNG, or PDF files.`);
        return false;
      }
      
      if (file.size > maxSize) {
        alert(`File "${file.name}" exceeds the 5MB size limit.`);
        return false;
      }
      
      return true;
    });
    
    const newFiles = validFiles.map(file => ({
      ...file,
      id: Math.random().toString(36).substring(7),
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined
    }));
    
    setFiles(prev => [...prev, ...newFiles]);
  };

  const removeFile = (id: string) => {
    setFiles(files.filter(file => file.id !== id));
  };

  const handleVerify = async () => {
    if (files.length === 0) {
      alert("Please select files to verify");
      return;
    }
    
    setIsUploading(true);
    
    // Simulate processing
    setTimeout(() => {
      setIsUploading(false);
      // Navigate to results with mock data
      navigate("/results", {
        state: {
          documentType,
          bulkVerification: true,
          count: files.length,
          valid: Math.floor(files.length * 0.8), // 80% valid for demo
          invalid: Math.floor(files.length * 0.2) // 20% invalid for demo
        }
      });
    }, 2000);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Bulk Document Verification</h2>
      
      <div className="bg-white shadow overflow-hidden sm:rounded-lg p-6">
        <div className="mb-6">
          <label htmlFor="document-type" className="block text-sm font-medium text-gray-700 mb-2">
            Document Type
          </label>
          <select
            id="document-type"
            name="document-type"
            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-legal-500 focus:border-legal-500 sm:text-sm rounded-md"
            value={documentType}
            onChange={(e) => setDocumentType(e.target.value)}
          >
            <option value="aadhaar">Aadhaar Card</option>
            <option value="pan">PAN Card</option>
            <option value="passport">Passport</option>
            <option value="driving">Driving License</option>
            <option value="voter">Voter ID</option>
          </select>
        </div>
        
        <div
          className={`mt-4 border-2 border-dashed rounded-md ${
            isDragging ? "border-legal-500 bg-legal-50" : "border-gray-300"
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="p-8 text-center">
            <File className="mx-auto h-12 w-12 text-gray-400" />
            <p className="mt-1 text-sm text-gray-500">
              Drag and drop files here, or{" "}
              <button
                type="button"
                className="text-legal-600 hover:text-legal-500 font-medium"
                onClick={triggerFileInput}
              >
                browse
              </button>
              {" "}to select files
            </p>
            <p className="mt-1 text-xs text-gray-500">
              PNG, JPG, PDF up to 5MB per file
            </p>
            <input
              type="file"
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileInputChange}
              multiple
              accept=".jpg,.jpeg,.png,.pdf"
            />
          </div>
        </div>
        
        {files.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-3">Selected Files ({files.length})</h3>
            <div className="overflow-y-auto max-h-60">
              <ul className="divide-y divide-gray-200">
                {files.map((file) => (
                  <li key={file.id} className="py-3 flex justify-between items-center">
                    <div className="flex items-center">
                      {file.preview ? (
                        <img src={file.preview} alt="Preview" className="h-10 w-10 object-cover rounded" />
                      ) : (
                        <div className="h-10 w-10 bg-gray-100 rounded flex items-center justify-center">
                          <File className="h-5 w-5 text-gray-400" />
                        </div>
                      )}
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-900 truncate max-w-xs">
                          {file.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {(file.size / 1024).toFixed(1)} KB
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFile(file.id)}
                      className="text-gray-400 hover:text-gray-500"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
        
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            disabled={isUploading || files.length === 0}
            onClick={handleVerify}
            className={`inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
              isUploading || files.length === 0
                ? "bg-legal-300 cursor-not-allowed"
                : "bg-legal-600 hover:bg-legal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-legal-500"
            }`}
          >
            {isUploading ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Processing...
              </>
            ) : (
              <>
                <Check className="mr-2 h-4 w-4" />
                Verify {files.length} Files
              </>
            )}
          </button>
        </div>
      </div>
      
      <div className="mt-8 bg-gray-50 p-6 rounded-lg border border-gray-200">
        <h3 className="text-lg font-medium text-gray-900 mb-2">Bulk Verification Features</h3>
        <ul className="space-y-2 text-sm text-gray-500">
          <li className="flex items-start">
            <Check className="h-5 w-5 text-green-500 flex-shrink-0 mr-2" />
            <span>Process multiple documents at once to save time</span>
          </li>
          <li className="flex items-start">
            <Check className="h-5 w-5 text-green-500 flex-shrink-0 mr-2" />
            <span>Generate consolidated reports with verification results</span>
          </li>
          <li className="flex items-start">
            <Check className="h-5 w-5 text-green-500 flex-shrink-0 mr-2" />
            <span>Save verification history for future reference</span>
          </li>
          <li className="flex items-start">
            <Check className="h-5 w-5 text-green-500 flex-shrink-0 mr-2" />
            <span>Export verification results in CSV or PDF format</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default BulkVerification;
