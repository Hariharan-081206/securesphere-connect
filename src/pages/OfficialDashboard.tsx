import { useState, useEffect } from 'react';
import { 
  FolderOpen, Clock, CheckCircle2, Eye, Users, FileText, Search, Filter,
  BarChart3, TrendingUp, Shield, Crown, AlertTriangle
} from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { Complaint, STATUS_LABELS, COMPLAINT_CATEGORIES, ComplaintCategory } from '@/types';
import { getAllComplaints, updateComplaintStatus } from '@/services/blockchainService';
import { toast } from 'sonner';
import { format } from 'date-fns';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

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

const CHART_COLORS = ['#14b8a6', '#0ea5e9', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function OfficialDashboard() {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'overview' | 'complaints' | 'analytics'>('overview');

  useEffect(() => {
    const fetchComplaints = async () => {
      setIsLoading(true);
      try {
        const data = await getAllComplaints('official');
        setComplaints(data);
      } catch (error) {
        console.error('Failed to fetch complaints:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchComplaints();
  }, []);

  const handleUpdateStatus = async (complaintId: string, status: Complaint['status']) => {
    if (!user) return;
    try {
      await updateComplaintStatus(complaintId, status, user.id);
      toast.success('Status Updated', {
        description: `Complaint status changed to ${STATUS_LABELS[status]}`,
      });
      const data = await getAllComplaints('official');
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

  // Analytics Data
  const statusData = Object.entries(STATUS_LABELS).map(([status, label]) => ({
    name: label,
    value: complaints.filter(c => c.status === status).length,
  })).filter(d => d.value > 0);

  const categoryData = Object.entries(COMPLAINT_CATEGORIES).map(([category, label]) => ({
    name: label.split(' ')[0],
    count: complaints.filter(c => c.category === category).length,
  })).filter(d => d.count > 0);

  const stats = [
    { label: 'Total Cases', value: complaints.length, icon: FolderOpen, color: 'text-primary', trend: '+12%' },
    { label: 'Critical', value: complaints.filter(c => c.status === 'pending').length, icon: AlertTriangle, color: 'text-destructive', trend: '-5%' },
    { label: 'Resolution Rate', value: '67%', icon: TrendingUp, color: 'text-success', trend: '+8%' },
    { label: 'Avg. Response', value: '2.3d', icon: Clock, color: 'text-accent', trend: '-15%' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600">
                <Crown className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-foreground">
                Officials Dashboard
              </h1>
            </div>
            <p className="text-muted-foreground">
              Full administrative access to all complaints and analytics
            </p>
          </div>
          <Badge variant="cyber" className="px-4 py-2">
            <Shield className="h-4 w-4 mr-2" />
            Administrator Access
          </Badge>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 border-b border-border/50 pb-2">
          {(['overview', 'complaints', 'analytics'] as const).map((tab) => (
            <Button
              key={tab}
              variant={activeTab === tab ? 'default' : 'ghost'}
              onClick={() => setActiveTab(tab)}
              className="capitalize"
            >
              {tab}
            </Button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <>
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat) => (
                <Card key={stat.label} variant="cyber">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                        <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                        <p className={`text-xs mt-1 ${stat.trend.startsWith('+') ? 'text-success' : 'text-destructive'}`}>
                          {stat.trend} from last month
                        </p>
                      </div>
                      <div className={`p-3 rounded-xl bg-secondary/50 ${stat.color}`}>
                        <stat.icon className="h-6 w-6" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Quick Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card variant="cyber">
                <CardHeader>
                  <CardTitle className="text-lg">Cases by Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={statusData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={5}
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}`}
                        >
                          {statusData.map((_, index) => (
                            <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card variant="cyber">
                <CardHeader>
                  <CardTitle className="text-lg">Cases by Category</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={categoryData}>
                        <XAxis dataKey="name" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                        <YAxis tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px',
                          }}
                        />
                        <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        )}

        {activeTab === 'complaints' && (
          <>
            {/* Filters */}
            <Card variant="glass">
              <CardContent className="p-4">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      variant="secure"
                      placeholder="Search all complaints..."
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
                              <Badge variant={complaint.accessGranted ? 'success' : 'warning'}>
                                {complaint.accessGranted ? 'Access Granted' : 'Pending Access'}
                              </Badge>
                            </div>
                            <h3 className="text-lg font-semibold mb-1">{complaint.title}</h3>
                            <p className="text-muted-foreground text-sm line-clamp-2">
                              {complaint.description}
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
                            <Badge variant="secondary">
                              <FileText className="h-3 w-3 mr-1" />
                              {complaint.documents.length} Documents
                            </Badge>
                            <span className="hash-display text-[10px]">
                              TX: {complaint.blockchainTxHash.slice(0, 16)}...
                            </span>
                          </div>
                          <div className="flex gap-2">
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
                            <Button variant="outline" size="sm">
                              View Full Details
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })
              )}
            </div>
          </>
        )}

        {activeTab === 'analytics' && (
          <Card variant="cyber">
            <CardContent className="p-12 text-center">
              <BarChart3 className="h-16 w-16 mx-auto text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Advanced Analytics</h3>
              <p className="text-muted-foreground">
                Detailed analytics and reporting features coming soon.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
