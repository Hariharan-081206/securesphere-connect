import { useState, useEffect } from 'react';
import { FileText, ExternalLink, Clock, CheckCircle2, AlertCircle, Eye, Lock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Complaint, STATUS_LABELS, COMPLAINT_CATEGORIES } from '@/types';
import { getUserComplaints, respondToAccessRequest, getAccessRequests } from '@/services/blockchainService';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { ComplaintDetailsDialog } from './ComplaintDetailsDialog';

const statusIcons = {
  pending: Clock,
  under_review: Eye,
  approved: CheckCircle2,
  rejected: AlertCircle,
  resolved: CheckCircle2,
};

const statusVariants: Record<string, 'pending' | 'warning' | 'success' | 'destructive' | 'cyber'> = {
  pending: 'pending',
  under_review: 'warning',
  approved: 'success',
  rejected: 'destructive',
  resolved: 'cyber',
};

export function ComplaintsList() {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [accessRequests, setAccessRequests] = useState<any[]>([]);
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      setIsLoading(true);
      try {
        const [complaintsData, requestsData] = await Promise.all([
          getUserComplaints(user.id),
          getAccessRequests(user.id),
        ]);
        setComplaints(complaintsData);
        setAccessRequests(requestsData);
      } catch (error) {
        console.error('Failed to fetch complaints:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const handleAccessResponse = async (requestId: string, approved: boolean) => {
    try {
      await respondToAccessRequest(requestId, approved);
      toast.success(approved ? 'Access Granted' : 'Access Denied', {
        description: approved
          ? 'The officer can now view your complaint details.'
          : 'The access request has been denied.',
      });
      // Refresh access requests
      if (user) {
        const requests = await getAccessRequests(user.id);
        setAccessRequests(requests);
      }
    } catch (error) {
      toast.error('Error', { description: 'Failed to process the request.' });
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} variant="cyber" className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-6 bg-secondary/50 rounded w-1/3 mb-4" />
              <div className="h-4 bg-secondary/50 rounded w-2/3 mb-2" />
              <div className="h-4 bg-secondary/50 rounded w-1/2" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (complaints.length === 0) {
    return (
      <Card variant="cyber">
        <CardContent className="p-12 text-center">
          <FileText className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold mb-2">No Complaints Filed</h3>
          <p className="text-muted-foreground">
            You haven't filed any complaints yet. Click "File New Complaint" to get started.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Access Requests Section */}
      {accessRequests.length > 0 && (
        <Card variant="interactive" className="border-warning/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2 text-warning">
              <Lock className="h-5 w-5" />
              Pending Access Requests
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {accessRequests.map((request) => (
                <div
                  key={request.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-secondary/30"
                >
                  <div>
                    <p className="font-medium">{request.requesterName}</p>
                    <p className="text-sm text-muted-foreground">
                      Requesting access to view your complaint
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAccessResponse(request.id, false)}
                    >
                      Deny
                    </Button>
                    <Button
                      variant="success"
                      size="sm"
                      onClick={() => handleAccessResponse(request.id, true)}
                    >
                      Grant Access
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Complaints List */}
      {complaints.map((complaint) => {
        const StatusIcon = statusIcons[complaint.status];
        return (
          <Card key={complaint.id} variant="interactive" className="doc-card">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <Badge variant={statusVariants[complaint.status]}>
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {STATUS_LABELS[complaint.status]}
                    </Badge>
                    <Badge variant="outline">
                      {COMPLAINT_CATEGORIES[complaint.category]}
                    </Badge>
                  </div>
                  <h3 className="text-lg font-semibold">{complaint.title}</h3>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Filed on</p>
                  <p className="text-sm font-medium">
                    {format(new Date(complaint.createdAt), 'MMM d, yyyy')}
                  </p>
                </div>
              </div>

              <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                {complaint.description}
              </p>

              {/* Blockchain Info */}
              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Blockchain Transaction</p>
                  <p className="hash-display text-[10px]">
                    {complaint.blockchainTxHash.slice(0, 20)}...{complaint.blockchainTxHash.slice(-8)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {complaint.documents.length > 0 && (
                    <Badge variant="secondary">
                      <FileText className="h-3 w-3 mr-1" />
                      {complaint.documents.length} Documents
                    </Badge>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedComplaint(complaint);
                      setIsDialogOpen(true);
                    }}
                  >
                    View Details
                    <ExternalLink className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}

      {/* Complaint Details Dialog */}
      <ComplaintDetailsDialog
        complaint={selectedComplaint}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      />
    </div>
  );
}
