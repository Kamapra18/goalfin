import { Fonts } from "@/theme/theme";
import { useAppTheme } from "@/theme/themeContext";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function AboutScreen() {
  const { colors } = useAppTheme();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.contentContainer}>
      {/* Logo atau Icon Aplikasi */}
      <View style={styles.headerSection}>
        <View
          style={[styles.iconContainer, { backgroundColor: colors.button }]}>
          <Ionicons name="wallet" size={60} color={colors.accent} />
        </View>
        <Text style={[styles.appName, { color: colors.text }]}>GoalFin</Text>
        <Text style={[styles.version, { color: colors.text, opacity: 0.6 }]}>
          Version 1.0.0
        </Text>
      </View>

      {/* Deskripsi */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.accent }]}>
          Tentang Aplikasi
        </Text>
        <Text style={[styles.description, { color: colors.text }]}>
          GoalFin adalah asisten keuangan pribadi yang dirancang untuk membantu
          Anda mencapai target finansial (Financial Goals) dengan lebih
          terstruktur dan mudah.
        </Text>
      </View>

      {/* Fitur Utama */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.accent }]}>
          Fitur Utama
        </Text>

        <View style={styles.featureItem}>
          <Ionicons name="checkmark-circle" size={20} color={colors.accent} />
          <Text style={[styles.featureText, { color: colors.text }]}>
            Pelacakan Tabungan Otomatis
          </Text>
        </View>

        <View style={styles.featureItem}>
          <Ionicons name="checkmark-circle" size={20} color={colors.accent} />
          <Text style={[styles.featureText, { color: colors.text }]}>
            Manajemen Anggaran Harian
          </Text>
        </View>

        <View style={styles.featureItem}>
          <Ionicons name="checkmark-circle" size={20} color={colors.accent} />
          <Text style={[styles.featureText, { color: colors.text }]}>
            Laporan Keuangan Visual
          </Text>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: colors.text, opacity: 0.5 }]}>
          © 2024 GoalFin Team. All Rights Reserved.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    alignItems: "center",
  },
  headerSection: {
    alignItems: "center",
    marginBottom: 30,
    marginTop: 20,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  appName: {
    fontSize: 28,
    fontFamily: Fonts.main,
    marginTop: 15,
  },
  version: {
    fontSize: 14,
    fontFamily: Fonts.sub,
  },
  section: {
    width: "100%",
    marginBottom: 25,
    paddingHorizontal: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: Fonts.main,
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    fontFamily: Fonts.sub,
    lineHeight: 22,
    textAlign: "justify",
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  featureText: {
    fontSize: 15,
    fontFamily: Fonts.sub,
    marginLeft: 10,
  },
  footer: {
    marginTop: 20,
    marginBottom: 10,
  },
  footerText: {
    fontSize: 12,
    fontFamily: Fonts.sub,
  },
});
