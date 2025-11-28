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

const RECENTLY_VIEWED_KEY = "recentlyViewedProducts";
const MAX_RECENTLY_VIEWED = 10;

export interface RecentlyViewedProduct {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  viewedAt: number; // timestamp
}

/**
 * Get recently viewed products from storage
 */
export const getRecentlyViewedProducts = async (): Promise<RecentlyViewedProduct[]> => {
  try {
    const data = await storage.getItem(RECENTLY_VIEWED_KEY);
    if (data) {
      return JSON.parse(data);
    }
    return [];
  } catch (error) {
    console.error("Error getting recently viewed products:", error);
    return [];
  }
};

/**
 * Add a product to recently viewed
 */
export const addRecentlyViewedProduct = async (product: RecentlyViewedProduct): Promise<void> => {
  try {
    const existingProducts = await getRecentlyViewedProducts();
    
    // Remove the product if it already exists
    const filteredProducts = existingProducts.filter(p => p.id !== product.id);
    
    // Add the product to the beginning of the array (most recent first)
    const updatedProducts = [product, ...filteredProducts];
    
    // Limit to MAX_RECENTLY_VIEWED products
    const limitedProducts = updatedProducts.slice(0, MAX_RECENTLY_VIEWED);
    
    // Save to storage
    await storage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(limitedProducts));
  } catch (error) {
    console.error("Error adding recently viewed product:", error);
  }
};

/**
 * Clear recently viewed products
 */
export const clearRecentlyViewedProducts = async (): Promise<void> => {
  try {
    await storage.deleteItem(RECENTLY_VIEWED_KEY);
  } catch (error) {
    console.error("Error clearing recently viewed products:", error);
  }
};