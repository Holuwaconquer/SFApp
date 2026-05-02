import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Image, KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Input from "../../components/Input";
import PrimaryButton from "../../components/PrimaryButton";
import SelectInput from "../../components/SelectInput";
import { colors } from "../../theme/colors";

export default function Register() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<{ label: string; value: string } | null>({
    label: "I'm a service provider",
    value: "provider",
  });
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const options = [
    { label: "I'm a service provider", value: "provider" },
    { label: "I'm a service user", value: "user" },
  ];

  const serviceOptions = [
    { label: "Fashion Designing", value: "fashion" },
    { label: "Plumbing", value: "plumbing" },
    { label: "Carpenter", value: "carpenter" },
    { label: "Electrician", value: "electrician" },
    { label: "House Cleaning", value: "cleaning" },
  ];

  const [selectedService, setSelectedService] = useState<{ label: string; value: string } | null>(null);

  const validatePasswords = () => {
    if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters");
      return false;
    }
    if (password !== confirmPassword) {
      setPasswordError("Passwords do not match");
      return false;
    }
    setPasswordError("");
    return true;
  };

  const handleNext = () => {
    if (!validatePasswords()) {
      return;
    }

    if (selectedRole?.value === "provider" && !selectedService) {
      setPasswordError("Please select the service you offer.");
      return;
    }

    setPasswordError("");
    console.log("Proceeding to verification...");
    router.push("/auth/verification");
  };

  return (
    <KeyboardAvoidingView>
      <ScrollView>
        <View style={styles.container}>
          {/* Header Section */}
          <View style={styles.header}>
            <Text style={styles.title}>Register</Text>
            <Text style={styles.subtitle}>
              Fill in your details to register an account with us ...
            </Text>
          </View>

          {/* Form Section */}
          <View style={styles.form}>
            {/* Role Selection - Pre-selected as shown in image */}
            <SelectInput
              placeholder="Register as"
              options={options}
              value={selectedRole}
              onChange={(option) => {
                setSelectedRole(option);
                if (!option || option.value !== "provider") {
                  setSelectedService(null);
                }
              }}
            />

            {selectedRole?.value === "provider" && (
              <SelectInput
                label="Service Offered"
                placeholder="Select your service"
                options={serviceOptions}
                value={selectedService}
                onChange={setSelectedService}
              />
            )}

            {/* Full Name */}
            <Input 
              placeholder="Full name" 
              icon={<Ionicons name="person-outline" size={20} color="#9CA3AF" />}
            />

            {/* Phone Number with Country Code */}
            <View style={styles.phoneContainer}>
              <View style={styles.countryCode}>
                <Text style={styles.countryCodeText}>+234</Text>
              </View>
              <View style={styles.phoneInputContainer}>
                <TextInput
                  style={styles.phoneInput}
                  placeholder="123456789"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            {/* Email */}
            <Input
              placeholder="service@gmail.com"
              icon={<Ionicons name="mail-outline" size={20} color="#9CA3AF" />}
            />

            {/* Password */}
            <Input
              placeholder="Password"
              icon={<Ionicons name="lock-closed-outline" size={20} color="#9CA3AF" />}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            {/* Confirm Password */}
            <Input
              placeholder="Confirm Password"
              icon={<Ionicons name="lock-closed-outline" size={20} color="#9CA3AF" />}
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />

            {/* Password Error */}
            {passwordError ? (
              <Text style={styles.errorText}>{passwordError}</Text>
            ) : null}

            {/* Next Button */}
            <PrimaryButton title="Next" onPress={handleNext} />

            {/* Divider */}
            <View style={styles.dividerContainer}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>or</Text>
              <View style={styles.divider} />
            </View>

            {/* Social Registration Buttons */}
            <View style={styles.socialContainer}>
              <Pressable style={styles.socialButton}>
                <Image
                  source={require("../../assets/icons/google.png")}
                  style={styles.socialIcon}
                />
                <Text style={styles.socialText}>Register with Google</Text>
              </Pressable>

              <Pressable style={styles.socialButton}>
                <Image
                  source={require("../../assets/icons/apple.png")}
                  style={styles.socialIcon}
                />
                <Text style={styles.socialText}>Register with Apple</Text>
              </Pressable>
            </View>
          </View>

          {/* Footer */}
          <Text style={styles.footer}>
            Already have an account?{" "}
            <Text style={styles.loginLink} onPress={() => router.push("/auth/login")}>
              Log in
            </Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// Need to import TextInput from react-native
import { fontSizes } from "@/theme/typography";
import { TextInput } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: 24,
    justifyContent: "space-between",
  },
  header: {
    marginTop: 60,
  },
  title: {
    fontSize: fontSizes["3xl"],
    fontFamily: 'Montserrat-Bold',
    color: colors.primary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: fontSizes.base,
    fontFamily: 'Montserrat-Regular',
    color: colors.textSecondary,
    marginBottom: 32,
  },
  form: {
    flex: 1,
  },
  phoneContainer: {
    flexDirection: "row",
    marginBottom: 16,
    alignItems: "center",
  },
  countryCode: {
    backgroundColor: colors.lightGray,
    height: 52,
    width: 80,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  countryCodeText: {
    fontSize: fontSizes.base,
    fontFamily: 'Montserrat-Regular',
    color: colors.textPrimary,
  },
  phoneInputContainer: {
    flex: 1,
    backgroundColor: colors.lightGray,
    borderRadius: 12,
    height: 52,
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  phoneInput: {
    fontSize: fontSizes.base,
    fontFamily: 'Montserrat-Regular',
    color: colors.textPrimary
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: fontSizes.sm,
    fontFamily: 'Montserrat-Regular',
    color: colors.textSecondary,
  },
  socialContainer: {
    marginBottom: 24,
  },
  socialButton: {
    height: 52,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-evenly",
    marginBottom: 12,
    gap: 10,
  },
  socialIcon: {
    width: 20,
    height: 20,
  },
  socialText: {
    fontSize: fontSizes.base,
    fontFamily: 'Montserrat-Regular',
    color: colors.textPrimary,
  },
  footer: {
    textAlign: "center",
    marginBottom: 40,
    fontSize: fontSizes.base,
    fontFamily: 'Montserrat-Regular',
    color: colors.textSecondary,
  },
  loginLink: {
    color: colors.primary,
    fontFamily: 'Montserrat-SemiBold',
  },
  errorText: {
    fontSize: fontSizes.sm,
    fontFamily: 'Montserrat-Regular',
    color: colors.error,
    marginTop: 4,
    marginBottom: 8,
  },
});