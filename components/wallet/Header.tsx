import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Naira from "../../assets/icons/naira.svg";
import Plus from "../../assets/icons/Plus.svg";
import DoubleArrow from "../../assets/icons/doubleArrow.svg";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import styles from "../../styles/header";
import {
  Dimensions,
  Image,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import CustomButton from "../CustomButton";

const Header = () => {
  const screenWidth = Dimensions.get("window").width;
  const navigate = useNavigation();
  const [showAmount, setShowAmount] = useState(false);

  return (
    <View style={[styles.headerContainer, { minHeight: screenWidth * 0.6 }]}>
      {/* NAVIGATION BAR */}
      <View style={styles.navBar}>
        <TouchableOpacity>
          <Image
            source={require("../../assets/images/mrGospel.jpg")}
            style={styles.profileImage}
            resizeMode="cover"
          />
        </TouchableOpacity>
        <Text style={styles.walletText}>My Wallet</Text>
        <View style={styles.navIcons}>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={20} color="white" />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>3</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* USER DETAILS */}
      <View style={styles.userDetails}>
        <View>
          <Text style={styles.greetingText}>Hi, Gospel</Text>
          <Text style={styles.subGreeting}>Welcome to Uniqnk</Text>
        </View>
        <View style={styles.accountInfo}>
          <TouchableWithoutFeedback>
            <MaterialIcons name="content-copy" size={24} color="#8F94AA" />
          </TouchableWithoutFeedback>
          <View style={{ alignItems: "flex-end" }}>
            <Text style={styles.accountNumber}>0022334455</Text>
            <Text style={styles.subGreeting}>Wema bank</Text>
          </View>
        </View>
      </View>

      {/* ACCOUNT DETAILS */}
      <View style={styles.accountDetailsContainer}>
        <View style={styles.accountHeader}>
          <Text style={styles.total}>Total balance</Text>
          <TouchableOpacity style={styles.transactionHistoryButton}>
            <Text style={styles.transactionHistoryText}>
              Transaction History
            </Text>
            <MaterialIcons
              name="keyboard-double-arrow-right"
              size={14}
              color="#B2B9D4"
            />
          </TouchableOpacity>
        </View>
        <View style={styles.balanceRow}>
          <Naira  width={20} height={20}/>
          <Text style={styles.balanceText}>
            {showAmount ? "20,000.67" : "•••••••••"}
          </Text>
          <TouchableOpacity onPress={() => setShowAmount(!showAmount)}>
            <Ionicons
              name={showAmount ? "eye-outline" : "eye-off-outline"}
              size={24}
              color="#8F94AA"
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* TRANSFER BUTTONS */}
      <View style={styles.buttonRow}>
        <TouchableOpacity
          onPress={() => (navigate as any).navigate("profile")}
          style={styles.buttonContainer}
        >
          <LinearGradient
            colors={["#384CFF", "#00A3FF"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradientButton}
          >
            <View style={styles.iconCircle}>
              <Plus width={20} height={20}/>
            </View>
            <Text style={styles.buttonText}>Add Money</Text>
          </LinearGradient>
        </TouchableOpacity>

        <CustomButton
          title="Transfer"
          bgVariant="outline"
          textVariant="primary"
          style={styles.buttonContainer}
          onPress={() => (navigate as any).navigate("Transfer")}
          IconLeft={() => (
            <View style={styles.iconCircle}>
              <DoubleArrow width={15} height={15} />
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default Header;
