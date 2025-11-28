import * as React from "react";
import { 
  View, 
  Text, 
  Image, 
  StyleSheet, 
  TouchableOpacity
} from "react-native";
import { Heart, ShoppingCart } from "lucide-react-native";

interface WishlistItemProps {
  id: string;
  name: string;
  brand: string;
  price: number;
  discount?: string;
  image: string;
  isWishlisted?: boolean;
  onRemove: (id: string) => void;
  onMoveToCart: (id: string) => void;
  onProductPress: (id: string) => void;
}

const WishlistItem: React.FC<WishlistItemProps> = ({ 
  id,
  name,
  brand,
  price,
  discount,
  image,
  isWishlisted = true,
  onRemove,
  onMoveToCart,
  onProductPress
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.imageContainer}
        onPress={() => onProductPress(id)}
      >
        <Image source={{ uri: image }} style={styles.image} />
      </TouchableOpacity>
      
      <View style={styles.infoContainer}>
        <TouchableOpacity 
          style={styles.textContainer}
          onPress={() => onProductPress(id)}
        >
          <Text style={styles.brand}>{brand}</Text>
          <Text style={styles.name}>{name}</Text>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>₹{price}</Text>
            {discount && <Text style={styles.discount}>{discount}</Text>}
          </View>
        </TouchableOpacity>
        
        <View style={styles.actionsContainer}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => onMoveToCart(id)}
          >
            <ShoppingCart size={20} color="#3e3e3e" />
            <Text style={styles.actionText}>Move to Bag</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.removeButton}
            onPress={() => onRemove(id)}
          >
            <Heart 
              size={20} 
              color={isWishlisted ? "#ff3f6c" : "#3e3e3e"} 
              fill={isWishlisted ? "#ff3f6c" : "none"} 
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    overflow: "hidden",
  },
  imageContainer: {
    width: 100,
    height: 120,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  infoContainer: {
    flex: 1,
    padding: 15,
  },
  textContainer: {
    flex: 1,
  },
  brand: {
    fontSize: 14,
    color: "#666",
    marginBottom: 2,
  },
  name: {
    fontSize: 16,
    color: "#3e3e3e",
    marginBottom: 10,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#3e3e3e",
    marginRight: 10,
  },
  discount: {
    fontSize: 14,
    color: "#ff3f6c",
  },
  actionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 5,
  },
  actionText: {
    fontSize: 14,
    color: "#3e3e3e",
    marginLeft: 5,
  },
  removeButton: {
    padding: 10,
  },
});

export default WishlistItem;