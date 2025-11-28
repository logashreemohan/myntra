import * as React from "react";
import { 
  View, 
  Image, 
  StyleSheet, 
  Dimensions,
  ScrollView,
  TouchableOpacity
} from "react-native";
import { Heart } from "lucide-react-native";

interface ProductImageGalleryProps {
  images: string[];
  onImagePress?: (index: number) => void;
  onWishlistPress?: () => void;
  isWishlisted?: boolean;
}

const ProductImageGallery: React.FC<ProductImageGalleryProps> = ({ 
  images,
  onImagePress,
  onWishlistPress,
  isWishlisted
}) => {
  const { width } = Dimensions.get("window");
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  const scrollViewRef = React.useRef<ScrollView>(null);

  const handleScroll = (event: any) => {
    const contentOffset = event.nativeEvent.contentOffset;
    const index = Math.round(contentOffset.x / width);
    setCurrentImageIndex(index);
  };

  const handleImagePress = (index: number) => {
    if (onImagePress) {
      onImagePress(index);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {images.map((image, index) => (
          <TouchableOpacity 
            key={index} 
            onPress={() => handleImagePress(index)}
            activeOpacity={0.9}
          >
            <Image
              source={{ uri: image }}
              style={[styles.image, { width }]}
              resizeMode="cover"
            />
          </TouchableOpacity>
        ))}
      </ScrollView>
      
      {/* Wishlist Button */}
      {onWishlistPress && (
        <TouchableOpacity 
          style={styles.wishlistButton}
          onPress={onWishlistPress}
        >
          <Heart
            size={24}
            color={isWishlisted ? "#ff3f6c" : "#fff"}
            fill={isWishlisted ? "#ff3f6c" : "none"}
          />
        </TouchableOpacity>
      )}
      
      {/* Pagination Dots */}
      <View style={styles.pagination}>
        {images.map((_, index) => (
          <View
            key={index}
            style={[
              styles.paginationDot,
              currentImageIndex === index && styles.paginationDotActive,
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "relative",
  },
  image: {
    height: 400,
  },
  wishlistButton: {
    position: "absolute",
    top: 20,
    right: 20,
    padding: 10,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderRadius: 20,
    zIndex: 10,
  },
  pagination: {
    position: "absolute",
    bottom: 20,
    flexDirection: "row",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255, 255, 255, 0.5)",
    marginHorizontal: 4,
  },
  paginationDotActive: {
    backgroundColor: "#fff",
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});

export default ProductImageGallery;