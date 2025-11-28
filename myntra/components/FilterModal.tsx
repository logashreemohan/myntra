import * as React from "react";
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView,
  Modal
} from "react-native";
import { X } from "lucide-react-native";
import PriceRangeSlider from "@/components/PriceRangeSlider";

interface FilterOptions {
  categories: string[];
  brands: string[];
  sizes: string[];
  colors: string[];
  ratings: number[];
}

interface SelectedFilters {
  category: string;
  brand: string;
  minPrice: number;
  maxPrice: number;
  size: string;
  color: string;
  minRating: number;
}

interface FilterModalProps {
  visible: boolean;
  onClose: () => void;
  filterOptions: FilterOptions;
  selectedFilters: SelectedFilters;
  onFilterChange: (filters: SelectedFilters) => void;
  onApply: () => void;
  onClear: () => void;
}

const FilterModal: React.FC<FilterModalProps> = ({ 
  visible, 
  onClose, 
  filterOptions,
  selectedFilters,
  onFilterChange,
  onApply,
  onClear
}) => {
  const handleCategorySelect = (category: string) => {
    onFilterChange({
      ...selectedFilters,
      category: selectedFilters.category === category ? "" : category
    });
  };

  const handleBrandSelect = (brand: string) => {
    onFilterChange({
      ...selectedFilters,
      brand: selectedFilters.brand === brand ? "" : brand
    });
  };

  const handleSizeSelect = (size: string) => {
    onFilterChange({
      ...selectedFilters,
      size: selectedFilters.size === size ? "" : size
    });
  };

  const handleColorSelect = (color: string) => {
    onFilterChange({
      ...selectedFilters,
      color: selectedFilters.color === color ? "" : color
    });
  };

  const handleRatingSelect = (rating: number) => {
    onFilterChange({
      ...selectedFilters,
      minRating: selectedFilters.minRating === rating ? 0 : rating
    });
  };

  const handlePriceChange = (min: number, max: number) => {
    onFilterChange({
      ...selectedFilters,
      minPrice: min,
      maxPrice: max
    });
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={styles.header}>
            <Text style={styles.title}>Filters</Text>
            <TouchableOpacity onPress={onClose}>
              <X size={24} color="#3e3e3e" />
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.content}>
            {/* Category Filter */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Category</Text>
              <View style={styles.optionsContainer}>
                {filterOptions.categories.map((category) => (
                  <TouchableOpacity
                    key={category}
                    style={[
                      styles.optionButton,
                      selectedFilters.category === category && styles.selectedOption
                    ]}
                    onPress={() => handleCategorySelect(category)}
                  >
                    <Text 
                      style={[
                        styles.optionText,
                        selectedFilters.category === category && styles.selectedOptionText
                      ]}
                    >
                      {category}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            {/* Brand Filter */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Brand</Text>
              <View style={styles.optionsContainer}>
                {filterOptions.brands.map((brand) => (
                  <TouchableOpacity
                    key={brand}
                    style={[
                      styles.optionButton,
                      selectedFilters.brand === brand && styles.selectedOption
                    ]}
                    onPress={() => handleBrandSelect(brand)}
                  >
                    <Text 
                      style={[
                        styles.optionText,
                        selectedFilters.brand === brand && styles.selectedOptionText
                      ]}
                    >
                      {brand}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            {/* Price Range Filter */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Price Range</Text>
              <PriceRangeSlider 
                min={0} 
                max={10000} 
                onValueChange={handlePriceChange} 
              />
            </View>
            
            {/* Size Filter */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Size</Text>
              <View style={styles.optionsContainer}>
                {filterOptions.sizes.map((size) => (
                  <TouchableOpacity
                    key={size}
                    style={[
                      styles.optionButton,
                      selectedFilters.size === size && styles.selectedOption
                    ]}
                    onPress={() => handleSizeSelect(size)}
                  >
                    <Text 
                      style={[
                        styles.optionText,
                        selectedFilters.size === size && styles.selectedOptionText
                      ]}
                    >
                      {size}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            {/* Color Filter */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Color</Text>
              <View style={styles.optionsContainer}>
                {filterOptions.colors.map((color) => (
                  <TouchableOpacity
                    key={color}
                    style={[
                      styles.optionButton,
                      selectedFilters.color === color && styles.selectedOption
                    ]}
                    onPress={() => handleColorSelect(color)}
                  >
                    <Text 
                      style={[
                        styles.optionText,
                        selectedFilters.color === color && styles.selectedOptionText
                      ]}
                    >
                      {color}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            {/* Rating Filter */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Minimum Rating</Text>
              <View style={styles.optionsContainer}>
                {filterOptions.ratings.map((rating) => (
                  <TouchableOpacity
                    key={rating}
                    style={[
                      styles.optionButton,
                      selectedFilters.minRating === rating && styles.selectedOption
                    ]}
                    onPress={() => handleRatingSelect(rating)}
                  >
                    <Text 
                      style={[
                        styles.optionText,
                        selectedFilters.minRating === rating && styles.selectedOptionText
                      ]}
                    >
                      {rating}+ Stars
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </ScrollView>
          
          <View style={styles.footer}>
            <TouchableOpacity style={styles.clearButton} onPress={onClear}>
              <Text style={styles.clearButtonText}>Clear All</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.applyButton} onPress={onApply}>
              <Text style={styles.applyButtonText}>Apply Filters</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modal: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: "80%",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#3e3e3e",
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#3e3e3e",
    marginBottom: 10,
  },
  optionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  optionButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#f0f0f0",
    marginRight: 10,
    marginBottom: 10,
  },
  selectedOption: {
    backgroundColor: "#ff3f6c",
  },
  optionText: {
    fontSize: 14,
    color: "#3e3e3e",
  },
  selectedOptionText: {
    color: "#fff",
  },
  footer: {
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

export default FilterModal;