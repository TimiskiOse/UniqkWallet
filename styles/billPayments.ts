import { StyleSheet } from 'react-native';
import { COLORS } from '../constants/colors';

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    marginHorizontal: 16,
    marginVertical: 12,
    borderRadius: 10,
    padding: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    fontFamily: "Mulish",
    color: "#474A55",
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: "600",
    fontFamily: "Mulish",
    color: "#101D55",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 16,
  },
  gridItem: {
    width: "20%",
    alignItems: "center",
  },
  iconWrapper: {
    width: 56,
    height: 56,
    backgroundColor: "rgba(214, 222, 255, 0.4)",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: 32,
    height: 32,
  },
  label: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: "500",
    fontFamily: "Mulish",
    color: "#101D55",
    textAlign: "center",
  },
});
export default styles;