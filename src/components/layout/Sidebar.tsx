import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Home,
  FileText,
  MessageSquare,
  Settings,
  LogOut,
  Shield,
  Users,
  BarChart3,
  FolderOpen,
} from 'lucide-react';

export function Sidebar() {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const citizenLinks = [
    { to: '/dashboard', icon: Home, label: t('nav.home') },
    { to: '/dashboard/complaints', icon: FileText, label: t('nav.complaints') },
    { to: '/dashboard/chatbot', icon: MessageSquare, label: t('nav.chatbot') },
  ];

  const policeLinks = [
    { to: '/police', icon: Home, label: 'Dashboard' },
    { to: '/police/complaints', icon: FolderOpen, label: 'Complaints' },
    { to: '/police/requests', icon: Users, label: 'Access Requests' },
  ];

  const officialLinks = [
    { to: '/official', icon: Home, label: 'Dashboard' },
    { to: '/official/complaints', icon: FolderOpen, label: 'All Complaints' },
    { to: '/official/analytics', icon: BarChart3, label: 'Analytics' },
    { to: '/official/officers', icon: Users, label: 'Officers' },
  ];

  const links = user?.role === 'citizen' 
    ? citizenLinks 
    : user?.role === 'police' 
      ? policeLinks 
      : officialLinks;

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-64 border-r border-sidebar-border bg-sidebar">
      <div className="flex flex-col h-full p-4">
        {/* User Info */}
        <div className="mb-6 p-4 rounded-xl bg-sidebar-accent">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-primary-foreground font-semibold">
                {user?.name.charAt(0)}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">
                {user?.name}
              </p>
              <p className="text-xs text-muted-foreground capitalize">
                {user?.role}
              </p>
            </div>
          </div>
          {user?.blockchainAddress && (
            <div className="mt-3">
              <p className="text-xs text-muted-foreground">Wallet</p>
              <p className="hash-display truncate text-[10px]">
                {user.blockchainAddress}
              </p>
            </div>
          )}
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/dashboard' || link.to === '/police' || link.to === '/official'}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                )
              }
            >
              <link.icon className="h-5 w-5" />
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Bottom Actions */}
        <div className="mt-auto space-y-2">
          <Button
            variant="ghost"
            className="w-full justify-start text-sidebar-foreground hover:text-destructive"
            onClick={handleLogout}
          >
            <LogOut className="h-5 w-5 mr-3" />
            {t('nav.logout')}
          </Button>
        </div>
      </div>
    </aside>
  );
}
