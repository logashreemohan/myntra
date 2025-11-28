import * as SecureStore from "expo-secure-store";

// Fallback for web environment
const isWeb = typeof window !== 'undefined';

const storage = {
  setItem: (key: string, value: string) => {
    if (isWeb) {
      localStorage.setItem(key, value);
    } else {
      SecureStore.setItemAsync(key, value);
    }
  },
  getItem: (key: string) => {
    if (isWeb) {
      return localStorage.getItem(key);
    } else {
      return SecureStore.getItemAsync(key);
    }
  },
  deleteItem: (key: string) => {
    if (isWeb) {
      localStorage.removeItem(key);
    } else {
      SecureStore.deleteItemAsync(key);
    }
  }
};

export const saveUserData = async (
  _id: string,
  name: string,
  email: string
) => {
  await storage.setItem("userid", _id);
  await storage.setItem("userName", name);
  await storage.setItem("userEmail", email);
};

export const getUserData = async () => {
  const _id = await storage.getItem("userid") || null;
  const name = await storage.getItem("userName") || null;
  const email = await storage.getItem("userEmail") || null;
  return { _id, name, email };
};

export const clearUserData = async () => {
  await storage.deleteItem("userid");
  await storage.deleteItem("userName");
  await storage.deleteItem("userEmail");
};