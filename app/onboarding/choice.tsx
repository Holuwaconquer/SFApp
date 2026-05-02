import { View, Text, StyleSheet, ImageBackground } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import PrimaryButton from "../../components/PrimaryButton";
import { colors } from "../../theme/colors";
import { fontSizes, typography } from "../../theme/typography";

export default function OnboardingChoice() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require("../../assets/images/landing.png")}
      style={styles.container}
    >
      <LinearGradient
        colors={["transparent", "rgba(11,60,117,0.95)"]}
        style={styles.overlay}
      >
        <Text style={styles.title}>Let's get started</Text>
        <Text style={styles.subtitle}>
          Sign up or Log in to book trusted professionals
        </Text>
        <View style={{ flexDirection: "column", gap: 12 }}>
          <PrimaryButton
            title="Log In"
            onPress={() => router.push("/auth/login")}
            variant="secondary"
          />
          <PrimaryButton
            title="Sign Up"
            onPress={() => router.push("/auth/signup")}
          />
        </View>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 30,
    paddingBottom: 60
  },
  title: {
    color: colors.white,
    fontSize: fontSizes['3xl'],
    ...typography.bold,
    marginBottom: 8,
  },
  subtitle: {
    color: "#D1D5DB",
    marginBottom: 32,
    fontSize: fontSizes.base,
    ...typography.regular,
    lineHeight: 22,
  },
});