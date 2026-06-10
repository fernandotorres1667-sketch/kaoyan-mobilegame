import { StyleSheet, Text, View } from "react-native";
import { Award, Coins, Flame, GraduationCap, Star, Ticket } from "lucide-react-native";

import { GameCard } from "../components/GameCard";
import { ProgressBar } from "../components/ProgressBar";
import { Screen } from "../components/Screen";
import { StatPill } from "../components/StatPill";
import { useGameStore } from "../store/useGameStore";
import { getLevelTitle, getNextLevelXp, xpRequiredForLevel } from "../utils/level";
import { colors } from "../utils/theme";

export function ProfileScreen() {
  const { profile, achievements } = useGameStore();
  if (!profile) return null;

  const unlocked = achievements.filter((achievement) => achievement.unlocked);
  const currentLevelXp = xpRequiredForLevel(profile.level);
  const nextLevelXp = getNextLevelXp(profile.level);
  const levelProgress = ((profile.xp - currentLevelXp) / (nextLevelXp - currentLevelXp)) * 100;

  return (
    <Screen title="角色档案" subtitle="你的考研账号数据。本 MVP 暂时只展示金币，后续可扩展商店。">
      <GameCard style={styles.profileCard}>
        <View style={styles.avatar}>
          <GraduationCap color="#FFFFFF" size={34} />
        </View>
        <Text style={styles.target}>{profile.target_school} · {profile.target_major}</Text>
        <Text style={styles.stage}>{profile.stage}</Text>
        <Text style={styles.level}>Lv.{profile.level} {getLevelTitle(profile.level)}</Text>
        <ProgressBar value={levelProgress} color={colors.primary} height={12} />
        <Text style={styles.xp}>{profile.xp} / {nextLevelXp} XP</Text>
      </GameCard>

      <View style={styles.statsRow}>
        <StatPill label="金币" value={profile.coins} />
        <StatPill label="挑战券" value={profile.boss_tickets} />
        <StatPill label="连续签到" value={`Day ${profile.current_streak}`} />
        <StatPill label="学习天数" value={profile.total_study_days} />
        <StatPill label="成就" value={`${unlocked.length}/${achievements.length}`} />
      </View>

      <GameCard title="已解锁成就">
        {achievements.map((achievement) => (
          <View key={achievement.id} style={[styles.achievement, achievement.unlocked ? styles.unlocked : styles.locked]}>
            <View style={styles.achievementIcon}>
              {achievement.unlocked ? <Award color={colors.accent} size={20} /> : <Star color={colors.mutedText} size={20} />}
            </View>
            <View style={styles.achievementText}>
              <Text style={styles.achievementTitle}>{achievement.title}</Text>
              <Text style={styles.achievementDesc}>{achievement.description}</Text>
            </View>
          </View>
        ))}
      </GameCard>

      <GameCard title="资源背包">
        <View style={styles.resourceRow}>
          <Coins color={colors.accent} size={22} />
          <Text style={styles.resourceText}>金币 {profile.coins} · 可在现实奖励商店兑换奖励</Text>
        </View>
        <View style={styles.resourceRow}>
          <Ticket color={colors.accent} size={22} />
          <Text style={styles.resourceText}>Boss 挑战券 {profile.boss_tickets} · 用于世界 Boss 讨伐</Text>
        </View>
        <View style={styles.resourceRow}>
          <Flame color={colors.primary} size={22} />
          <Text style={styles.resourceText}>连续登录 Day {profile.current_streak} · 保持节奏就是增益</Text>
        </View>
      </GameCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    alignItems: "center"
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 8,
    backgroundColor: colors.blue,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12
  },
  target: {
    color: colors.ink,
    fontSize: 17,
    fontWeight: "900",
    textAlign: "center"
  },
  stage: {
    color: colors.mutedText,
    marginTop: 5,
    fontWeight: "800"
  },
  level: {
    color: colors.primaryDark,
    marginTop: 14,
    marginBottom: 10,
    fontSize: 20,
    fontWeight: "900"
  },
  xp: {
    color: colors.mutedText,
    marginTop: 8,
    fontWeight: "800"
  },
  statsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10
  },
  achievement: {
    flexDirection: "row",
    gap: 10,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: colors.border
  },
  unlocked: {
    opacity: 1
  },
  locked: {
    opacity: 0.45
  },
  achievementIcon: {
    width: 30,
    alignItems: "center",
    paddingTop: 2
  },
  achievementText: {
    flex: 1
  },
  achievementTitle: {
    color: colors.ink,
    fontWeight: "900"
  },
  achievementDesc: {
    color: colors.mutedText,
    marginTop: 4,
    lineHeight: 18,
    fontSize: 12
  },
  resourceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 7
  },
  resourceText: {
    flex: 1,
    color: colors.text,
    fontWeight: "800"
  }
});
