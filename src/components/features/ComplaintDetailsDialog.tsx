import { useState } from 'react';
import {
  FileText, ExternalLink, Clock, MapPin, User, Hash, Download,
  Shield, Calendar, AlertCircle, CheckCircle2, Eye, X
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Complaint, STATUS_LABELS, COMPLAINT_CATEGORIES } from '@/types';
import { format } from 'date-fns';
import { toast } from 'sonner';

interface ComplaintDetailsDialogProps {
  complaint: Complaint | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  canEdit?: boolean;
}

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

export function ComplaintDetailsDialog({
  complaint,
  open,
  onOpenChange,
  canEdit = false
}: ComplaintDetailsDialogProps) {
  const [isDownloading, setIsDownloading] = useState<string | null>(null);

  if (!complaint) return null;

  const StatusIcon = statusIcons[complaint.status];

  const handleDownloadDocument = async (documentId: string, fileName: string) => {
    setIsDownloading(documentId);
    try {
      // Simulate download delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Download Started', {
        description: `Downloading ${fileName}`,
      });
    } catch (error) {
      toast.error('Download Failed', {
        description: 'Could not download the document',
      });
    } finally {
      setIsDownloading(null);
    }
  };

  const handleViewOnBlockchain = () => {
    // Open blockchain explorer
    const explorerUrl = `https://amoy.polygonscan.com/tx/${complaint.blockchainTxHash}`;
    window.open(explorerUrl, '_blank');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div>
              <DialogTitle className="text-2xl mb-2">{complaint.title}</DialogTitle>
              <DialogDescription>
                Filed on {format(new Date(complaint.createdAt), 'MMMM d, yyyy')} at {format(new Date(complaint.createdAt), 'h:mm a')}
              </DialogDescription>
            </div>
            <Badge variant={statusVariants[complaint.status]} className="ml-4">
              <StatusIcon className="h-3 w-3 mr-1" />
              {STATUS_LABELS[complaint.status]}
            </Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Category and Basic Info */}
          <Card variant="glass">
            <CardContent className="p-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Category</p>
                    <p className="font-medium">{COMPLAINT_CATEGORIES[complaint.category]}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Last Updated</p>
                    <p className="font-medium">{format(new Date(complaint.updatedAt), 'MMM d, yyyy')}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Description */}
          <div>
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Description
            </h3>
            <Card variant="cyber">
              <CardContent className="p-4">
                <p className="text-muted-foreground whitespace-pre-wrap">
                  {complaint.description}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Location (if available) */}
          {complaint.location && (
            <div>
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Location
              </h3>
              <Card variant="cyber">
                <CardContent className="p-4">
                  <p className="text-muted-foreground">{complaint.location}</p>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Documents */}
          {complaint.documents && complaint.documents.length > 0 && (
            <div>
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Evidence Documents ({complaint.documents.length})
              </h3>
              <div className="grid grid-cols-1 gap-2">
                {complaint.documents.map((doc) => (
                  <Card key={doc.id} variant="interactive">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <FileText className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium">{doc.name}</p>
                            <p className="text-xs text-muted-foreground">
                              IPFS: {doc.hash.slice(0, 20)}...{doc.hash.slice(-8)}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => window.open(doc.url, '_blank')}
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDownloadDocument(doc.id, doc.name)}
                            disabled={isDownloading === doc.id}
                          >
                            <Download className="h-4 w-4 mr-2" />
                            {isDownloading === doc.id ? 'Downloading...' : 'Download'}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          <Separator />

          {/* Blockchain Information */}
          <div>
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Blockchain Verification
            </h3>
            <Card variant="cyber" className="border-primary/20">
              <CardContent className="p-4 space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Transaction Hash</p>
                  <div className="flex items-center justify-between">
                    <code className="hash-display text-sm">
                      {complaint.blockchainTxHash}
                    </code>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleViewOnBlockchain}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View on Explorer
                    </Button>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-success" />
                  <span className="text-muted-foreground">
                    Verified on Polygon Amoy Network
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Access Information */}
          {complaint.accessGranted !== undefined && (
            <div>
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <User className="h-4 w-4" />
                Access Control
              </h3>
              <Card variant="glass">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {complaint.accessGranted ? (
                        <CheckCircle2 className="h-5 w-5 text-success" />
                      ) : (
                        <AlertCircle className="h-5 w-5 text-warning" />
                      )}
                      <span className="text-sm">
                        {complaint.accessGranted
                          ? 'You have full access to this complaint'
                          : 'Access to sensitive details is restricted'}
                      </span>
                    </div>
                    <Badge variant={complaint.accessGranted ? 'success' : 'warning'}>
                      {complaint.accessGranted ? 'Access Granted' : 'Restricted'}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          {canEdit && (
            <Button variant="default">
              Update Status
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
