import * as React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import ProductComparison from "@/components/ProductComparison";
import { useAppTheme } from "@/hooks/useAppTheme";
import * as SecureStore from "expo-secure-store";
import axios from "axios";

// Get API URL from environment variables or use default
const API_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:5000";

interface ComparisonProduct {
  id: string;
  name: string;
  brand: string;
  price: number;
  discount: string;
  image: string;
  rating: number;
  sizes: string[];
  colors: string[];
  material?: string;
  fit?: string;
}

export default function CompareProducts() {
  const router = useRouter();
  const { theme } = useAppTheme();
  const [products, setProducts] = React.useState<ComparisonProduct[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    loadComparisonProducts();
  }, []);

  const loadComparisonProducts = async () => {
    try {
      setLoading(true);
      // Get product IDs from SecureStore
      const productIdsString = await SecureStore.getItemAsync("comparisonProducts");
      
      if (productIdsString) {
        const productIds = JSON.parse(productIdsString);
        
        // Fetch product details
        const productPromises = productIds.map(async (id: string) => {
          try {
            const response = await axios.get(`${API_URL}/product/${id}`);
            const product = response.data;
            return {
              id: product._id,
              name: product.name,
              brand: product.brand,
              price: product.price,
              discount: product.discount,
              image: product.images[0],
              rating: product.averageRating || 4.5,
              sizes: product.sizes || [],
              colors: product.colors || [],
              material: product.material,
              fit: product.fit,
            };
          } catch (error) {
            console.error(`Error fetching product ${id}:`, error);
            return null;
          }
        });
        
        const productsData = await Promise.all(productPromises);
        const validProducts = productsData.filter(
          (product): product is ComparisonProduct => product !== null
        );
        
        setProducts(validProducts);
      }
    } catch (error) {
      console.error("Error loading comparison products:", error);
      Alert.alert("Error", "Failed to load comparison products");
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveProduct = async (productId: string) => {
    try {
      // Update SecureStore
      const productIdsString = await SecureStore.getItemAsync("comparisonProducts");
      
      if (productIdsString) {
        const productIds = JSON.parse(productIdsString);
        const updatedProductIds = productIds.filter((id: string) => id !== productId);
        
        if (updatedProductIds.length > 0) {
          await SecureStore.setItemAsync(
            "comparisonProducts",
            JSON.stringify(updatedProductIds)
          );
        } else {
          await SecureStore.deleteItemAsync("comparisonProducts");
        }
        
        // Update state
        setProducts(products.filter((product) => product.id !== productId));
        
        // If no products left, go back
        if (updatedProductIds.length === 0) {
          router.back();
        }
      }
    } catch (error) {
      console.error("Error removing product:", error);
      Alert.alert("Error", "Failed to remove product from comparison");
    }
  };

  const handleProductPress = (productId: string) => {
    router.push(`/product/${productId}`);
  };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Text style={{ color: theme.text }}>Loading comparison...</Text>
      </View>
    );
  }

  if (products.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Text style={[styles.emptyText, { color: theme.text }]}>
          No products to compare. Add products to compare them.
        </Text>
        <TouchableOpacity
          style={[styles.backButton, { backgroundColor: theme.primary }]}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>Back to Shopping</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.card, borderBottomColor: theme.border }]}>
        <Text style={[styles.title, { color: theme.text }]}>
          Comparing {products.length} {products.length === 1 ? "Product" : "Products"}
        </Text>
        <TouchableOpacity
          style={styles.clearButton}
          onPress={async () => {
            await SecureStore.deleteItemAsync("comparisonProducts");
            setProducts([]);
            router.back();
          }}
        >
          <Text style={[styles.clearButtonText, { color: theme.primary }]}>Clear All</Text>
        </TouchableOpacity>
      </View>
      
      <ScrollView>
        <ProductComparison
          products={products}
          onRemoveProduct={handleRemoveProduct}
          onProductPress={handleProductPress}
        />
      </ScrollView>
      
      <View style={[styles.footer, { backgroundColor: theme.card, borderTopColor: theme.border }]}>
        <TouchableOpacity
          style={[styles.continueButton, { backgroundColor: theme.primary }]}
          onPress={() => router.back()}
        >
          <Text style={styles.continueButtonText}>Continue Shopping</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#3e3e3e",
  },
  clearButton: {
    padding: 5,
  },
  clearButtonText: {
    fontSize: 16,
    color: "#ff3f6c",
  },
  emptyText: {
    textAlign: "center",
    fontSize: 16,
    marginTop: 50,
    color: "#666",
  },
  backButton: {
    backgroundColor: "#ff3f6c",
    padding: 15,
    borderRadius: 8,
    margin: 20,
    alignItems: "center",
  },
  backButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  footer: {
    padding: 15,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  continueButton: {
    backgroundColor: "#ff3f6c",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  continueButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});