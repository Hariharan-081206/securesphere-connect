import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ComplaintsList } from '@/components/features/ComplaintsList';

export default function UserComplaints() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">My Complaints</h1>
          <p className="text-muted-foreground">
            View and manage all your submitted complaints
          </p>
        </div>
        <ComplaintsList />
      </div>
    </DashboardLayout>
  );
}
