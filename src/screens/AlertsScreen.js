import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "../theme/colors";

export default function AlertsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Alerts</Text>

      <View style={[styles.alert, { backgroundColor: COLORS.danger + "55" }]}>
        <Text>⚠️ Critical fatigue detected</Text>
      </View>

      <View style={[styles.alert, { backgroundColor: COLORS.warning + "55" }]}>
        <Text>⚠️ Stress spike detected</Text>
      </View>

      <View style={[styles.alert, { backgroundColor: COLORS.success + "55" }]}>
        <Text>✓ Brain activity normal</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: COLORS.bg, flex: 1 },
  header: { fontSize: 26, fontWeight: "700" },
  alert: {
    padding: 18,
    marginTop: 15,
    borderRadius: 12,
  },
});
