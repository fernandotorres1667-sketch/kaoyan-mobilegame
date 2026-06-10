import { PropsWithChildren, useEffect, useRef } from "react";
import { Animated, StyleSheet } from "react-native";

type Props = PropsWithChildren<{
  delay?: number;
}>;

export function AnimatedMount({ delay = 0, children }: Props) {
  const value = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(value, {
      toValue: 1,
      delay,
      friction: 8,
      tension: 70,
      useNativeDriver: true
    }).start();
  }, [delay, value]);

  return (
    <Animated.View
      style={[
        styles.wrap,
        {
          opacity: value,
          transform: [
            { translateY: value.interpolate({ inputRange: [0, 1], outputRange: [18, 0] }) },
            { scale: value.interpolate({ inputRange: [0, 1], outputRange: [0.97, 1] }) }
          ]
        }
      ]}
    >
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: "100%"
  }
});
