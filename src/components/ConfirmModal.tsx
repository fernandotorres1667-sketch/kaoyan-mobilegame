import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { CheckCircle2, X } from "lucide-react-native";

import { colors } from "../utils/theme";

type Props = {
  visible: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onCancel: () => void;
  onConfirm: () => void;
};

export function ConfirmModal({
  visible,
  title,
  message,
  confirmText = "确认",
  cancelText = "取消",
  onCancel,
  onConfirm
}: Props) {
  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onCancel}>
      <View style={styles.backdrop}>
        <View style={styles.panel}>
          <View style={styles.topSeal}>
            <Text style={styles.sealText}>令</Text>
          </View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.actions}>
            <Pressable style={[styles.button, styles.cancel]} onPress={onCancel}>
              <X color="#CBD5E1" size={17} />
              <Text style={styles.cancelText}>{cancelText}</Text>
            </Pressable>
            <Pressable style={[styles.button, styles.confirm]} onPress={onConfirm}>
              <CheckCircle2 color="#241A35" size={17} />
              <Text style={styles.confirmText}>{confirmText}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.68)",
    alignItems: "center",
    justifyContent: "center",
    padding: 22
  },
  panel: {
    width: "100%",
    maxWidth: 420,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#F8D67A",
    backgroundColor: "#241A35",
    padding: 20,
    alignItems: "center"
  },
  topSeal: {
    width: 54,
    height: 54,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#FDE68A",
    backgroundColor: "#991B1B",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12
  },
  sealText: {
    color: "#FFF7D6",
    fontSize: 24,
    fontWeight: "900"
  },
  title: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "900",
    textAlign: "center"
  },
  message: {
    color: "#CBD5E1",
    lineHeight: 21,
    textAlign: "center",
    marginTop: 10,
    fontWeight: "700"
  },
  actions: {
    width: "100%",
    flexDirection: "row",
    gap: 10,
    marginTop: 18
  },
  button: {
    flex: 1,
    height: 42,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6
  },
  cancel: {
    backgroundColor: "#334155"
  },
  confirm: {
    backgroundColor: colors.accent
  },
  cancelText: {
    color: "#E2E8F0",
    fontWeight: "900"
  },
  confirmText: {
    color: "#241A35",
    fontWeight: "900"
  }
});
