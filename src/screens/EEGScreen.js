import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/Feather";
import { COLORS } from "../theme/colors";

export default function EEGScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Live EEG</Text>

      <View style={styles.graph}>
        <Text style={styles.placeholder}>EEG Waveform Placeholder</Text>
      </View>

      <View style={styles.row}>
        <Icon name="activity" size={20} color={COLORS.primary} />
        <Text>Alpha</Text>
      </View>
      <View style={styles.row}>
        <Icon name="activity" size={20} color={COLORS.secondary} />
        <Text>Beta</Text>
      </View>
      <View style={styles.row}>
        <Icon name="activity" size={20} color={COLORS.warning} />
        <Text>Theta</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: COLORS.bg, flex: 1 },
  header: { fontSize: 26, fontWeight: "bold" },
  graph: {
    height: 250,
    backgroundColor: "#EAF2FF",
    borderRadius: 12,
    marginTop: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  placeholder: { color: COLORS.subtext },
  row: { flexDirection: "row", gap: 10, marginTop: 15 },
});
