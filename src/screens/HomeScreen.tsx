// src/screens/HomeScreen.tsx
import React from "react";
import Header from "../../components/wallet/Header";
import { StatusBar } from "expo-status-bar";
import Airtime from "../../components/wallet/Airtime";
import BillPayment from "../../components/wallet/BillPayment";
import { ScrollView } from "react-native-gesture-handler";
import { NavigationProp } from "@react-navigation/native";
import Help from "@/components/wallet/Help";

export default function HomeScreen({ navigation }: { navigation: NavigationProp<any> }) {
  return (
    <ScrollView style={{ backgroundColor: "#F7F8FF" }}>
      <StatusBar style="light" />
      <Header />
      <Airtime />
      <BillPayment />
      <Help />
    </ScrollView>
  );
}
