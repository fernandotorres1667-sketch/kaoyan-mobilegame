import { PropsWithChildren } from "react";
import { StyleSheet, Text, View, ViewStyle } from "react-native";

import { colors, shadows } from "../utils/theme";

type Props = PropsWithChildren<{
  title?: string;
  subtitle?: string;
  style?: ViewStyle;
}>;

export function GameCard({ title, subtitle, style, children }: Props) {
  return (
    <View style={[styles.card, style]}>
      <View style={[styles.corner, styles.cornerTopLeft]} />
      <View style={[styles.corner, styles.cornerTopRight]} />
      <View style={[styles.corner, styles.cornerBottomLeft]} />
      <View style={[styles.corner, styles.cornerBottomRight]} />
      {title ? (
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <View style={styles.titleGem} />
            <Text style={styles.title}>{title}</Text>
          </View>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      ) : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 8,
    padding: 16,
    borderWidth: 2,
    borderColor: "#D6A13B",
    overflow: "hidden",
    ...shadows.card
  },
  header: {
    marginBottom: 12
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8
  },
  titleGem: {
    width: 10,
    height: 10,
    borderRadius: 2,
    backgroundColor: colors.cinnabar,
    borderWidth: 1,
    borderColor: "#F8D67A",
    transform: [{ rotate: "45deg" }]
  },
  title: {
    color: colors.ink,
    fontSize: 17,
    fontWeight: "900"
  },
  subtitle: {
    color: colors.mutedText,
    fontSize: 12,
    marginTop: 4
  },
  corner: {
    position: "absolute",
    width: 22,
    height: 22,
    borderColor: "#B45309"
  },
  cornerTopLeft: {
    top: 5,
    left: 5,
    borderTopWidth: 2,
    borderLeftWidth: 2
  },
  cornerTopRight: {
    top: 5,
    right: 5,
    borderTopWidth: 2,
    borderRightWidth: 2
  },
  cornerBottomLeft: {
    bottom: 5,
    left: 5,
    borderBottomWidth: 2,
    borderLeftWidth: 2
  },
  cornerBottomRight: {
    bottom: 5,
    right: 5,
    borderBottomWidth: 2,
    borderRightWidth: 2
  }
});
