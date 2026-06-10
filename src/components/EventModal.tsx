import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { Award, Scroll, Sparkles, Swords, Ticket } from "lucide-react-native";

import { GameEvent } from "../db/database";
import { getLevelTitle } from "../utils/level";
import { colors } from "../utils/theme";

type Props = {
  event?: GameEvent;
  onClose: () => void;
};

export function EventModal({ event, onClose }: Props) {
  if (!event) return null;
  const content = getContent(event);
  const Icon = content.Icon;

  return (
    <Modal transparent visible animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.panel}>
          <View style={styles.glow} />
          <View style={styles.medal}>
            <Icon color="#FFF7D6" size={44} strokeWidth={2.6} />
          </View>
          <Text style={styles.kicker}>{content.kicker}</Text>
          <Text style={styles.title}>{content.title}</Text>
          <Text style={styles.message}>{content.message}</Text>
          <Pressable style={styles.button} onPress={onClose}>
            <Text style={styles.buttonText}>收下奖励</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

function getContent(event: GameEvent) {
  if (event.type === "level_up") {
    return {
      Icon: Sparkles,
      kicker: "境界突破",
      title: `Lv.${event.level} ${getLevelTitle(event.level)}`,
      message: "新的修炼阶段已开启，今日战力上限提升。"
    };
  }
  if (event.type === "achievement") {
    return { Icon: Award, kicker: "成就解锁", title: event.title, message: "成就图鉴已点亮。" };
  }
  if (event.type === "boss_defeated") {
    return { Icon: Swords, kicker: "Boss 击破", title: event.boss, message: `获得称号：${event.titleReward}` };
  }
  if (event.type === "ticket") {
    return { Icon: Ticket, kicker: "道具入库", title: event.title, message: event.message };
  }
  return { Icon: Scroll, kicker: "奖励结算", title: event.title, message: event.message };
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.72)",
    alignItems: "center",
    justifyContent: "center",
    padding: 22
  },
  panel: {
    width: "100%",
    maxWidth: 420,
    overflow: "hidden",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#F8D67A",
    backgroundColor: "#231B36",
    padding: 22,
    alignItems: "center"
  },
  glow: {
    position: "absolute",
    top: -90,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "rgba(245, 158, 11, 0.38)"
  },
  medal: {
    width: 86,
    height: 86,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#FDE68A",
    backgroundColor: "#9A3412",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16
  },
  kicker: {
    color: "#FDE68A",
    fontSize: 13,
    fontWeight: "900",
    letterSpacing: 0
  },
  title: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "900",
    marginTop: 8,
    textAlign: "center"
  },
  message: {
    color: "#E5E7EB",
    marginTop: 10,
    lineHeight: 22,
    textAlign: "center",
    fontWeight: "700"
  },
  button: {
    height: 44,
    paddingHorizontal: 30,
    borderRadius: 8,
    backgroundColor: colors.accent,
    justifyContent: "center",
    marginTop: 20
  },
  buttonText: {
    color: "#231B36",
    fontWeight: "900"
  }
});
