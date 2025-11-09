
import React, { useState } from "react";
import { View, Text, Button, StyleSheet, Alert, Switch } from "react-native";
import { auth } from "../lib/firebase";
import { BACKEND_URL } from "../lib/firebase";

export default function CheckinScreen() {
  const [feelingGood, setFeelingGood] = useState(false);
  const [severeHeadache, setSevereHeadache] = useState(false);
  const [severeBleeding, setSevereBleeding] = useState(false);
  const [note, setNote] = useState("");

  const submit = async () => {
    const payload = {
      userId: auth.currentUser.uid,
      email: auth.currentUser.email,
      timestamp: new Date().toISOString(),
      symptoms: {
        feelingGood,
        severeHeadache,
        severeBleeding
      },
      note
    };

    // Client-side static alert logic (MVP risk triage)
    if (severeBleeding || severeHeadache) {
      Alert.alert(
        "High-Risk Symptom",
        "You have selected a high-risk symptom. Please contact your doctor or nearest clinic immediately."
      );
    }

    try {
      const res = await fetch(`${BACKEND_URL}/api/checkin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok) {
        Alert.alert("Saved", "Your check-in has been recorded.");
      } else {
        Alert.alert("Error", data.error || "Failed to save");
      }
    } catch (e) {
      Alert.alert("Network Error", e.message);
    }
  };

  return (
    <View style={styles.c}>
      <Text style={styles.h}>How are you feeling today?</Text>
      <Row label="Feeling Good" value={feelingGood} onValueChange={setFeelingGood} />
      <Row label="Severe Headache" value={severeHeadache} onValueChange={setSevereHeadache} />
      <Row label="Severe Bleeding" value={severeBleeding} onValueChange={setSevereBleeding} />
      <View style={{height: 12}} />
      <Button title="Submit Check-in" onPress={submit} />
    </View>
  );
}

function Row({ label, value, onValueChange }) {
  return (
    <View style={styles.row}>
      <Text>{label}</Text>
      <Switch value={value} onValueChange={onValueChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  c: { flex: 1, padding: 24 },
  h: { fontSize: 20, marginBottom: 16 },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }
});
