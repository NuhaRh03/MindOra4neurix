import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function BrainwaveCard({ name, freq, value, color }) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={[styles.dot, { backgroundColor: color }]} />
        <Text style={styles.title}>{name}</Text>
        <Text style={styles.freq}>{freq}</Text>
      </View>

      <View style={styles.barBackground}>
        <View style={[styles.barFill, { width: `${value}%`, backgroundColor: color }]} />
      </View>

      <View style={styles.footer}>
        <Text style={styles.value}>{value}%</Text>
        <Text style={styles.small}>Power</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#0E1117",
    padding: 18,
    borderRadius: 14,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#1A1F27"
  },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  dot: { width: 10, height: 10, borderRadius: 10 },
  title: { color: "#fff", fontSize: 18, flex: 1, marginLeft: 10 },
  freq: { color: "#8792A2" },
  barBackground: {
    height: 6,
    backgroundColor: "#1D232C",
    borderRadius: 10,
    marginTop: 15
  },
  barFill: {
    height: 6,
    borderRadius: 10,
  },
  footer: { flexDirection: "row", justifyContent: "space-between", marginTop: 10 },
  value: { color: "#fff", fontSize: 16 },
  small: { color: "#8792A2" }
});
