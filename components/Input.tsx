import { Ionicons } from "@expo/vector-icons";
import { ReactNode, useRef, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";
import { colors } from "../theme/colors";
import { typography } from "../theme/typography";

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  label: {
    ...typography.body,
    color: "#1E293B",
    fontWeight: "600",
    marginBottom: 8,
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.lightGray,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 52,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  containerDefault: {
    backgroundColor: colors.lightGray,
    borderColor: '#D3D3D3',
  },
  containerFocused: {
    backgroundColor: colors.white,
    borderColor: "#2B7BEE",
  },
  containerMultiline: {
    height: 'auto',
    minHeight: 100,
    alignItems: 'flex-start',
    paddingVertical: 12,
  },
  input: {
    flex: 1,
    fontSize: 15,
    marginLeft: 8,
    ...typography.regular,
    paddingRight: 40,
    paddingVertical: 0,
    includeFontPadding: false,
    textAlignVertical: 'center',
    color: "#1E293B",
  },
  multilineInput: {
    paddingVertical: 8,
    textAlignVertical: 'top',
  },
  eyeButton: {
    position: 'absolute',
    right: 16,
    padding: 8,
  },
});

interface InputProps extends Omit<TextInputProps, 'style'> {
  icon?: ReactNode;
  placeholder?: string;
  secureTextEntry?: boolean;
  value?: string;
  onChangeText?: (text: string) => void;
  label?: string;
  multiline?: boolean;
  numberOfLines?: number;
  keyboardType?: TextInputProps['keyboardType'];
  editable?: boolean;
  style?: any;
}

export default function Input({
  icon,
  placeholder,
  secureTextEntry,
  value,
  onChangeText,
  label,
  multiline,
  numberOfLines,
  keyboardType,
  editable,
  style,
  ...props
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [internalValue, setInternalValue] = useState("");
  const inputRef = useRef<TextInput>(null);

  const currentValue = value !== undefined ? value : internalValue;
  const handleChangeText = (text: string) => {
    if (onChangeText) {
      onChangeText(text);
    } else {
      setInternalValue(text);
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  // Determine if we should show the eye icon
  const shouldShowEyeIcon = secureTextEntry && currentValue.length > 0;

  const containerStyle = multiline 
    ? [styles.container, styles.containerMultiline, style]
    : [
        styles.container,
        isFocused || currentValue ? styles.containerFocused : styles.containerDefault,
        style
      ];

  return (
    <View style={styles.wrapper}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={containerStyle}>
        {icon}
        <TextInput
          ref={inputRef}
          placeholder={placeholder ?? ''}
          placeholderTextColor="#9CA3AF"
          secureTextEntry={secureTextEntry && !isPasswordVisible}
          style={[styles.input, multiline && styles.multilineInput]}
          onFocus={handleFocus}
          onBlur={handleBlur}
          value={currentValue}
          onChangeText={handleChangeText}
          underlineColorAndroid="transparent" 
          selectionColor={colors.primary} 
          cursorColor={colors.primary} 
          clearButtonMode="never"
          multiline={multiline}
          numberOfLines={numberOfLines}
          keyboardType={keyboardType as any}
          editable={editable}
          {...props}
        />
      
      {/* Eye icon for password fields */}
      {shouldShowEyeIcon && (
        <Pressable onPress={togglePasswordVisibility} style={styles.eyeButton}>
          <Ionicons 
            name={isPasswordVisible ? "eye-off-outline" : "eye-outline"} 
            size={20} 
            color="#9CA3AF" 
          />
        </Pressable>
      )}
      </View>
    </View>
  );
}