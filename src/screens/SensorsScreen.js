import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/Feather";
import { COLORS } from "../theme/colors";

export default function SensorsScreen() {
  const renderSensor = (name) => (
    <View style={styles.sensorCard}>
      <Icon name="check-circle" size={22} color={COLORS.success} />
      <Text style={styles.sensorText}>{name}: Active</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Sensors</Text>

      {renderSensor("EEG")}
      {renderSensor("ECG")}
      {renderSensor("Respiration")}
      {renderSensor("Temperature")}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: COLORS.bg, flex: 1 },
  header: { fontSize: 26, fontWeight: "700" },
  sensorCard: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    padding: 18,
    backgroundColor: COLORS.card,
    borderRadius: 12,
    marginTop: 15,
  },
  sensorText: { fontSize: 16, color: COLORS.text },
});
