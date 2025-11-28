import * as React from "react";
import { 
  View, 
  Text, 
  Image, 
  StyleSheet, 
  ScrollView,
  TouchableOpacity
} from "react-native";

interface RecommendedProduct {
  id: string;
  name: string;
  brand: string;
  price: number;
  discount?: string;
  image: string;
  rating?: number;
}

interface ProductRecommendationsProps {
  title: string;
  products: RecommendedProduct[];
  onProductPress: (productId: string) => void;
}

const ProductRecommendations: React.FC<ProductRecommendationsProps> = ({ 
  title,
  products,
  onProductPress
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.productsScroll}
      >
        {products.map((product) => (
          <TouchableOpacity
            key={product.id}
            style={styles.productCard}
            onPress={() => onProductPress(product.id)}
          >
            <Image 
              source={{ uri: product.image }} 
              style={styles.productImage} 
            />
            <View style={styles.productInfo}>
              <Text style={styles.brandName}>{product.brand}</Text>
              <Text style={styles.productName} numberOfLines={1}>
                {product.name}
              </Text>
              <View style={styles.priceContainer}>
                <Text style={styles.price}>₹{product.price}</Text>
                {product.discount && (
                  <Text style={styles.discount}>{product.discount}</Text>
                )}
              </View>
              {product.rating && (
                <View style={styles.ratingContainer}>
                  <Text style={styles.rating}>{product.rating}</Text>
                  <Text style={styles.reviews}>(120)</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#3e3e3e",
    marginBottom: 15,
  },
  productsScroll: {
    marginHorizontal: -5,
  },
  productCard: {
    width: 150,
    marginHorizontal: 5,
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
    fontSize: 12,
    color: "#666",
    marginBottom: 2,
  },
  productName: {
    fontSize: 14,
    color: "#3e3e3e",
    marginBottom: 5,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
  },
  price: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#3e3e3e",
    marginRight: 5,
  },
  discount: {
    fontSize: 12,
    color: "#ff3f6c",
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  rating: {
    fontSize: 12,
    color: "#3e3e3e",
    fontWeight: "bold",
    marginRight: 5,
  },
  reviews: {
    fontSize: 12,
    color: "#666",
  },
});

export default ProductRecommendations;