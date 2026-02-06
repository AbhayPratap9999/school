
import { supabase } from '@/integrations/supabase/client';
import { UserRole } from '@/types';

export interface SignUpData {
  email: string;
  password: string;
  options?: {
    data?: {
      first_name: string;
      last_name: string;
      username: string;
      role: UserRole;
    };
  };
}

export const signUp = async (data: SignUpData) => {
  const { data: userData, error } = await supabase.auth.signUp(data);
  
  if (error) {
    throw new Error(error.message);
  }
  
  return userData;
};

export const signIn = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  
  if (error) {
    throw new Error(error.message);
  }
  
  return data;
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  
  if (error) {
    throw new Error(error.message);
  }
  
  return true;
};

// Enhanced mock authentication for demo purposes
export const loginUser = async ({ email, password }: { email: string; password: string }) => {
  try {
    // For demo purposes, check if this is one of our demo accounts
    const demoAccounts = getDemoAccounts();
    const isDemoAccount = demoAccounts.some(
      account => account.username === email && account.password === password
    );
    
    if (isDemoAccount) {
      // Simulate successful login for demo accounts
      let role = 'user';
      if (email.includes('developer')) role = 'developer';
      else if (email.includes('principal')) role = 'principal';
      else if (email.includes('teacher')) role = 'teacher';
      else if (email.includes('student')) role = 'student';
      else if (email.includes('parent')) role = 'parent';
      
      return { 
        success: true, 
        data: {
          user: {
            id: `demo-${Date.now()}`,
            email: email,
            user_metadata: {
              first_name: email.split('@')[0],
              last_name: 'User',
              role: role
            }
          },
          session: { access_token: 'demo-token', refresh_token: 'demo-refresh' }
        }
      };
    }
    
    // Fall back to real Supabase auth for non-demo accounts
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    
    if (error) {
      return { success: false, error };
    }
    
    return { success: true, data };
  } catch (error) {
    return { success: false, error };
  }
};

export const logoutUser = async () => {
  const { error } = await supabase.auth.signOut();
  return { success: !error, error };
};

export const getCurrentUser = async () => {
  try {
    const { data: { user: authUser } } = await supabase.auth.getUser();
    
    if (!authUser) {
      return { user: null, error: null };
    }
    
    // For a real app, fetch from profiles table
    // For demo, construct from auth data
    return { 
      user: {
        id: authUser.id,
        email: authUser.email,
        firstName: authUser.user_metadata?.first_name || authUser.email?.split('@')[0] || 'User',
        lastName: authUser.user_metadata?.last_name || 'User',
        role: (authUser.user_metadata?.role as UserRole) || 'student',
        profileImage: authUser.user_metadata?.avatar_url || null,
      },
      error: null
    };
  } catch (error) {
    console.error('Error getting current user:', error);
    return { user: null, error };
  }
};

export const getDemoAccounts = () => {
  return [
    { username: 'developer@demo.com', password: 'password' },
    { username: 'principal@demo.com', password: 'password' },
    { username: 'teacher@demo.com', password: 'password' },
    { username: 'student@demo.com', password: 'password' },
    { username: 'parent@demo.com', password: 'password' },
  ];
};
