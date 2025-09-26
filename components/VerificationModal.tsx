import { Image } from "expo-image";
import React from "react";
import { Modal, StyleSheet, Text, View } from "react-native";

type VerificationModalProps = {
  visible: boolean;
  onClose?: () => void;
};

const VerificationModal = ({ visible, onClose }: VerificationModalProps) => {
  return (
    <Modal
      visible={visible}
      transparent={false} // Fullscreen modal
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>Verifying</Text>
          <Text style={styles.message}>
            Please wait while we verify your Phone number
          </Text>
        </View>
        <Image
          source={require("../assets/loading.gif")}
          style={styles.image}
          contentFit="contain"
          transition={{ duration: 500 }}
        />
      </View>
    </Modal>
  );
};

export default VerificationModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FF",
    alignItems: "center",
  },
  content: {
    flexDirection: "column",
    alignItems: "center",
    gap: 20,
    marginTop: 100,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#2F5BFF", 
    fontFamily: "Mulish",
  },
  message: {
    fontSize: 14,
    color: "#333333",
    textAlign: "center",
    width: 300,
  },
  image: {
    width: 200,
    height: 200,
    marginTop: 40,
  },
});
