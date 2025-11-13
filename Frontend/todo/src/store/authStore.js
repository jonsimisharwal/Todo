import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      
      // Set authentication data
      setAuth: (token, user) => {
        set({ token, user });
      },
      
      // Logout user
      logout: () => {
        set({ token: null, user: null });
      },
      
      // Check if user is authenticated
      isAuthenticated: () => {
        const state = get();
        return !!state.token;
      }
    }),
    {
      name: 'auth-storage', // name in localStorage
    }
  )
);