import { useNavigation } from "@react-navigation/native";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
} from "react-native";
import React, { useState } from "react";
import GradientButton from "@/components/GradientButton";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Ionicons from "@expo/vector-icons/Ionicons";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import BottomSheetSelect from "@/components/BottomSheetSelect";
import OTPBottomSheet from "@/components/OTPBottomSheet";
import ConfirmModal from "@/components/ConfirmModal";
import { ScrollView } from "react-native-gesture-handler";
import InputField from "@/components/inputField";
import { StatusBar } from "expo-status-bar";

const Transfer = () => {
  const [bank, setBank] = useState("");
  const navigation = useNavigation();
  const [showOTP, setShowOTP] = useState(false);
  // show Confirm Modal
  const [isModalVisible, setModalVisible] = useState(false);

  const handleProceed = () => {
    setShowOTP(true);
  };
  // show OTP bottom sheet
  const handleConfirm = () => {
    console.log("Confirm button pressed");
    setModalVisible(true);
  };

  const Bank = [
    "Access Bank",
    "GT Bank",
    "Wema Bank",
    "Sterling Bank",
    "Unity Bank",
    "Fidelity Bank",
    "Ecobank",
    "First Bank",
    "Opay",
    "Moniepoint",
    "Palmpay",
    "Kuda",
    "United Bank for Africa (UBA)",
    "Union Bank",
  ];
  return (
    <>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1, paddingTop: 50, backgroundColor: "#FFF" }}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView style={styles.container}>
            <View style={styles.header}>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Ionicons name="arrow-back" size={24} color="#121331" />
              </TouchableOpacity>
              <Text style={styles.title}>Transfer</Text>
            </View>

            <View style={styles.formSection}>
              <View style={styles.inputSection}>
                <BottomSheetSelect
                  data={Bank}
                  placeholder="Bank"
                  selectedValue={bank}
                  onSelect={(val) => setBank(val)}
                  buttonLabel="Next"
                />
              </View>

              <View>
                <InputField
                  label="Recipient's Account Number"
                  placeholder="0000000000"
                  keyboardType="number-pad"
                  iconRight={
                    <MaterialIcons
                      name="content-paste"
                      size={24}
                      color="#B2B9D4"
                    />
                  }
                />
                <TouchableOpacity>
                  <Text
                    style={{
                      color: "#3158FF",
                      fontFamily: "Inter",
                      fontSize: 14,
                      marginHorizontal: 10,
                      fontWeight: "500",
                    }}
                  >
                    Select Beneficiaries {/* Pass Recipients name here */}
                  </Text>
                </TouchableOpacity>
              </View>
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

      {/* confirm modal */}
      <ConfirmModal
        visible={isModalVisible}
        onClose={() => setModalVisible(false)}
        onProceed={handleProceed}
        amount="₦4,000"
        bank="Access Bank"
        accountName="SARAH DAMIAN"
        icon={require("../../assets/images/TransferMoney.png")}
      />
    </>
  );
};

export default Transfer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    backgroundColor: "#F7F8FF",
  },
  header: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 6,
    marginBottom: 24,
    justifyContent: "space-between",
    width: "60%",
  },
  title: {
    color: "#474A55",
    fontSize: 20,
    fontWeight: "600",
    fontFamily: "Mulish",
  },
  inputSection: {
    backgroundColor: "#F7F8FF",
  },
  formSection: {
    gap: 24,
  },
});
