import { useEffect, useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Coins, Play, Square, Timer, Zap } from "lucide-react-native";

import { AnimatedMount } from "../components/AnimatedMount";
import { ConfirmModal } from "../components/ConfirmModal";
import { GameCard } from "../components/GameCard";
import { RpgBanner } from "../components/RpgBanner";
import { Screen } from "../components/Screen";
import { useGameStore } from "../store/useGameStore";
import { Subject } from "../types";
import { colors } from "../utils/theme";

const subjects: Subject[] = ["数学二", "875", "英语", "政治"];

export function FocusScreen() {
  const { focusSessions, finishFocus } = useGameStore();
  const [subject, setSubject] = useState<Subject>("数学二");
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());
  const [confirmStop, setConfirmStop] = useState(false);

  useEffect(() => {
    if (!startedAt) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [startedAt]);

  const seconds = startedAt ? Math.max(0, Math.floor((now - startedAt) / 1000)) : 0;
  const minutes = Math.floor(seconds / 60);
  const display = useMemo(() => {
    const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
    const ss = String(seconds % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }, [seconds]);

  const stop = () => {
    if (!startedAt) return;
    setConfirmStop(true);
  };

  const collect = () => {
    const rewardMinutes = Math.max(1, minutes);
    setConfirmStop(false);
    setStartedAt(null);
    void finishFocus(subject, rewardMinutes);
  };

  return (
    <Screen title="番茄钟挂机" subtitle="选择科目开始挂机，每完整 1 分钟获得 1 XP / 1 金币。">
      <AnimatedMount>
        <RpgBanner title="闭关修炼" subtitle="适合在职考研晚间低阻力启动。开始后专注当前科目，结束时自动结算。">
          <View style={styles.rewardRow}>
            <Zap color={colors.accent} size={20} />
            <Text style={styles.rewardText}>预计收益 {Math.max(1, minutes)} XP / {Math.max(1, minutes)} 金币</Text>
          </View>
        </RpgBanner>
      </AnimatedMount>

      <GameCard>
        <View style={styles.orbitOne} />
        <View style={styles.orbitTwo} />
        <View style={styles.timerCircle}>
          <View style={styles.timerInnerRing} />
          <Timer color="#FFF7D6" size={34} />
          <Text style={styles.time}>{display}</Text>
          <Text style={styles.subjectText}>{subject} 修炼中</Text>
        </View>
        <View style={styles.subjectRow}>
          {subjects.map((item) => (
            <Pressable key={item} disabled={!!startedAt} style={[styles.subjectButton, subject === item && styles.subjectActive]} onPress={() => setSubject(item)}>
              <Text style={[styles.subjectButtonText, subject === item && styles.subjectButtonTextActive]}>{item}</Text>
            </Pressable>
          ))}
        </View>
        {startedAt ? (
          <Pressable style={styles.stopButton} onPress={stop}>
            <Square color="#FFFFFF" size={18} />
            <Text style={styles.controlText}>结束挂机并领取</Text>
          </Pressable>
        ) : (
          <Pressable style={styles.startButton} onPress={() => setStartedAt(Date.now())}>
            <Play color="#FFFFFF" size={18} />
            <Text style={styles.controlText}>开始挂机</Text>
          </Pressable>
        )}
      </GameCard>
      <ConfirmModal
        visible={confirmStop}
        title="结束闭关挂机？"
        message={`本次 ${subject} 挂机 ${Math.max(1, minutes)} 分钟，可领取 ${Math.max(1, minutes)} XP / ${Math.max(1, minutes)} 金币。`}
        confirmText="结束并领取"
        cancelText="继续挂机"
        onCancel={() => setConfirmStop(false)}
        onConfirm={collect}
      />

      <GameCard title="最近挂机">
        {focusSessions.length ? (
          focusSessions.map((session) => (
            <View key={session.id} style={styles.sessionRow}>
              <Timer color={colors.blue} size={18} />
              <Text style={styles.sessionText}>{session.subject} · {session.minutes} 分钟</Text>
              <View style={styles.sessionReward}>
                <Coins color={colors.accent} size={15} />
                <Text style={styles.sessionRewardText}>{session.coin_reward}</Text>
              </View>
            </View>
          ))
        ) : (
          <Text style={styles.empty}>暂无挂机记录。先开一轮 15 分钟也很赚。</Text>
        )}
      </GameCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  rewardRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 14
  },
  rewardText: {
    color: "#FFF7D6",
    fontWeight: "900"
  },
  timerCircle: {
    alignSelf: "center",
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: "#241A35",
    borderWidth: 2,
    borderColor: "#F8D67A",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 8
  },
  timerInnerRing: {
    position: "absolute",
    width: 174,
    height: 174,
    borderRadius: 87,
    borderWidth: 1,
    borderColor: "rgba(248, 214, 122, 0.45)"
  },
  orbitOne: {
    position: "absolute",
    left: 28,
    top: 30,
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "rgba(138, 31, 34, 0.16)"
  },
  orbitTwo: {
    position: "absolute",
    right: 34,
    top: 70,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "rgba(15, 118, 110, 0.18)"
  },
  time: {
    color: "#FFFFFF",
    fontSize: 44,
    fontWeight: "900",
    marginTop: 10
  },
  subjectText: {
    color: "#FDE68A",
    marginTop: 6,
    fontWeight: "900"
  },
  subjectRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 12
  },
  subjectButton: {
    flex: 1,
    minWidth: 70,
    borderRadius: 8,
    backgroundColor: colors.surfaceSoft,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 10,
    alignItems: "center"
  },
  subjectActive: {
    backgroundColor: "#9A3412",
    borderColor: "#FDE68A"
  },
  subjectButtonText: {
    color: colors.text,
    fontWeight: "900"
  },
  subjectButtonTextActive: {
    color: "#FFF7D6"
  },
  startButton: {
    height: 48,
    borderRadius: 8,
    backgroundColor: colors.primaryDark,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    marginTop: 16
  },
  stopButton: {
    height: 48,
    borderRadius: 8,
    backgroundColor: colors.danger,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    marginTop: 16
  },
  controlText: {
    color: "#FFFFFF",
    fontWeight: "900"
  },
  sessionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 8
  },
  sessionText: {
    flex: 1,
    color: colors.text,
    fontWeight: "800"
  },
  sessionReward: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4
  },
  sessionRewardText: {
    color: colors.accent,
    fontWeight: "900"
  },
  empty: {
    color: colors.mutedText,
    lineHeight: 20
  }
});
