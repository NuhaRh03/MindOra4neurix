import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/Feather";
import { COLORS } from "../theme/colors";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Your Profile</Text>

      <View style={styles.card}>
        <Icon name="user" size={30} color={COLORS.primary} />
        <Text style={styles.line}>Age: 22</Text>
        <Text style={styles.line}>Gender: Female</Text>
        <Text style={styles.line}>Job: Student</Text>
        <Text style={styles.line}>Lifestyle: Active</Text>
        <Text style={styles.line}>Sleep Hours: 6.5</Text>
        <Text style={styles.line}>Stress Level: 5/10</Text>
      </View>

      <View style={styles.infoBox}>
        <Icon name="info" size={20} color={COLORS.secondary} />
        <Text style={styles.info}>
          This information helps personalize predictions for sleep, fatigue, focus, and migraine risk.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#F5F7FB", flex: 1 },
  header: { fontSize: 28, fontWeight: "700", color: "#1F2D3D" },
  card: {
    padding: 20,
    backgroundColor: "#FFF",
    borderRadius: 16,
    marginTop: 20,
    elevation: 3,
  },
  line: { fontSize: 16, marginTop: 8, color: "#333" },
  infoBox: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#EAF1FF",
    borderRadius: 12,
    flexDirection: "row",
    gap: 10,
  },
  info: { flex: 1, color: "#6B7A8F" },
});
