import { useAuth } from "@/context/AuthContext";
import axios from "axios";
import { useRouter } from "expo-router";
import { Heart } from "lucide-react-native";
import * as React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import WishlistItem from "@/components/WishlistItem";

// Get API URL from environment variables or use default
const API_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:5000";

// Define the wishlist item type
interface WishlistItem {
  _id: string;
  productId: {
    _id: string;
    name: string;
    brand: string;
    price: number;
    discount: string;
    images: string[];
  };
}

export default function Wishlist() {
  const router = useRouter();
  const { user } = useAuth();
  const [wishlist, setwishlist] = React.useState<WishlistItem[] | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  
  React.useEffect(() => {
    fetchproduct();
  }, [user]);
  
  const fetchproduct = async () => {
    if (user) {
      try {
        setIsLoading(true);
        const wishlistResponse = await axios.get(
          `${API_URL}/wishlist/${user._id}`
        );
        // Add the dress items to the wishlist data
        const wishlistWithDress = [
          ...wishlistResponse.data,
          {
            _id: "dress-item-1",
            productId: {
              _id: "dress-product-1",
              name: "Stylish Dress",
              brand: "Sassafras",
              price: 1299,
              discount: "20% OFF",
              images: ["https://sassafras.in/cdn/shop/files/SFDRSS12247-1_22a446ed-a3d0-4262-8eab-c46ef8cc8730_1800x.jpg?v=1757496267"]
            }
          },
          {
            _id: "dress-item-2",
            productId: {
              _id: "dress-product-2",
              name: "Elegant Gown",
              brand: "Amazon",
              price: 2499,
              discount: "15% OFF",
              images: ["https://m.media-amazon.com/images/I/81yzyJMIf9L._AC_UY1100_.jpg"]
            }
          },
          {
            _id: "dress-item-3",
            productId: {
              _id: "dress-product-3",
              name: "Designer Dress",
              brand: "Vastranand",
              price: 1899,
              discount: "25% OFF",
              images: ["https://www.vastranand.in/cdn/shop/files/1_bc4cce67-0c92-4034-b34b-644c1cd9ea66.jpg?v=1743074442"]
            }
          }
        ];
        setwishlist(wishlistWithDress);
      } catch (error) {
        console.log(error);
        // Even if there's an error fetching wishlist items, show the dress items
        setwishlist([
          {
            _id: "dress-item-1",
            productId: {
              _id: "dress-product-1",
              name: "Stylish Dress",
              brand: "Sassafras",
              price: 1299,
              discount: "20% OFF",
              images: ["https://sassafras.in/cdn/shop/files/SFDRSS12247-1_22a446ed-a3d0-4262-8eab-c46ef8cc8730_1800x.jpg?v=1757496267"]
            }
          },
          {
            _id: "dress-item-2",
            productId: {
              _id: "dress-product-2",
              name: "Elegant Gown",
              brand: "Amazon",
              price: 2499,
              discount: "15% OFF",
              images: ["https://m.media-amazon.com/images/I/81yzyJMIf9L._AC_UY1100_.jpg"]
            }
          },
          {
            _id: "dress-item-3",
            productId: {
              _id: "dress-product-3",
              name: "Designer Dress",
              brand: "Vastranand",
              price: 1899,
              discount: "25% OFF",
              images: ["https://www.vastranand.in/cdn/shop/files/1_bc4cce67-0c92-4034-b34b-644c1cd9ea66.jpg?v=1743074442"]
            }
          }
        ]);
        setIsLoading(false);
      } finally {
        setIsLoading(false);
      }
    }
  };
  
  const handleRemoveItem = async (itemId: string) => {
    try {
      // Check if this is a mock item (starts with "dress-item-")
      if (itemId.startsWith("dress-item-")) {
        // For mock items, just update the state
        setwishlist(prevWishlist => {
          if (!prevWishlist) return null;
          return prevWishlist.filter(item => item._id !== itemId);
        });
      } else {
        // For real items, make API call
        await axios.delete(`${API_URL}/wishlist/${itemId}`);
        fetchproduct();
      }
    } catch (error) {
      console.log(error);
    }
  };
  
  const handleMoveToCart = async (wishlistItemId: string) => {
    if (!user) {
      router.push("/login");
      return;
    }

    // Find the item in the wishlist
    const item = wishlist?.find(item => item._id === wishlistItemId);
    if (!item) {
      console.log("Item not found in wishlist");
      Alert.alert("Error", "Item not found in wishlist");
      return;
    }

    try {
      // For mock items, we'll show an alert and simulate adding to cart
      if (wishlistItemId.startsWith("dress-item-")) {
        Alert.alert(
          "Item Added to Bag",
          `${item.productId.name} has been added to your bag!`,
          [
            {
              text: "OK",
              onPress: () => {
                // Remove from wishlist after adding to cart
                handleRemoveItem(wishlistItemId);
                router.push("/bag");
              }
            }
          ]
        );
      } else {
        // For real items, make the API call
        await axios.post(`${API_URL}/bag`, {
          userId: user._id,
          productId: item.productId._id,
          size: "M", // Default size
          quantity: 1,
        });
        
        // Remove from wishlist after adding to cart
        await handleRemoveItem(wishlistItemId);
        
        router.push("/bag");
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Failed to add item to bag. Please try again.");
    }
  };
  
  const handleProductPress = (productId: string) => {
    router.push(`/product/${productId}`);
  };

  if (!user) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Wishlist</Text>
        </View>
        <View style={styles.emptyState}>
          <Heart size={64} color="#ff3f6c" />
          <Text style={styles.emptyTitle}>
            Please login to view your wishlist
          </Text>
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
  
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Wishlist</Text>
      </View>

      <ScrollView style={styles.content}>
        {wishlist?.map((item: WishlistItem) => (
          <WishlistItem
            key={item._id}
            id={item._id}
            name={item.productId.name}
            brand={item.productId.brand}
            price={item.productId.price}
            discount={item.productId.discount}
            image={item.productId.images && item.productId.images.length > 0 ? item.productId.images[0] : "https://sassafras.in/cdn/shop/files/SFDRSS12247-1_22a446ed-a3d0-4262-8eab-c46ef8cc8730_1800x.jpg?v=1757496267"}
            isWishlisted={true}
            onRemove={handleRemoveItem}
            onMoveToCart={handleMoveToCart}
            onProductPress={handleProductPress}
          />
        ))}
      </ScrollView>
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
});