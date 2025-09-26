import { StyleSheet } from "react-native";
import { COLORS } from "../constants/colors";

export const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    marginHorizontal: 16,
    marginVertical: 12,
    borderRadius: 10,
    paddingBottom: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    fontFamily: "Mulish",
    color: "#474A55",
    marginHorizontal: 16,
    marginTop: 8,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 8,
    paddingVertical: 16,
  },
  gridItem: {
    width: "25%",
    alignItems: "center",
    marginBottom: 6,
  },
  iconWrapper: {
    width: 64,
    height: 64,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: 40,
    height: 40,
    marginBottom: 4,
    borderRadius: 999,
  },
  label: {
    marginTop: 4,
    fontSize: 14,
    fontWeight: "500",
    fontFamily: "Mulish",
    color: "#8F94AA",
    textAlign: "center",
  },
});
