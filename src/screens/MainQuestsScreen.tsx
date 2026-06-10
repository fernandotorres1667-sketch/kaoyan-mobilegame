import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Award, BookOpenCheck } from "lucide-react-native";

import { AnimatedMount } from "../components/AnimatedMount";
import { GameCard } from "../components/GameCard";
import { ProgressBar } from "../components/ProgressBar";
import { RpgBanner } from "../components/RpgBanner";
import { Screen } from "../components/Screen";
import { useGameStore } from "../store/useGameStore";
import { Subject } from "../types";
import { colors } from "../utils/theme";

const filters: Array<Subject | "全部"> = ["全部", "数学二", "875", "英语", "政治"];

export function MainQuestsScreen() {
  const { mainQuests, pushQuest } = useGameStore();
  const [filter, setFilter] = useState<Subject | "全部">("全部");
  const quests = useMemo(() => (filter === "全部" ? mainQuests : mainQuests.filter((quest) => quest.subject === filter)), [filter, mainQuests]);

  return (
    <Screen title="主线任务" subtitle="按刷题量推进章节，每完成 1 道题获得 1 XP / 1 金币。">
      <AnimatedMount>
        <RpgBanner title="章节战役" subtitle="预设 +1、+5、+10，适合下班后轻量推进，也适合周末集中清图。" />
      </AnimatedMount>
      <View style={styles.filterRow}>
        {filters.map((item) => (
          <Pressable key={item} style={[styles.filter, filter === item && styles.filterActive]} onPress={() => setFilter(item)}>
            <Text style={[styles.filterText, filter === item && styles.filterTextActive]}>{item}</Text>
          </Pressable>
        ))}
      </View>

      {quests.map((quest, index) => (
        <AnimatedMount key={quest.id} delay={index * 35}>
          <GameCard>
            <View style={styles.questHeader}>
              <View style={styles.questTitleBox}>
                <Text style={styles.subject}>{quest.subject}</Text>
                <Text style={styles.title}>{quest.title}</Text>
              </View>
              {quest.completed ? (
                <View style={styles.completeBadge}>
                  <Award size={16} color="#FFFFFF" />
                  <Text style={styles.completeText}>已完成</Text>
                </View>
              ) : null}
            </View>
            <Text style={styles.description}>{quest.description}</Text>
            <View style={styles.progressHeader}>
              <Text style={styles.progressLabel}>题量进度</Text>
              <Text style={styles.progressValue}>{quest.completed_questions}/{quest.total_questions} 题 · {quest.progress}%</Text>
            </View>
            <ProgressBar value={quest.progress} color={quest.subject === "875" ? colors.violet : colors.blue} />
            <View style={styles.footer}>
              <Text style={styles.reward}>章节通关额外奖励 {quest.xp_reward} XP / {quest.coin_reward} 金币</Text>
            </View>
            <View style={styles.actionRow}>
              {[1, 5, 10].map((amount) => (
                <Pressable
                  key={amount}
                  style={[styles.pushButton, !!quest.completed && styles.disabled]}
                  disabled={!!quest.completed}
                  onPress={() => pushQuest(quest.id, amount)}
                >
                  <BookOpenCheck size={15} color="#FFFFFF" />
                  <Text style={styles.pushText}>+{amount}题</Text>
                </Pressable>
              ))}
            </View>
          </GameCard>
        </AnimatedMount>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8
  },
  filter: {
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: "#1E293B",
    borderWidth: 1,
    borderColor: "#334155"
  },
  filterActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary
  },
  filterText: {
    color: "#CBD5E1",
    fontWeight: "800"
  },
  filterTextActive: {
    color: "#FFFFFF"
  },
  questHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10
  },
  questTitleBox: {
    flex: 1
  },
  subject: {
    color: colors.primaryDark,
    fontSize: 12,
    fontWeight: "900",
    marginBottom: 4
  },
  title: {
    color: colors.ink,
    fontSize: 17,
    fontWeight: "900"
  },
  completeBadge: {
    height: 30,
    borderRadius: 999,
    paddingHorizontal: 10,
    backgroundColor: colors.primaryDark,
    flexDirection: "row",
    alignItems: "center",
    gap: 4
  },
  completeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900"
  },
  description: {
    color: colors.text,
    lineHeight: 21,
    marginTop: 10
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
    marginBottom: 8
  },
  progressLabel: {
    color: colors.mutedText,
    fontWeight: "800"
  },
  progressValue: {
    color: colors.ink,
    fontWeight: "900"
  },
  footer: {
    marginTop: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10
  },
  reward: {
    flex: 1,
    color: colors.mutedText,
    fontWeight: "800"
  },
  pushButton: {
    height: 38,
    borderRadius: 8,
    backgroundColor: colors.blue,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 4
  },
  disabled: {
    backgroundColor: "#94A3B8"
  },
  pushText: {
    color: "#FFFFFF",
    fontWeight: "900"
  },
  actionRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 12
  }
});
