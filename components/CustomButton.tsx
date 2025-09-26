import React from "react";
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextStyle,
  GestureResponderEvent,
} from "react-native";
import { ButtonProps } from "../interface/type";

const getBgVariantStyle = (variant: ButtonProps["bgVariant"]): ViewStyle => {
  switch (variant) {
    case "secondary":
      return styles.bgSecondary;
    case "danger":
      return styles.bgDanger;
    case "success":
      return styles.bgSuccess;
    case "outline":
      return styles.bgOutline;
    default:
      return styles.bgPrimary;
  }
};

const getTextVariantStyle = (
  variant: ButtonProps["textVariant"]
): TextStyle => {
  switch (variant) {
    case "primary":
      return styles.textPrimary;
    case "secondary":
      return styles.textSecondary;
    case "danger":
      return styles.textDanger;
    case "success":
      return styles.textSuccess;
    default:
      return styles.textDefault;
  }
};

const CustomButton = ({
  onPress,
  title,
  bgVariant = "primary",
  textVariant = "default",
  IconLeft,
  IconRight,
  style,
  textStyle,
  ...props
}: ButtonProps) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.buttonBase,
        getBgVariantStyle(bgVariant),
        style, // allow external styles
      ]}
      {...props}
    >
      {IconLeft && <IconLeft />}
      <Text
        style={[styles.textBase, getTextVariantStyle(textVariant), textStyle]}
      >
        {title}
      </Text>
      {IconRight && <IconRight />}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  buttonBase: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    borderRadius: 999,
    shadowColor: "#999",
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  textBase: {
    fontSize: 16,
    fontFamily: "Mulish_600SemiBold",
    marginHorizontal: 6,
  },
  // Background Variants
  bgPrimary: {
    backgroundColor: "#384CFF",
  },
  bgSecondary: {
    backgroundColor: "rgba(241, 244, 255, 1)", // gray-500
  },
  bgDanger: {
    backgroundColor: "#EF4444", // red-500
  },
  bgSuccess: {
    backgroundColor: "#22C55E", // green-500
  },
  bgOutline: {
    backgroundColor: "transparent",
    borderWidth: 0.5,
    borderColor: "#D1D5DB", // neutral-300
  },
  // Text Variants
  textDefault: {
    color: "#FFFFFF",
  },
  textPrimary: {
    color: "#FFFFFF",
  },
  textSecondary: {
    color: "#D1D5DB", // gray-100
  },
  textDanger: {
    color: "#F87171", // red-100
  },
  textSuccess: {
    color: "#86EFAC", // green-100
  },
});

export default CustomButton;
