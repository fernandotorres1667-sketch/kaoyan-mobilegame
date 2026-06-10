import { StyleSheet, Text, View } from "react-native";

import { colors } from "../utils/theme";

type Props = {
  label: string;
  value: string | number;
};

export function StatPill({ label, value }: Props) {
  return (
    <View style={styles.pill}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flex: 1,
    minWidth: 96,
    borderRadius: 8,
    backgroundColor: colors.surfaceSoft,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: colors.border
  },
  value: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: "900"
  },
  label: {
    color: colors.mutedText,
    fontSize: 12,
    marginTop: 4
  }
});
