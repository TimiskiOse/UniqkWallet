import { SuccessScreenProps } from "../interface/type";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const SuccessModal = ({
  visible,
  onClose,
  title = "Verification Success!",
  message = "Proceed to set your transaction pin",
  buttonText = "Set Transaction Pin",
  onButtonPress,
}: SuccessScreenProps & { visible: boolean; onClose?: () => void }) => {
  const successIcon = require("../assets/success.gif");

  return (
    <Modal
      visible={visible}
      transparent={false}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <View style={styles.contentWrapper}>
          <Image
            source={successIcon}
            style={styles.image}
            contentFit="contain"
            transition={{ duration: 500 }}
          />
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
        </View>

        <TouchableOpacity
          onPress={onButtonPress}
          style={styles.buttonWrapper}
        >
          <LinearGradient
            colors={["#384CFF", "#00A3FF"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.buttonGradient}
          >
            <Text style={styles.buttonText}>{buttonText}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export default SuccessModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FFF",
    paddingVertical:140,
    paddingHorizontal: 32,
  },
  contentWrapper: {
    alignItems: "center",
    flexDirection: "column",
    gap: 16,
  },
  image: {
    width: 200,
    height: 200,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#16A34A",
  },
  message: {
    fontSize: 16,
    color: "#333333",
    textAlign: "center",
    fontFamily: "Mulish",
  },
  buttonWrapper: {
    marginTop: 40,
  },
  buttonGradient: {
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 999,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
});
