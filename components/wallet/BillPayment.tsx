import Book from "../../assets/icons/Book.svg";
import Movies from "../../assets/icons/Movies.svg";
import Cable from "../../assets/icons/Satellite Dish.svg";
import Electricity from "../../assets/icons/Electricity.svg";
import Betting from "../../assets/icons/Betting.svg";
import Games from "../../assets/icons/Gamepad.svg";
import Airtime from "../../assets/icons/Airtime.svg";
import Gifts from "../../assets/icons/Present.svg";
import Tuition from "../../assets/icons/University.svg";
import Health from "../../assets/icons/Heartbeat.svg";
import React from "react";
import styles from "../../styles/billPayments";
import { Text, TouchableOpacity, View } from "react-native";
import { useNavigation } from "@react-navigation/native";

const BillPayment = () => {
  const navigation = useNavigation<any>();
  return (
    <View style={styles.container}>
      {/* Header Row */}
      <View style={styles.header}>
        <Text style={styles.title}>Bills and Payments</Text>

        <TouchableOpacity>
          <Text style={styles.seeAllText}>See All</Text>
        </TouchableOpacity>
      </View>

      {/* Icons Grid */}
      <View style={styles.grid}>
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.gridItem}
          onPress={() => navigation.navigate("Electricity")}
        >
          <View style={styles.iconWrapper}>
            <Electricity width={20} height={20} />
          </View>
          <Text style={styles.label}>Electricity</Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.7} style={styles.gridItem}>
          <View style={styles.iconWrapper}>
            <Health width={24} height={24} />
          </View>
          <Text style={styles.label}>Health</Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.7} style={styles.gridItem}>
          <View style={styles.iconWrapper}>
            <Tuition width={24} height={24} />
          </View>
          <Text style={styles.label}>Tuition</Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.7} style={styles.gridItem}>
          <View style={styles.iconWrapper}>
            <Book width={24} height={24} />
          </View>
          <Text style={styles.label}>Waec</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.gridItem}
          onPress={() => navigation.navigate("BetFunding")}
        >
          <View style={styles.iconWrapper}>
            <Betting width={24} height={24} />
          </View>
          <Text style={styles.label}>Bets/Casino</Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.7} style={styles.gridItem}>
          <View style={styles.iconWrapper}>
            <Gifts width={24} height={24} />
          </View>
          <Text style={styles.label}>Gift</Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.7} style={styles.gridItem}>
          <View style={styles.iconWrapper}>
            <Games width={24} height={24} />
          </View>
          <Text style={styles.label}>Games</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.gridItem}
          onPress={() => navigation.navigate("TVsubscription")}
        >
          <View style={styles.iconWrapper}>
            <Cable width={24} height={24} />
          </View>
          <Text style={styles.label}>Cable TV</Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.7} style={styles.gridItem}>
          <View style={styles.iconWrapper}>
            <Movies width={24} height={24} />
          </View>
          <Text style={styles.label}>Movies</Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.7} style={styles.gridItem}>
          <View style={styles.iconWrapper}>
            <Airtime width={20} height={20} />
          </View>
          <Text style={styles.label}>Airtime</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default BillPayment;
