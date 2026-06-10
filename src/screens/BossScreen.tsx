import { useRef, useState } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";
import { CheckCircle2, Crosshair, FileCheck2, Swords, Ticket, Trophy } from "lucide-react-native";

import { AnimatedMount } from "../components/AnimatedMount";
import { BossAvatar } from "../components/BossAvatar";
import { GameCard } from "../components/GameCard";
import { ProgressBar } from "../components/ProgressBar";
import { RpgBanner } from "../components/RpgBanner";
import { Screen } from "../components/Screen";
import { useGameStore } from "../store/useGameStore";
import { colors } from "../utils/theme";

export function BossScreen() {
  const { bosses, profile, monthlyPaperTasks, attackBoss, completePaper } = useGameStore();
  const [hitBossKey, setHitBossKey] = useState<string | null>(null);
  const shake = useRef(new Animated.Value(0)).current;

  const attack = (bossKey: string) => {
    setHitBossKey(bossKey);
    shake.setValue(0);
    Animated.sequence([
      Animated.timing(shake, { toValue: 1, duration: 45, useNativeDriver: true }),
      Animated.timing(shake, { toValue: -1, duration: 45, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 1, duration: 45, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 0, duration: 60, useNativeDriver: true })
    ]).start(() => setHitBossKey(null));
    void attackBoss(bossKey, 10);
  };

  return (
    <Screen title="世界 Boss" subtitle="Boss 不再由日常直接扣血。消耗挑战券进入副本，每张挑战券造成 10 点伤害。">
      <AnimatedMount>
        <RpgBanner title="讨伐令牌" subtitle="本周日常全清或完成月度整套真题，可获得 Boss 挑战券。">
          <View style={styles.ticketRow}>
            <Ticket color={colors.accent} size={22} />
            <Text style={styles.ticketText}>当前挑战券 x{profile?.boss_tickets ?? 0}</Text>
          </View>
        </RpgBanner>
      </AnimatedMount>

      <GameCard title="月度真题任务" subtitle="完成任意一套科目真题，奖励 Boss 挑战券 x1。">
        {monthlyPaperTasks.map((task) => (
          <View key={task.id} style={styles.paperRow}>
            {task.completed ? <CheckCircle2 color={colors.primaryDark} size={22} /> : <FileCheck2 color={colors.blue} size={22} />}
            <View style={styles.paperMain}>
              <Text style={styles.paperTitle}>{task.title}</Text>
              <Text style={styles.paperMeta}>{task.completed ? "已领取挑战券" : "未完成"}</Text>
            </View>
            <Pressable style={[styles.paperButton, !!task.completed && styles.disabled]} disabled={!!task.completed} onPress={() => completePaper(task.id)}>
              <Text style={styles.attackText}>完成</Text>
            </Pressable>
          </View>
        ))}
      </GameCard>

      {bosses.map((boss, index) => {
        const hpPercent = (boss.current_hp / boss.hp) * 100;
        const isHit = hitBossKey === boss.boss_key;
        const transform = isHit
          ? [
              {
                translateX: shake.interpolate({
                  inputRange: [-1, 0, 1],
                  outputRange: [-9, 0, 9]
                })
              },
              {
                scale: shake.interpolate({
                  inputRange: [-1, 0, 1],
                  outputRange: [1.015, 1, 1.015]
                })
              }
            ]
          : [];
        return (
          <AnimatedMount key={boss.id} delay={index * 35}>
            <Animated.View style={{ transform }}>
              <GameCard style={boss.defeated ? styles.defeatedCard : undefined}>
                <View style={styles.bossTop}>
                  <BossAvatar boss={boss} hit={isHit} />
                  <View style={styles.bossInfo}>
                    <View style={styles.header}>
                      <View style={styles.iconBox}>
                        {boss.defeated ? <Trophy color={colors.accent} size={24} /> : <Crosshair color={colors.danger} size={24} />}
                      </View>
                      <View style={styles.main}>
                        <Text style={styles.name}>{boss.name}</Text>
                        <Text style={styles.subject}>{boss.subject} · {boss.title_reward}</Text>
                      </View>
                      <Text style={styles.hp}>{boss.current_hp}/{boss.hp}</Text>
                    </View>
                    <ProgressBar value={hpPercent} color={boss.defeated ? colors.accent : colors.danger} height={12} />
                    <Text style={styles.hint}>{boss.damage_hint}</Text>
                  </View>
                </View>
                <View style={styles.runeRow}>
                  <Text style={styles.rune}>破</Text>
                  <Text style={styles.rune}>阵</Text>
                  <Text style={styles.rune}>专</Text>
                  <Text style={styles.rune}>攻</Text>
                </View>
                <View style={styles.footer}>
                  <Text style={styles.reward}>击败奖励 {boss.xp_reward} XP / {boss.coin_reward} 金币</Text>
                  <Pressable style={[styles.attackButton, !!boss.defeated && styles.disabled]} disabled={!!boss.defeated} onPress={() => attack(boss.boss_key)}>
                    <Swords color="#FFFFFF" size={16} />
                    <Text style={styles.attackText}>用券挑战</Text>
                  </Pressable>
                </View>
              </GameCard>
            </Animated.View>
          </AnimatedMount>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  defeatedCard: {
    backgroundColor: "#FFFBEB",
    borderColor: "#FDE68A"
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 10
  },
  bossTop: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center"
  },
  bossInfo: {
    flex: 1
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 8,
    backgroundColor: colors.surfaceSoft,
    alignItems: "center",
    justifyContent: "center"
  },
  main: {
    flex: 1
  },
  name: {
    color: colors.ink,
    fontSize: 17,
    fontWeight: "900"
  },
  subject: {
    color: colors.mutedText,
    marginTop: 4,
    fontSize: 12,
    fontWeight: "800"
  },
  hp: {
    color: colors.danger,
    fontWeight: "900"
  },
  hint: {
    color: colors.text,
    marginTop: 10,
    lineHeight: 20
  },
  footer: {
    marginTop: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10
  },
  reward: {
    flex: 1,
    color: colors.mutedText,
    fontWeight: "800",
    fontSize: 12
  },
  attackButton: {
    height: 38,
    borderRadius: 8,
    backgroundColor: colors.danger,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 5
  },
  disabled: {
    backgroundColor: "#94A3B8"
  },
  attackText: {
    color: "#FFFFFF",
    fontWeight: "900"
  },
  ticketRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 14
  },
  ticketText: {
    color: "#FFF7D6",
    fontSize: 17,
    fontWeight: "900"
  },
  paperRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border
  },
  paperMain: {
    flex: 1
  },
  paperTitle: {
    color: colors.ink,
    fontWeight: "900"
  },
  paperMeta: {
    color: colors.mutedText,
    marginTop: 3,
    fontSize: 12,
    fontWeight: "700"
  },
  paperButton: {
    height: 34,
    borderRadius: 8,
    backgroundColor: colors.blue,
    justifyContent: "center",
    paddingHorizontal: 12
  },
  runeRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 14
  },
  rune: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: "#241A35",
    borderWidth: 1,
    borderColor: "#F8D67A",
    color: "#FFF7D6",
    textAlign: "center",
    lineHeight: 28,
    fontWeight: "900"
  }
});
