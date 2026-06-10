import { StyleSheet, Text, View } from "react-native";
import { ScrollText } from "lucide-react-native";

import { GameCard } from "../components/GameCard";
import { Screen } from "../components/Screen";
import { useGameStore } from "../store/useGameStore";
import { colors } from "../utils/theme";

export function StudyReportScreen() {
  const { reports } = useGameStore();

  return (
    <Screen title="今日战报" subtitle="无需手写日记，系统会根据任务、奖励、主线和 Boss 自动生成记录。">
      {reports.map((report) => (
        <GameCard key={report.id}>
          <View style={styles.header}>
            <View style={styles.iconBox}>
              <ScrollText color={colors.blue} size={22} />
            </View>
            <View>
              <Text style={styles.date}>{report.date}</Text>
              <Text style={styles.rating}>{report.rating}</Text>
            </View>
          </View>
          <View style={styles.grid}>
            <ReportItem label="获得 XP" value={report.xp_gained} />
            <ReportItem label="获得金币" value={report.coins_gained} />
            <ReportItem label="完成任务" value={`${report.tasks_completed}/${report.total_tasks}`} />
            <ReportItem label="数学进度" value={`+${report.math_progress_delta}%`} />
            <ReportItem label="连续签到" value={`Day ${report.streak}`} />
            <ReportItem label="击败 Boss" value={report.boss_defeated || "无"} />
          </View>
        </GameCard>
      ))}
    </Screen>
  );
}

function ReportItem({ label, value }: { label: string; value: string | number }) {
  return (
    <View style={styles.item}>
      <Text style={styles.itemValue}>{value}</Text>
      <Text style={styles.itemLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 8,
    backgroundColor: colors.surfaceSoft,
    alignItems: "center",
    justifyContent: "center"
  },
  date: {
    color: colors.ink,
    fontWeight: "900",
    fontSize: 16
  },
  rating: {
    color: colors.primaryDark,
    marginTop: 4,
    fontWeight: "800"
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10
  },
  item: {
    width: "47%",
    borderRadius: 8,
    backgroundColor: colors.surfaceSoft,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border
  },
  itemValue: {
    color: colors.ink,
    fontWeight: "900",
    fontSize: 16
  },
  itemLabel: {
    color: colors.mutedText,
    marginTop: 4,
    fontSize: 12,
    fontWeight: "800"
  }
});
