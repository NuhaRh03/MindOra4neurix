import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/Feather";

export default function EEGSignalCard() {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>EEG Signal</Text>
          <Text style={styles.channel}>Channel 1 - Fp1</Text>
        </View>

        <View style={styles.recordingBox}>
          <View style={styles.redDot} />
          <Text style={styles.recordingText}>Recording</Text>
        </View>
      </View>

      <View style={styles.graphBox}>
        <Text style={styles.placeholder}>EEG Waveform Graph Placeholder</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#0E1117",
    padding: 18,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#1A1F27",
    marginBottom: 20,
  },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  title: { color: "#fff", fontSize: 20, fontWeight: "600" },
  channel: { color: "#8792A2", fontSize: 14, marginTop: 3 },
  recordingBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1E262F",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12
  },
  redDot: {
    width: 8,
    height: 8,
    borderRadius: 10,
    backgroundColor: "#FF5D5D",
    marginRight: 6
  },
  recordingText: { color: "#fff" },
  graphBox: {
    backgroundColor: "#0A0C10",
    height: 220,
    borderRadius: 12,
    marginTop: 20,
    justifyContent: "center",
    alignItems: "center"
  },
  placeholder: { color: "#576074" }
});
