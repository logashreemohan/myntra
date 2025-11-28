import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { ShoppingBag, ChevronDown, ChevronRight } from "lucide-react-native";
import * as React from "react";
import { useAuth } from "@/context/AuthContext";
import axios from "axios";
import CartItem from "@/components/CartItem";
import { updateCartActivity } from "@/services/cartService";

// Get API URL from environment variables or use default
const API_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:5000";

export default function Bag() {
  const router = useRouter();

  const [isLoading, setIsLoading] = React.useState(false);
  const { user } = useAuth();
  const [bag, setbag] = React.useState<any>(null);
  const [savedItems, setSavedItems] = React.useState<any>(null);
  const [quantities, setQuantities] = React.useState<Record<string, number>>({});
  const [showSavedItems, setShowSavedItems] = React.useState(true);
  
  // Mock item for the new product
  const mockItem = {
    _id: "mock-item-1",
    productId: {
      _id: "mock-product-1",
      name: "Hauteque Dress",
      brand: "Hauteque",
      price: 2199,
      images: ["https://www.hauteque.in/cdn/shop/files/PDP_0594.jpg?v=1702131187"]
    },
    size: "M",
    quantity: 1,
    savedForLater: false
  };

  React.useEffect(() => {
    fetchproduct();
    
    // Update cart activity when user visits the cart
    if (user) {
      updateCartActivity(user._id);
    }
  }, [user]);
  
  const fetchproduct = async () => {
    if (user) {
      try {
        setIsLoading(true);
        
        // Fetch active cart items
        const bagResponse = await axios.get(
          `${API_URL}/bag/${user._id}/active`
        );
        
        // Add mock item to the bag
        const bagWithMockItem = [...bagResponse.data, mockItem];
        setbag(bagWithMockItem);
        
        // Fetch saved for later items
        const savedResponse = await axios.get(
          `${API_URL}/bag/${user._id}/saved-for-later`
        );
        setSavedItems(savedResponse.data);
        
        // Initialize quantities
        const initialQuantities: Record<string, number> = {};
        [...bagWithMockItem, ...savedResponse.data].forEach((item: any) => {
          initialQuantities[item._id] = item.quantity || 1;
        });
        setQuantities(initialQuantities);
      } catch (error) {
        console.log(error);
        // If there's an error, still show the mock item
        setbag([mockItem]);
        setSavedItems([]);
        setQuantities({ "mock-item-1": 1 });
        setIsLoading(false);
      } finally {
        setIsLoading(false);
      }
    }
  };
  
  const handleQuantityChange = async (itemId: string, newQuantity: number) => {
    // Handle mock item quantity change
    if (itemId === "mock-item-1") {
      setQuantities(prev => ({ ...prev, [itemId]: newQuantity }));
      return;
    }
    
    setQuantities(prev => ({ ...prev, [itemId]: newQuantity }));
    
    try {
      await axios.put(`${API_URL}/bag/${itemId}`, {
        quantity: newQuantity
      });
      
      // Update cart activity when user modifies cart
      if (user) {
        updateCartActivity(user._id);
      }
      
      fetchproduct(); // Refresh the data
    } catch (error) {
      console.log(error);
    }
  };
  
  const handleRemoveItem = async (itemId: string) => {
    // Handle mock item removal
    if (itemId === "mock-item-1") {
      setbag(prev => prev?.filter(item => item._id !== itemId) || null);
      return;
    }
    
    try {
      await axios.delete(`${API_URL}/bag/${itemId}`);
      
      // Update cart activity when user modifies cart
      if (user) {
        updateCartActivity(user._id);
      }
      
      fetchproduct();
    } catch (error) {
      console.log(error);
    }
  };
  
  const handleSaveForLater = async (itemId: string, saved: boolean) => {
    // Handle mock item save for later
    if (itemId === "mock-item-1") {
      // For mock items, we just simulate the action
      return;
    }
    
    try {
      await axios.put(`${API_URL}/bag/${itemId}/saved-for-later`, {
        savedForLater: saved
      });
      
      // Update cart activity when user modifies cart
      if (user) {
        updateCartActivity(user._id);
      }
      
      fetchproduct(); // Refresh the data
    } catch (error) {
      console.log(error);
    }
  };
  
  const handlePayNow = () => {
    // Navigate to checkout or payment page
    router.push("/checkout");
  };

  if (!user) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Shopping Bag</Text>
        </View>
        <View style={styles.emptyState}>
          <ShoppingBag size={64} color="#ff3f6c" />
          <Text style={styles.emptyTitle}>Please login to view your bag</Text>
          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => router.push("/login")}
          >
            <Text style={styles.loginButtonText}>LOGIN</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }
  
  if (isLoading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#ff3f6c" />
      </View>
    );
  }
  
  // Calculate total for active items only (not saved for later)
  const total = bag?.reduce(
    (sum: any, item: any) => sum + item.productId.price * (quantities[item._id] || item.quantity || 1),
    0
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Shopping Bag</Text>
      </View>

      <ScrollView style={styles.content}>
        {/* Active Cart Items */ }
        <Text style={styles.sectionTitle}>My Cart ({bag?.length || 0} items)</Text>
        {bag && bag.length > 0 ? (
          bag.map((item: any) => (
            <CartItem
              key={item._id}
              id={item._id}
              name={item.productId.name}
              brand={item.productId.brand}
              size={item.size}
              color={item.color}
              price={item.productId.price}
              quantity={quantities[item._id] || item.quantity || 1}
              image={item.productId.images[0]}
              onQuantityChange={handleQuantityChange}
              onRemove={handleRemoveItem}
              onSaveForLater={handleSaveForLater}
            />
          ))
        ) : (
          <View style={styles.emptySection}>
            <Text style={styles.emptyText}>Your cart is empty</Text>
          </View>
        )}

        {/* Saved for Later Items */ }
        {savedItems && savedItems.length > 0 && (
          <View style={styles.savedSection}>
            <TouchableOpacity 
              style={styles.savedHeader}
              onPress={() => setShowSavedItems(!showSavedItems)}
            >
              <Text style={styles.sectionTitle}>Saved for later ({savedItems.length} items)</Text>
              {showSavedItems ? (
                <ChevronDown size={20} color="#3e3e3e" />
              ) : (
                <ChevronRight size={20} color="#3e3e3e" />
              )}
            </TouchableOpacity>
            
            {showSavedItems && savedItems.map((item: any) => (
              <CartItem
                key={item._id}
                id={item._id}
                name={item.productId.name}
                brand={item.productId.brand}
                size={item.size}
                color={item.color}
                price={item.productId.price}
                quantity={quantities[item._id] || item.quantity || 1}
                image={item.productId.images[0]}
                savedForLater={true}
                onQuantityChange={handleQuantityChange}
                onRemove={handleRemoveItem}
                onSaveForLater={handleSaveForLater}
              />
            ))}
          </View>
        )}
      </ScrollView>
      
      {/* Checkout Section */ }
      {bag && bag.length > 0 && (
        <View style={styles.checkoutSection}>
          <View style={styles.totalRow}>
            <Text style={styles.totalText}>Total</Text>
            <Text style={styles.totalAmount}>₹{total}</Text>
          </View>
          <TouchableOpacity 
            style={styles.payButton}
            onPress={handlePayNow}
          >
            <Text style={styles.payButtonText}>PAY NOW</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    padding: 15,
    paddingTop: 50,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#3e3e3e",
  },
  content: {
    flex: 1,
    padding: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#3e3e3e",
    marginBottom: 15,
  },
  emptySection: {
    padding: 20,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
  },
  savedSection: {
    marginTop: 20,
  },
  savedHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emptyTitle: {
    fontSize: 18,
    color: "#3e3e3e",
    marginTop: 20,
    marginBottom: 20,
  },
  loginButton: {
    backgroundColor: "#ff3f6c",
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 10,
  },
  loginButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  checkoutSection: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    backgroundColor: "#fff",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  totalText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#3e3e3e",
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#ff3f6c",
  },
  payButton: {
    backgroundColor: "#ff3f6c",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  payButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});