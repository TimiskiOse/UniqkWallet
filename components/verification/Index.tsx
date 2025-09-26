import InputField from "../inputField";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import Ship from "../../assets/images/imageBackground.svg";
import { StatusBar } from "expo-status-bar";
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

const Index = ({ navigation }) => {
  const [phoneNumber, setPhoneNumber] = useState<string>("");


  const handleRequestOTP = () => {
    ("/(verification)/verify");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <StatusBar style="dark" />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.inner}>
          {/* Back Button */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => console.log("Back pressed")}
          >
            <Ionicons name="arrow-back" size={30} color="#121331" />
          </TouchableOpacity>

          {/* Title */}
          <Text style={styles.title}>Verify your number</Text>

          {/* Phone Number Input */}
          <InputField
            placeholder="e.g 08022334455"
            label="Phone Number"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            keyboardType="numeric"
          />

          {/* Request OTP Button */}
          <TouchableOpacity
            onPress={() => navigation.navigate('Verify')}
            style={styles.requestBtnWrapper}
          >
            <LinearGradient
              colors={["#384CFF", "#00A3FF"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[
                styles.requestBtn,
                { opacity: phoneNumber.length > 10 ? 1 : 0.5 },
              ]}
            >
              <View style={styles.requestBtnContent}>
                <Text style={styles.requestBtnText}>Request OTP</Text>
                <Ionicons name="arrow-forward" size={24} color="white" />
              </View>
            </LinearGradient>
          </TouchableOpacity>

          {/* Illustration */}
          <View style={styles.imageWrapper}>
            <Ship  
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inner: {
    flex: 1,
    width: "100%",
    paddingHorizontal: 20,
    backgroundColor: "#F7F8FF",
  },
  backButton: {
    paddingTop: 64, 
  },
  title: {
    color: "#2F5BFF", 
    fontFamily: "Mulish-ExtraBold",
    fontWeight: "bold",
    paddingTop: 160, 
    textAlign: "center",
    fontSize: 28, 
    marginBottom: 32, 
  },
  requestBtnWrapper: {
    marginTop: 24, 
  },
  requestBtn: {
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 999,
    alignItems: "center",
  },
  requestBtnContent: {
    flexDirection: "row",
    gap: 16,
    alignItems: "center",
  },
  requestBtnText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
  },
  imageWrapper: {
    alignItems: "center",
    marginTop: 160, 
  },
  image: {
    width: 300,
    height: 300,
  },
});
