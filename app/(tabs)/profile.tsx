import { ModalEditProfile } from "@/components/modalEditProfile";
import { useAuth } from "@/hooks/useAuth";
import { useAppTheme } from "@/theme/themeContext";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Profile() {
  const { user, signOut } = useAuth();
  const { colors } = useAppTheme();

  // Ambil data dari metadata Supabase
  const userName = user?.user_metadata?.name || "User";
  const userEmail = user?.email || "No Email";
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleLogout = () => {
    Alert.alert("Logout", "Apakah Anda yakin ingin keluar?", [
      { text: "Batal", style: "cancel" },
      {
        text: "Keluar",
        style: "destructive",
        onPress: async () => await signOut(),
      },
    ]);
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}>
      {/* Header Profile */}
      <View style={styles.header}>
        <View style={[styles.avatarContainer, { borderColor: colors.accent }]}>
          <Image
            source={{
              uri: `https://ui-avatars.com/api/?name=${userName}&background=3399FF&color=fff`,
            }}
            style={styles.avatar}
          />
          <TouchableOpacity
            style={[styles.editBadge, { backgroundColor: colors.accent }]}>
            <Ionicons name="camera" size={16} color="white" />
          </TouchableOpacity>
        </View>

        <Text style={[styles.name, { color: colors.text }]}>{userName}</Text>
        <Text style={[styles.email, { color: colors.text }]}>{userEmail}</Text>
      </View>

      {/* Stats Section Sederhana */}
      <View style={[styles.statsRow, { backgroundColor: colors.third }]}>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: colors.accent }]}>
            Active
          </Text>
          <Text style={[styles.statLabel, { color: colors.text }]}>Status</Text>
        </View>
        <View
          style={[styles.statDivider, { backgroundColor: colors.background }]}
        />
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: colors.accent }]}>User</Text>
          <Text style={[styles.statLabel, { color: colors.text }]}>Role</Text>
        </View>
      </View>

      {/* Menu Options */}
      <View style={styles.menuContainer}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Pengaturan Akun
        </Text>

        <ProfileMenu
          style={{ BackgroundColor: colors.third }}
          icon="person-outline"
          label="Edit Profil"
          onPress={() => setIsModalVisible(true)}
          colors={colors}
        />

        {/* Tombol Keluar Akun Langsung */}
        <TouchableOpacity
          style={[styles.logoutBtn, { backgroundColor: colors.third }]}
          onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={22} color="#FF4444" />
          <Text style={styles.logoutText}>Keluar Akun</Text>
        </TouchableOpacity>

        <ModalEditProfile
          isVisible={isModalVisible}
          onClose={() => setIsModalVisible(false)}
          currentName={userName}
          colors={colors}
          onSuccess={() => {
            // Logika refresh data jika diperlukan,
            // tapi Supabase Auth biasanya update otomatis di context
          }}
        />
      </View>

      <Text style={styles.version}>GoalFin v1.0.0</Text>
    </ScrollView>
  );
}

const ProfileMenu = ({ icon, label, onPress, colors }: any) => (
  <TouchableOpacity
    style={[styles.menuItem, { backgroundColor: colors.secondary }]}
    onPress={onPress}>
    <View style={styles.menuLeft}>
      <Ionicons name={icon} size={22} color={colors.accent} />
      <Text style={[styles.menuLabel, { color: colors.text }]}>{label}</Text>
    </View>
    <Ionicons
      name="chevron-forward"
      size={18}
      color={colors.text}
      style={{ opacity: 0.3 }}
    />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingBottom: 40 },
  header: { alignItems: "center", paddingTop: 60, paddingBottom: 30 },
  avatarContainer: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    padding: 5,
    marginBottom: 15,
    position: "relative",
  },
  avatar: { width: "100%", height: "100%", borderRadius: 50 },
  editBadge: {
    position: "absolute",
    bottom: 0,
    right: 5,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "white",
  },
  name: { fontSize: 24, fontWeight: "bold" },
  email: { fontSize: 14, opacity: 0.6, marginTop: 4 },
  statsRow: {
    flexDirection: "row",
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 20,
    justifyContent: "space-around",
    elevation: 2,
  },
  statItem: { alignItems: "center" },
  statValue: { fontSize: 16, fontWeight: "600" },
  statLabel: { fontSize: 12, opacity: 0.6 },
  statDivider: { width: 1, height: "100%" },
  menuContainer: { marginTop: 30, paddingHorizontal: 20 },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 15,
    marginLeft: 5,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderRadius: 15,
    marginBottom: 10,
  },
  menuLeft: { flexDirection: "row", alignItems: "center" },
  menuLabel: { marginLeft: 15, fontSize: 15 },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    borderRadius: 15,
    marginTop: 10,
  },
  logoutText: {
    marginLeft: 10,
    color: "#FF4444",
    fontSize: 15,
    fontWeight: "bold",
  },
  version: {
    textAlign: "center",
    marginTop: 30,
    fontSize: 12,
    color: "#888",
  },
});
