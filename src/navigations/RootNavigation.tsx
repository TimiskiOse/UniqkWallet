// src/navigation/RootNavigation.tsx
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import VerificationNavigation from "./VerficationNavigation";
import Tabs from "./TabNavigation";
import Transfer from "../screens/Transfer";
import BuyAirtime from "../screens/BuyAirtime";
import Electricity from "../screens/Electricity";
import TVsubscription from "../screens/TVsubscription";
import BetFunding from "../screens/BetFunding";

const Stack = createNativeStackNavigator();

export default function RootNavigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator id={undefined} screenOptions={{ headerShown: false }}>
        {/* Verification Navigation */}
        <Stack.Screen
          name="VerificationNavigation"
          component={VerificationNavigation}
        />
        {/* Main Tabs */}
        <Stack.Screen name="MainTabs" component={Tabs} />
        
        {/* Other Screens */}
        <Stack.Screen name="Airtime" component={BuyAirtime} />
        <Stack.Screen name="Transfer" component={Transfer} />
        <Stack.Screen name="Electricity" component={Electricity} />
        <Stack.Screen name="TVsubscription" component={TVsubscription} />
        <Stack.Screen name="BetFunding" component={BetFunding} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
