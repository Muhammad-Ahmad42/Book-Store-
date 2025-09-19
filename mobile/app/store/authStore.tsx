// store/authStore.ts
import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface User {
  name: string;
  email: string;
}

interface RegisterResponse {
  success: boolean;
  message?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  register: (name: string, email: string, password: string) => Promise<RegisterResponse>;
  login: (email: string, password: string) => Promise<RegisterResponse>;
  checkAuth: () => Promise<void>;
  logout: () => Promise<void>; // ← added logout
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isLoading: false,

  register: async (name, email, password) => {
    set({ isLoading: true });
    try {
      const response = await fetch("http://192.168.18.2:3000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, username: name, email, password }),
      });

      const parseBody = async () => {
        const text = await response.text();
        try { return JSON.parse(text); } catch { return text; }
      };

      if (!response.ok) {
        const errBody = await parseBody();
        const message = typeof errBody === "string" ? errBody : errBody?.message || errBody?.error || "Failed to register";
        throw new Error(message);
      }

      const data = await parseBody();
      const userObj = data.user ?? { name, email };

      set({ user: userObj, token: data.token ?? null });
      if (data.token) await AsyncStorage.setItem("authToken", data.token);
      await AsyncStorage.setItem("user", JSON.stringify(userObj));

      return { success: true };
    } catch (error) {
      return { success: false, message: String(error instanceof Error ? error.message : error) };
    } finally {
      set({ isLoading: false });
    }
  },

  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const response = await fetch("http://192.168.18.2:3000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const parseBody = async () => {
        const text = await response.text();
        try { return JSON.parse(text); } catch { return text; }
      };

      if (!response.ok) {
        const errBody = await parseBody();
        const message = typeof errBody === "string" ? errBody : errBody?.message || errBody?.error || "Failed to login";
        throw new Error(message);
      }

      const data = await parseBody();
      const userObj = data.user ?? { name: data?.user?.name ?? "", email };

      set({ user: userObj, token: data.token ?? null });
      if (data.token) await AsyncStorage.setItem("authToken", data.token);
      await AsyncStorage.setItem("user", JSON.stringify(userObj));

      return { success: true };
    } catch (error) {
      return { success: false, message: String(error instanceof Error ? error.message : error) };
    } finally {
      set({ isLoading: false });
    }
  },

  checkAuth: async () => {
    try {
      const token = await AsyncStorage.getItem("authToken");
      const userJson = await AsyncStorage.getItem("user");
      const user = userJson ? JSON.parse(userJson) : null;

      if (token && user) {
        set({ token, user });
      } else {
        set({ token: null, user: null });
      }
    } catch (error) {
      set({ token: null, user: null });
    }
  },

  // --- Logout Function ---
  logout: async () => {
    try {
      await AsyncStorage.removeItem("authToken");
      await AsyncStorage.removeItem("user");
    } catch (error) {
      console.error("Failed to logout:", error);
    } finally {
      set({ user: null, token: null });
    }
  },
}));
