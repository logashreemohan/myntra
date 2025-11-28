import { createContext, useContext, useEffect, useState } from "react";
import { getUserData, saveUserData, clearUserData } from "@/utils/storage";
import { registerForPushNotificationsAsync } from "@/utils/notifications";
import * as React from "react";
import axios from "axios";
import { addUserToActiveList, removeUserFromActiveList } from "@/services/notificationTriggerService";

// Get API URL from environment variables or use default
const API_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:5000";

type AuthContextType = {
  isAuthenticated: boolean;
  user: { _id: string; name: string; email: string } | null;
  Signup: (fullName: string, email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  dummyLogin: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{
    _id: string;
    name: string;
    email: string;
  } | null>(null);

  useEffect(() => {
    (async () => {
      const data = await getUserData();
      if (data._id && data.name && data.email) {
        setUser({ _id: data._id, name: data.name, email: data.email });
        setIsAuthenticated(true);
        // Register for push notifications
        await registerForPushNotificationsAsync(data._id);
        // Add user to active list for cart tracking
        addUserToActiveList(data._id);
      }
    })();
  }, []);

  const login = async (email: string, password: string) => {
    // 👉 Replace with your real API URL
    const res = await axios.post(`${API_URL}/user/login`, {
      email,
      password,
    });

    const data = await res.data.user;
    if (data.fullName) {
      await saveUserData(data._id, data.fullName, data.email);
      setUser({ _id: data._id, name: data.fullName, email: data.email });
      setIsAuthenticated(true);
      // Register for push notifications
      await registerForPushNotificationsAsync(data._id);
      // Add user to active list for cart tracking
      addUserToActiveList(data._id);
    } else {
      throw new Error(data.message || "Login failed");
    }
  };
  
  const Signup = async (fullName: string, email: string, password: string) => {
    // 👉 Replace with your real API URL
    const res = await axios.post(`${API_URL}/user/signup`, {
      fullName,
      email,
      password,
    });
    const data = await res.data.user;
    if (data.fullName) {
      await saveUserData(data._id, data.fullName, data.email);
      setUser({ _id: data._id, name: data.fullName, email: data.email });
      setIsAuthenticated(true);
      // Register for push notifications
      await registerForPushNotificationsAsync(data._id);
      // Add user to active list for cart tracking
      addUserToActiveList(data._id);
    } else {
      throw new Error(data.message || "Login failed");
    }
  };
  
  const logout = async () => {
    await clearUserData();
    setUser(null);
    setIsAuthenticated(false);
    // Remove user from active list
    if (user) {
      removeUserFromActiveList(user._id);
    }
  };
  
  // Dummy login function for testing
  const dummyLogin = async () => {
    const dummyUser = {
      _id: "dummy123",
      fullName: "Demo User",
      email: "demo@example.com"
    };
    
    await saveUserData(dummyUser._id, dummyUser.fullName, dummyUser.email);
    setUser({ _id: dummyUser._id, name: dummyUser.fullName, email: dummyUser.email });
    setIsAuthenticated(true);
    // Register for push notifications
    await registerForPushNotificationsAsync(dummyUser._id);
    // Add user to active list for cart tracking
    addUserToActiveList(dummyUser._id);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, user, Signup, login, logout, dummyLogin }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext)!;