import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/Feather";
import { COLORS } from "../theme/colors";

export default function SleepScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Sleep Overview</Text>

      <View style={styles.card}>
        <Icon name="clock" size={28} color={COLORS.primary} />
        <Text style={styles.label}>Total Sleep</Text>
        <Text style={styles.value}>6h 42m</Text>
      </View>

      <View style={styles.card}>
        <Icon name="star" size={28} color={COLORS.secondary} />
        <Text style={styles.label}>Sleep Score</Text>
        <Text style={styles.value}>82/100</Text>
      </View>

      <Text style={styles.section}>Timeline</Text>
      <View style={styles.timeline}></View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: COLORS.bg, flex: 1 },
  header: { fontSize: 26, fontWeight: "bold" },
  card: {
    backgroundColor: COLORS.card,
    padding: 20,
    borderRadius: 16,
    marginTop: 15,
    elevation: 2,
  },
  label: { fontSize: 16, color: COLORS.subtext },
  value: { fontSize: 20, fontWeight: "700" },
  section: { marginTop: 30, fontSize: 20 },
  timeline: {
    marginTop: 10,
    height: 140,
    backgroundColor: "#EAF0FF",
    borderRadius: 14,
  },
});
