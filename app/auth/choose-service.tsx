import { View, Text, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import PrimaryButton from "../../components/PrimaryButton";
import { colors } from "../../theme/colors";
import { useState } from "react";

const SERVICES = [
  "Delivery",
  "Logistics",
  "Courier",
  "Moving",
  "Warehousing",
];

export default function ChooseService() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose your service</Text>

      {SERVICES.map((service) => (
        <Pressable
          key={service}
          style={[
            styles.option,
            selected === service && styles.selected,
          ]}
          onPress={() => setSelected(service)}
        >
          <Text>{service}</Text>
        </Pressable>
      ))}

      <PrimaryButton
        title="Continue"
        onPress={() => router.push("/auth/verification")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  title: { fontSize: 22, fontWeight: "600", marginBottom: 24 },
  option: {
    padding: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 12,
  },
  selected: {
    backgroundColor: "#EAF2FF",
    borderColor: colors.primary,
  },
});
