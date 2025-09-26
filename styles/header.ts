import { StyleSheet } from "react-native";
import { COLORS } from "../constants/colors";

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: COLORS.dark_blue,
    width: "100%",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    paddingBottom: 24,
  },
  navBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 64,
    marginHorizontal: 16,
  },
  profileImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: "#384CFF",
  },
  walletText: {
    color: "#BAC7FF",
    fontFamily: "Mulish",
    fontSize: 18,
    fontWeight: "bold",
  },
  navIcons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 24,
  },
  notificationButton: {
    backgroundColor: "#101D5580",
    padding: 8,
    borderRadius: 999,
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: "#EF4444",
    borderRadius: 999,
    width: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    color: "white",
    fontSize: 10,
    fontWeight: "bold",
  },
  userDetails: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
    marginHorizontal: 16,
  },
  greetingText: {
    fontSize: 24,
    color: COLORS.white,
    fontFamily: "MulishExtraBold",
  },
  subGreeting: {
    color: "#8F94AA",
  },
  accountInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  accountNumber: {
    fontSize: 24,
    fontFamily: "MulishBold",
    color: "#7690FF",
  },
  accountDetailsContainer: {
    backgroundColor: "#101D55",
    marginTop: 16,
    marginHorizontal: 16,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  accountHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  transactionHistoryButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  transactionHistoryText: {
    color: "#B2B9D4",
    fontSize: 14,
  },
  total: {
    color: "#B2B9D4",
  },
  balanceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 8,
  },
  balanceText: {
    fontSize: 32,
    color: "#F1F5F9",
    fontFamily: "MulishExtraBold",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 20,
    paddingHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 16,
    flexWrap: "wrap",
  },
  buttonContainer: {
    width: 176,
  },
  gradientButton: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 4,
  },
  iconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#D6DEFF10",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
  },
  buttonText: {
    color: "#F8FAFC",
    fontSize: 18,
    fontFamily: "Mulish",
    textAlign: "center",
  },
});
export default styles;