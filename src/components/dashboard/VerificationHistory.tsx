
import React, { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { 
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Loader2 } from "lucide-react";

const VerificationHistory = () => {
  const [verifications, setVerifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchVerifications = async () => {
      try {
        const { data, error } = await supabase
          .from('verifications')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setVerifications(data || []);
      } catch (error: any) {
        toast({
          title: "Error fetching verification history",
          description: error.message,
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchVerifications();
  }, [toast]);

  if (loading) {
    return (
      <div className="w-full flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-legal-600" />
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Verification History</h2>

      {verifications.length === 0 ? (
        <div className="bg-white shadow overflow-hidden sm:rounded-lg p-6 text-center">
          <p className="text-gray-500">No verification history found. Verify a document to see results here.</p>
        </div>
      ) : (
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <Table>
            <TableCaption>A list of your recent document verifications.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Document Type</TableHead>
                <TableHead>Document ID</TableHead>
                <TableHead>Verification Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Details</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {verifications.map((verification) => (
                <TableRow key={verification.id}>
                  <TableCell className="font-medium">
                    {verification.document_type}
                  </TableCell>
                  <TableCell>{verification.document_id}</TableCell>
                  <TableCell>
                    {verification.created_at ? 
                      format(new Date(verification.created_at), 'PPp') : 
                      'N/A'}
                  </TableCell>
                  <TableCell>
                    {verification.is_valid ? (
                      <Badge className="bg-green-500 hover:bg-green-600">Valid</Badge>
                    ) : (
                      <Badge variant="destructive">Invalid</Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <button 
                      className="text-legal-600 hover:text-legal-800 underline"
                      onClick={() => {
                        toast({
                          title: `Verification Details: ${verification.document_id}`,
                          description: `Confidence: ${verification.details?.confidence || 0}%`,
                        });
                      }}
                    >
                      View
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
};

export default VerificationHistory;
