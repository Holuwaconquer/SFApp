import React, { useEffect, useRef } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";
import { fontSizes, typography } from "../theme/typography";

type Props = {
  title: string;
  onPress?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  size?: "large" | "medium" | "small";
  style?: any;
};

export default function PrimaryButton({
  title,
  onPress,
  variant = "primary",
  disabled = false,
  loading = false,
  icon,
  size = "large",
  style,
}: Props) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;
  const dotAnim1 = useRef(new Animated.Value(1)).current;
  const dotAnim2 = useRef(new Animated.Value(1)).current;
  const dotAnim3 = useRef(new Animated.Value(1)).current;

  const animatePressIn = () => {
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 0.98,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const animatePressOut = () => {
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const startLoadingAnimation = () => {
    Animated.loop(
      Animated.stagger(150, [
        Animated.sequence([
          Animated.timing(dotAnim1, {
            toValue: 0.3,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(dotAnim1, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(dotAnim2, {
            toValue: 0.3,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(dotAnim2, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(dotAnim3, {
            toValue: 0.3,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(dotAnim3, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
          }),
        ]),
      ])
    ).start();
  };

  useEffect(() => {
    if (loading) {
      startLoadingAnimation();
    } else {
      dotAnim1.setValue(1);
      dotAnim2.setValue(1);
      dotAnim3.setValue(1);
    }
  }, [loading]);

  const getTextSizeStyle = () => {
    switch (size) {
      case "large":
        return styles.largeText;
      case "medium":
        return styles.mediumText;
      case "small":
        return styles.smallText;
      default:
        return styles.largeText;
    }
  };

  const getTextColorStyle = () => {
    switch (variant) {
      case "primary":
        return styles.primaryText;
      case "secondary":
        return styles.secondaryText;
      case "ghost":
        return styles.ghostText;
      default:
        return styles.primaryText;
    }
  };

  return (
    <Animated.View
      style={[
        {
          transform: [{ scale: scaleAnim }],
          opacity: opacityAnim,
        },
        style,
      ]}
    >
      <Pressable
        onPress={disabled || loading ? undefined : onPress}
        onPressIn={animatePressIn}
        onPressOut={animatePressOut}
        style={({ pressed }) => [
          styles.button,
          styles[size],
          variant === "primary" && styles.primary,
          variant === "secondary" && styles.secondary,
          variant === "ghost" && styles.ghost,
          (disabled || loading) && styles.disabled,
        ]}
        accessibilityState={{ disabled: disabled || loading }}
      >
        {loading ? (
          <View style={styles.loadingContainer}>
            <Animated.Text style={[styles.loadingDot, { opacity: dotAnim1 }]}>
              ●
            </Animated.Text>
            <Animated.Text style={[styles.loadingDot, { opacity: dotAnim2 }]}>
              ●
            </Animated.Text>
            <Animated.Text style={[styles.loadingDot, { opacity: dotAnim3 }]}>
              ●
            </Animated.Text>
          </View>
        ) : (
          <>
            {icon && <View style={styles.iconContainer}>{icon}</View>}
            <Text
              style={[
                styles.text,
                getTextSizeStyle(),
                getTextColorStyle(),
                (disabled || loading) && styles.disabledText,
              ]}
            >
              {title}
            </Text>
          </>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
    shadowColor: "#2B7BEE",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 25,
    elevation: 8,
    borderWidth: 2,
    borderColor: "transparent",
    marginBottom: 10,
  },
  large: {
    height: 68,
    paddingHorizontal: 32,
  },
  medium: {
    height: 56,
    paddingHorizontal: 24,
  },
  small: {
    height: 48,
    paddingHorizontal: 20,
  },
  primary: {
    backgroundColor: "#2B7BEE",
    borderColor: "rgba(43, 123, 238, 0.3)",
  },
  secondary: {
    backgroundColor: "white",
    borderColor: "#E8F1FF",
  },
  ghost: {
    backgroundColor: "transparent",
    borderColor: "transparent",
    shadowOpacity: 0,
    elevation: 0,
  },
  text: {
    ...typography.semiBold,
    letterSpacing: 0.3,
  },
  largeText: {
    fontSize: fontSizes.xl,
  },
  mediumText: {
    fontSize: fontSizes.lg,
  },
  smallText: {
    fontSize: fontSizes.sm,
  },
  primaryText: {
    color: "white",
  },
  secondaryText: {
    color: "#2B7BEE",
  },
  ghostText: {
    color: "#2B7BEE",
  },
  disabled: {
    opacity: 0.5,
    shadowOpacity: 0.1,
  },
  disabledText: {
    opacity: 0.7,
  },
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  loadingDot: {
    fontSize: 16,
    color: "white",
  },
  iconContainer: {
    marginRight: 8,
  },
});