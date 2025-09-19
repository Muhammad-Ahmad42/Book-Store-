/* eslint-disable react-hooks/exhaustive-deps */
// RootLayout.tsx
import { Stack, useRouter, useSegments } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { useAuthStore } from "./store/authStore";
import { View, ActivityIndicator } from "react-native";

export default function RootLayout() {
  const router = useRouter();
  const segments = useSegments();
  const { checkAuth, user, token } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      await checkAuth();
      setMounted(true);
    };
    initAuth();
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const isAuthScreen = segments[0] === "auth";
    const isSignedIn = !!user && !!token;

    if (!isAuthScreen && !isSignedIn) {
      router.replace("/auth");
    } else if (isAuthScreen && isSignedIn) {
      router.replace("/(drawer)/(tabs)");
    }
  }, [user, token, segments, mounted]);

  if (!mounted) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="auth" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </SafeAreaProvider>
  );
}
