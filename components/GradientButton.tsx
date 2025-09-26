import { GradientButtonProps } from "../interface/type";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from "react-native";

const GradientButton = ({
  onPress,
  children,
  rightIcon,
  gradientColors = ["#384CFF", "#00A3FF"] as [string, string],
  containerStyle,
  textStyle,
}: GradientButtonProps) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={styles.touchable}
    >
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.gradientContainer, containerStyle as ViewStyle]}
      >
        <Text style={[styles.buttonText, textStyle as TextStyle]}>
          {children}
        </Text>
        {rightIcon && rightIcon}
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default GradientButton;

const styles = StyleSheet.create({
  touchable: {
    borderRadius: 999,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3.84,
    elevation: 4,
  },
  gradientContainer: {
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
    fontFamily: "Mulish"
  },
});
