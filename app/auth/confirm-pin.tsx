import { useState } from "react";
import { View } from "react-native";
import PinInput from "../../components/PinInput";
import SuccessModal from "../../components/SuccessModal";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

export default function ConfirmPinScreen() {
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handlePinComplete = async (pin: string) => {
    try {
      await AsyncStorage.setItem("@user_pin", pin);
      
      setShowSuccessModal(true);
    } catch (error) {
      console.error("Error saving PIN:", error);
    }
  };

  const handleModalClose = () => {
    setShowSuccessModal(false);
    router.push("/"); 
  };

  return (
    <>
      <PinInput
        title="Enter PIN to Confirm"
        subtitle="Confirm your personal 4-digit code. It will be used for secure and fast sign in."
        onPinComplete={handlePinComplete}
        mode="confirm"
      />
      
      <SuccessModal
        visible={showSuccessModal}
        onClose={handleModalClose}
        title="Your PIN code has been saved"
        buttonText="Continue"
      />
    </>
  );
}