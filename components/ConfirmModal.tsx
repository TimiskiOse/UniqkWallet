import React from "react";
import { ConfirmModalProps } from "@/interface/type";
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
} from "react-native";
import GradientButton from "./GradientButton";

const ConfirmModal: React.FC<ConfirmModalProps> = ({
  visible,
  onClose,
  onProceed,
  amount,
  bank,
  accountName,
  icon,
}) => {


  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.backdrop}>
        <View style={styles.container}>
          {/* Icon */}
          <View style={styles.iconWrapper}>
            <Image source={icon} style={styles.icon} resizeMode="contain" />
          </View>

          {/* Text */}
          <Text style={styles.text}>
            Select Proceed to confirm that you are about to make a bank transfer of{" "}
            <Text style={styles.amount}>{amount}</Text> to the {bank} account with
            account name <Text style={styles.account}>{accountName}</Text>
          </Text>

          {/* Buttons */}
          <View style={styles.buttons}>
            <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>

            <GradientButton onPress={onProceed}>
              <Text style={styles.proceedText}>Proceed</Text>
            </GradientButton>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ConfirmModal;

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  container: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    height: "50%",
    alignItems: "center",
  },
  iconWrapper: {
    marginTop: 60,
    width: 150,
    height: 150,
    borderRadius: 999   ,
    backgroundColor: "rgba(214, 222, 255, 0.36)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  icon: {
    width: 100,
    height: 100,
  },
  text: {
    textAlign: "center",
    color: "#333",
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 24,
    fontFamily: "Inter",
    fontWeight: "500"
  },
  amount: {
    fontWeight: "700",
    color: "#000",
  },
  account: {
    fontWeight: "700",
    color: "#000",
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 10,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 50,
    backgroundColor: "rgba(241, 244, 255, 1)",
    marginRight: 8,
    alignItems: "center",
  },
  cancelText: {
    color: "rgba(107, 111, 128, 1)",
    fontWeight: "600",
    fontSize: 14,
    fontFamily: "Mulish"
  },
  proceedBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: "#3478F6",
    marginLeft: 8,
    alignItems: "center",
  },
  proceedText: {
    color: "#fff",
    fontWeight: "600",
  },
});
