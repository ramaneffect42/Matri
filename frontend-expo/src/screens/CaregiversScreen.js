
import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Button, FlatList, Linking, Platform, Alert } from "react-native";
import { auth, db } from "../lib/firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { t } from "../i18n";

export default function CaregiversScreen() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [list, setList] = useState([]);

  const load = async () => {
    const ref = collection(db, "users", auth.currentUser.uid, "caregivers");
    const snap = await getDocs(ref);
    setList(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  useEffect(() => { load(); }, []);

  const add = async () => {
    if (!name || !phone) return;
    const ref = collection(db, "users", auth.currentUser.uid, "caregivers");
    await addDoc(ref, { name, phone });
    setName(""); setPhone("");
    load();
  };

  const shareAlert = async () => {
    const text = t("shareText");
    if (navigator?.share) {
      try { await navigator.share({ text }); } catch {}
    } else {
      Alert.alert(t("highRisk"), text);
    }
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text>{t("addCaregiver")}</Text>
      <TextInput placeholder={t("caregiverName")} value={name} onChangeText={setName} style={{ borderWidth:1, borderColor:"#ccc", borderRadius:8, padding:8, marginVertical:6 }} />
      <TextInput placeholder={t("caregiverPhone")} value={phone} onChangeText={setPhone} keyboardType="phone-pad" style={{ borderWidth:1, borderColor:"#ccc", borderRadius:8, padding:8, marginBottom:8 }} />
      <Button title={t("save")} onPress={add} />
      <View style={{ height: 12 }} />
      <Button title={t("shareAlert")} onPress={shareAlert} />
      <View style={{ height: 12 }} />
      <FlatList
        data={list}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={{ padding: 12, borderWidth: 1, borderColor: "#ddd", borderRadius: 8, marginBottom: 8 }}>
            <Text style={{ fontWeight: "bold" }}>{item.name}</Text>
            <Text onPress={() => Linking.openURL(`tel:${item.phone}`)} style={{ color: "#0a6" }}>{item.phone}</Text>
          </View>
        )}
      />
    </View>
  );
}
