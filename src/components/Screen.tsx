import { PropsWithChildren } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors } from "../utils/theme";

type Props = PropsWithChildren<{
  title: string;
  subtitle?: string;
}>;

export function Screen({ title, subtitle, children }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.moon} />
      <View style={styles.cloudLeft} />
      <View style={styles.cloudRight} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.titleSeal}>
            <Text style={styles.titleSealText}>研</Text>
          </View>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background
  },
  content: {
    padding: 16,
    paddingBottom: 28,
    gap: 14
  },
  header: {
    paddingTop: 8,
    paddingBottom: 4,
    minHeight: 86
  },
  titleSeal: {
    width: 34,
    height: 42,
    borderRadius: 8,
    backgroundColor: colors.cinnabar,
    borderWidth: 1,
    borderColor: colors.goldSoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8
  },
  titleSealText: {
    color: "#FFF7D6",
    fontWeight: "900",
    fontSize: 18
  },
  title: {
    color: "#FFF7D6",
    fontSize: 26,
    fontWeight: "900"
  },
  subtitle: {
    color: "#CBD5E1",
    marginTop: 6,
    fontSize: 13,
    lineHeight: 19
  },
  moon: {
    position: "absolute",
    right: -44,
    top: 24,
    width: 148,
    height: 148,
    borderRadius: 74,
    backgroundColor: "rgba(214, 161, 59, 0.16)"
  },
  cloudLeft: {
    position: "absolute",
    left: -70,
    top: 160,
    width: 190,
    height: 70,
    borderRadius: 35,
    backgroundColor: "rgba(138, 31, 34, 0.32)"
  },
  cloudRight: {
    position: "absolute",
    right: -90,
    bottom: 120,
    width: 220,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(15, 118, 110, 0.16)"
  }
});
