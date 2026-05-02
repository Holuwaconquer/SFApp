import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Image, KeyboardAvoidingView, Platform, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import Input from "../../components/Input";
import PrimaryButton from "../../components/PrimaryButton";
import SelectInput from "../../components/SelectInput";
import { colors } from "../../theme/colors";
import { fontSizes, typography } from "../../theme/typography";

export default function Login() {
  const [selectedRole, setSelectedRole] = useState<'provider' | 'user'>('provider');

  const handleLogin = () => {
    // Store role in mock user data (in real app, this would be in auth context/token)
    // For now, we'll route based on selected role
    if (selectedRole === 'provider') {
      router.replace("/(tabs)/home");
    } else {
      router.replace("/(user-tabs)/dashboard");
    }
  };
  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
      >
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          bounces={false}
        >
          <View style={styles.contentContainer}>
            <Text style={styles.title}>Log in to SF</Text>
            <Text style={styles.subtitle}>
              Welcome back! Please enter your details.
            </Text>

            <SelectInput
              placeholder="Login as"
              options={[
                { label: "I'm a service provider", value: "provider" },
                { label: "I'm a service user", value: "user" },
              ]}
              value={selectedRole === 'provider' ? { label: "I'm a service provider", value: "provider" } : { label: "I'm a service user", value: "user" }}
              onChange={(option) => {
                if (option) {
                  setSelectedRole(option.value as 'provider' | 'user');
                }
              }}
            />

            <Input
              placeholder="Email address"
              icon={<Ionicons name="mail-outline" size={20} color="#9CA3AF" />}
            />

            <Input
              placeholder="Password"
              secureTextEntry
              icon={<Ionicons name="lock-closed-outline" size={20} color="#9CA3AF" />}
            />

            <Pressable>
              <Text style={styles.forgot}>
                Forgot Password? <Text style={styles.link}>Reset it</Text>
              </Text>
            </Pressable>

            <PrimaryButton title="Log In" onPress={handleLogin} />

            {/* SOCIAL LOGIN */}
            <View style={styles.socialContainer}>
              <Pressable style={styles.socialButton}>
                <Image
                  source={require("../../assets/icons/google.png")}
                  style={styles.socialIcon}
                />
                <Text style={styles.socialText}>Sign in with Google</Text>
              </Pressable>

              <Pressable style={styles.socialButton}>
                <Image
                  source={require("../../assets/icons/apple.png")}
                  style={styles.socialIcon}
                />
                <Text style={styles.socialText}>Sign in with Apple</Text>
              </Pressable>
            </View>

            {/* FOOTER */}
            <Text style={styles.footer} onPress={() => router.push("/auth/signup")}>
              Don't have an account? <Text style={styles.link}>Register!</Text>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.white,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    backgroundColor: colors.white,
  },
  scrollContent: {
    flexGrow: 1,
    backgroundColor: colors.white,
  },
  contentContainer: {
    flex: 1,
    padding: 40,
    paddingTop: 60,
    minHeight: '100%',
  },
  title: {
    fontSize: fontSizes["3xl"],
    ...typography.bold,
    color: colors.primary,
    marginBottom: 8,
  },
  subtitle: {
    color: colors.textSecondary,
    marginBottom: 32,
    fontSize: fontSizes.base,
    ...typography.regular,
    lineHeight: 22,
  },
  forgot: {
    marginBottom: 40,
    color: colors.textSecondary,
    fontSize: fontSizes.lg,
    ...typography.regular,
  },
  link: {
    color: colors.primary,
    ...typography.semiBold,
  },
  socialContainer: {
    marginTop: 0,
    marginBottom: 54,
  },
  socialButton: {
    height: 52,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    gap: 10,
  },
  socialIcon: {
    width: 20,
    height: 20,
  },
  socialText: {
    fontSize: fontSizes.base,
    ...typography.regular,
    color: colors.textPrimary,
  },
  footer: {
    textAlign: "center",
    marginBottom: 20,
    fontSize: fontSizes.base,
    ...typography.regular,
    color: colors.textSecondary,
  },
});