
import React, { useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '@/components/auth/AuthContext';
import { Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from '@/components/ui/use-toast';

const Dashboard: React.FC = () => {
  const { user, isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  
  useEffect(() => {
    if (isAuthenticated && user) {
      // Welcome toast when user lands on dashboard
      toast({
        title: `Welcome back, ${user.firstName || 'User'}!`,
        description: `You are logged in as a ${user.role.charAt(0).toUpperCase() + user.role.slice(1)}.`,
      });
      
      // Redirect based on user role after a short delay to allow the toast to be shown
      const redirectTimer = setTimeout(() => {
        switch (user.role) {
          case 'developer':
            navigate('/developer');
            break;
          case 'principal':
            navigate('/principal');
            break;
          case 'teacher':
            navigate('/teacher');
            break;
          case 'student':
            navigate('/student');
            break;
          case 'parent':
            navigate('/parent');
            break;
          default:
            navigate('/');
        }
      }, 800); // Short delay for toast visibility
      
      return () => clearTimeout(redirectTimer);
    }
  }, [isAuthenticated, user, navigate]);
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <h3 className="text-xl font-medium">Loading your dashboard...</h3>
          <p className="text-muted-foreground mt-2">Please wait while we prepare your workspace.</p>
        </motion.div>
      </div>
    );
  }
  
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }
  
  // This return is just a fallback - the useEffect should handle redirection
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center"
      >
        <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
        <h3 className="text-xl font-medium">Redirecting to your dashboard...</h3>
        <p className="text-muted-foreground mt-2">You'll be redirected momentarily.</p>
      </motion.div>
    </div>
  );
};

export default Dashboard;
