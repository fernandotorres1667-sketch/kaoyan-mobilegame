import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { Coins, Gift, ShoppingBag } from "lucide-react-native";

import { AnimatedMount } from "../components/AnimatedMount";
import { GameCard } from "../components/GameCard";
import { RpgBanner } from "../components/RpgBanner";
import { Screen } from "../components/Screen";
import { useGameStore } from "../store/useGameStore";
import { colors } from "../utils/theme";

export function ShopScreen() {
  const { profile, shopItems, purchases, buyItem } = useGameStore();

  return (
    <Screen title="现实奖励商店" subtitle="金币不只是数字，要兑换成真实生活里的小奖励。">
      <AnimatedMount>
        <RpgBanner title="灵石商会" subtitle="用学习金币兑换现实奖励。兑换后请真的对自己兑现。">
          <View style={styles.coinRow}>
            <Coins color={colors.accent} size={22} />
            <Text style={styles.coinText}>当前金币 {profile?.coins ?? 0}</Text>
          </View>
        </RpgBanner>
      </AnimatedMount>

      {shopItems.map((item, index) => (
        <AnimatedMount key={item.id} delay={index * 40}>
          <GameCard>
            <View style={styles.itemRow}>
              <View style={styles.iconBox}>
                <Text style={styles.iconText}>{item.icon}</Text>
              </View>
              <View style={styles.itemMain}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.desc}>{item.description}</Text>
                <View style={styles.costRow}>
                  <Coins size={15} color={colors.accent} />
                  <Text style={styles.cost}>{item.cost} 金币</Text>
                </View>
              </View>
              <Pressable style={styles.buyButton} onPress={() => confirmBuy(item.title, item.cost, () => buyItem(item.item_key))}>
                <ShoppingBag color="#FFFFFF" size={16} />
                <Text style={styles.buyText}>兑换</Text>
              </Pressable>
            </View>
          </GameCard>
        </AnimatedMount>
      ))}

      <GameCard title="兑换记录">
        {purchases.length ? (
          purchases.map((item) => (
            <View key={item.id} style={styles.purchaseRow}>
              <Gift color={colors.primaryDark} size={18} />
              <Text style={styles.purchaseText}>{item.title} · {item.cost} 金币</Text>
            </View>
          ))
        ) : (
          <Text style={styles.empty}>还没有兑换。先去刷一轮任务，把金币攒起来。</Text>
        )}
      </GameCard>
    </Screen>
  );
}

function confirmBuy(title: string, cost: number, onConfirm: () => void) {
  Alert.alert("确认兑换？", `消耗 ${cost} 金币兑换「${title}」吗？`, [
    { text: "取消", style: "cancel" },
    { text: "确认兑换", onPress: onConfirm }
  ]);
}

const styles = StyleSheet.create({
  coinRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 14
  },
  coinText: {
    color: "#FFF7D6",
    fontSize: 17,
    fontWeight: "900"
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: "#9A3412",
    borderWidth: 1,
    borderColor: "#FDE68A",
    alignItems: "center",
    justifyContent: "center"
  },
  iconText: {
    color: "#FFF7D6",
    fontSize: 20,
    fontWeight: "900"
  },
  itemMain: {
    flex: 1
  },
  title: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: "900"
  },
  desc: {
    color: colors.text,
    marginTop: 5,
    lineHeight: 19,
    fontSize: 12
  },
  costRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 7
  },
  cost: {
    color: colors.accent,
    fontWeight: "900"
  },
  buyButton: {
    height: 38,
    borderRadius: 8,
    backgroundColor: colors.primaryDark,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 5
  },
  buyText: {
    color: "#FFFFFF",
    fontWeight: "900"
  },
  purchaseRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 8
  },
  purchaseText: {
    color: colors.text,
    fontWeight: "800"
  },
  empty: {
    color: colors.mutedText,
    lineHeight: 20
  }
});
