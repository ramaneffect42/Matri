
import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import { auth, db } from "../lib/firebase";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { t, setLang } from "../i18n";

function validDate(s) {
  return /^\d{4}-\d{2}-\d{2}$/.test(s);
}

export default function ProfileSetupScreen({ navigation }) {
  const [language, setLanguage] = useState("");
  const [lmp, setLmp] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const ref = doc(db, "users", auth.currentUser.uid);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const d = snap.data();
        setLanguage(d.language || "");
        setLmp(d.lmp || "");
        if (d.language) setLang(d.language);
      }
      setLoading(false);
    };
    fetchProfile();
  }, []);

  const saveProfile = async () => {
    if (!language || !lmp) {
      Alert.alert("Required", t("required"));
      return;
    }
    if (!validDate(lmp)) {
      Alert.alert("Invalid", t("invalidLmp"));
      return;
    }
    const ref = doc(db, "users", auth.currentUser.uid);
    await setDoc(ref, { language, lmp, updatedAt: serverTimestamp(), email: auth.currentUser.email }, { merge: true });
    setLang(language);
    navigation.replace("Home");
  };

  if (loading) return null;

  return (
    <View style={styles.c}>
      <Text style={styles.h}>{t("onboarding")}</Text>
      <TextInput placeholder={t("preferredLanguage")} value={language} onChangeText={setLanguage} style={styles.i} />
      <TextInput placeholder={t("lmp")} value={lmp} onChangeText={setLmp} style={styles.i} />
      <Button title={t("saveContinue")} onPress={saveProfile} />
    </View>
  );
}

const styles = StyleSheet.create({
  c: { flex: 1, padding: 24 },
  h: { fontSize: 20, marginBottom: 16 },
  i: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 12 }
});
