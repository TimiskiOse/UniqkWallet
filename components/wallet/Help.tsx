import { help } from "@/constants";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const Help = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Help</Text>

      <View style={styles.grid}>
        {help.map((item: any) => (
          <TouchableOpacity
            style={styles.item}
            key={item.id}
            activeOpacity={0.7}
          >
            <View style={styles.iconWrapper}>
              <Image
                source={item.icon}
                style={styles.icon}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.label}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default Help;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 12,
    borderRadius: 8,
    padding: 16,
    backgroundColor: "rgba(214, 222, 255, 0.4)"
  },
  title: {
    fontWeight: "bold",
    fontFamily: "Mulish",
    color: "#474A55",
    fontSize: 18,
    marginBottom: 8,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 16,
  },
  item: {
    width: "20%",
    alignItems: "center",
  },
  iconWrapper: {
    backgroundColor: "#F7F8FF", 
    width: 64, 
    height: 64, 
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
  },
  icon: {
    width: 32, 
    height: 32, 
  },
  label: {
    color: "#6B6F80", 
    fontWeight: "500",
    fontFamily: "Mulish",
    marginTop: 4,
    textAlign: "center",
    fontSize: 11,
  },
});
