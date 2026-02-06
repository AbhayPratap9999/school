
import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from '@/components/ui/use-toast';
import { School, ArrowLeft, AlertCircle } from 'lucide-react';
import { getDemoAccounts } from '@/services/authService';
import { useAuth } from '@/components/auth/AuthContext';
import { Alert, AlertDescription } from '@/components/ui/alert';

const formSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean().optional(),
});

type FormData = z.infer<typeof formSchema>;

const Login = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const demoAccounts = getDemoAccounts();
  const { login, user, isAuthenticated, error } = useAuth();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      // Redirect to appropriate dashboard based on role
      let redirectPath = '/dashboard'; // Default
      navigate(redirectPath);
    }
  }, [isAuthenticated, user, navigate]);

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    setLoginError(null);
    
    try {
      await login(data.email, data.password);
      
      // The redirects will be handled by the useEffect when authentication state changes
      toast({
        title: 'Successfully logged in!',
        description: 'Redirecting to dashboard...',
      });
    } catch (error) {
      console.error('Login error:', error);
      setLoginError('Invalid email or password. Please try again.');
      toast({
        title: 'Login failed',
        description: 'Invalid email or password.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithDemo = (account: { username: string; password: string }) => {
    form.setValue('email', account.username);
    form.setValue('password', account.password);
    
    // Auto-submit after selecting demo account
    setTimeout(() => {
      form.handleSubmit(onSubmit)();
    }, 500);
  };

  // Animation variants
  const containerVariants = {
    initial: { opacity: 0 },
    animate: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-primary/5 p-4">
      <div className="grid md:grid-cols-2 gap-6 w-full max-w-4xl mx-auto">
        <motion.div 
          className="p-6 bg-card rounded-xl shadow-lg border"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-6 flex justify-between items-center">
            <Button asChild variant="ghost" size="sm">
              <Link to="/" className="flex items-center gap-1">
                <ArrowLeft className="h-4 w-4" />
                Back to home
              </Link>
            </Button>
          </div>
          
          <motion.div 
            variants={containerVariants}
            initial="initial"
            animate="animate"
            className="space-y-6"
          >
            <motion.div variants={itemVariants} className="mb-8">
              <h1 className="text-2xl font-bold mb-2">Welcome back</h1>
              <p className="text-muted-foreground">
                Sign in to your account to continue
              </p>
            </motion.div>
            
            {loginError && (
              <motion.div 
                variants={itemVariants}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Alert variant="destructive" className="mb-4">
                  <AlertCircle className="h-4 w-4 mr-2" />
                  <AlertDescription>
                    {loginError}
                  </AlertDescription>
                </Alert>
              </motion.div>
            )}
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <motion.div variants={itemVariants}>
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="you@example.com" 
                            {...field} 
                            className="focus-visible:ring-primary"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <Input 
                            type="password" 
                            {...field} 
                            className="focus-visible:ring-primary"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  className="flex items-center justify-between"
                >
                  <FormField
                    control={form.control}
                    name="rememberMe"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <FormLabel className="text-sm font-medium cursor-pointer">
                          Remember me
                        </FormLabel>
                      </FormItem>
                    )}
                  />
                  <Button variant="link" className="p-0 h-auto text-sm">
                    Forgot password?
                  </Button>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <Button 
                    type="submit" 
                    className="w-full"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Signing in...' : 'Sign In'}
                  </Button>
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  className="text-center my-4"
                >
                  <p className="text-sm text-muted-foreground">Don't have an account? {' '}
                    <Button asChild variant="link" className="p-0">
                      <Link to="/signup">Sign up</Link>
                    </Button>
                  </p>
                </motion.div>
              </form>
            </Form>

            <motion.div
              variants={itemVariants}
              className="mt-8 border-t pt-6"
            >
              <p className="text-sm font-medium mb-4 text-center">Quick Demo Access</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {demoAccounts.map((account, i) => {
                  const role = account.username.split('@')[0];
                  return (
                    <Button 
                      key={i} 
                      variant="outline" 
                      size="sm"
                      className="text-sm justify-start hover:bg-primary/10 transition-all"
                      onClick={() => loginWithDemo(account)}
                    >
                      <span className="capitalize">{role}</span> Demo
                    </Button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="hidden md:flex items-center justify-center p-6 bg-card rounded-xl shadow-lg border overflow-hidden relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-purple-500/10 z-0 animate-pulse"></div>
          <div className="relative z-10 text-center">
            <motion.div 
              className="mb-6 flex justify-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <School className="h-20 w-20 text-primary" />
            </motion.div>
            <motion.h2 
              className="text-3xl font-bold mb-4"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              School LMS
            </motion.h2>
            <motion.p 
              className="text-muted-foreground mb-6 max-w-xs mx-auto"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              A comprehensive learning management system for students, teachers, principals, and parents.
            </motion.p>
            <motion.div 
              className="space-y-4"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <div className="p-4 bg-card rounded-lg shadow border hover:shadow-md transition-shadow">
                <div className="text-left">
                  <p className="font-medium">What our users say:</p>
                  <p className="text-sm italic text-muted-foreground mt-2">
                    "School LMS has transformed how our institution operates. The comprehensive dashboard gives me insight into every aspect of our school."
                  </p>
                  <p className="text-sm mt-2">— Sarah J., Principal</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
