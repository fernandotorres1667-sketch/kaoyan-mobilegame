import { StyleSheet, Text, View } from "react-native";

import { Boss } from "../types";

type Props = {
  boss: Boss;
  hit?: boolean;
};

const bossVisuals: Record<string, { core: string; bg: string; mark: string; sub: string }> = {
  limit: { core: "#DC2626", bg: "#7F1D1D", mark: "限", sub: "∞" },
  discontinuity: { core: "#EA580C", bg: "#7C2D12", mark: "断", sub: "!" },
  derivative: { core: "#2563EB", bg: "#1E3A8A", mark: "导", sub: "d" },
  integral: { core: "#7C3AED", bg: "#3B0764", mark: "积", sub: "∫" },
  convolution: { core: "#0891B2", bg: "#164E63", mark: "卷", sub: "*" },
  fourier: { core: "#9333EA", bg: "#581C87", mark: "频", sub: "F" },
  laplace: { core: "#0F766E", bg: "#134E4A", mark: "拉", sub: "L" },
  ztransform: { core: "#CA8A04", bg: "#713F12", mark: "Z", sub: "域" }
};

export function BossAvatar({ boss, hit }: Props) {
  const visual = bossVisuals[boss.boss_key] ?? bossVisuals.limit;
  return (
    <View style={[styles.frame, { backgroundColor: visual.bg }, hit && styles.hitFrame]}>
      <View style={styles.outerRing} />
      <View style={[styles.core, { backgroundColor: visual.core }]}>
        <Text style={styles.mark}>{visual.mark}</Text>
      </View>
      <View style={styles.topGem}>
        <Text style={styles.gemText}>{visual.sub}</Text>
      </View>
      <View style={styles.leftBlade} />
      <View style={styles.rightBlade} />
      {hit ? <View style={styles.hitFlash}><Text style={styles.hitText}>-10</Text></View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    width: 96,
    height: 118,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#F8D67A",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden"
  },
  hitFrame: {
    borderColor: "#FFFFFF"
  },
  outerRing: {
    position: "absolute",
    width: 82,
    height: 82,
    borderRadius: 41,
    borderWidth: 2,
    borderColor: "rgba(253, 230, 138, 0.8)"
  },
  core: {
    width: 58,
    height: 58,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#FFF7D6",
    alignItems: "center",
    justifyContent: "center"
  },
  mark: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "900"
  },
  topGem: {
    position: "absolute",
    top: 9,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#111827",
    borderWidth: 1,
    borderColor: "#FDE68A",
    alignItems: "center",
    justifyContent: "center"
  },
  gemText: {
    color: "#FDE68A",
    fontWeight: "900",
    fontSize: 13
  },
  leftBlade: {
    position: "absolute",
    left: 9,
    bottom: 10,
    width: 10,
    height: 42,
    borderRadius: 6,
    backgroundColor: "rgba(255,255,255,0.2)"
  },
  rightBlade: {
    position: "absolute",
    right: 9,
    bottom: 10,
    width: 10,
    height: 42,
    borderRadius: 6,
    backgroundColor: "rgba(255,255,255,0.2)"
  },
  hitFlash: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(248, 113, 113, 0.42)",
    alignItems: "center",
    justifyContent: "center"
  },
  hitText: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "900"
  }
});
