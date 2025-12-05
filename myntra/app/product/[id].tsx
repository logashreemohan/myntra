import * as React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useAuth } from "@/context/AuthContext";
import axios from "axios";
import { addRecentlyViewedProduct, RecentlyViewedProduct } from "@/utils/recentlyViewed";
import { useAppTheme } from "@/hooks/useAppTheme";
import ProductImageGallery from "@/components/ProductImageGallery";
import SizeColorSelector from "@/components/SizeColorSelector";
import ProductRecommendations from "@/components/ProductRecommendations";
import ProductReviews from "@/components/ProductReviews"; // Import the new reviews component
import * as SecureStore from "expo-secure-store"; // Add SecureStore import
import { ShoppingBag, Shuffle, Heart } from "lucide-react-native"; // Add Shuffle icon

// Get API URL from environment variables or use default
const API_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:5000";

export default function ProductDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [selectedSize, setSelectedSize] = React.useState("");
  const [selectedColor, setSelectedColor] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(true);
  const [loading, setLoading] = React.useState(false);
  const { user } = useAuth();
  const [product, setproduct] = React.useState<any>(null);
  const [iswishlist, setiswishlist] = React.useState(false);
  const [recommendedProducts, setRecommendedProducts] = React.useState<any[]>([]);
  const [youMayAlsoLikeProducts, setYouMayAlsoLikeProducts] = React.useState<any[]>([]);
  const { theme } = useAppTheme();
  
  React.useEffect(() => {
    const fetchproduct = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get(
          `${API_URL}/product/${id}`
        );
        setproduct(response.data);
        
        // Fetch recommendations
        await fetchRecommendations(response.data);
        
        // Add to recently viewed
        if (response.data) {
          const recentlyViewedProduct: RecentlyViewedProduct = {
            id: response.data._id,
            name: response.data.name,
            brand: response.data.brand,
            price: response.data.price,
            image: response.data.images[0],
            viewedAt: Date.now()
          };
          
          addRecentlyViewedProduct(recentlyViewedProduct);
          
          // If user is logged in, save to server-side browsing history
          if (user) {
            try {
              await axios.post(`${API_URL}/browsing-history`, {
                userId: user._id,
                productId: response.data._id,
                category: response.data.category || "Unknown"
              });
            } catch (error) {
              console.log("Error saving browsing history:", error);
            }
          }
        }
      } catch (error) {
        console.log(error);
        setIsLoading(false);
      } finally {
        setIsLoading(false);
      }
    };
    fetchproduct();
  }, [id, user]);

  const fetchRecommendations = async (currentProduct: any) => {
    try {
      // Fetch "You May Also Like" recommendations
      const userIdParam = user ? `?userId=${user._id}` : '';
      const recommendationsResponse = await axios.get(
        `${API_URL}/product/${id}/recommendations${userIdParam}`
      );
      
      // Transform the data to match the component's expected format
      const transformedRecommendations = recommendationsResponse.data.map((product: any) => ({
        id: product._id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        discount: product.discount,
        image: product.images[0],
        rating: product.rating || 4.5,
      }));
      
      setYouMayAlsoLikeProducts(transformedRecommendations);
      
      // Set mock data for other recommendation sections (keeping existing behavior)
      setRecommendedProducts([
        {
          id: "rec1",
          name: "Similar Cotton T-Shirt",
          brand: "H&M",
          price: 899,
          discount: "10% OFF",
          image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&auto=format&fit=crop",
          rating: 4.5,
        },
        {
          id: "rec2",
          name: "Denim Jacket",
          brand: "Levis",
          price: 2999,
          discount: "25% OFF",
          image: "https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?w=500&auto=format&fit=crop",
          rating: 4.3,
        },
        {
          id: "rec3",
          name: "Summer Dress",
          brand: "Zara",
          price: 1899,
          discount: "24% OFF",
          image: "https://images.unsplash.com/photo-1502716119720-b23a93e27271?w=500&auto=format&fit=crop",
          rating: 4.7,
        },
      ]);
    } catch (error) {
      console.log("Error fetching recommendations:", error);
      // Fallback to mock data
      setYouMayAlsoLikeProducts([
        {
          id: "rec4",
          name: "Stylish Hoodie",
          brand: "Nike",
          price: 2499,
          discount: "15% OFF",
          image: "https://images.unsplash.com/photo-1556905055-8f358a7a7f1f?w=500&auto=format&fit=crop",
          rating: 4.6,
        },
        {
          id: "rec5",
          name: "Casual Jeans",
          brand: "Levis",
          price: 1999,
          discount: "20% OFF",
          image: "https://images.unsplash.com/photo-1502716119720-b23a93e27271?w=500&auto=format&fit=crop",
          rating: 4.4,
        },
        {
          id: "rec6",
          name: "Summer Shorts",
          brand: "H&M",
          price: 799,
          discount: "30% OFF",
          image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500&auto=format&fit=crop",
          rating: 4.2,
        },
      ]);
    }
  };

  if (!product) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Text style={{ color: theme.text }}>Product not found</Text>
      </View>
    );
  }
  
  const handleAddwishlist = async () => {
    if (!user) {
      router.push("/login");
      return;
    }

    try {
      await axios.post(`${API_URL}/wishlist`, {
        userId: user._id,
        productId: id,
      });
      setiswishlist(true);
      router.push("/wishlist");
    } catch (error) {
      console.log(error);
    }
  };
  
  const handleAddToBag = async () => {
    if (!user) {
      router.push("/login");
      return;
    }

    if (!selectedSize) {
      alert("Please select a size");
      return;
    }
    
    try {
      setLoading(true);
      await axios.post(`${API_URL}/bag`, {
        userId: user._id,
        productId: id,
        size: selectedSize,
        color: selectedColor,
        quantity: 1,
      });
      router.push("/bag");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleRatingUpdate = (averageRating: number, totalReviews: number) => {
    // Update the product rating in the state
    setproduct((prevProduct: any) => ({
      ...prevProduct,
      averageRating,
      totalReviews
    }));
  };

  // Add product to comparison
  const handleAddToCompare = async () => {
    try {
      // Get existing comparison products
      const existingProductsString = await SecureStore.getItemAsync("comparisonProducts");
      let existingProducts: string[] = [];
      
      if (existingProductsString) {
        existingProducts = JSON.parse(existingProductsString);
      }
      
      // Check if product is already in comparison
      if (existingProducts.includes(id as string)) {
        alert("Product is already in comparison");
        return;
      }
      
      // Add product to comparison (max 4 products)
      if (existingProducts.length >= 4) {
        alert("You can compare up to 4 products at a time");
        return;
      }
      
      // Add new product
      const updatedProducts = [...existingProducts, id];
      await SecureStore.setItemAsync("comparisonProducts", JSON.stringify(updatedProducts));
      
      alert("Product added to comparison");
    } catch (error) {
      console.error("Error adding product to comparison:", error);
      alert("Failed to add product to comparison");
    }
  };

  // Navigate to comparison screen
  const handleViewComparison = async () => {
    try {
      const existingProductsString = await SecureStore.getItemAsync("comparisonProducts");
      if (existingProductsString) {
        const existingProducts = JSON.parse(existingProductsString);
        if (existingProducts.length > 0) {
          router.push("/(tabs)/compare" as any); // Cast to any to bypass type checking
          return;
        }
      }
      alert("No products to compare. Add products first.");
    } catch (error) {
      console.error("Error viewing comparison:", error);
      alert("Failed to view comparison");
    }
  };

  if (isLoading) {
    return (
      <View style={[styles.loaderContainer, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView>
        <ProductImageGallery
          images={product.images}
          isWishlisted={iswishlist}
          onWishlistPress={handleAddwishlist}
        />
        
        <View style={[styles.content, { backgroundColor: theme.card }]}>
          <View style={styles.header}>
            <View>
              <Text style={[styles.brand, { color: theme.secondaryText }]}>{product.brand}</Text>
              <Text style={[styles.name, { color: theme.text }]}>{product.name}</Text>
            </View>
          </View>

          <View style={styles.priceContainer}>
            <Text style={[styles.price, { color: theme.text }]}>₹{product.price}</Text>
            <Text style={[styles.discount, { color: theme.primary }]}>{product.discount}</Text>
          </View>

          <Text style={[styles.description, { color: theme.text }]}>{product.description}</Text>

          <SizeColorSelector
            sizes={product.sizes}
            colors={product.colors}
            selectedSize={selectedSize}
            selectedColor={selectedColor}
            onSizeSelect={setSelectedSize}
            onColorSelect={setSelectedColor}
          />
          
          {/* Compare and Wishlist buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={[styles.compareButton, { backgroundColor: theme.card, borderColor: theme.border }]}
              onPress={handleAddToCompare}
            >
              <Shuffle size={20} color={theme.text} />
              <Text style={[styles.compareButtonText, { color: theme.text }]}>Compare</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.wishlistButton, { backgroundColor: theme.card, borderColor: theme.border }]}
              onPress={handleAddwishlist}
            >
              <Heart size={20} color={iswishlist ? "#ff3f6c" : theme.text} fill={iswishlist ? "#ff3f6c" : "none"} />
              <Text style={[styles.wishlistButtonText, { color: theme.text }]}>Wishlist</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Product Details */}
        <View style={[styles.section, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Product Details</Text>
          <Text style={[styles.detailText, { color: theme.text }]}>
            Material: {product.material || "Cotton blend"}
          </Text>
          <Text style={[styles.detailText, { color: theme.text }]}>
            Wash Care: {product.washCare || "Machine wash cold"}
          </Text>
          <Text style={[styles.detailText, { color: theme.text }]}>
            Pattern: {product.pattern || "Solid"}
          </Text>
          <Text style={[styles.detailText, { color: theme.text }]}>
            Fit: {product.fit || "Regular fit"}
          </Text>
        </View>
        
        {/* Ratings and Reviews */}
        <ProductReviews
          productId={product._id}
          initialAverageRating={product.averageRating || 0}
          initialTotalReviews={product.totalReviews || 0}
          onRatingUpdate={handleRatingUpdate}
        />
        
        {/* "You May Also Like" Recommendations */}
        {youMayAlsoLikeProducts.length > 0 && (
          <ProductRecommendations
            title="You May Also Like"
            products={youMayAlsoLikeProducts}
            onProductPress={(productId) => router.push(`/product/${productId}`)}
          />
        )}
        
        {/* Similar Products */}
        <ProductRecommendations
          title="Similar Products"
          products={recommendedProducts}
          onProductPress={(productId) => router.push(`/product/${productId}`)}
        />
        
        <ProductRecommendations
          title="Frequently Bought Together"
          products={recommendedProducts.slice(0, 3)}
          onProductPress={(productId) => router.push(`/product/${productId}`)}
        />
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: theme.card, borderTopColor: theme.border }]}>
        <TouchableOpacity
          style={[styles.viewComparisonButton, { backgroundColor: theme.border }]}
          onPress={handleViewComparison}
        >
          <Text style={[styles.viewComparisonText, { color: theme.text }]}>View Comparison</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.addToBagButton, { backgroundColor: theme.primary }]}
          onPress={handleAddToBag}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#ffffff" />
          ) : (
            <>
              <ShoppingBag size={20} color="#fff" />
              <Text style={styles.addToBagText}>ADD TO BAG</Text>
            </>
          )}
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
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  content: {
    padding: 20,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  brand: {
    fontSize: 16,
    color: "#666",
    marginBottom: 5,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#3e3e3e",
    marginBottom: 10,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  price: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#3e3e3e",
    marginRight: 10,
  },
  discount: {
    fontSize: 16,
    color: "#ff3f6c",
  },
  description: {
    fontSize: 16,
    color: "#666",
    lineHeight: 24,
    marginBottom: 20,
  },
  actionButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  compareButton: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#f0f0f0",
    marginRight: 10,
    backgroundColor: "#fff",
  },
  compareButtonText: {
    color: "#3e3e3e",
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 10,
  },
  wishlistButton: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#f0f0f0",
    marginLeft: 10,
    backgroundColor: "#fff",
  },
  wishlistButtonText: {
    color: "#3e3e3e",
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 10,
  },
  section: {
    padding: 20,
    backgroundColor: "#ffffff",
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#3e3e3e",
    marginBottom: 15,
  },
  detailText: {
    fontSize: 16,
    color: "#666",
    marginBottom: 10,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  rating: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#3e3e3e",
    marginRight: 10,
  },
  reviewsCount: {
    fontSize: 16,
    color: "#666",
  },
  footer: {
    flexDirection: "row",
    padding: 15,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  viewComparisonButton: {
    padding: 15,
    borderRadius: 8,
    backgroundColor: "#f0f0f0",
    marginRight: 10,
    flex: 1,
    alignItems: "center",
  },
  viewComparisonText: {
    color: "#3e3e3e",
    fontSize: 16,
    fontWeight: "bold",
  },
  addToBagButton: {
    flex: 2,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ff3f6c",
    padding: 15,
    borderRadius: 8,
  },
  addToBagText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 10,
  },
});