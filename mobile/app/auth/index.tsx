import { useState } from "react";
import { View, Text, Image, TouchableOpacity, ActivityIndicator, KeyboardAvoidingView, Platform, Alert } from "react-native";
import { TextInput, GestureHandlerRootView } from "react-native-gesture-handler";
import styles from "../assets/styles/login.styles";
import COLORS from "../constants/colors";
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { useAuthStore } from "../store/authStore";

export default function LogInScreen() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { user, isLoading, login } = useAuthStore();


 const handleLogin = async () => {
  setLoading(true); 
  const result = await login(email, password);
  setLoading(false); 

  if (!result.success) {
    alert(result.message || "Login failed!");
    return;
  }
  Alert.alert("Login success ");
};

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >

      <GestureHandlerRootView style={{ flex: 1 }}>
        <View style={styles.container}>
          <View style={styles.topIllustration}>
            <Image
              source={require("../assets/images/screenImage.png")}
              style={styles.illustrationImage}
              resizeMode="contain"
            />
          </View>

          <View style={styles.card}>

            <View style={styles.formContainer}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email</Text>
                <View style={styles.inputContainer}>
                  <Ionicons name="mail" size={20} color={COLORS.primary} />
                  <TextInput
                    style={styles.input}
                    placeholder="Enter your email"
                    placeholderTextColor={COLORS.placeholderText}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Password</Text>
                <View style={styles.inputContainer}>
                  <Ionicons name="lock-closed" size={20} color={COLORS.primary} />
                  <TextInput
                    style={styles.input}
                    placeholder="Enter your password"
                    placeholderTextColor={COLORS.placeholderText}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                  />
                  <TouchableOpacity activeOpacity={0.7}>
                    <Ionicons
                      name={showPassword ? "eye-off" : "eye"}
                      size={20}
                      color={COLORS.primary}
                      onPress={() => setShowPassword(!showPassword)}
                      style={{ marginRight: 10 }}
                    />
                  </TouchableOpacity>
                </View>
              </View>
              <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
                {loading ? (
                  <ActivityIndicator color={COLORS.white} />
                ) : (
                  <Text style={styles.buttonText}>Log In</Text>
                )}
              </TouchableOpacity>
              <View style={styles.footer}>
                <Text>{"Don't have an account?"}</Text>
                <Link href="/auth/signUp">
                  <Text style={styles.link}>Sign Up</Text>
                </Link>
              </View>


            </View>
          </View>
        </View>
      </GestureHandlerRootView>
    </KeyboardAvoidingView>
  );
}
