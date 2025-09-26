import React, { useRef, useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";

type OTPInputProps = {
  onChangeOTP: (otp: string) => void;
};

export default function OTPInput({ onChangeOTP }: OTPInputProps) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputs = useRef<(TextInput | null)[]>([]);

  const handleChange = (text: string, index: number) => {
    if (text.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);
    onChangeOTP(newOtp.join(""));

    // Move to next input
    if (text && index < otp.length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && otp[index] === "" && index > 0) {
      const newOtp = [...otp];
      newOtp[index - 1] = "";
      setOtp(newOtp);
      onChangeOTP(newOtp.join(""));
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={styles.container}>
      {otp.map((digit, index) => (
        <View key={index} style={styles.box}>
          <TextInput
            ref={(ref) => {
              inputs.current[index] = ref;
            }}
            style={styles.inputBox}
            keyboardType="number-pad"
            maxLength={1}
            value={digit}
            onChangeText={(text) => handleChange(text, index)}
            onKeyPress={(e) => handleKeyPress(e, index)}
            placeholder="."
            placeholderTextColor="#D6DEFF"
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12, // replaces Tailwind `space-x-3`
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#EAEEFF",
    borderRadius: 50,
    marginTop: 20,
  },
  box: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#EAEEFF",
    alignItems: "center",
    justifyContent: "center",
  },
  inputBox: {
    fontSize: 20,
    textAlign: "center",
    width: "50%",
    height: "100%",
    color: "#3D3D3D",
    borderBottomColor: "#3D3D3D",
    borderBottomWidth: 2,
  },
});
