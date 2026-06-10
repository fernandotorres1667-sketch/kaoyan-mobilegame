import { useEffect, useRef } from "react";
import { Animated, DimensionValue, StyleSheet, View } from "react-native";

import { colors } from "../utils/theme";

type Props = {
  value: number;
  color?: string;
  height?: number;
};

export function ProgressBar({ value, color = colors.primary, height = 10 }: Props) {
  const animated = useRef(new Animated.Value(0)).current;
  const clamped = Math.max(0, Math.min(100, value));

  useEffect(() => {
    Animated.timing(animated, {
      toValue: clamped,
      duration: 520,
      useNativeDriver: false
    }).start();
  }, [animated, clamped]);

  const width = animated.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"]
  }) as unknown as DimensionValue;
  return (
    <View style={[styles.track, { height }]}>
      <Animated.View style={[styles.fill, { width, backgroundColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: "100%",
    overflow: "hidden",
    borderRadius: 999,
    backgroundColor: "#E5E7EB"
  },
  fill: {
    height: "100%",
    borderRadius: 999
  }
});
