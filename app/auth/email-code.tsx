import { View, Text, StyleSheet, Pressable, TextInput, Image, SafeAreaView, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { useState, useRef, useEffect } from "react";
import { colors } from "../../theme/colors";
import { fontSizes, typography } from "../../theme/typography";
import { Ionicons } from "@expo/vector-icons";

export default function EmailCodeScreen() {
  const router = useRouter();
  const [code, setCode] = useState<string[]>(["", "", "", ""]);
  const inputRefs = useRef<TextInput[]>([]);

  useEffect(() => {
    const isComplete = code.every(digit => digit !== "");
    if (isComplete) {
      const timer = setTimeout(() => {
        console.log("Code entered:", code.join(""));
        router.push("/auth/create-pin");
      }, 300);
      
      return () => clearTimeout(timer);
    }
  }, [code, router]);

  const handleCodeChange = (text: string, index: number) => {
    if (text.length > 1) {
      text = text.charAt(text.length - 1);
    }
    
    const numericText = text.replace(/[^0-9]/g, '');
    
    const newCode = [...code];
    newCode[index] = numericText;
    setCode(newCode);

    if (numericText && index < 3) {
      setTimeout(() => {
        inputRefs.current[index + 1]?.focus();
      }, 50);
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && code[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>
          {/* Header with Back Button */}
          <View style={styles.header}>
            <Pressable style={styles.backButton} onPress={() => router.back()}>
              <Ionicons name="chevron-back" size={24} color={colors.primary} />
            </Pressable>
            <Text style={styles.pageTitle}>Verify Email</Text>
          </View>

          {/* Centered Content */}
          <View style={styles.content}>
            <Image
              source={require("../../assets/icons/emailIcon.png")}
              style={styles.lockIcon}
            />
            <Text style={styles.title}>Get your Code</Text>
            <Text style={styles.subtitle}>
              Please enter the 4 digit code sent to your email address
            </Text>

            {/* Code Input Boxes */}
            <View style={styles.codeContainer}>
              {code.map((digit, index) => (
                <View 
                  key={index} 
                  style={[
                    styles.codeBox,
                    digit ? styles.codeBoxActive : styles.codeBoxInactive
                  ]}
                >
                  <TextInput
                    ref={ref => {
                      if (ref) inputRefs.current[index] = ref;
                    }}
                    style={styles.codeInput}
                    value={digit}
                    onChangeText={(text) => handleCodeChange(text, index)}
                    onKeyPress={(e) => handleKeyPress(e, index)}
                    keyboardType="numeric"
                    maxLength={1}
                    selectTextOnFocus
                    textAlign="center"
                    autoFocus={index === 0}
                    underlineColorAndroid="transparent"
                  />
                </View>
              ))}
            </View>

            {/* Action - Center aligned */}
            <View style={styles.resendContainer}>
              <Text style={styles.resendText}>
                Didn't receive any code?{" "}
                <Text 
                  style={styles.resendLink} 
                  onPress={() => {
                    console.log("Resend code");
                    // Optional: Clear code when resending
                    setCode(["", "", "", ""]);
                    inputRefs.current[0]?.focus();
                  }}
                >
                  Resend
                </Text>
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.white,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: 24,
    minHeight: '100%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 60,
    // marginBottom: 20,
  },
  backButton: {
    marginRight: 12,
  },
  pageTitle: {
    fontSize: fontSizes["2xl"],
    ...typography.bold,
    color: colors.primary,
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lockIcon: {
    width: 80,
    height: 80,
  },
  title: {
    fontSize: fontSizes["3xl"],
    ...typography.bold,
    color: colors.textPrimary,
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: fontSizes.base,
    ...typography.regular,
    color: colors.textSecondary,
    lineHeight: 24,
    marginBottom: 20,
    textAlign: 'center',
    maxWidth: 300,
  },
  codeContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 16,
  },
  codeBox: {
    width: 55,
    height: 55,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  codeBoxInactive: {
    backgroundColor: "#F0F0F0",
  },
  codeBoxActive: {
    backgroundColor: "#F0F0F0",
    borderWidth: 1,
    borderColor: "#2B7BEE",
  },
  codeInput: {
    width: '100%',
    height: '100%',
    fontSize: fontSizes['2xl'],
    ...typography.semiBold,
    color: colors.textPrimary,
    textAlign: 'center',
    padding: 0,
  },
  resendContainer: {
    marginTop: 20,
  },
  resendText: {
    textAlign: "center",
    fontSize: fontSizes.base,
    ...typography.regular,
    color: colors.textSecondary,
  },
  resendLink: {
    color: colors.primary,
    ...typography.semiBold,
  },
});