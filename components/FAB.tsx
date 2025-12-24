import { useAppTheme } from "@/theme/themeContext";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

interface FABProps {
  onPress: () => void;
  iconName?: keyof typeof Ionicons.glyphMap;
}

export function FAB({ onPress, iconName = "add" }: FABProps) {
  const { colors } = useAppTheme();

  return (
    <TouchableOpacity
      style={[
        styles.fab,
        {
          backgroundColor: colors.primary,
          shadowColor: "#000",
        },
      ]}
      onPress={onPress}
      activeOpacity={0.8}>
      <Ionicons name={iconName} size={30} color={colors.button} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: "absolute",
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});
