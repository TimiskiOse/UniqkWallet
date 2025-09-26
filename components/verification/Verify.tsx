import OTPInput from "../OTPinput";
import SuccessModal from "../SuccessModal";
import VerificationModal from "../VerificationModal";
import Ship from "../../assets/images/imageBackground.svg";
import Ionicons from "@expo/vector-icons/Ionicons";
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

const Verify = ({ navigation }) => {


  const [otpCode, setOtpCode] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleOTPChange = (code: string) => {
    setOtpCode(code);
  };

  const handleVerification = () => {
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      setSuccess(true);
    }, 3000); // 3s delay before success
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
            <Text style={styles.title}>Verify your number</Text>
            <Text style={styles.subtitle}>
              Please input the One-Time Password (OTP) sent to your phone
            </Text>
          </View>

          {/* OTP Input */}
          <OTPInput onChangeOTP={handleOTPChange} />

          {/* Resend */}
          <Text style={styles.resendText}>Didn’t get OTP?</Text>
          <TouchableOpacity>
            <Text style={styles.resendLink}>Resend code. 28s</Text>
          </TouchableOpacity>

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
              <Text style={styles.verifyButtonText}>Verify</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Bottom Icon */}
          <View style={styles.bottomIconWrapper}>
            <Ship />
          </View>
        </View>
      </TouchableWithoutFeedback>

      {/* Modals */}
      <VerificationModal
        visible={verifying}
        onClose={() => setVerifying(false)}
      />
      <SuccessModal
        visible={success}
        onClose={() => setSuccess(false)}
        title="Verification Success"
        message="Proceed to set your transaction pin."
        buttonText="Set Transaction Pin"
        onButtonPress={() => {
          setSuccess(false);
          navigation.navigate("Pin");
        }}
      />
    </KeyboardAvoidingView>
  );
};

export default Verify;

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
  resendText: {
    color: "#6B7280",
    textAlign: "center",
    marginTop: 16,
    fontSize: 12,
  },
  resendLink: {
    color: "#3158FF",
    marginTop: 4,
    textAlign: "center",
    fontSize: 14,
  },
  verifyButtonWrapper: {
    marginTop: 20,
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
