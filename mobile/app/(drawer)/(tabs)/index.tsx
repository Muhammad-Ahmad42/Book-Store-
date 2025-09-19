/* eslint-disable @typescript-eslint/no-unused-vars */
// app/index.tsx
import { View, Text, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>🏠 Home Screen</Text>
      <Text style={{ marginTop: 10 }}>Welcome to your app!</Text>
    </View>
  );
}
