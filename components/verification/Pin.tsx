import OTPInput from "../OTPinput";
import SuccessModal from "../SuccessModal";
import VerificationModal from "../VerificationModal";
import Ship from "../../assets/images/imageBackground.svg";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

const Pin = ({ navigation }) => {
  const [otpCode, setOtpCode] = useState("");

  const handleOTPChange = (code: string) => {
    setOtpCode(code);
  };

  const handleVerification = () => {
    // Logic to handle pin verification can be added here
    console.log("Pin verified:", otpCode);
    navigation.navigate("ConfirmPin");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.innerContainer}>
          {/* Back button */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack}
          >
            <Ionicons name="arrow-back" size={30} color="#121331" />
          </TouchableOpacity>

          {/* Title & Subtitle */}
          <View style={styles.headerWrapper}>
            <Text style={styles.title}>Set Transaction Pin</Text>
            <Text style={styles.subtitle}>
              Please input the One-Time Password (OTP) sent to your phone
            </Text>
          </View>

          {/* OTP Input */}
          <OTPInput onChangeOTP={handleOTPChange} />

          {/* Verify Button */}
          <TouchableOpacity
            onPress={handleVerification}
            style={styles.verifyButtonWrapper}
            disabled={otpCode.length < 6}
          >
            <LinearGradient
              colors={["#384CFF", "#00A3FF"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[
                styles.verifyButton,
                { opacity: otpCode.length > 5 ? 1 : 0.5 },
              ]}
            >
              <Text style={styles.verifyButtonText}>Next</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Bottom Icon */}
          <View style={styles.bottomIconWrapper}>
            <Ship />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default Pin;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  innerContainer: {
    flex: 1,
    width: "100%",
    paddingHorizontal: 20,
    backgroundColor: "#F7F8FF",
  },
  backButton: {
    paddingTop: 64,
  },
  headerWrapper: {
    flexDirection: "column",
    alignItems: "center",
    gap: 16,
    paddingTop: 120,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#2F5BFF",
    textAlign: "center",
    fontFamily: "Mulish",
  },
  subtitle: {
    fontSize: 16,
    color: "#333333", // gray
    textAlign: "center",
    width: 320,
  },
  verifyButtonWrapper: {
    marginTop: 40,
  },
  verifyButton: {
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 999,
    alignItems: "center",
  },
  verifyButtonText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
  bottomIconWrapper: {
    alignItems: "center",
    marginTop: 80,
  },
});
