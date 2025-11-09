
import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AuthScreen from "./screens/AuthScreen";
import ProfileSetupScreen from "./screens/ProfileSetupScreen";
import CheckinScreen from "./screens/CheckinScreen";
import HomeScreen from "./screens/HomeScreen";
import HistoryScreen from "./screens/HistoryScreen";
import CaregiversScreen from "./screens/CaregiversScreen";
import SettingsScreen from "./screens/SettingsScreen";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./lib/firebase";

const Stack = createNativeStackNavigator();

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  if (loading) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!user ? (
          <Stack.Screen name="Auth" component={AuthScreen} options={{ headerShown: false }} />
        ) : (
          <>
            <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Matri" }} />
            <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} options={{ title: "Onboarding" }} />
            <Stack.Screen name="Checkin" component={CheckinScreen} options={{ title: "Daily Check-in" }} />
            <Stack.Screen name="History" component={HistoryScreen} options={{ title: "History" }} />
            <Stack.Screen name="Caregivers" component={CaregiversScreen} options={{ title: "Caregivers" }} />
            <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: "Settings" }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
