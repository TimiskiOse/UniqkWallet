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
import Ionicons from "@expo/vector-icons/Ionicons";
import BottomSheetSelect from "@/components/BottomSheetSelect";
import GradientButton from "@/components/GradientButton";
import InputField from "@/components/inputField";
import OTPBottomSheet from "@/components/OTPBottomSheet";
import React, { useState } from "react";
import Dish from "@/assets/icons/SatelliteWhite.svg";

const screenWidth = Dimensions.get("window").width;

const TVSubscription = () => {
  const [provider, setProvider] = useState("");
  const [packagePlan, setPackagePlan] = useState("");
  const [showOTP, setShowOTP] = useState(false);

  const navigation = useNavigation();

  // show OTP bottom sheet
  const handleConfirm = () => {
    console.log("Confirm button pressed");
    setShowOTP(true);
  };

  const Provider = [
    "DSTV",
    "GoTV",
    "Startimes",
    "TSTV",
    "Prime Video",
    "Netflix",
    "Apple TV",
  ];

  const Package = [
    "Smallie for $5000",
    "Pro for $9000",
    "Premium for $12000",
    "Deluxe for $18000",
    "Prime Video",
    "Netflix",
    "Apple TV",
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
                  <Dish style={styles.networkIcon} />
                </View>
                <Text style={styles.networkName}>TV Subscription</Text>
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
                data={Package}
                placeholder="Select Package"
                selectedValue={packagePlan}
                onSelect={(val) => setPackagePlan(val)}
                buttonLabel="Next"
              />

              <InputField
                placeholder="0123456789"
                placeholderTextColor="#333333"
                label="Smart Card Number"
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

export default TVSubscription;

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
