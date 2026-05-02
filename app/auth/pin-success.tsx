import { View, Text, StyleSheet, Modal, Pressable } from "react-native";
import { colors } from "../../theme/colors";
import { fontSizes, typography } from "../../theme/typography";
import PrimaryButton from "../../components/PrimaryButton";
import { router } from "expo-router";
import { Image } from "react-native";

export default function PinSuccessScreen() {
  const handleContinue = () => {
    router.push("/"); 
  };

  return (
    <View style={styles.container}>
      <View style={styles.background} />
      
      {/* Modal Overlay */}
      <View style={styles.modalOverlay}>
        <View style={styles.successCard}>
          {/* Success Icon */}
          <View style={styles.iconContainer}>
            <Image
              source={require("../../assets/icons/pindone.png")}
              style={styles.successIcon}
            />
          </View>
          
          {/* Success Message */}
          <Text style={styles.successTitle}>Your PIN code has been saved</Text>
          
          {/* Continue Button */}
          <View style={styles.buttonContainer}>
            <PrimaryButton title="Continue" onPress={handleContinue} />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  background: {
    flex: 1,
    backgroundColor: colors.lightGray,
    opacity: 0.8, 
  },
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  successCard: {
    width: 280,
    height: 247,
    borderRadius: 35,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  iconContainer: {
    marginBottom: 24,
  },
  successIcon: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
  },
  successTitle: {
    fontSize: fontSizes.xl,
    ...typography.bold,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 28,
  },
  buttonContainer: {
    width: '100%',
  },
});