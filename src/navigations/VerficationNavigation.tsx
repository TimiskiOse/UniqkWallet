import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Verify from "../../components/verification/Verify";
import Pin from "../../components/verification/Pin";
import ConfirmPin from "../../components/verification/ConfirmPin";

const Stack = createNativeStackNavigator();

export default function VerificationNavigation() {
  return (
    <Stack.Navigator id={undefined} screenOptions={{ headerShown: false }}>
      {/* Future verification screens can be added here */}
      <Stack.Screen
        name="VerificationScreen"
        component={require("../../components/verification/Index").default}
      />
      <Stack.Screen
        name="Verify"
        component={Verify}
      />
      <Stack.Screen
        name="Pin"
        component={Pin}
      />
      <Stack.Screen
        name="ConfirmPin"
        component={ConfirmPin}
      />
    </Stack.Navigator>
  );
}
