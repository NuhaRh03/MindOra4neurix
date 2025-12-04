import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/Feather";
import { COLORS } from "../theme/colors";

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Settings</Text>

      <View style={styles.item}>
        <Icon name="moon" size={20} color={COLORS.primary} />
        <Text>Dark Mode</Text>
      </View>

      <View style={styles.item}>
        <Icon name="bell" size={20} color={COLORS.primary} />
        <Text>Notifications</Text>
      </View>

      <View style={styles.item}>
        <Icon name="download" size={20} color={COLORS.primary} />
        <Text>Export Data</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, flex: 1, backgroundColor: COLORS.bg },
  header: { fontSize: 26, fontWeight: "700" },
  item: {
    flexDirection: "row",
    gap: 15,
    alignItems: "center",
    padding: 18,
    backgroundColor: COLORS.card,
    borderRadius: 12,
    marginTop: 15,
  },
});
