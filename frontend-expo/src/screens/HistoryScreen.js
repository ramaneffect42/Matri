
import React, { useEffect, useState } from "react";
import { View, Text, FlatList } from "react-native";
import { auth, db } from "../lib/firebase";
import { collection, query, orderBy, getDocs } from "firebase/firestore";

export default function HistoryScreen() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const run = async () => {
      const ref = collection(db, "users", auth.currentUser.uid, "checkins");
      const q = query(ref, orderBy("createdAt", "desc"));
      const snap = await getDocs(q);
      const data = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setItems(data);
    };
    run();
  }, []);

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={{ padding: 12, borderWidth: 1, borderColor: "#ddd", borderRadius: 8, marginBottom: 8 }}>
            <Text style={{ fontWeight: "bold" }}>{new Date(item.createdAt?.seconds * 1000 || Date.parse(item.timestamp)).toLocaleString()}</Text>
            <Text>Feeling Good: {String(item.symptoms?.feelingGood)}</Text>
            <Text>Severe Headache: {String(item.symptoms?.severeHeadache)}</Text>
            <Text>Severe Bleeding: {String(item.symptoms?.severeBleeding)}</Text>
          </View>
        )}
      />
    </View>
  );
}
