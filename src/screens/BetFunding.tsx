import { useNavigation } from "@react-navigation/native";
import {
  Dimensions,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
  ScrollView,
} from "react-native";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import Ionicons from "@expo/vector-icons/Ionicons";
import BottomSheetSelect from "@/components/BottomSheetSelect";
import GradientButton from "@/components/GradientButton";
import InputField from "@/components/inputField";
import OTPBottomSheet from "@/components/OTPBottomSheet";
import React, { useState } from "react";
import BetLogo from "@/assets/icons/BettingWhite.svg";

const screenWidth = Dimensions.get("window").width;

const BetFunding = () => {
  const [provider, setProvider] = useState("");
  const [bank, setBank] = useState("");
  const [showOTP, setShowOTP] = useState(false);

  const navigation = useNavigation();

  // show OTP bottom sheet
  const handleConfirm = () => {
    console.log("Confirm button pressed");
    setShowOTP(true);
  };

  const Provider = [
    "Bet9ja",
    "Sportybet",
    "1xbet",
    "Betway",
    "Betking",
    "Nairabet",
  ];

  const Bank = [
    "Access Bank",
    "GT Bank",
    "Wema Bank",
    "Sterling Bank",
    "Unity Bank",
    "Fidelity Bank",
    "Ecobank",
    "First Bank",
  ];
  return (
    <>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.flexOne}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView style={styles.scrollView}>
            {/* Header */}
            <View style={[styles.header, { minHeight: screenWidth * 0.8 }]}>
              <TouchableOpacity
                style={styles.backButton}
                onPress={() => navigation.goBack()}
              >
                <Ionicons name="arrow-back" size={24} color="white" />
              </TouchableOpacity>

              <View style={styles.headerContent}>
                <View style={styles.iconContainer}>
                  <BetLogo style={styles.networkIcon} />
                </View>
                <Text style={styles.networkName}>Bets</Text>
              </View>
            </View>

            <View style={styles.formSection}>
              <BottomSheetSelect
                data={Provider}
                placeholder="Select Provider"
                selectedValue={provider}
                onSelect={(val) => setProvider(val)}
                buttonLabel="Next"
              />

              <BottomSheetSelect
                data={Bank}
                placeholder="Access Bank"
                selectedValue={bank}
                onSelect={(val) => setBank(val)}
                buttonLabel="Next"
              />
              <InputField
                placeholder="0123456789"
                placeholderTextColor="#333333"
                label="Account Number"
                keyboardType="phone-pad"
              />

              <InputField
                placeholder="0000.00"
                iconLeft={
                  <FontAwesome6 name="naira-sign" size={15} color="#B2B9D4" />
                }
                label="Amount"
                keyboardType="phone-pad"
              />

              <GradientButton
                onPress={handleConfirm}
                rightIcon={
                  <Ionicons name="arrow-forward" size={18} color="white" />
                }
              >
                Continue
              </GradientButton>
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>

      {/* OTP Modal */}
      <OTPBottomSheet
        isVisible={showOTP}
        onClose={() => setShowOTP(false)}
        onSubmitOTP={(otp: any) => console.log("Entered OTP:", otp)}
      />
    </>
  );
};

export default BetFunding;

const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    backgroundColor: "#F7F8FF", // equivalent to white-100
  },
  header: {
    backgroundColor: "#0A1233", // blue-600
    width: "100%",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    paddingBottom: 24,
    paddingHorizontal: 16,
  },
  backButton: {
    paddingTop: 64,
  },
  headerContent: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 40,
  },
  iconContainer: {
    width: 144, // w-36
    height: 144, // h-36
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 24,
    marginBottom: 16,
    backgroundColor: "rgba(254, 236, 237, 0.25)",
  },
  networkIcon: {
    width: 80,
    height: 80,
    resizeMode: "contain",
  },
  networkName: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "500",
  },
  formSection: {
    paddingVertical: 16,
    marginHorizontal: 16,
    flexDirection: "column",
    gap: 24,
  },
});
