import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/Feather";
import { COLORS } from "../theme/colors";

export default function FocusLevelScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Focus Level</Text>

      {/* Main Focus Box */}
      <View style={styles.focusCard}>
        <Icon name="target" size={32} color={COLORS.primary} />
        <Text style={styles.label}>Current Focus</Text>
        <Text style={styles.value}>72%</Text>

        <View style={styles.trendRow}>
          <Icon name="trending-up" size={22} color={COLORS.success} />
          <Text style={styles.trend}>Improving</Text>
        </View>
      </View>

      {/* Cognitive Load */}
      <View style={styles.smallCard}>
        <Icon name="cpu" size={26} color={COLORS.secondary} />
        <Text style={styles.smallLabel}>Cognitive Load</Text>
        <Text style={styles.smallValue}>Moderate</Text>
      </View>

      {/* Distraction Level */}
      <View style={styles.smallCard}>
        <Icon name="alert-circle" size={26} color={COLORS.warning} />
        <Text style={styles.smallLabel}>Distraction Level</Text>
        <Text style={styles.smallValue}>High</Text>
      </View>

      {/* Focus Timeline */}
      <Text style={styles.section}>Focus Timeline</Text>
      <View style={styles.graph}>
        <Text style={styles.placeholder}>Graph Placeholder</Text>
      </View>

      {/* Recommendations */}
      <Text style={styles.section}>Suggestions</Text>
      <View style={styles.tipCard}>
        <Icon name="coffee" size={20} color={COLORS.primary} />
        <Text style={styles.tip}>Take a short break to restore focus.</Text>
      </View>

      <View style={styles.tipCard}>
        <Icon name="moon" size={20} color={COLORS.primary} />
        <Text style={styles.tip}>Reduce distractions for better concentration.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: COLORS.bg },
  header: { fontSize: 26, fontWeight: "bold", color: COLORS.text },

  focusCard: {
    backgroundColor: COLORS.card,
    padding: 22,
    borderRadius: 18,
    marginTop: 20,
    elevation: 3,
    alignItems: "center",
  },
  label: { color: COLORS.subtext, fontSize: 16, marginTop: 8 },
  value: { fontSize: 36, fontWeight: "800", color: COLORS.primary, marginTop: 5 },

  trendRow: { flexDirection: "row", alignItems: "center", marginTop: 10 },
  trend: { marginLeft: 6, color: COLORS.success, fontSize: 16 },

  smallCard: {
    backgroundColor: COLORS.card,
    padding: 18,
    borderRadius: 16,
    marginTop: 15,
    elevation: 2,
  },
  smallLabel: { color: COLORS.subtext, fontSize: 14 },
  smallValue: { fontSize: 18, fontWeight: "600", marginTop: 4, color: COLORS.text },

  section: { marginTop: 28, fontSize: 18, fontWeight: "600", color: COLORS.text },

  graph: {
    height: 150,
    backgroundColor: "#E4EEFF",
    borderRadius: 14,
    marginTop: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  placeholder: { color: COLORS.subtext },

  tipCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: COLORS.card,
    padding: 15,
    borderRadius: 14,
    marginTop: 12,
    elevation: 2,
  },
  tip: { fontSize: 15, color: COLORS.text, flex: 1 },
});
