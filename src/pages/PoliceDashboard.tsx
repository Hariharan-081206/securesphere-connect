import { useState, useEffect } from 'react';
import { FolderOpen, Clock, CheckCircle2, Eye, Users, FileText, Search, Filter } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { Complaint, STATUS_LABELS, COMPLAINT_CATEGORIES } from '@/types';
import { getAllComplaints, requestAccess, updateComplaintStatus } from '@/services/blockchainService';
import { toast } from 'sonner';
import { format } from 'date-fns';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ComplaintDetailsDialog } from '@/components/features/ComplaintDetailsDialog';

const statusIcons = {
  pending: Clock,
  under_review: Eye,
  approved: CheckCircle2,
  rejected: Clock,
  resolved: CheckCircle2,
};

const statusVariants: Record<string, 'pending' | 'warning' | 'success' | 'destructive' | 'cyber'> = {
  pending: 'pending',
  under_review: 'warning',
  approved: 'success',
  rejected: 'destructive',
  resolved: 'cyber',
};

export default function PoliceDashboard() {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    const fetchComplaints = async () => {
      setIsLoading(true);
      try {
        const data = await getAllComplaints('police');
        setComplaints(data);
      } catch (error) {
        console.error('Failed to fetch complaints:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchComplaints();
  }, []);

  const handleRequestAccess = async (complaintId: string) => {
    if (!user) return;
    try {
      await requestAccess(complaintId, user.id, 'police');
      toast.success('Access Requested', {
        description: 'Your request has been sent to the complainant.',
      });
    } catch (error) {
      toast.error('Request Failed', {
        description: 'Failed to send access request.',
      });
    }
  };

  const handleUpdateStatus = async (complaintId: string, status: Complaint['status']) => {
    if (!user) return;
    try {
      await updateComplaintStatus(complaintId, status, user.id);
      toast.success('Status Updated', {
        description: `Complaint status changed to ${STATUS_LABELS[status]}`,
      });
      // Refresh complaints
      const data = await getAllComplaints('police');
      setComplaints(data);
    } catch (error) {
      toast.error('Update Failed');
    }
  };

  const filteredComplaints = complaints.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = [
    { label: 'Total Cases', value: complaints.length, icon: FolderOpen, color: 'text-primary' },
    { label: 'Pending', value: complaints.filter(c => c.status === 'pending').length, icon: Clock, color: 'text-warning' },
    { label: 'Under Review', value: complaints.filter(c => c.status === 'under_review').length, icon: Eye, color: 'text-accent' },
    { label: 'Resolved', value: complaints.filter(c => c.status === 'resolved').length, icon: CheckCircle2, color: 'text-success' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Police Dashboard
          </h1>
          <p className="text-muted-foreground">
            View and manage cyber crime complaints
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.label} variant="cyber">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-xl bg-secondary/50 ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card variant="glass">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  variant="secure"
                  placeholder="Search complaints..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-[200px] bg-input border-border/50">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  {Object.entries(STATUS_LABELS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Complaints List */}
        <div className="space-y-4">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <Card key={i} variant="cyber" className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-6 bg-secondary/50 rounded w-1/3 mb-4" />
                  <div className="h-4 bg-secondary/50 rounded w-2/3" />
                </CardContent>
              </Card>
            ))
          ) : filteredComplaints.length === 0 ? (
            <Card variant="cyber">
              <CardContent className="p-12 text-center">
                <FolderOpen className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Complaints Found</h3>
                <p className="text-muted-foreground">
                  {searchQuery || statusFilter !== 'all' 
                    ? 'Try adjusting your search or filters'
                    : 'No complaints have been filed yet'}
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredComplaints.map((complaint) => {
              const StatusIcon = statusIcons[complaint.status];
              return (
                <Card key={complaint.id} variant="interactive">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Badge variant={statusVariants[complaint.status]}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {STATUS_LABELS[complaint.status]}
                          </Badge>
                          <Badge variant="outline">
                            {COMPLAINT_CATEGORIES[complaint.category]}
                          </Badge>
                          {!complaint.accessGranted && (
                            <Badge variant="warning">
                              Access Required
                            </Badge>
                          )}
                        </div>
                        <h3 className="text-lg font-semibold mb-1">{complaint.title}</h3>
                        <p className="text-muted-foreground text-sm line-clamp-2">
                          {complaint.accessGranted 
                            ? complaint.description 
                            : '🔒 Request access to view complaint details'}
                        </p>
                      </div>
                      <div className="text-right ml-4">
                        <p className="text-xs text-muted-foreground">Filed</p>
                        <p className="text-sm font-medium">
                          {format(new Date(complaint.createdAt), 'MMM d, yyyy')}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-border/50">
                      <div className="flex items-center gap-4">
                        {complaint.documents.length > 0 && complaint.accessGranted && (
                          <Badge variant="secondary">
                            <FileText className="h-3 w-3 mr-1" />
                            {complaint.documents.length} Documents
                          </Badge>
                        )}
                        <span className="hash-display text-[10px]">
                          TX: {complaint.blockchainTxHash.slice(0, 16)}...
                        </span>
                      </div>
                      <div className="flex gap-2">
                        {!complaint.accessGranted ? (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleRequestAccess(complaint.id)}
                          >
                            <Users className="h-4 w-4 mr-2" />
                            Request Access
                          </Button>
                        ) : (
                          <>
                            <Select
                              value={complaint.status}
                              onValueChange={(value) => 
                                handleUpdateStatus(complaint.id, value as Complaint['status'])
                              }
                            >
                              <SelectTrigger className="w-[140px] h-9 bg-input">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {Object.entries(STATUS_LABELS).map(([value, label]) => (
                                  <SelectItem key={value} value={value}>{label}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setSelectedComplaint(complaint);
                                setIsDialogOpen(true);
                              }}
                            >
                              View Details
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>

        {/* Complaint Details Dialog */}
        <ComplaintDetailsDialog
          complaint={selectedComplaint}
          open={isDialogOpen}
          onOpenChange={setIsDialogOpen}
          canEdit={true}
        />
      </div>
    </DashboardLayout>
  );
}
