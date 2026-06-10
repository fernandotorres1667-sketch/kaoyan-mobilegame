import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { CheckCircle2, Circle, Coins, Sparkles } from "lucide-react-native";

import { AnimatedMount } from "../components/AnimatedMount";
import { ConfirmModal } from "../components/ConfirmModal";
import { GameCard } from "../components/GameCard";
import { ProgressBar } from "../components/ProgressBar";
import { RpgBanner } from "../components/RpgBanner";
import { Screen } from "../components/Screen";
import { useGameStore } from "../store/useGameStore";
import { colors } from "../utils/theme";

export function DailyTasksScreen() {
  const { todayTasks, completeTask } = useGameStore();
  const [pendingTaskId, setPendingTaskId] = useState<number | null>(null);
  const done = todayTasks.filter((task) => task.completed).length;
  const progress = todayTasks.length ? (done / todayTasks.length) * 100 : 0;
  const pendingTask = todayTasks.find((task) => task.id === pendingTaskId);

  return (
    <Screen title="每日任务" subtitle="完成后自动发放 XP、金币，并对相关 Boss 造成伤害。">
      <AnimatedMount>
        <RpgBanner title="每日委托" subtitle="点击任务后确认完成，奖励会自动结算到角色账户。">
          <View style={styles.bannerProgress}>
            <Text style={styles.bannerText}>{done}/{todayTasks.length} 已领取</Text>
            <ProgressBar value={progress} color={colors.accent} height={12} />
          </View>
        </RpgBanner>
      </AnimatedMount>

      {todayTasks.map((task, index) => (
        <AnimatedMount key={task.id} delay={index * 35}>
          <Pressable onPress={() => setPendingTaskId(task.id)} disabled={!!task.completed}>
            <GameCard style={task.completed ? styles.doneCard : undefined}>
              <View style={styles.taskRow}>
                <View style={[styles.taskSeal, !!task.completed && styles.taskSealDone]}>
                  {task.completed ? <CheckCircle2 color="#FFF7D6" size={22} /> : <Text style={styles.taskSealText}>{index + 1}</Text>}
                </View>
                <View style={styles.taskMain}>
                  <Text style={[styles.taskTitle, !!task.completed && styles.doneText]}>{task.title}</Text>
                  <Text style={styles.taskMeta}>{task.subject} · {task.task_type}</Text>
                  <Text style={styles.damage}>完成后发放个人奖励；Boss 需挑战券进入</Text>
                </View>
                <View style={styles.rewardBox}>
                  <View style={[styles.rewardLine, styles.xpGem]}>
                    <Sparkles size={14} color={colors.blue} />
                    <Text style={styles.rewardText}>{task.xp_reward}</Text>
                  </View>
                  <View style={[styles.rewardLine, styles.coinGem]}>
                    <Coins size={14} color={colors.accent} />
                    <Text style={styles.rewardText}>{task.coin_reward}</Text>
                  </View>
                </View>
              </View>
            </GameCard>
          </Pressable>
        </AnimatedMount>
      ))}
      <ConfirmModal
        visible={!!pendingTask}
        title="确认完成每日委托？"
        message={pendingTask ? `领取「${pendingTask.title}」奖励：${pendingTask.xp_reward} XP / ${pendingTask.coin_reward} 金币。` : ""}
        confirmText="确认领取"
        onCancel={() => setPendingTaskId(null)}
        onConfirm={() => {
          const id = pendingTaskId;
          setPendingTaskId(null);
          if (id) void completeTask(id);
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  doneCard: {
    backgroundColor: "#F0FDF4",
    borderColor: "#BBF7D0"
  },
  taskRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },
  taskMain: {
    flex: 1
  },
  taskSeal: {
    width: 38,
    height: 48,
    borderRadius: 8,
    backgroundColor: "#7F1D1D",
    borderWidth: 1,
    borderColor: "#FDE68A",
    alignItems: "center",
    justifyContent: "center"
  },
  taskSealDone: {
    backgroundColor: "#9A3412"
  },
  taskSealText: {
    color: "#FFF7D6",
    fontWeight: "900",
    fontSize: 17
  },
  taskTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: "900"
  },
  doneText: {
    color: colors.primaryDark
  },
  taskMeta: {
    color: colors.mutedText,
    marginTop: 5,
    fontSize: 12,
    fontWeight: "700"
  },
  damage: {
    color: colors.danger,
    marginTop: 5,
    fontSize: 12,
    fontWeight: "800"
  },
  rewardBox: {
    alignItems: "flex-end",
    gap: 5
  },
  rewardLine: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    minWidth: 52,
    justifyContent: "center",
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 7,
    paddingVertical: 4
  },
  xpGem: {
    backgroundColor: "#EFF6FF",
    borderColor: "#BFDBFE"
  },
  coinGem: {
    backgroundColor: "#FFFBEB",
    borderColor: "#FDE68A"
  },
  rewardText: {
    color: colors.text,
    fontWeight: "900"
  },
  bannerProgress: {
    marginTop: 14,
    gap: 8
  },
  bannerText: {
    color: "#FFF7D6",
    fontWeight: "900"
  }
});
