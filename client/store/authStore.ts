import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { API_ENDPOINTS } from '@/constants/Config';
import { loggerFetch } from '@/utils/api';

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setToken: (token: string) => Promise<void>;
  setUser: (user: User) => void;
  logout: () => Promise<void>;
  initialize: () => Promise<void>;
}

const TOKEN_KEY = 'auth_token';

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,

  setToken: async (token: string) => {
    try {
      await SecureStore.setItemAsync(TOKEN_KEY, token);
      set({ token, isAuthenticated: !!token });
    } catch (error) {
      console.error('Error saving token', error);
    }
  },

  setUser: (user: User) => {
    set({ user });
  },

  logout: async () => {
    try {
      await SecureStore.deleteItemAsync(TOKEN_KEY);
      set({ user: null, token: null, isAuthenticated: false });
    } catch (error) {
      console.error('Error deleting token', error);
    }
  },

  initialize: async () => {
    set({ isLoading: true });
    try {
      const token = await SecureStore.getItemAsync(TOKEN_KEY);
      if (token) {
        set({ token, isAuthenticated: true });
        
        // Fetch user profile
        try {
          const response = await loggerFetch(API_ENDPOINTS.ME, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          
          if (response.ok) {
            const data = await response.json();
            set({ user: data.user });
          } else {
            // Token might be expired
            await get().logout();
          }
        } catch (fetchError) {
          console.error('Error fetching profile during initialization', fetchError);
        }
      }
    } catch (error) {
      console.error('Error initializing auth store', error);
    } finally {
      set({ isLoading: false });
    }
  },
}));
