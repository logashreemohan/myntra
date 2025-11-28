import * as React from "react";
import { View, Text, StyleSheet } from "react-native";

interface PriceRangeSliderProps {
  min: number;
  max: number;
  onValueChange: (min: number, max: number) => void;
}

const PriceRangeSlider: React.FC<PriceRangeSliderProps> = ({ 
  min, 
  max, 
  onValueChange 
}) => {
  const [minValue, setMinValue] = React.useState(min);
  const [maxValue, setMaxValue] = React.useState(max);

  const handleMinChange = (value: number) => {
    if (value <= maxValue) {
      setMinValue(value);
      onValueChange(value, maxValue);
    }
  };

  const handleMaxChange = (value: number) => {
    if (value >= minValue) {
      setMaxValue(value);
      onValueChange(minValue, value);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.sliderContainer}>
        <Text style={styles.label}>Price Range</Text>
        <View style={styles.valuesContainer}>
          <Text style={styles.valueText}>₹{minValue}</Text>
          <Text style={styles.valueText}>₹{maxValue}</Text>
        </View>
        <View style={styles.sliders}>
          {/* Using mock sliders since the actual component isn't available */}
          <View style={[styles.slider, { backgroundColor: "#d3d3d3" }]} />
          <View style={[styles.slider, { backgroundColor: "#d3d3d3" }]} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
  },
  sliderContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#3e3e3e",
    marginBottom: 10,
  },
  valuesContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  valueText: {
    fontSize: 14,
    color: "#666",
  },
  sliders: {
    flexDirection: "row",
  },
  slider: {
    flex: 1,
    height: 40,
  },
});

export default PriceRangeSlider;