import { useRoute, useNavigation } from "@react-navigation/native";
import {
  Dimensions,
  Image,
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
import AntDesign from "@expo/vector-icons/AntDesign";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import Ionicons from "@expo/vector-icons/Ionicons";
import BottomSheetSelect from "@/components/BottomSheetSelect";
import GradientButton from "@/components/GradientButton";
import InputField from "@/components/inputField";
import OTPBottomSheet from "@/components/OTPBottomSheet";
import React, { useState } from "react";
import { airtime } from "@/constants";

const screenWidth = Dimensions.get("window").width;

// 👇 map keys from Airtime screen to actual icons
const iconMap: Record<string, any> = {
  mtn: airtime.find((item) => item.icon.name === "mtn"),
  airtel: airtime.find((item) => item.icon.name === "airtel"),
  glo: airtime.find((item) => item.icon.name === "glo"),
  mobile: airtime.find((item) => item.icon.name === "Mobile"),
};

const BuyAirtime = () => {
  const [dataPlan, setDataPlan] = useState("");
  const [showOTP, setShowOTP] = useState(false);

  const navigation = useNavigation();
  const route = useRoute<any>();
  const { name, key } = route.params || {};

  const networkIcon = iconMap[key || "mtn"]; // fallback to MTN if none

  // show OTP bottom sheet
  const handleConfirm = () => {
    console.log("Confirm button pressed");
    setShowOTP(true);
  };

    const Data = [
    "Airtime Purchase",
    "1GB for ₦500",
    "3GB for ₦1000",
    "5GB for ₦1500",
    "10GB for ₦2500",
    "20GB for ₦4000",
    "50GB for ₦8000",
    "100GB for ₦15000",
    "200GB for ₦25000",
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
            <View
              style={[styles.header, { minHeight: screenWidth * 0.8 }]}
            >
              <TouchableOpacity
                style={styles.backButton}
                onPress={() => navigation.goBack()}
              >
                <Ionicons name="arrow-back" size={24} color="white" />
              </TouchableOpacity>

              <View style={styles.headerContent}>
                <View style={styles.iconContainer}>
                  <Image source={networkIcon} style={styles.networkIcon} />
                </View>
                <Text style={styles.networkName}>{name}</Text>
              </View>
            </View>

            {/* Data Inputs */}
            <View style={styles.inputSection}>
              <BottomSheetSelect
                data={Data}
                placeholder="Airtime"
                selectedValue={dataPlan}
                onSelect={(val) => setDataPlan(val)}
                buttonLabel="Next"
              />
            </View>

            <View style={styles.formSection}>
              <InputField
                placeholder="eg. 0801XXXXXXXX"
                placeholderTextColor="#333333"
                label="Phone number"
                keyboardType="phone-pad"
                iconRight={
                  <AntDesign name="contacts" size={20} color="#B2B9D4" />
                }
              />

              <InputField
                placeholder="Enter Amount"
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

export default BuyAirtime;

const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    backgroundColor: "#F7F8FF", 
  },
  header: {
    backgroundColor: "#0A1233",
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
  inputSection: {
    padding: 16,
    backgroundColor: "#F7F8FF",
  },
  formSection: {
    marginHorizontal: 16,
    flexDirection: "column",
    gap: 24,
  },
});