import { View, Text, StyleSheet, Pressable, TextInput, KeyboardAvoidingView, ScrollView } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { colors } from "../../theme/colors";
import PrimaryButton from "../../components/PrimaryButton";
import * as DocumentPicker from "expo-document-picker";
import { Ionicons } from "@expo/vector-icons";
import { fontSizes } from "@/theme/typography";

export default function VerificationScreen() {
  const router = useRouter();
  const [bvn, setBvn] = useState("");
  const [idFile, setIdFile] = useState<any>(null);
  const [serviceFile, setServiceFile] = useState<any>(null);

  const pickDocument = async (type: "id" | "service") => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ["image/*", "application/pdf"],
      });

      if (!result.canceled) {
        if (type === "id") {
          setIdFile(result.assets[0]);
        } else {
          setServiceFile(result.assets[0]);
        }
      }
    } catch (error) {
      console.error("Error picking document:", error);
    }
  };

  const handleNext = () => {
    console.log("BVN:", bvn);
    console.log("ID File:", idFile);
    console.log("Service File:", serviceFile);
    
    router.push("/auth/email-code"); 
  };

  return (
    <KeyboardAvoidingView>
      <ScrollView>
        <View style={styles.container}>
          {/* Header with back button and title */}
          <View style={styles.header}>
            <Pressable style={styles.backButton} onPress={() => router.back()}>
              <Ionicons name="chevron-back" size={24} color={colors.primary} />
            </Pressable>
            <Text style={styles.title}>Verification</Text>
          </View>
          
          <Text style={styles.subtitle}>
            Fill in your details to register an account with us ...
          </Text>

          {/* Verification ID Upload Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Upload Verification ID</Text>
            <Pressable
              style={styles.uploadBox}
              onPress={() => pickDocument("id")}
            >
              {idFile ? (
                <View style={styles.fileInfo}>
                  <Ionicons name="document-text-outline" size={24} color={colors.primary} />
                  <Text style={styles.fileName} numberOfLines={1}>
                    {idFile.name}
                  </Text>
                </View>
              ) : (
                <>
                  <View style={styles.uploadArea}>
                    <Ionicons name="cloud-upload-outline" size={40} color={colors.textSecondary} />
                    <Text style={styles.uploadHint}>
                      Choose a file and drag and drop it here
                    </Text>
                    <Text style={styles.uploadFormat}>
                      JPG, PNG, PDF format up to 10MB
                    </Text>
                  </View>
                  <View style={styles.browseButton}>
                    <Text style={styles.browseText}>Browse</Text>
                  </View>
                </>
              )}
            </Pressable>
          </View>

          {/* BVN Number Input Section */}
          <View style={styles.section}>
            <View style={styles.bvnContainer}>
              <TextInput
                style={[
                  styles.bvnInput,
                  { fontFamily: bvn ? 'Montserrat-Regular' : 'Montserrat-Regular' }
                ]}
                placeholder="BVN Number"
                placeholderTextColor="#9CA3AF"
                value={bvn}
                onChangeText={setBvn}
                keyboardType="numeric"
                maxLength={11}
              />
            </View>
          </View>

          {/* Certification of Service Upload Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Upload Certification of Service</Text>
            <Pressable
              style={styles.uploadBox}
              onPress={() => pickDocument("service")}
            >
              {serviceFile ? (
                <View style={styles.fileInfo}>
                  <Ionicons name="document-text-outline" size={24} color={colors.primary} />
                  <Text style={styles.fileName} numberOfLines={1}>
                    {serviceFile.name}
                  </Text>
                </View>
              ) : (
                <>
                  <View style={styles.uploadArea}>
                    <Ionicons name="cloud-upload-outline" size={40} color={colors.textSecondary} />
                    <Text style={styles.uploadHint}>
                      Choose a file and drag and drop it here
                    </Text>
                    <Text style={styles.uploadFormat}>
                      JPG, PNG, PDF format up to 10MB
                    </Text>
                  </View>
                  <View style={styles.browseButton}>
                    <Text style={styles.browseText}>Browse</Text>
                  </View>
                </>
              )}
            </Pressable>
          </View>

          {/* Next Button */}
          <View style={styles.buttonContainer}>
            <PrimaryButton
              title="Next"
              onPress={handleNext}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  backButton: {
    marginRight: 12,
  },
  title: {
    fontSize: fontSizes["3xl"],
    fontFamily: 'Montserrat-Bold',
    color: colors.primary,
    flex: 1,
  },
  subtitle: {
    fontSize: fontSizes.base,
    fontFamily: 'Montserrat-Regular',
    color: colors.textSecondary,
    marginBottom: 32,
    lineHeight: 24,
  },
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: fontSizes.base,
    fontFamily: 'Montserrat-SemiBold',
    color: colors.textPrimary,
    marginBottom: 12,
  },
  uploadBox: {
    borderWidth: 2,
    borderColor: colors.border,
    borderStyle: "dashed",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    backgroundColor: colors.lightGray,
    minHeight: 180,
    justifyContent: "center",
  },
  uploadArea: {
    alignItems: "center",
    marginBottom: 20,
  },
  uploadHint: {
    fontSize: fontSizes.sm,
    fontFamily: 'Montserrat-Bold',
    color: colors.textSecondary,
    textAlign: "center",
    marginTop: 12,
    marginBottom: 4,
    lineHeight: 20,
  },
  uploadFormat: {
    fontSize: fontSizes.xs,
    fontFamily: 'Montserrat-Regular',
    color: colors.textSecondary,
    textAlign: "center",
  },
  browseButton: {
    paddingHorizontal: 24,
    paddingVertical: 6,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#A1A1A185'
  },
  browseText: {
    color: '#858484',
    fontSize: fontSizes.base,
    fontFamily: 'Montserrat-SemiBold',
  },
  bvnContainer: {
    backgroundColor: colors.lightGray,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 56,
    justifyContent: "center",
  },
  bvnInput: {
    fontSize: fontSizes.base,
    color: colors.textPrimary,
    width: "100%",
  },
  fileInfo: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    padding: 12,
    borderRadius: 8,
    width: "100%",
  },
  fileName: {
    fontSize: fontSizes.base,
    fontFamily: 'Montserrat-Regular',
    color: colors.textPrimary,
    marginLeft: 12,
    flex: 1,
  },
  buttonContainer: {
    marginTop: "auto",
    marginBottom: 40,
  },
});