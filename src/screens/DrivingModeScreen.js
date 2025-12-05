import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "../theme/colors";

export default function DrivingModeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Driving Mode</Text>

      <View style={styles.card}>
        <Text>ETA: 14:32</Text>
        <Text>Distance Left: 42 km</Text>
        <Text>Safety Score: 62%</Text>
      </View>

      <View style={[styles.alert, { backgroundColor: COLORS.danger + "55" }]}>
        <Text>⚠️ Sleep Urgency Detected — Stop Driving!</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  header: { fontSize: 26, fontWeight: "bold" },
  card: {
    padding: 20,
    backgroundColor: COLORS.card,
    borderRadius: 16,
    marginTop: 20,
  },
  alert: {
    marginTop: 20,
    padding: 16,
    borderRadius: 12,
  },
});
