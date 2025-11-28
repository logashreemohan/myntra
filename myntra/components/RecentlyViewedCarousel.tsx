import * as React from "react";
import { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { getRecentlyViewedProducts, RecentlyViewedProduct } from "@/utils/recentlyViewed";
import { useAuth } from "@/context/AuthContext";
import { useAppTheme } from "@/hooks/useAppTheme";

interface RecentlyViewedCarouselProps {
  onProductPress?: (productId: string) => void;
}

const RecentlyViewedCarousel: React.FC<RecentlyViewedCarouselProps> = ({ onProductPress }: { onProductPress?: (productId: string) => void }) => {
  const [recentlyViewed, setRecentlyViewed] = useState<RecentlyViewedProduct[]>([]);
  const router = useRouter();
  const { user } = useAuth();
  const { theme } = useAppTheme();

  useEffect(() => {
    loadRecentlyViewedProducts();
  }, []);

  const loadRecentlyViewedProducts = async () => {
    try {
      const products = await getRecentlyViewedProducts();
      setRecentlyViewed(products);
    } catch (error) {
      console.error("Error loading recently viewed products:", error);
    }
  };

  const handleProductPress = (productId: string) => {
    if (onProductPress) {
      onProductPress(productId);
    } else {
      if (!user) {
        router.push("/login");
      } else {
        router.push(`/product/${productId}`);
      }
    }
  };

  if (recentlyViewed.length === 0) {
    return null;
  }

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>RECENTLY VIEWED</Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.productsScroll}
      >
        {recentlyViewed.map((product: RecentlyViewedProduct) => (
          <TouchableOpacity
            key={product.id}
            style={[styles.productCard, { backgroundColor: theme.card }]}
            onPress={() => handleProductPress(product.id)}
          >
            <Image source={{ uri: product.image }} style={styles.productImage} />
            <View style={styles.productInfo}>
              <Text style={[styles.brandName, { color: theme.secondaryText }]} numberOfLines={1}>
                {product.brand}
              </Text>
              <Text style={[styles.productName, { color: theme.text }]} numberOfLines={1}>
                {product.name}
              </Text>
              <Text style={[styles.productPrice, { color: theme.text }]}>₹{product.price}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    padding: 15,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#3e3e3e",
  },
  productsScroll: {
    marginHorizontal: -15,
  },
  productCard: {
    width: 150,
    marginHorizontal: 8,
    backgroundColor: "#fff",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  productImage: {
    width: "100%",
    height: 180,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  productInfo: {
    padding: 10,
  },
  brandName: {
    fontSize: 14,
    color: "#666",
    marginBottom: 2,
  },
  productName: {
    fontSize: 16,
    marginBottom: 5,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#3e3e3e",
  },
});

export default RecentlyViewedCarousel;