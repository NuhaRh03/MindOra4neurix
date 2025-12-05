import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function DashboardMetricCard({ label, value, status, color }) {
  return (
    <View style={styles.card}>
      <View style={[styles.statusChip, { backgroundColor: color + "22" }]}>
        <Text style={[styles.statusText, { color }]}>{status}</Text>
      </View>

      <Text style={styles.label}>{label}</Text>

      <View style={styles.circle}>
        <Text style={[styles.value, { color }]}>{value}%</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 18,
    width: "48%",
    marginBottom: 16,
    elevation: 3
  },
  statusChip: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8
  },
  statusText: { fontSize: 12, fontWeight: "600" },
  label: { marginTop: 8, fontSize: 16, fontWeight: "600" },
  circle: {
    marginTop: 12,
    height: 100,
    width: 100,
    borderRadius: 100,
    borderWidth: 8,
    borderColor: "#e0e6ee",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center"
  },
  value: { fontSize: 22, fontWeight: "700" }
});
