import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { ImageBackground, Platform, StatusBar, StyleSheet, Text, View } from "react-native";
import PrimaryButton from "../../components/PrimaryButton";
import { colors } from "../../theme/colors";
import { fontSizes, typography } from "../../theme/typography";

export default function OnboardingWelcome() {
  const router = useRouter();

  return (
    <View style={styles.safeArea}>
      <StatusBar 
        barStyle="light-content" 
        backgroundColor="transparent" 
        translucent 
      />
      <ImageBackground
        source={require("../../assets/images/welcome.png")}
        style={styles.container}
      >
        <LinearGradient
          colors={["transparent", "rgba(11,60,117,0.95)"]}
          style={styles.overlay}
        >
          <View style={styles.content}>
            <Text style={styles.tag}>Welcome to SF</Text>
            <Text style={styles.description}>
              where trusted professionals deliver quality services anytime,
              anywhere for you.
            </Text>

            <PrimaryButton
              title="Get Started"
              onPress={() => router.push("/onboarding/choice")}
              variant="secondary"
            />
          </View>
        </LinearGradient>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "transparent",
  },
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 30,
    paddingTop: Platform.OS === 'ios' ? 44 : StatusBar.currentHeight || 0,
  },
  content: {
    marginBottom: 40,
  },
  tag: {
    backgroundColor: colors.primary,
    color: colors.white,
    alignSelf: "flex-start",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 4,
    fontSize: fontSizes.lg,
    ...typography.semiBold,
    marginBottom: 12,
    overflow: 'hidden',
  },
  description: {
    color: colors.white,
    fontSize: 14,
    ...typography.medium,
    marginBottom: 32,
    lineHeight: 22,
  },
});