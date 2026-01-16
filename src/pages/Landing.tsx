import { useNavigate } from 'react-router-dom';
import { Shield, User, Badge, Crown, Lock, ChevronRight, Globe } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Header } from '@/components/layout/Header';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

const roles = [
  {
    id: 'citizen',
    icon: User,
    title: 'landing.citizen',
    description: 'File complaints securely and anonymously',
    path: '/login/citizen',
    gradient: 'from-emerald-500 to-teal-600',
    features: ['Anonymous reporting', 'Document upload', 'Track status'],
  },
  {
    id: 'police',
    icon: Badge,
    title: 'landing.police',
    description: 'Access and investigate complaints',
    path: '/login/police',
    gradient: 'from-blue-500 to-indigo-600',
    features: ['View complaints', 'Request access', 'Update status'],
  },
  {
    id: 'official',
    icon: Crown,
    title: 'landing.official',
    description: 'Full administrative access',
    path: '/login/official',
    gradient: 'from-amber-500 to-orange-600',
    features: ['All complaints', 'Analytics', 'Manage officers'],
  },
];

export default function Landing() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 cyber-grid opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[300px] bg-accent/10 blur-[100px] rounded-full" />
      
      <Header />
      
      <main className="relative pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Lock className="h-4 w-4 text-primary" />
              <span className="text-sm text-primary font-medium">Blockchain Protected</span>
            </div>
            
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="relative">
                <Shield className="h-16 w-16 text-primary animate-float" />
                <div className="absolute inset-0 blur-xl bg-primary/40" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gradient-cyber">
                {t('landing.title')}
              </h1>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
              {t('landing.subtitle')}
            </h2>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('landing.description')}
            </p>
          </div>

          {/* Role Selection Cards */}
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {roles.map((role, index) => (
              <Card
                key={role.id}
                variant="glass"
                className={cn(
                  "role-card group cursor-pointer animate-fade-in",
                  `delay-[${index * 100}ms]`
                )}
                onClick={() => navigate(role.path)}
              >
                <div className="flex flex-col h-full">
                  {/* Icon */}
                  <div className={cn(
                    "w-16 h-16 rounded-2xl flex items-center justify-center mb-6",
                    `bg-gradient-to-br ${role.gradient}`
                  )}>
                    <role.icon className="h-8 w-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {t(role.title)}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-6">
                    {role.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6 flex-1">
                    {role.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <div className="flex items-center gap-2 text-primary font-medium group-hover:gap-4 transition-all">
                    <span>Continue</span>
                    <ChevronRight className="h-4 w-4" />
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 text-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-8 text-muted-foreground text-sm">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-primary" />
                <span>End-to-End Encryption</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-primary" />
                <span>Blockchain Secured</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-primary" />
                <span>10+ Languages Supported</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
