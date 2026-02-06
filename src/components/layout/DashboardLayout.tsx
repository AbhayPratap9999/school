
import React, { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/components/auth/AuthContext';
import Header from './Header';
import Sidebar from './Sidebar';
import { UserRole } from '@/types';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
  requiredRole?: UserRole | UserRole[];
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ 
  children, 
  requiredRole 
}) => {
  const { user, isAuthenticated, isLoading } = useAuth();
  
  // Show loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <motion.div 
          className="flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Loader2 className="h-12 w-12 text-primary animate-spin mb-4" />
          <div className="text-lg text-muted-foreground">Loading your dashboard...</div>
        </motion.div>
      </div>
    );
  }
  
  // Redirect to login if not authenticated
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }
  
  // Check if user has required role
  if (requiredRole) {
    const requiredRoles = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
    
    if (!requiredRoles.includes(user.role)) {
      // Redirect to appropriate dashboard based on role
      let redirectPath = '/';
      
      switch (user.role) {
        case 'developer':
          redirectPath = '/developer';
          break;
        case 'principal':
          redirectPath = '/principal';
          break;
        case 'teacher':
          redirectPath = '/teacher';
          break;
        case 'student':
          redirectPath = '/student';
          break;
        case 'parent':
          redirectPath = '/parent';
          break;
      }
      
      return <Navigate to={redirectPath} replace />;
    }
  }
  
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <motion.main 
          className="flex-1 overflow-y-auto bg-background p-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.main>
      </div>
    </div>
  );
};

export default DashboardLayout;
