import * as React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { ChevronDown } from "lucide-react-native";

interface SortOption {
  id: string;
  label: string;
}

interface SortDropdownProps {
  options: SortOption[];
  selectedOption: string;
  onOptionSelect: (optionId: string) => void;
}

const SortDropdown: React.FC<SortDropdownProps> = ({ 
  options, 
  selectedOption, 
  onOptionSelect 
}) => {
  const [isOpen, setIsOpen] = React.useState(false);
  
  const selectedLabel = options.find(opt => opt.id === selectedOption)?.label || "Sort by";

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.dropdownButton} 
        onPress={() => setIsOpen(!isOpen)}
      >
        <Text style={styles.dropdownButtonText}>{selectedLabel}</Text>
        <ChevronDown size={20} color="#3e3e3e" />
      </TouchableOpacity>
      
      {isOpen && (
        <View style={styles.dropdownMenu}>
          {options.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={styles.dropdownItem}
              onPress={() => {
                onOptionSelect(option.id);
                setIsOpen(false);
              }}
            >
              <Text 
                style={[
                  styles.dropdownItemText, 
                  selectedOption === option.id && styles.selectedItemText
                ]}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "relative",
  },
  dropdownButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
  },
  dropdownButtonText: {
    fontSize: 14,
    color: "#3e3e3e",
    marginRight: 5,
  },
  dropdownMenu: {
    position: "absolute",
    top: 45,
    right: 0,
    backgroundColor: "#fff",
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    zIndex: 100,
    minWidth: 150,
  },
  dropdownItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  dropdownItemText: {
    fontSize: 14,
    color: "#3e3e3e",
  },
  selectedItemText: {
    color: "#ff3f6c",
    fontWeight: "bold",
  },
});

export default SortDropdown;