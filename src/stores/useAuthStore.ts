// src/stores/useAuthStore.ts
import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';

interface AuthState {
  token: string | null;
  isAuthenticated: boolean;
  login: (token: string) => void;
  logout: () => void;
  hydrate: () => void;
}

const useAuthStore = create<AuthState>((set) => ({
  token: null,
  isAuthenticated: false,
  login: async (token: string) => {
    await SecureStore.setItemAsync('authToken', token);
    set({ token, isAuthenticated: true });
  },
  logout: async () => {
    await SecureStore.deleteItemAsync('authToken');
    set({ token: null, isAuthenticated: false });
  },
  hydrate: async () => {
    const token = await SecureStore.getItemAsync('authToken');
    if (token) {
      set({ token, isAuthenticated: true });
    }
  },
}));

export default useAuthStore;