import React from "react";
import { View, Text, StyleSheet, Switch } from "react-native";
import { COLORS } from "../theme/colors";

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Settings</Text>

      <View style={styles.row}>
        <Text>Dark Mode</Text>
        <Switch />
      </View>

      <View style={styles.row}>
        <Text>Notifications</Text>
        <Switch />
      </View>

      <View style={styles.row}>
        <Text>Export Data</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  header: { fontSize: 26, fontWeight: "bold" },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 18,
    marginTop: 15,
    backgroundColor: COLORS.card,
    borderRadius: 14,
  },
});
