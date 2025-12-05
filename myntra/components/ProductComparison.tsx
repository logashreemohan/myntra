import * as React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { X } from "lucide-react-native";
import { useAppTheme } from "@/hooks/useAppTheme";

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

interface ProductComparisonProps {
  products: ComparisonProduct[];
  onRemoveProduct: (productId: string) => void;
  onProductPress: (productId: string) => void;
}

const ProductComparison: React.FC<ProductComparisonProps> = ({
  products,
  onRemoveProduct,
  onProductPress,
}) => {
  const router = useRouter();
  const { theme } = useAppTheme();

  // Function to get unique attributes across all products
  const getUniqueAttributes = () => {
    const attributes: Record<string, Record<string, string>> = {};
    
    products.forEach((product) => {
      // Add common attributes
      attributes[product.id] = {
        Brand: product.brand,
        Price: `₹${product.price}`,
        Discount: product.discount,
        Rating: `${product.rating}/5`,
        Sizes: product.sizes.join(", "),
        Colors: product.colors.join(", "),
        Material: product.material || "Not specified",
        Fit: product.fit || "Not specified",
      };
    });
    
    return attributes;
  };

  const attributes = getUniqueAttributes();

  // Get all unique attribute keys
  const attributeKeys = Object.keys(
    products.reduce((acc, product) => {
      Object.keys(attributes[product.id]).forEach((key) => {
        acc[key] = true;
      });
      return acc;
    }, {} as Record<string, boolean>)
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView horizontal>
        <View style={styles.table}>
          {/* Header row with product images and remove buttons */}
          <View style={[styles.headerRow, { backgroundColor: theme.card }]}>
            <View style={[styles.attributeCell, { backgroundColor: theme.card }]} />
            {products.map((product) => (
              <View key={product.id} style={styles.productHeader}>
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => onRemoveProduct(product.id)}
                >
                  <X size={20} color={theme.text} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => onProductPress(product.id)}>
                  <Image source={{ uri: product.image }} style={styles.productImage} />
                </TouchableOpacity>
                <Text
                  style={[styles.productName, { color: theme.text }]}
                  numberOfLines={2}
                  ellipsizeMode="tail"
                >
                  {product.name}
                </Text>
                <Text style={[styles.productBrand, { color: theme.secondaryText }]}>
                  {product.brand}
                </Text>
                <Text style={[styles.productPrice, { color: theme.text }]}>
                  ₹{product.price}
                </Text>
                {product.discount && (
                  <Text style={[styles.productDiscount, { color: theme.primary }]}>
                    {product.discount}
                  </Text>
                )}
              </View>
            ))}
          </View>

          {/* Attribute rows */}
          {attributeKeys.map((attributeKey) => (
            <View key={attributeKey} style={[styles.row, { backgroundColor: theme.card }]}>
              <View style={[styles.attributeCell, { backgroundColor: theme.card }]}>
                <Text style={[styles.attributeLabel, { color: theme.text }]}>
                  {attributeKey}
                </Text>
              </View>
              {products.map((product) => (
                <View key={`${product.id}-${attributeKey}`} style={styles.valueCell}>
                  <Text style={[styles.attributeValue, { color: theme.text }]}>
                    {attributes[product.id][attributeKey] || "N/A"}
                  </Text>
                </View>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  table: {
    flexDirection: "column",
  },
  headerRow: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  row: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  attributeCell: {
    width: 120,
    padding: 15,
    justifyContent: "center",
    backgroundColor: "#fff",
    borderRightWidth: 1,
    borderRightColor: "#f0f0f0",
  },
  valueCell: {
    width: 150,
    padding: 15,
    justifyContent: "center",
    borderRightWidth: 1,
    borderRightColor: "#f0f0f0",
  },
  productHeader: {
    width: 150,
    padding: 15,
    alignItems: "center",
  },
  removeButton: {
    position: "absolute",
    top: 5,
    right: 5,
    zIndex: 1,
  },
  productImage: {
    width: 100,
    height: 120,
    resizeMode: "cover",
    marginBottom: 10,
    borderRadius: 8,
  },
  productName: {
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 5,
    color: "#3e3e3e",
  },
  productBrand: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
    marginBottom: 5,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#3e3e3e",
    textAlign: "center",
  },
  productDiscount: {
    fontSize: 12,
    color: "#ff3f6c",
    textAlign: "center",
  },
  attributeLabel: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#3e3e3e",
  },
  attributeValue: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
  },
});

export default ProductComparison;