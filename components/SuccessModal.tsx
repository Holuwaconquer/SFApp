import { View, Text, StyleSheet, Modal, Pressable, Platform } from "react-native";
import { BlurView } from "expo-blur";
import { colors } from "../theme/colors";
import { fontSizes, typography } from "../theme/typography";
import PrimaryButton from "./PrimaryButton";
import { Image } from "react-native";

interface SuccessModalProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  buttonText?: string;
}

export default function SuccessModal({
  visible,
  onClose,
  title,
  buttonText = "Continue",
}: SuccessModalProps) {
  const renderOverlay = () => {
    if (Platform.OS === 'ios' || Platform.OS === 'macos') {
      return (
        <BlurView
          intensity={80}
          tint="dark"
          style={styles.blurContainer}
        >
          <View style={styles.iosOverlay}>
            {renderCard()}
          </View>
        </BlurView>
      );
    } else {
      return (
        <View style={styles.androidOverlay}>
          {renderCard()}
        </View>
      );
    }
  };

  const renderCard = () => (
    <View style={styles.successCard}>
      {/* Success Icon */}
      <View style={styles.iconContainer}>
        <Image
          source={require("../assets/icons/pindone.png")}
          style={styles.successIcon}
        />
      </View>
      
      {/* Success Message */}
      <Text style={styles.successTitle}>{title}</Text>
      
      {/* Continue Button */}
      <View style={styles.buttonContainer}>
        <PrimaryButton title={buttonText} onPress={onClose} />
      </View>
    </View>
  );

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
      statusBarTranslucent={true}
    >
      {renderOverlay()}
    </Modal>
  );
}

const styles = StyleSheet.create({
  blurContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  iosOverlay: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  
  androidOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.70)',
    paddingHorizontal: 24,
  },
  
  successCard: {
    width: 280,
    minHeight: 247,
    borderRadius: 35,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  iconContainer: {
    marginBottom: 20,
  },
  successIcon: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },
  successTitle: {
    fontSize: fontSizes.xl,
    ...typography.bold,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 28,
  },
  buttonContainer: {
    width: '100%',
  },
});
