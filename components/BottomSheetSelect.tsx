import Ionicons from "@expo/vector-icons/Ionicons";
import React, { useState } from "react";
import {
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
} from "react-native";
import Modal from "react-native-modal";
import GradientButton from "./GradientButton";

interface BottomSheetSelectProps {
  data: string[];
  placeholder?: string;
  buttonLabel?: string;
  onSelect: (value: string) => void;
  selectedValue?: string;
}

const BottomSheetSelect: React.FC<BottomSheetSelectProps> = ({
  data,
  placeholder = "Select an option",
  onSelect,
  selectedValue,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [activeItem, setActiveItem] = useState<string | null>(
    selectedValue || null
  );

  const filteredData = data.filter((item) =>
    item.toLowerCase().includes(searchText.toLowerCase())
  );

  const handleOptionPress = (item: string) => {
    setActiveItem(item);
  };

  const handleConfirm = () => {
    if (activeItem) {
      onSelect(activeItem);
    }
    setIsVisible(false);
    setSearchText("");
  };

  return (
    <View>
      {/* Label */}
      <Text style={styles.label}>Bill Type</Text>

      {/* Trigger */}
      <TouchableOpacity style={styles.trigger} onPress={() => setIsVisible(true)}>
        <Text style={styles.triggerText}>{selectedValue || placeholder}</Text>
        <Ionicons name="chevron-down" size={20} color="#B2B9D4" />
      </TouchableOpacity>

      {/* Modal */}
      <Modal
        isVisible={isVisible}
        onBackdropPress={() => setIsVisible(false)}
        style={styles.modal}
      >
        <View style={styles.modalContainer}>
          {/* Handle */}
          <View style={styles.handle} />

          <View style={styles.header}>
            <Text style={styles.headerText}>Select Bill Type</Text>
          </View>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Ionicons
              name="search"
              size={20}
              color="#8F94AA"
              style={styles.searchIcon}
            />
            <TextInput
              placeholder="Search"
              value={searchText}
              onChangeText={setSearchText}
              style={styles.searchInput}
            />
          </View>

          {/* Options List */}
          <FlatList
            data={filteredData}
            keyExtractor={(item) => item}
            style={styles.list}
            showsVerticalScrollIndicator
            renderItem={({ item }) => {
              const isSelected = item === activeItem;
              return (
                <TouchableOpacity
                  onPress={() => handleOptionPress(item)}
                  style={[
                    styles.option,
                    isSelected && styles.optionSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.optionText,
                      isSelected && styles.optionTextSelected,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            }}
            ListEmptyComponent={
              <Text style={styles.emptyText}>No options found.</Text>
            }
          />

          {/* Confirm Button */}
          <GradientButton
            onPress={handleConfirm}
            rightIcon={<Ionicons name="arrow-forward" size={18} color="white" />}
          >
            Next
          </GradientButton>
        </View>
      </Modal>
    </View>
  );
};

export default BottomSheetSelect;

const styles = StyleSheet.create({
  label: {
    position: "absolute",
    fontSize: 10,
    color: "#B2B9D4",
    left: 20,
    top: 4,
    zIndex: 10,
  },
  trigger: {
    borderWidth: 1,
    borderColor: "#B2B9D4",
    backgroundColor: "#F7F8FF",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 999,
    paddingHorizontal: 20,
    height: 48,
    flexDirection: "row",
  },
  triggerText: {
    fontSize: 15,
    color: "#333333",
  },
  modal: {
    justifyContent: "flex-end",
    margin: 0,
  },
  modalContainer: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: "80%",
    padding: 16,
  },
  handle: {
    width: 80,
    height: 6,
    backgroundColor: "#D9D9D9",
    borderRadius: 999,
    alignSelf: "center",
    marginVertical: 8,
  },
  header: {
    alignItems: "center",
    marginBottom: 16,
  },
  headerText: {
    fontSize: 16,
    color: "#374151",
  },
  searchContainer: {
    position: "relative",
    marginBottom: 16,
  },
  searchIcon: {
    position: "absolute",
    top: 14,
    left: 12,
    zIndex: 1,
  },
  searchInput: {
    paddingLeft: 40,
    borderWidth: 1,
    borderColor: "#B2B9D4",
    backgroundColor: "#F7F8FF",
    borderRadius: 999,
    height: 48,
    fontSize: 14,
  },
  list: {
    maxHeight: 300,
    marginBottom: 16,
  },
  option: {
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "transparent",
    borderRadius: 999,
    backgroundColor: "#F9FAFB",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 1,
  },
  optionSelected: {
    borderColor: "#384CFF",
    backgroundColor: "#F7F8FF",
  },
  optionText: {
    fontSize: 16,
    color: "#474A55",
  },
  optionTextSelected: {
    fontWeight: "700",
    color: "#474A55",
  },
  emptyText: {
    textAlign: "center",
    color: "#9CA3AF",
    paddingVertical: 20,
  },
});
