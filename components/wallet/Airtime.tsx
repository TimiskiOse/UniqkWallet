// Airtime.tsx
import { airtime } from "../../constants/index";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { styles } from "../../styles/airtime";
import { useNavigation } from "@react-navigation/native";

const Airtime = () => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Airtime and Data</Text>

      <View style={styles.grid}>
        {airtime.map((item: any) => (
          <TouchableOpacity
            key={item.id}
            style={styles.gridItem}
            onPress={() =>
              navigation.navigate("Airtime", {
                name: item.name,
                key: item.key, // pass key instead of require()
              })
            }
          >
            <View
              style={[
                styles.iconWrapper,
                { backgroundColor: item.bgColor || "#6B7280" },
              ]}
            >
              <Image source={item.icon} style={styles.icon} resizeMode="contain" />
            </View>
            <Text style={styles.label}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default Airtime;
