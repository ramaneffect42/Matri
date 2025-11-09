
import React from "react";
import { View, Button, StyleSheet } from "react-native";
import { t } from "../i18n";
import { auth } from "../lib/firebase";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.c}>
      <Button title={t("goCheckin")} onPress={() => navigation.navigate("Checkin")} />
      <View style={{height: 8}} />
      <Button title={t("history")} onPress={() => navigation.navigate("History")} />
      <View style={{height: 8}} />
      <Button title={t("profile")} onPress={() => navigation.navigate("ProfileSetup")} />
      <View style={{height: 8}} />
      <Button title={t("caregivers")} onPress={() => navigation.navigate("Caregivers")} />
      <View style={{height: 8}} />
      <Button title={t("settings")} onPress={() => navigation.navigate("Settings")} />
      <View style={{height: 8}} />
      <Button title={t("logout")} color="#b00" onPress={() => auth.signOut()} />
    </View>
  );
}

const styles = StyleSheet.create({
  c: { flex: 1, padding: 24, justifyContent: "center" }
});
