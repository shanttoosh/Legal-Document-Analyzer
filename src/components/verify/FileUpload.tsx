
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, Upload } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";

const FileUpload: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [documentType, setDocumentType] = useState<string>("aadhar");
  const [documentId, setDocumentId] = useState<string>("");
  const [uploading, setUploading] = useState<boolean>(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!file) {
      toast({
        title: "Error",
        description: "Please select a file to upload",
        variant: "destructive",
      });
      return;
    }

    if (!documentId) {
      toast({
        title: "Error",
        description: "Please enter a document ID",
        variant: "destructive",
      });
      return;
    }

    try {
      setUploading(true);
      
      // First, upload the file to Supabase Storage
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2, 15)}.${fileExt}`;
      const filePath = `${user?.id}/${fileName}`;
      
      // Check if user is logged in
      if (!user) {
        toast({
          title: "Authentication required",
          description: "Please log in to upload documents",
          variant: "destructive",
        });
        navigate("/login");
        return;
      }
      
      // Simulate file reading for document content
      let documentContent = "";
      if (file) {
        // In a real implementation, you would actually read the file
        // For now, we'll just simulate this
        documentContent = "SIMULATED_DOCUMENT_CONTENT";
      }
      
      // Get the Supabase authentication token
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        throw new Error("Authentication session expired");
      }

      // Call the verification edge function
      const response = await fetch(
        "https://esgyvzgmcfjohyilipfx.supabase.co/functions/v1/verify-document",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${session.access_token}`
          },
          body: JSON.stringify({
            documentType,
            documentId,
            documentContent
          })
        }
      );
      
      const result = await response.json();
      
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to verify document");
      }
      
      // Show success message
      toast({
        title: "Document verification complete",
        description: result.isValid ? "Document is valid" : "Document verification failed",
        variant: result.isValid ? "default" : "destructive",
      });
      
      // Navigate to results page
      navigate("/results", { 
        state: { 
          verificationResult: result,
          documentType,
          documentId
        } 
      });
      
    } catch (error: any) {
      toast({
        title: "Error verifying document",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <div className="bg-white shadow-md rounded-lg p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Upload Document for Verification</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Document Type</label>
            <select
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-legal-500 focus:border-legal-500 sm:text-sm rounded-md"
              value={documentType}
              onChange={(e) => setDocumentType(e.target.value)}
            >
              <option value="aadhar">Aadhaar Card</option>
              <option value="passport">Passport</option>
              <option value="driving_license">Driving License</option>
              <option value="pan_card">PAN Card</option>
              <option value="voter_id">Voter ID</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700">Document ID</label>
            <input
              type="text"
              className="mt-1 focus:ring-legal-500 focus:border-legal-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
              placeholder="Enter document ID number"
              value={documentId}
              onChange={(e) => setDocumentId(e.target.value)}
              required
            />
          </div>
          
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            {file ? (
              <div className="space-y-1">
                <FileText className="mx-auto h-12 w-12 text-legal-500" />
                <p className="text-sm font-medium text-gray-900">{file.name}</p>
                <p className="text-xs text-gray-500">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
                <button
                  type="button"
                  className="text-sm text-legal-600 hover:text-legal-800"
                  onClick={() => setFile(null)}
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="space-y-1 text-center">
                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                <div className="flex text-sm text-gray-600">
                  <label
                    htmlFor="file-upload"
                    className="relative cursor-pointer bg-white rounded-md font-medium text-legal-600 hover:text-legal-500"
                  >
                    <span>Upload a file</span>
                    <input
                      id="file-upload"
                      name="file-upload"
                      type="file"
                      className="sr-only"
                      accept="image/jpeg,image/png,application/pdf"
                      onChange={handleFileChange}
                    />
                  </label>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-gray-500">
                  PNG, JPG, PDF up to 10MB
                </p>
              </div>
            )}
          </div>

          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-legal-600 hover:bg-legal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-legal-500"
              disabled={uploading || !file}
            >
              {uploading ? 'Verifying...' : 'Verify Document'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FileUpload;
