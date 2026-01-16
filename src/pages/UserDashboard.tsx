import { useState } from 'react';
import { Plus, FileText, Shield, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ComplaintForm } from '@/components/features/ComplaintForm';
import { ComplaintsList } from '@/components/features/ComplaintsList';
import { useAuth } from '@/contexts/AuthContext';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from '@/components/ui/dialog';

const stats = [
  { label: 'Total Complaints', value: '3', icon: FileText, color: 'text-primary' },
  { label: 'Pending', value: '1', icon: Clock, color: 'text-warning' },
  { label: 'Under Review', value: '1', icon: AlertCircle, color: 'text-accent' },
  { label: 'Resolved', value: '1', icon: CheckCircle2, color: 'text-success' },
];

export default function UserDashboard() {
  const { user } = useAuth();
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Welcome back, {user?.name?.split(' ')[0]}
            </h1>
            <p className="text-muted-foreground">
              Manage your cyber crime complaints securely
            </p>
          </div>
          <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogTrigger asChild>
              <Button variant="cyber" size="lg">
                <Plus className="h-5 w-5" />
                File New Complaint
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-background border-border">
              <ComplaintForm onSuccess={() => setIsFormOpen(false)} />
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Grid */}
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

        {/* Security Notice */}
        <Card variant="glass" className="border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-primary/20">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">
                  Your Data is Protected
                </h3>
                <p className="text-sm text-muted-foreground">
                  All your complaints and documents are encrypted and stored on the blockchain. 
                  Only authorized personnel with your explicit permission can access your information.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Complaints Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-foreground">My Complaints</h2>
          </div>
          <ComplaintsList />
        </div>
      </div>
    </DashboardLayout>
  );
}
