import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/Feather";
import { COLORS } from "../theme/colors";

export default function RegisterScreen({ navigation }) {
  const [form, setForm] = useState({
    email: "",
    password: "",
    age: "",
    gender: "",
    job: "",
    lifestyle: "",
    sleepHours: "",
    stressLevel: "",
  });

  const update = (key, value) => setForm({ ...form, [key]: value });

  const register = () => {
    // Save in Firebase Auth + Firestore (added later)
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Create Account</Text>
      <Text style={styles.subtext}>We use your info to improve AI predictions</Text>

      <Input label="Email" icon="mail" onChange={(v) => update("email", v)} />
      <Input label="Password" icon="lock" secure onChange={(v) => update("password", v)} />
      <Input label="Age" icon="calendar" onChange={(v) => update("age", v)} />
      <Input label="Gender (M/F/Other)" icon="user" onChange={(v) => update("gender", v)} />
      <Input label="Job / Activity" icon="briefcase" onChange={(v) => update("job", v)} />
      <Input label="Lifestyle (active, normal, low)" icon="heart" onChange={(v) => update("lifestyle", v)} />
      <Input label="Avg Sleep Hours" icon="moon" onChange={(v) => update("sleepHours", v)} />
      <Input label="Stress Level (1–10)" icon="activity" onChange={(v) => update("stressLevel", v)} />

      <TouchableOpacity style={styles.btn} onPress={register}>
        <Text style={styles.btnText}>Register</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function Input({ label, icon, secure, onChange }) {
  return (
    <View style={styles.inputBox}>
      <Icon name={icon} size={20} color={COLORS.primary} />
      <TextInput
        placeholder={label}
        secureTextEntry={secure}
        style={styles.input}
        onChangeText={onChange}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#F5F7FB" },
  header: { fontSize: 28, fontWeight: "700", color: "#1F2D3D" },
  subtext: { color: "#6B7A8F", marginBottom: 20 },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    backgroundColor: "#FFF",
    borderRadius: 12,
    marginTop: 15,
    elevation: 2,
  },
  input: { marginLeft: 10, flex: 1 },
  btn: {
    backgroundColor: "#4A90E2",
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
  },
  btnText: { color: "#FFF", fontSize: 18, textAlign: "center", fontWeight: "700" },
});
