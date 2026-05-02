import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../theme/colors";
import { fontSizes, typography } from "../theme/typography";

type PinInputProps = {
  title: string;
  subtitle: string;
  onPinComplete: (pin: string) => void;
  mode?: "create" | "confirm";
};

export default function PinInput({
  title,
  subtitle,
  onPinComplete,
  mode = "create",
}: PinInputProps) {
  const router = useRouter();
  const [pin, setPin] = useState<string[]>([]);
  const maxLength = 4;

  const handleNumberPress = (num: number) => {
    if (pin.length < maxLength) {
      const newPin = [...pin, num.toString()];
      setPin(newPin);
      
      if (newPin.length === maxLength) {
        onPinComplete(newPin.join(""));
      }
    }
  };

  const handleDelete = () => {
    if (pin.length > 0) {
      const newPin = [...pin];
      newPin.pop();
      setPin(newPin);
    }
  };

  const renderPinIndicators = () => {
    return (
      <View style={styles.pinIndicatorsContainer}>
        {Array.from({ length: maxLength }).map((_, index) => {
          const hasDigit = index < pin.length;
          
          return (
            <View key={index} style={styles.indicatorWrapper}>
              <View
                style={[
                  styles.circleIndicator,
                  hasDigit 
                    ? styles.circleIndicatorFilled 
                    : styles.circleIndicatorEmpty
                ]}
              />
            </View>
          );
        })}
      </View>
    );
  };

  const renderKeypad = () => {
    const rows = [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9],
    ];
    
    return (
      <View style={styles.keypad}>
        {rows.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.keypadRow}>
            {row.map((num) => (
              <Pressable
                key={num}
                style={styles.keypadButton}
                onPress={() => handleNumberPress(num)}
              >
                <Text style={styles.keypadText}>{num}</Text>
              </Pressable>
            ))}
          </View>
        ))}
        
        <View style={styles.keypadRow}>
          <View style={styles.emptyButton} />
          <Pressable
            style={styles.keypadButton}
            onPress={() => handleNumberPress(0)}
          >
            <Text style={styles.keypadText}>0</Text>
          </Pressable>
          <Pressable style={styles.keypadButton} onPress={handleDelete}>
            <Text style={styles.keypadText}>✖</Text>
          </Pressable>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <View style={styles.container}>
          {/* Header with Back Button */}
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={24} color={colors.primary} />
          </Pressable>
          
          {/* Center content: Lock Icon and Title */}
          <View style={styles.headerCenterContent}>
            <Image
              source={require("../assets/icons/padlock.png")}
              style={styles.lockIcon}
            />
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
          </View>

          <View style={styles.pinContainer}>
            {renderPinIndicators()}
            {renderKeypad()}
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
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: 40,
    alignItems: "center",
    paddingTop: 40,
    paddingBottom: 40,
    minHeight: '100%',
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  headerCenterContent: {
    alignItems: "center",
    marginBottom: 40,
  },
  lockIcon: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
  title: {
    fontSize: fontSizes['3xl'],
    ...typography.bold,
    color: colors.primary,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: fontSizes.base,
    ...typography.regular,
    color: colors.textSecondary,
    lineHeight: 24,
    textAlign: "center",
    maxWidth: 280,
  },
  pinContainer: {
    alignItems: "center",
    width: "100%",
  },
  pinIndicatorsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 60,
    gap: 14,
  },
  indicatorWrapper: {
    width: 24,
    alignItems: "center",
  },
  circleIndicator: {
    width: 16,
    height: 16,
    borderWidth: 1,
    borderColor: '#aaa9a9',
    borderRadius: 8,
  },
  circleIndicatorEmpty: {
    backgroundColor: 'white',
  },
  circleIndicatorFilled: {
    backgroundColor: colors.primary,
  },
  keypad: {
    width: "100%",
    maxWidth: 300,
  },
  keypadRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  keypadButton: {
    width: 70,
    height: 62,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#CDCDCD",
    backgroundColor: colors.white,
  },
  emptyButton: {
    width: 70,
    height: 62,
  },
  keypadText: {
    fontSize: 21,
    ...typography.bold,
    color: colors.textPrimary,
  },
});