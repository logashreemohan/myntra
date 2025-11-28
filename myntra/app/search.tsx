import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  FlatList,
  Image,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import * as React from "react";
import { Search, Filter, X, ChevronDown } from "lucide-react-native";
import FilterModal from "@/components/FilterModal";
import SortDropdown from "@/components/SortDropdown";

// Mock product data
const mockProducts = [
  {
    id: "1",
    name: "Cotton T-Shirt",
    brand: "H&M",
    price: 799,
    originalPrice: 999,
    discount: "20% OFF",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&auto=format&fit=crop",
    rating: 4.5,
    reviews: 120,
  },
  {
    id: "2",
    name: "Denim Jacket",
    brand: "Levis",
    price: 2999,
    originalPrice: 3999,
    discount: "25% OFF",
    image: "https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?w=500&auto=format&fit=crop",
    rating: 4.3,
    reviews: 85,
  },
  {
    id: "3",
    name: "Summer Dress",
    brand: "Zara",
    price: 1899,
    originalPrice: 2499,
    discount: "24% OFF",
    image: "https://images.unsplash.com/photo-1502716119720-b23a93e27271?w=500&auto=format&fit=crop",
    rating: 4.7,
    reviews: 210,
  },
  {
    id: "4",
    name: "Running Shoes",
    brand: "Nike",
    price: 4999,
    originalPrice: 5999,
    discount: "17% OFF",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop",
    rating: 4.8,
    reviews: 340,
  },
  {
    id: "5",
    name: "Formal Shirt",
    brand: "Arrow",
    price: 1599,
    originalPrice: 1999,
    discount: "20% OFF",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&auto=format&fit=crop",
    rating: 4.2,
    reviews: 95,
  },
  {
    id: "6",
    name: "Jeans",
    brand: "Lee",
    price: 2199,
    originalPrice: 2799,
    discount: "21% OFF",
    image: "https://images.unsplash.com/photo-1502716119720-b23a93e27271?w=500&auto=format&fit=crop",
    rating: 4.4,
    reviews: 150,
  },
];

// Filter options
const filterOptions = {
  categories: ["Men", "Women", "Kids", "Accessories"],
  brands: ["H&M", "Levis", "Zara", "Nike", "Arrow", "Lee"],
  sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  colors: ["Red", "Blue", "Green", "Black", "White", "Grey"],
  ratings: [4, 3, 2, 1],
};

const sortOptions = [
  { id: "relevance", label: "Relevance" },
  { id: "price-low", label: "Price: Low to High" },
  { id: "price-high", label: "Price: High to Low" },
  { id: "rating", label: "Customer Rating" },
  { id: "newest", label: "Newest First" },
  { id: "popularity", label: "Popularity" },
];

export default function SearchScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = React.useState("");
  const [products, setProducts] = React.useState(mockProducts);
  const [filteredProducts, setFilteredProducts] = React.useState(mockProducts);
  const [loading, setLoading] = React.useState(false);
  const [filters, setFilters] = React.useState({
    category: "",
    brand: "",
    minPrice: 0,
    maxPrice: 10000,
    size: "",
    color: "",
    minRating: 0,
  });
  const [showFilters, setShowFilters] = React.useState(false);
  const [sortBy, setSortBy] = React.useState("relevance");
  const searchTimeout = React.useRef<NodeJS.Timeout | null>(null);

  // Debounced search
  React.useEffect(() => {
    if (searchTimeout.current) {
      clearTimeout(searchTimeout.current);
    }
    
    searchTimeout.current = setTimeout(() => {
      if (searchQuery.trim() === "") {
        setFilteredProducts(products);
      } else {
        const filtered = products.filter(product => 
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.brand.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setFilteredProducts(filtered);
      }
    }, 300);
    
    return () => {
      if (searchTimeout.current) {
        clearTimeout(searchTimeout.current);
      }
    };
  }, [searchQuery, products]);

  // Apply filters
  React.useEffect(() => {
    let result = [...products];
    
    // Apply search filter
    if (searchQuery.trim() !== "") {
      result = result.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Apply category filter
    if (filters.category) {
      // In a real app, this would filter by category
    }
    
    // Apply brand filter
    if (filters.brand) {
      result = result.filter(product => product.brand === filters.brand);
    }
    
    // Apply price filter
    result = result.filter(product => 
      product.price >= filters.minPrice && product.price <= filters.maxPrice
    );
    
    // Apply size filter
    if (filters.size) {
      // In a real app, this would filter by size
    }
    
    // Apply color filter
    if (filters.color) {
      // In a real app, this would filter by color
    }
    
    // Apply rating filter
    if (filters.minRating > 0) {
      result = result.filter(product => product.rating >= filters.minRating);
    }
    
    // Apply sorting
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "popularity":
        // In a real app, this would sort by popularity
        break;
      case "newest":
        // In a real app, this would sort by date
        break;
      default:
        // Relevance sorting (default)
        break;
    }
    
    setFilteredProducts(result);
  }, [searchQuery, products, filters, sortBy]);

  const clearFilters = () => {
    setFilters({
      category: "",
      brand: "",
      minPrice: 0,
      maxPrice: 10000,
      size: "",
      color: "",
      minRating: 0,
    });
    setSortBy("relevance");
  };

  const handleProductPress = (productId: string) => {
    router.push(`/product/${productId}`);
  };

  const renderProduct = ({ item }: { item: typeof mockProducts[0] }) => (
    <TouchableOpacity 
      style={styles.productCard} 
      onPress={() => handleProductPress(item.id)}
    >
      <Image source={{ uri: item.image }} style={styles.productImage} />
      <View style={styles.productInfo}>
        <Text style={styles.brandName}>{item.brand}</Text>
        <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
        <View style={styles.priceContainer}>
          <Text style={styles.currentPrice}>₹{item.price}</Text>
          <Text style={styles.originalPrice}>₹{item.originalPrice}</Text>
          <Text style={styles.discount}>{item.discount}</Text>
        </View>
        <View style={styles.ratingContainer}>
          <Text style={styles.rating}>{item.rating}</Text>
          <Text style={styles.reviews}>({item.reviews})</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Search Header */}
      <View style={styles.searchHeader}>
        <View style={styles.searchContainer}>
          <Search size={20} color="#666" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for products, brands and more"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <X size={20} color="#666" />
            </TouchableOpacity>
          ) : null}
        </View>
        
        <TouchableOpacity 
          style={styles.filterButton} 
          onPress={() => setShowFilters(true)}
        >
          <Filter size={20} color="#3e3e3e" />
        </TouchableOpacity>
      </View>

      {/* Results Info */}
      <View style={styles.resultsInfo}>
        <Text style={styles.resultsText}>
          {filteredProducts.length} products found
        </Text>
        <SortDropdown
          options={sortOptions}
          selectedOption={sortBy}
          onOptionSelect={setSortBy}
        />
      </View>

      {/* Product List */}
      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#ff3f6c" />
        </View>
      ) : (
        <FlatList
          data={filteredProducts}
          renderItem={renderProduct}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.productList}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Filter Modal */}
      <FilterModal
        visible={showFilters}
        onClose={() => setShowFilters(false)}
        filterOptions={filterOptions}
        selectedFilters={filters}
        onFilterChange={setFilters}
        onApply={() => setShowFilters(false)}
        onClear={clearFilters}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  searchHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  searchContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  searchInput: {
    flex: 1,
    padding: 10,
    fontSize: 16,
  },
  filterButton: {
    marginLeft: 10,
    padding: 10,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
  },
  resultsInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  resultsText: {
    fontSize: 14,
    color: "#666",
  },
  sortButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  sortText: {
    fontSize: 14,
    color: "#3e3e3e",
    marginRight: 5,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  productList: {
    padding: 10,
  },
  productCard: {
    flex: 0.5,
    backgroundColor: "#fff",
    borderRadius: 10,
    margin: 5,
    overflow: "hidden",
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
    height: 150,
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
  currentPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#3e3e3e",
    marginRight: 5,
  },
  originalPrice: {
    fontSize: 12,
    color: "#999",
    textDecorationLine: "line-through",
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
  filterOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  filterModal: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: "80%",
  },
  filterHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  filterTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#3e3e3e",
  },
  filterContent: {
    padding: 20,
  },
  filterSection: {
    marginBottom: 20,
  },
  filterSectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#3e3e3e",
    marginBottom: 10,
  },
  filterOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  filterOption: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#f0f0f0",
    marginRight: 10,
    marginBottom: 10,
  },
  selectedFilterOption: {
    backgroundColor: "#ff3f6c",
  },
  filterOptionText: {
    fontSize: 14,
    color: "#3e3e3e",
  },
  selectedFilterOptionText: {
    color: "#fff",
  },
  filterActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  clearButton: {
    flex: 0.45,
    padding: 15,
    borderRadius: 8,
    backgroundColor: "#f0f0f0",
    alignItems: "center",
  },
  clearButtonText: {
    color: "#666",
    fontSize: 16,
    fontWeight: "bold",
  },
  applyButton: {
    flex: 0.45,
    padding: 15,
    borderRadius: 8,
    backgroundColor: "#ff3f6c",
    alignItems: "center",
  },
  applyButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});