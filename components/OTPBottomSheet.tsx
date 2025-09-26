import Ionicons from "@expo/vector-icons/Ionicons";
import React, { useRef, useState } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface OTPBottomSheetProps {
  isVisible: boolean;
  onClose: () => void;
  onSubmitOTP: (otp: string) => void;
  resetOnSubmit?: boolean;
}

const OTPBottomSheet: React.FC<OTPBottomSheetProps> = ({
  isVisible,
  onClose,
  onSubmitOTP,
  resetOnSubmit = true,
}) => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputs = useRef<(TextInput | null)[]>([]);

  const handleInput = (text: string, index: number) => {
    if (text.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 3) {
      inputs.current[index + 1]?.focus();
    }

    if (newOtp.every((val) => val !== "")) {
      const joinedOtp = newOtp.join("");
      onSubmitOTP(joinedOtp);
      if (resetOnSubmit) setOtp(["", "", "", ""]);
    }
  };

  const handleBackspace = () => {
    const lastFilled = otp.findLastIndex((digit) => digit !== "");
    if (lastFilled >= 0) {
      const newOtp = [...otp];
      newOtp[lastFilled] = "";
      setOtp(newOtp);
      const targetIndex = lastFilled > 0 ? lastFilled - 1 : 0;
      inputs.current[targetIndex]?.focus();
    }
  };

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          {/* Close button */}
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Ionicons name="close" size={28} color="#333" />
          </TouchableOpacity>

          {/* Title */}
          <Text style={styles.title}>Enter Your Pin</Text>
          <View style={{ backgroundColor: "#F7F8FF", flex: 1}}>
            {/* OTP Inputs */}
            <View style={styles.inputWrapper}>
              {otp.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={(ref) => {
                    inputs.current[index] = ref;
                  }}
                  keyboardType="number-pad"
                  maxLength={1}
                  value={digit}
                  onChangeText={(text) => handleInput(text, index)}
                  style={styles.input}
                  placeholder="•"
                  placeholderTextColor="#D6DEFF"
                  secureTextEntry
                  showSoftInputOnFocus={false}
                  caretHidden
                />
              ))}
            </View>

            {/* Custom Keypad */}
            <View style={styles.keypad}>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                <TouchableOpacity
                  key={num}
                  style={styles.key}
                  onPress={() =>
                    handleInput(
                      String(num),
                      otp.findIndex((d) => d === "")
                    )
                  }
                >
                  <Text style={styles.keyText}>{num}</Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity style={styles.key}>
                <Ionicons name="finger-print" size={40} color="#8F94AA" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.key}
                onPress={() =>
                  handleInput(
                    "0",
                    otp.findIndex((d) => d === "")
                  )
                }
              >
                <Text style={styles.keyText}>0</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.key} onPress={handleBackspace}>
                <Ionicons name="backspace-outline" size={40} color="#8F94AA" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default OTPBottomSheet;

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  sheet: {
    backgroundColor: "#FFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: "55%",
    paddingTop: 16,
  },
  closeButton: {
    position: "absolute",
    top: 12,
    right: 16,
    zIndex: 10,
  },
  title: {
    textAlign: "center",
    color: "#6B6F80",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 20,
    fontFamily: "Mulish",
  },
  inputWrapper: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginBottom: 20,
    marginHorizontal: 40,
    marginTop: 20,
    backgroundColor: "#EAEEFF",
    borderRadius: 999,
    paddingVertical: 12,
  },
  input: {
    fontSize: 24,
    textAlign: "center",
    width: 20,
    height: 40,
    color: "#000",
    borderBottomColor: "#3D3D3D",
    borderBottomWidth: 2,
  },
  keypad: {
    flexWrap: "wrap",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 40,
  },
  key: {
    width: "30%",
    paddingVertical: 15,
    alignItems: "center",
    marginVertical: 6,
  },
  keyText: {
    fontSize: 32,
    color: "#8F94AA",
    fontWeight: "600",
  },
});
