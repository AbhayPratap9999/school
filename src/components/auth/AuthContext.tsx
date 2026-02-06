
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, AuthContextType } from '@/types';
import { supabase } from '@/integrations/supabase/client';
import { getCurrentUser, loginUser, logoutUser, signUp as signUpService } from '@/services/authService';

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  login: async () => {},
  logout: () => {},
  signup: async () => {},
  error: null
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_IN' || event === 'USER_UPDATED') {
          // We'll get the user profile in the effect below
          setIsLoading(true);
          
          // Fetch user profile after sign in
          try {
            const { user, error } = await getCurrentUser();
            if (error) throw error;
            setUser(user);
          } catch (err) {
            console.error("Error loading user:", err);
            setUser(null);
          } finally {
            setIsLoading(false);
          }
        } else if (event === 'SIGNED_OUT') {
          setUser(null);
          setIsLoading(false);
        }
      }
    );

    // Check for existing session and load user profile
    const loadUser = async () => {
      setIsLoading(true);
      try {
        const { user, error } = await getCurrentUser();
        if (error) throw error;
        setUser(user);
      } catch (err) {
        console.error("Error loading user:", err);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    loadUser();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const login = async (username: string, password: string): Promise<void> => {
    setIsLoading(true);
    setError(null);
    
    try {
      // In a real implementation this should use email, but for demo compatibility 
      // we're using the mock data behavior of treating username as email
      const { success, error, data } = await loginUser({ 
        email: username.includes('@') ? username : `${username}@schoollms.com`, 
        password 
      });
      
      if (!success) {
        throw new Error(error?.message || 'Login failed');
      }
      
      // Manually fetch user profile after successful login
      // For demo purposes, determine role from email
      let role = 'user';
      if (username.includes('developer')) {
        role = 'developer';
      } else if (username.includes('principal')) {
        role = 'principal';
      } else if (username.includes('teacher')) {
        role = 'teacher';
      } else if (username.includes('student')) {
        role = 'student';
      } else if (username.includes('parent')) {
        role = 'parent';
      }
      
      // Set user with role information for demo
      const userEmail = username.includes('@') ? username : `${username}@schoollms.com`;
      setUser({
        id: Date.now(),
        username: username.split('@')[0], // Added missing username property
        email: userEmail,
        firstName: username.split('@')[0],
        lastName: 'User',
        role: role as any,
        profileImage: null
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
      console.error("Login error:", err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await logoutUser();
      setUser(null);
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (data: any) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await signUpService(data);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Signup failed');
      console.error("Signup error:", err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: !!user, 
      isLoading, 
      login, 
      logout,
      signup,
      error 
    }}>
      {children}
    </AuthContext.Provider>
  );
};
