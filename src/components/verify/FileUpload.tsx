
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, Upload } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { Progress } from "@/components/ui/progress";

const FileUpload: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [documentType, setDocumentType] = useState<string>("aadhar");
  const [documentId, setDocumentId] = useState<string>("");
  const [uploading, setUploading] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const { toast } = useToast();
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      
      // Check file type restrictions for Aadhaar
      if (documentType === "aadhar" && !selectedFile.type.includes("jpeg") && !selectedFile.type.includes("jpg")) {
        toast({
          title: "Invalid file type",
          description: "Aadhaar verification only accepts JPEG files",
          variant: "destructive",
        });
        return;
      }
      
      setFile(selectedFile);
    }
  };

  const getAcceptedFileTypes = () => {
    if (documentType === "aadhar") {
      return "image/jpeg";
    }
    return "image/jpeg,image/png,application/pdf";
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

    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please log in to upload documents",
        variant: "destructive",
      });
      navigate("/login");
      return;
    }

    try {
      setUploading(true);
      setProgress(0);

      // Convert file to base64 for Aadhaar processing
      if (documentType === "aadhar") {
        const base64File = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            const result = reader.result as string;
            // Remove the data:image/jpeg;base64, prefix
            const base64 = result.split(',')[1];
            resolve(base64);
          };
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });

        // Simulate progress updates
        const progressInterval = setInterval(() => {
          setProgress(prev => {
            if (prev >= 90) {
              clearInterval(progressInterval);
              return prev;
            }
            return prev + 10;
          });
        }, 500);

        // Call Supabase edge function instead of direct backend call
        const { data: result, error } = await supabase.functions.invoke('verify-document', {
          body: {
            documentType,
            documentId,
            documentContent: base64File,
            fileName: file.name,
            fileType: file.type
          }
        });

        clearInterval(progressInterval);
        setProgress(100);

        if (error) {
          throw new Error(error.message || "Failed to verify Aadhaar");
        }

        if (!result.success) {
          throw new Error(result.error || "Failed to verify Aadhaar");
        }

        toast({
          title: "Aadhaar verification complete",
          description: result.isValid ? "Document is valid" : "Document verification failed",
          variant: result.isValid ? "default" : "destructive",
        });

        navigate("/results", {
          state: {
            verificationResult: result,
            documentType,
            documentId,
          },
        });
      } else {
        toast({
          title: "Coming Soon",
          description: "Verification for this document type is not yet supported",
          variant: "destructive",
        });
      }
    } catch (error: any) {
      console.error("Upload error:", error);
      toast({
        title: "Upload failed",
        description: error.message || "Something went wrong during upload",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
      setProgress(0);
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
              onChange={(e) => {
                setDocumentType(e.target.value);
                setFile(null); // Reset file when document type changes
              }}
            >
              <option value="aadhar">Aadhaar Card</option>
              <option value="passport">Passport</option>
              <option value="driving_license">Driving License</option>
              <option value="pan_card">PAN Card</option>
              <option value="voter_id">Voter ID</option>
            </select>
            {documentType === "aadhar" && (
              <p className="mt-1 text-xs text-gray-500">Only JPEG files are accepted for Aadhaar verification</p>
            )}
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
                <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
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
                      accept={getAcceptedFileTypes()}
                      onChange={handleFileChange}
                    />
                  </label>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-gray-500">
                  {documentType === "aadhar" ? "JPEG only, up to 10MB" : "PNG, JPG, PDF up to 10MB"}
                </p>
              </div>
            )}
          </div>

          {uploading && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Processing document...</span>
                <span>{progress}%</span>
              </div>
              <Progress value={progress} className="w-full" />
            </div>
          )}

          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-legal-600 hover:bg-legal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-legal-500 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={uploading || !file}
            >
              {uploading ? "Verifying..." : "Verify Document"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FileUpload;
