import { PropsWithChildren } from "react";
import { StyleSheet, Text, View } from "react-native";

import { colors } from "../utils/theme";

type Props = PropsWithChildren<{
  title: string;
  subtitle?: string;
}>;

export function RpgBanner({ title, subtitle, children }: Props) {
  return (
    <View style={styles.banner}>
      <View style={styles.corner} />
      <View style={styles.jadeDisc}>
        <Text style={styles.jadeText}>令</Text>
      </View>
      <View style={styles.patternRow}>
        <Text style={styles.pattern}>◆</Text>
        <Text style={styles.pattern}>◇</Text>
        <Text style={styles.pattern}>◆</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    overflow: "hidden",
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#F8D67A",
    backgroundColor: "#5B1118",
    padding: 18
  },
  corner: {
    position: "absolute",
    right: -40,
    top: -50,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "rgba(248, 214, 122, 0.20)"
  },
  jadeDisc: {
    position: "absolute",
    right: 22,
    top: 18,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#0F766E",
    borderWidth: 2,
    borderColor: "#F8D67A",
    alignItems: "center",
    justifyContent: "center",
    opacity: 0.92
  },
  jadeText: {
    color: "#ECFDF5",
    fontWeight: "900",
    fontSize: 22
  },
  patternRow: {
    position: "absolute",
    right: 14,
    bottom: 12,
    flexDirection: "row",
    gap: 6
  },
  pattern: {
    color: "rgba(253, 230, 138, 0.62)",
    fontSize: 18,
    fontWeight: "900"
  },
  title: {
    color: "#FFF7D6",
    fontSize: 21,
    fontWeight: "900"
  },
  subtitle: {
    color: "#CBD5E1",
    marginTop: 6,
    lineHeight: 20,
    fontWeight: "700"
  }
});
