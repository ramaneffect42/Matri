
import React, { useEffect, useState } from "react";
import { View, Text, Button } from "react-native";
import { availableLangs, getLang, setLang } from "../i18n";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "../lib/firebase";

export default function SettingsScreen() {
  const [lang, setL] = useState(getLang());

  useEffect(() => {
    (async () => {
      const ref = doc(db, "users", auth.currentUser.uid);
      const snap = await getDoc(ref);
      if (snap.exists() && snap.data().language) {
        setLang(snap.data().language);
        setL(snap.data().language);
      }
    })();
  }, []);

  const save = async () => {
    const ref = doc(db, "users", auth.currentUser.uid);
    await setDoc(ref, { language: lang }, { merge: true });
    setLang(lang);
    alert("Saved");
  };

  return (
    <View style={{ flex:1, padding: 16 }}>
      <Text>Language: {lang}</Text>
      <View style={{ height: 8 }} />
      {availableLangs.map(l => (
        <View key={l} style={{ marginBottom: 6 }}>
          <Button title={l} onPress={() => setL(l)} />
        </View>
      ))}
      <Button title="Save" onPress={save} />
    </View>
  );
}
