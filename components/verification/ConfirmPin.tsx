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
import { NavigationProp } from '@react-navigation/native';

const ConfirmPin = ({ navigation }: { navigation: NavigationProp<any> }) => {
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
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={30} color="#121331" />
          </TouchableOpacity>

          {/* Title & Subtitle */}
          <View style={styles.headerWrapper}>
            <Text style={styles.title}>Confirm Transaction Pin</Text>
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
              <Text style={styles.verifyButtonText}>Confirm</Text>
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
        title="Congratulations"
        message="Congratulations, you have successfully set your transaction pin"
        buttonText="Proceed To Dashboard"
        onButtonPress={() => {
          setSuccess(false);
          navigation.navigate('MainTabs', { screen: 'HomeScreen' });
        }}
      />
    </KeyboardAvoidingView>
  );
};

export default ConfirmPin;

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
