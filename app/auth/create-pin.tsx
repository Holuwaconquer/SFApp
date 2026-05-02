import { KeyboardAvoidingView, ScrollView, View } from "react-native";
import PinInput from "../../components/PinInput";
import { router } from "expo-router";

export default function CreatePinScreen() {
  const handlePinComplete = (pin: string) => {
    console.log("PIN created:", pin);
    router.push("/auth/confirm-pin");
  };

  return (
    <KeyboardAvoidingView>
      <ScrollView>
        <PinInput
          title="Create your new PIN"
          subtitle="Set your personal 4-digit code. It will be used for secure and fast sign in."
          onPinComplete={handlePinComplete}
          mode="create"
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}