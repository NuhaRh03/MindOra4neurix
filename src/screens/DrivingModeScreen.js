import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/Feather";
import { COLORS } from "../theme/colors";

export default function DrivingModeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Driving Mode</Text>

      <View style={styles.card}>
        <Icon name="navigation" size={28} color={COLORS.primary} />
        <Text>ETA: 14:32</Text>
        <Text>Distance Left: 42 km</Text>
        <Text>Safety Score: 62%</Text>
      </View>

      <View style={[styles.alert, { backgroundColor: COLORS.danger + "55" }]}>
        <Text>⚠️ Sleep urgency detected — Pull over!</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: COLORS.bg, flex: 1 },
  header: { fontSize: 26, fontWeight: "bold" },
  card: {
    padding: 20,
    backgroundColor: COLORS.card,
    borderRadius: 16,
    elevation: 4,
    marginBottom: 20,
  },
  alert: {
    padding: 15,
    borderRadius: 12,
  },
});
