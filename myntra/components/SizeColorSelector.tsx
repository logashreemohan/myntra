import * as React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

interface SizeColorSelectorProps {
  sizes?: string[];
  colors?: string[];
  selectedSize?: string;
  selectedColor?: string;
  onSizeSelect?: (size: string) => void;
  onColorSelect?: (color: string) => void;
}

const SizeColorSelector: React.FC<SizeColorSelectorProps> = ({ 
  sizes = [],
  colors = [],
  selectedSize,
  selectedColor,
  onSizeSelect,
  onColorSelect
}) => {
  return (
    <View style={styles.container}>
      {/* Size Selection */}
      {sizes.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.title}>Select Size</Text>
          <View style={styles.grid}>
            {sizes.map((size) => (
              <TouchableOpacity
                key={size}
                style={[
                  styles.optionButton,
                  selectedSize === size && styles.selectedOption,
                  {
                    borderColor: selectedSize === size ? "#ff3f6c" : "#ddd",
                    backgroundColor: selectedSize === size ? "#fff4f4" : "#fff"
                  }
                ]}
                onPress={() => onSizeSelect && onSizeSelect(size)}
              >
                <Text
                  style={[
                    styles.optionText,
                    selectedSize === size && styles.selectedOptionText,
                    { color: selectedSize === size ? "#ff3f6c" : "#3e3e3e" }
                  ]}
                >
                  {size}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}
      
      {/* Color Selection */}
      {colors.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.title}>Select Color</Text>
          <View style={styles.colorGrid}>
            {colors.map((color) => (
              <TouchableOpacity
                key={color}
                style={[
                  styles.colorOption,
                  selectedColor === color && styles.selectedColorOption,
                  { backgroundColor: color.toLowerCase() }
                ]}
                onPress={() => onColorSelect && onColorSelect(color)}
              >
                {selectedColor === color && (
                  <View style={styles.colorCheckmark} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  section: {
    marginBottom: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#3e3e3e",
    marginBottom: 10,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  optionButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#ddd",
    justifyContent: "center",
    alignItems: "center",
  },
  selectedOption: {
    borderColor: "#ff3f6c",
    backgroundColor: "#fff4f4",
  },
  optionText: {
    fontSize: 16,
    color: "#3e3e3e",
  },
  selectedOptionText: {
    color: "#ff3f6c",
  },
  colorGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  colorOption: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#eee",
    justifyContent: "center",
    alignItems: "center",
  },
  selectedColorOption: {
    borderColor: "#333",
  },
  colorCheckmark: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "rgba(255, 255, 255, 0.8)",
  },
});

export default SizeColorSelector;