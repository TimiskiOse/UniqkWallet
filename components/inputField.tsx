import { InputFieldProps } from "../interface/type";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

const InputField = ({
  secureTextEntry = false,
  containerStyle,
  inputStyle,
  iconStyleLeft,
  placeholderTextColor,
  iconStyleRight,
  iconLeft,
  iconRight,
  label,
  onRightIconPress,
  ...props
}: InputFieldProps) => {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.wrapper}>
          {/* Floating Label */}
          {label && <Text style={styles.label}>{label}</Text>}

          {/* Input Wrapper */}
          <View style={[styles.inputContainer, typeof containerStyle === "string" ? {} : containerStyle]}>
            {/* Left Icon */}
            {iconLeft && (
              <View style={[styles.iconLeft, typeof iconStyleLeft === "string" ? {} : iconStyleLeft]}>
                {iconLeft}
              </View>
            )}

            {/* Input Field */}
            <TextInput
              style={[styles.input, typeof inputStyle === "string" ? {} : inputStyle]}
              secureTextEntry={secureTextEntry}
              placeholderTextColor={placeholderTextColor || "#333333"}
              {...props}
            />

            {/* Right Icon (pressable) */}
            {iconRight && (
              <TouchableOpacity
                onPress={onRightIconPress}
                style={[styles.iconRight, typeof iconStyleRight === "string" ? {} : iconStyleRight ]}
              >
                {iconRight}
              </TouchableOpacity>
            )}
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default InputField;

const styles = StyleSheet.create({
  wrapper: {
    position: "relative",
    width: "100%",
  },
  label: {
    position: "absolute",
    fontSize: 10,
    color: "#B2B9D4", 
    left: 20,
    top: 4,
    zIndex: 10,
  },
  inputContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F7F8FF",
    borderRadius: 50, 
    borderWidth: 1,
    borderColor: "#B2B9D4", 
    paddingHorizontal: 16,
    paddingTop: 6,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontFamily: "Mulish-SemiBold",
    height: 40,
    color: "#333333", 
  },
  iconLeft: {
    marginRight: 4,
  },
  iconRight: {
    marginLeft: 4,
  },
});
