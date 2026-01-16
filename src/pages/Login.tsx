import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Shield, Lock, ArrowLeft, Loader2, Eye, EyeOff, User, Badge, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Header } from '@/components/layout/Header';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { UserRole } from '@/types';
import { cn } from '@/lib/utils';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormData = z.infer<typeof loginSchema>;

const roleConfig = {
  citizen: {
    icon: User,
    title: 'Citizen Portal',
    description: 'Access your secure complaint dashboard',
    gradient: 'from-emerald-500 to-teal-600',
    redirect: '/dashboard',
  },
  police: {
    icon: Badge,
    title: 'Police Portal',
    description: 'Access investigation dashboard',
    gradient: 'from-blue-500 to-indigo-600',
    redirect: '/police',
  },
  official: {
    icon: Crown,
    title: 'Officials Portal',
    description: 'Administrative access with full privileges',
    gradient: 'from-amber-500 to-orange-600',
    redirect: '/official',
  },
};

export default function Login() {
  const { role } = useParams<{ role: UserRole }>();
  const navigate = useNavigate();
  const { login, isLoading, error } = useAuth();
  const { t } = useLanguage();
  const [showPassword, setShowPassword] = useState(false);

  const config = roleConfig[role as UserRole] || roleConfig.citizen;
  const RoleIcon = config.icon;

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    const success = await login(data.email, data.password, role as UserRole);
    if (success) {
      navigate(config.redirect);
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 cyber-grid opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 blur-[150px] rounded-full" />
      
      <Header showLanguageSelector={true} />
      
      <main className="relative min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="w-full max-w-md animate-fade-in">
          {/* Back Button */}
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="mb-6 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>

          <Card variant="glass">
            <CardHeader className="text-center pb-8">
              {/* Role Icon */}
              <div className={cn(
                "w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4",
                `bg-gradient-to-br ${config.gradient}`
              )}>
                <RoleIcon className="h-10 w-10 text-white" />
              </div>

              <CardTitle className="text-2xl">{config.title}</CardTitle>
              <CardDescription>{config.description}</CardDescription>
            </CardHeader>

            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t('login.email')}</FormLabel>
                        <FormControl>
                          <Input
                            variant="secure"
                            type="email"
                            placeholder="Enter your email"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t('login.password')}</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input
                              variant="secure"
                              type={showPassword ? 'text' : 'password'}
                              placeholder="Enter your password"
                              {...field}
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                              onClick={() => setShowPassword(!showPassword)}
                            >
                              {showPassword ? (
                                <EyeOff className="h-4 w-4 text-muted-foreground" />
                              ) : (
                                <Eye className="h-4 w-4 text-muted-foreground" />
                              )}
                            </Button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {error && (
                    <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm">
                      {error}
                    </div>
                  )}

                  <Button
                    type="submit"
                    variant="cyber"
                    size="lg"
                    className="w-full"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Authenticating...
                      </>
                    ) : (
                      <>
                        <Lock className="h-5 w-5" />
                        {t('login.submit')}
                      </>
                    )}
                  </Button>
                </form>
              </Form>

              {/* Demo Credentials */}
              <div className="mt-6 p-4 rounded-lg bg-secondary/30 border border-border/50">
                <p className="text-xs text-muted-foreground text-center mb-2">Demo Credentials</p>
                <p className="text-xs text-center font-mono">
                  {role === 'citizen' && 'citizen@example.com'}
                  {role === 'police' && 'officer@police.gov'}
                  {role === 'official' && 'official@police.gov'}
                </p>
                <p className="text-xs text-center text-muted-foreground">Password: any 6+ characters</p>
              </div>
            </CardContent>
          </Card>

          {/* Security Notice */}
          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <Lock className="h-3 w-3" />
            <span>Secured with blockchain technology</span>
          </div>
        </div>
      </main>
    </div>
  );
}
