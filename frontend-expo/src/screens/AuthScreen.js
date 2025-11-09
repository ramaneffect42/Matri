
import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../lib/firebase";

export default function AuthScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(true);
  const [error, setError] = useState("");

  const submit = async () => {
    try {
      setError("");
      if (isSignup) {
        await createUserWithEmailAndPassword(auth, email.trim(), password);
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <View style={styles.c}>
      <Text style={styles.h}>Matri — Maternal Health</Text>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.i} autoCapitalize="none" />
      <TextInput placeholder="Password" value={password} onChangeText={setPassword} style={styles.i} secureTextEntry />
      {error ? <Text style={{color: "red"}}>{error}</Text> : null}
      <Button title={isSignup ? "Create Account" : "Login"} onPress={submit} />
      <View style={{height: 10}} />
      <Button title={isSignup ? "Have an account? Sign in" : "No account? Sign up"} onPress={() => setIsSignup(!isSignup)} />
    </View>
  );
}

const styles = StyleSheet.create({
  c: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24 },
  h: { fontSize: 22, marginBottom: 16 },
  i: { width: "100%", borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 12 }
});
