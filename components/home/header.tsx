import { useAuth } from "@/hooks/useAuth";
import { Fonts } from "@/theme/theme";
import { useAppTheme } from "@/theme/themeContext";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export function HomeHeader({ name }: { name: string }) {
  const { colors } = useAppTheme();
  const router = useRouter();
  const { signOut } = useAuth();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Yakin ingin keluar dari akun?",
      [
        { text: "Batal", style: "cancel" },
        { text: "Logout", style: "destructive", onPress: signOut },
      ],
      { cancelable: true }
    );
  };

  return (
    <Pressable style={styles.wrapper} onPress={() => setOpen(false)}>
      {/* Header */}
      <View style={styles.header}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <Text style={styles.avatarText}>
              {name.substring(0, 2).toUpperCase()}
            </Text>
          </View>

          <View style={{ marginLeft: 12 }}>
            <Text style={[styles.greeting, { color: colors.text }]}>
              Halo, {name}!
            </Text>
            <Text style={[styles.subGreeting, { color: colors.text }]}>
              Selamat datang kembali
            </Text>
          </View>
        </View>

        {/* Three dots */}
        <TouchableOpacity onPress={() => setOpen(!open)}>
          <Text style={[styles.dots, { color: colors.text }]}>⋮</Text>
        </TouchableOpacity>
      </View>

      {/* Dropdown */}
      {open && (
        <View style={[styles.menu, { backgroundColor: colors.secondary }]}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => router.push("/(tabs)/profile")}>
            <Text style={[styles.menuText, { color: colors.text }]}>
              Profil
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
            <Text style={[styles.menuText, { color: "#FF4136" }]}>Logout</Text>
          </TouchableOpacity>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "relative",
    zIndex: 10,
  },
  header: {
    padding: 20,
    paddingTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#FFF",
    fontFamily: Fonts.main,
    fontSize: 18,
  },
  greeting: {
    fontFamily: Fonts.main,
    fontSize: 18,
  },
  subGreeting: {
    fontFamily: Fonts.sub,
    fontSize: 12,
    opacity: 0.6,
  },
  dots: {
    fontSize: 22,
    paddingHorizontal: 8,
  },
  menu: {
    position: "absolute",
    top: 60,
    right: 16,
    borderRadius: 12,
    paddingVertical: 6,
    elevation: 6,
    zIndex: 20,
  },
  menuItem: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    zIndex: 20,
  },
  menuText: {
    fontFamily: Fonts.main,
    fontSize: 14,
  },
});
