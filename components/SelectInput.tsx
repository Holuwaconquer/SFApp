import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";
import { typography } from "../theme/typography";

export type Option = {
  label: string;
  value: string;
};

interface SelectInputProps {
  label?: string;
  placeholder: string;
  options: Option[];
  value?: Option | string | null;
  onChange?: (option: Option | null) => void;
  onValueChange?: (value: string) => void;
}

export default function SelectInput({
  label,
  placeholder,
  options,
  value,
  onChange,
  onValueChange,
}: SelectInputProps) {
  const [selected, setSelected] = useState<Option | null>(
    typeof value === "object" && value !== null ? value : null
  );
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof value === "string") {
      const found = options.find((option) => option.value === value) || null;
      setSelected(found);
    } else if (typeof value === "object" && value !== null) {
      setSelected(value);
    } else {
      setSelected(null);
    }
  }, [value, options]);

  const handleSelect = (option: Option) => {
    setSelected(option);
    setOpen(false);
    onChange?.(option);
    onValueChange?.(option.value);
  };

  return (
    <View>
      {label && <Text style={styles.label}>{label}</Text>}
      <Pressable style={styles.input} onPress={() => setOpen(!open)}>
        <Text style={selected ? styles.text : styles.placeholder}>
          {selected ? selected.label : placeholder}
        </Text>
        <Ionicons name="chevron-down" size={20} color="#9CA3AF" />
      </Pressable>

      {open &&
        options.map((option) => (
          <Pressable
            key={option.value}
            style={styles.option}
            onPress={() => handleSelect(option)}
          >
            <Text style={styles.optionText}>{option.label}</Text>
          </Pressable>
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    marginBottom: 8,
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: "600",
  },
  input: {
    height: 52,
    backgroundColor: colors.lightGray,
    borderRadius: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  placeholder: {
    color: "#9CA3AF",
    ...typography.regular,
  },
  text: {
    color: colors.textPrimary,
    ...typography.regular,
  },
  option: {
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 8,
    backgroundColor: colors.white,
  },
  optionText: {
    ...typography.regular,
    color: colors.textPrimary,
  },
});