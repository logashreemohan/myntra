import * as React from "react";
import { 
  View, 
  Text, 
  Image, 
  StyleSheet, 
  TouchableOpacity
} from "react-native";
import { Minus, Plus, Trash2, Bookmark } from "lucide-react-native";

interface CartItemProps {
  id: string;
  name: string;
  brand: string;
  size?: string;
  color?: string;
  price: number;
  quantity: number;
  image: string;
  savedForLater?: boolean;
  onQuantityChange: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
  onSaveForLater?: (id: string, saved: boolean) => void;
}

const CartItem: React.FC<CartItemProps> = ({ 
  id,
  name,
  brand,
  size,
  color,
  price,
  quantity,
  image,
  savedForLater = false,
  onQuantityChange,
  onRemove,
  onSaveForLater
}) => {
  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1) {
      onQuantityChange(id, newQuantity);
    }
  };

  return (
    <View style={[styles.container, savedForLater && styles.savedContainer]}>
      <Image source={{ uri: image }} style={styles.image} />
      <View style={styles.infoContainer}>
        <View style={styles.header}>
          <View style={styles.textContainer}>
            <Text style={styles.brand}>{brand}</Text>
            <Text style={styles.name}>{name}</Text>
            {size && <Text style={styles.size}>Size: {size}</Text>}
            {color && <Text style={styles.color}>Color: {color}</Text>}
            {savedForLater && <Text style={styles.savedLabel}>Saved for later</Text>}
          </View>
          <TouchableOpacity onPress={() => onRemove(id)}>
            <Trash2 size={20} color="#ff3f6c" />
          </TouchableOpacity>
        </View>
        
        <View style={styles.footer}>
          {!savedForLater ? (
            <>
              <View style={styles.quantityContainer}>
                <TouchableOpacity 
                  style={styles.quantityButton}
                  onPress={() => handleQuantityChange(quantity - 1)}
                  disabled={quantity <= 1}
                >
                  <Minus size={16} color={quantity <= 1 ? "#ccc" : "#3e3e3e"} />
                </TouchableOpacity>
                <Text style={styles.quantity}>{quantity}</Text>
                <TouchableOpacity 
                  style={styles.quantityButton}
                  onPress={() => handleQuantityChange(quantity + 1)}
                >
                  <Plus size={16} color="#3e3e3e" />
                </TouchableOpacity>
              </View>
              <Text style={styles.price}>₹{price * quantity}</Text>
            </>
          ) : (
            <TouchableOpacity 
              style={styles.moveToCartButton}
              onPress={() => onSaveForLater && onSaveForLater(id, false)}
            >
              <Text style={styles.moveToCartText}>MOVE TO CART</Text>
            </TouchableOpacity>
          )}
        </View>
        
        {!savedForLater && onSaveForLater && (
          <TouchableOpacity 
            style={styles.saveForLaterButton}
            onPress={() => onSaveForLater(id, true)}
          >
            <Bookmark size={16} color="#3e3e3e" />
            <Text style={styles.saveForLaterText}>Save for later</Text>
          </TouchableOpacity>
        )}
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
  savedContainer: {
    opacity: 0.8,
  },
  image: {
    width: 100,
    height: 120,
  },
  infoContainer: {
    flex: 1,
    padding: 15,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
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
    marginBottom: 5,
  },
  size: {
    fontSize: 14,
    color: "#666",
    marginBottom: 2,
  },
  color: {
    fontSize: 14,
    color: "#666",
  },
  savedLabel: {
    fontSize: 12,
    color: "#ff3f6c",
    fontWeight: "bold",
    marginTop: 5,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  quantityButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
    alignItems: "center",
  },
  quantity: {
    marginHorizontal: 15,
    fontSize: 16,
    minWidth: 20,
    textAlign: "center",
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#3e3e3e",
  },
  saveForLaterButton: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  saveForLaterText: {
    fontSize: 14,
    color: "#3e3e3e",
    marginLeft: 5,
  },
  moveToCartButton: {
    backgroundColor: "#ff3f6c",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },
  moveToCartText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
});

export default CartItem;