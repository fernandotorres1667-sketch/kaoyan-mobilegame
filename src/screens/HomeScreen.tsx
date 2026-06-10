import { Pressable, StyleSheet, Text, View } from "react-native";
import { CalendarCheck, Coins, Flame, Swords } from "lucide-react-native";

import { AnimatedMount } from "../components/AnimatedMount";
import { GameCard } from "../components/GameCard";
import { ProgressBar } from "../components/ProgressBar";
import { RpgBanner } from "../components/RpgBanner";
import { Screen } from "../components/Screen";
import { StatPill } from "../components/StatPill";
import { useGameStore } from "../store/useGameStore";
import { getLevelTitle, getNextLevelXp, xpRequiredForLevel } from "../utils/level";
import { colors } from "../utils/theme";

export function HomeScreen() {
  const { profile, todayTasks, mainQuests, checkedInToday, signIn } = useGameStore();
  if (!profile) return null;

  const currentLevelXp = xpRequiredForLevel(profile.level);
  const nextLevelXp = getNextLevelXp(profile.level);
  const levelProgress = ((profile.xp - currentLevelXp) / (nextLevelXp - currentLevelXp)) * 100;
  const doneTasks = todayTasks.filter((task) => task.completed).length;
  const taskProgress = todayTasks.length ? (doneTasks / todayTasks.length) * 100 : 0;
  const mainProgress = mainQuests.length ? mainQuests.reduce((sum, quest) => sum + quest.progress, 0) / mainQuests.length : 0;
  const powerGain = doneTasks * 8 + (checkedInToday ? 15 : 0);
  const xpGap = Math.max(0, nextLevelXp - profile.xp);

  return (
    <Screen title="今日上线" subtitle="复旦 085400 电子信息 · 在职考研修炼中">
      <AnimatedMount>
        <RpgBanner title="今日修炼上线" subtitle="日常领资源，主线刷题，挂机攒金币，挑战券用于讨伐世界 Boss。" />
      </AnimatedMount>

      <AnimatedMount delay={50}>
      <GameCard style={styles.hero}>
        <View style={styles.heroSigil}>
          <Text style={styles.heroSigilText}>修</Text>
        </View>
        <View style={styles.heroTop}>
          <View>
            <Text style={styles.level}>Lv.{profile.level}</Text>
            <Text style={styles.levelTitle}>{getLevelTitle(profile.level)}</Text>
          </View>
          <View style={styles.coinBadge}>
            <Coins size={18} color={colors.accent} />
            <Text style={styles.coinText}>{profile.coins}</Text>
          </View>
        </View>
        <Text style={styles.heroLine}>距离 Lv.{profile.level + 1} 还差 {xpGap} XP</Text>
        <ProgressBar value={levelProgress} color={colors.primary} height={12} />
        <Text style={styles.xpText}>{profile.xp} / {nextLevelXp} XP</Text>
      </GameCard>
      </AnimatedMount>

      <View style={styles.statsRow}>
        <StatPill label="连续登录" value={`Day ${profile.current_streak}`} />
        <StatPill label="今日战力" value={`+${powerGain}`} />
        <StatPill label="日常完成" value={`${doneTasks}/${todayTasks.length}`} />
        <StatPill label="挑战券" value={profile.boss_tickets} />
      </View>

      <GameCard title="今日修炼进度" subtitle={checkedInToday ? "已签到，今日奖励已入账" : "上线签到后开启今日节奏"}>
        <View style={styles.progressLine}>
          <Text style={styles.progressLabel}>每日任务</Text>
          <Text style={styles.progressValue}>{Math.round(taskProgress)}%</Text>
        </View>
        <ProgressBar value={taskProgress} color={colors.blue} />
        <View style={styles.progressLine}>
          <Text style={styles.progressLabel}>主线总进度</Text>
          <Text style={styles.progressValue}>{Math.round(mainProgress)}%</Text>
        </View>
        <ProgressBar value={mainProgress} color={colors.violet} />
      </GameCard>

      <Pressable style={[styles.checkinButton, checkedInToday && styles.checkinDone]} onPress={signIn}>
        <CalendarCheck size={22} color="#FFFFFF" />
        <Text style={styles.checkinText}>{checkedInToday ? "今日已签到" : "签到领取 XP + 金币"}</Text>
      </Pressable>

      <GameCard title="今日鼓励语">
        <View style={styles.encourage}>
          <Flame size={22} color={colors.accent} />
          <Text style={styles.encourageText}>
            工作日晚上先完成一个小日常，周末集中推主线。稳定上线，比猛冲一天更像真正的长期玩家。
          </Text>
        </View>
      </GameCard>

      <GameCard title="今日作战目标" subtitle="建议优先级">
        <View style={styles.battleItem}>
          <Swords size={18} color={colors.danger} />
          <Text style={styles.battleText}>日常满勤拿周券 · 主线刷题 +10 · 番茄钟挂机 25 分钟 · 用挑战券讨伐 Boss</Text>
        </View>
      </GameCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: "#3B1019",
    borderColor: "#F8D67A"
  },
  heroSigil: {
    position: "absolute",
    right: 18,
    bottom: 18,
    width: 86,
    height: 86,
    borderRadius: 43,
    borderWidth: 2,
    borderColor: "rgba(248, 214, 122, 0.45)",
    alignItems: "center",
    justifyContent: "center"
  },
  heroSigilText: {
    color: "rgba(253, 230, 138, 0.26)",
    fontSize: 44,
    fontWeight: "900"
  },
  heroTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 18
  },
  level: {
    color: "#FFFFFF",
    fontSize: 40,
    fontWeight: "900"
  },
  levelTitle: {
    color: "#BDEFD1",
    fontSize: 14,
    fontWeight: "800"
  },
  coinBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#241A35",
    borderWidth: 1,
    borderColor: "#F8D67A",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999
  },
  coinText: {
    color: "#FFFFFF",
    fontWeight: "900"
  },
  heroLine: {
    color: "#E5E7EB",
    fontSize: 15,
    fontWeight: "800",
    marginBottom: 10
  },
  xpText: {
    color: "#CBD5E1",
    marginTop: 8,
    fontWeight: "700"
  },
  statsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10
  },
  progressLine: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    marginBottom: 8
  },
  progressLabel: {
    color: colors.text,
    fontWeight: "800"
  },
  progressValue: {
    color: colors.primaryDark,
    fontWeight: "900"
  },
  checkinButton: {
    height: 54,
    borderRadius: 8,
    backgroundColor: colors.primaryDark,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 10
  },
  checkinDone: {
    backgroundColor: "#475569"
  },
  checkinText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900"
  },
  encourage: {
    flexDirection: "row",
    gap: 10,
    alignItems: "flex-start"
  },
  encourageText: {
    flex: 1,
    color: colors.text,
    lineHeight: 22,
    fontWeight: "700"
  },
  battleItem: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center"
  },
  battleText: {
    flex: 1,
    color: colors.text,
    lineHeight: 21,
    fontWeight: "700"
  }
});
