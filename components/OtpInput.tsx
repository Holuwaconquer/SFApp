import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../theme/colors";
import { fontSizes, typography } from "../theme/typography";

type OtpInputProps = {
  title: string;
  subtitle: string;
  onOtpComplete: (otp: string) => void;
  onResend?: () => void;
  resendTimer?: number;
};

export default function OtpInput({
  title,
  subtitle,
  onOtpComplete,
  onResend,
  resendTimer = 0,
}: OtpInputProps) {
  const [otp, setOtp] = useState<string[]>([]);
  const maxLength = 6;

  const handleNumberPress = (num: number) => {
    if (otp.length < maxLength) {
      const newOtp = [...otp, num.toString()];
      setOtp(newOtp);

      if (newOtp.length === maxLength) {
        onOtpComplete(newOtp.join(""));
      }
    }
  };

  const handleDelete = () => {
    if (otp.length > 0) {
      const newOtp = [...otp];
      newOtp.pop();
      setOtp(newOtp);
    }
  };

  const renderOtpIndicators = () => {
    return (
      <View style={styles.otpIndicatorsContainer}>
        {Array.from({ length: maxLength }).map((_, index) => {
          const hasDigit = index < otp.length;
          return (
            <View
              key={index}
              style={[
                styles.otpIndicator,
                hasDigit && styles.otpIndicatorFilled,
              ]}
            >
              {hasDigit && <Text style={styles.otpDigit}>{otp[index]}</Text>}
            </View>
          );
        })}
      </View>
    );
  };

  const renderKeypad = () => {
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
    const rows = [];
    for (let i = 0; i < numbers.length; i += 3) {
      rows.push(numbers.slice(i, i + 3));
    }

    return (
      <View style={styles.keypadContainer}>
        {rows.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.keypadRow}>
            {row.map((num) => (
              <Pressable
                key={num}
                style={styles.keypadButton}
                onPress={() => handleNumberPress(num)}
              >
                <Text style={styles.keypadButtonText}>{num}</Text>
              </Pressable>
            ))}
            {rowIndex === 2 && (
              <Pressable
                style={styles.keypadButton}
                onPress={handleDelete}
              >
                <Ionicons name="backspace-outline" size={24} color="#374151" />
              </Pressable>
            )}
          </View>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>

        {renderOtpIndicators()}

        {renderKeypad()}

        {onResend && (
          <View style={styles.resendContainer}>
            <Text style={styles.resendText}>Didn't receive code? </Text>
            {resendTimer > 0 ? (
              <Text style={styles.resendTimerText}>
                Resend in {resendTimer}s
              </Text>
            ) : (
              <Pressable onPress={onResend}>
                <Text style={styles.resendLinkText}>Resend</Text>
              </Pressable>
            )}
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.white,
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: fontSizes["2xl"],
    ...typography.bold,
    color: colors.textPrimary,
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: fontSizes.base,
    color: colors.textSecondary,
    textAlign: "center",
    lineHeight: 24,
  },
  otpIndicatorsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
    marginBottom: 40,
  },
  otpIndicator: {
    width: 48,
    height: 48,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.lightGray,
  },
  otpIndicatorFilled: {
    borderColor: colors.primary,
    backgroundColor: "#F0F9FF",
  },
  otpDigit: {
    fontSize: fontSizes.xl,
    ...typography.bold,
    color: colors.primary,
  },
  keypadContainer: {
    flex: 1,
    justifyContent: "center",
  },
  keypadRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
    marginBottom: 16,
  },
  keypadButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.lightGray,
    alignItems: "center",
    justifyContent: "center",
  },
  keypadButtonText: {
    fontSize: fontSizes["2xl"],
    ...typography.bold,
    color: colors.textPrimary,
  },
  resendContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  resendText: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
  },
  resendTimerText: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    ...typography.medium,
  },
  resendLinkText: {
    fontSize: fontSizes.sm,
    color: colors.primary,
    ...typography.medium,
  },
});