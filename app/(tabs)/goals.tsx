import { FAB } from "@/components/FAB";
import { ModalFormGoal } from "@/components/modalFormGoal";
import { useGoals } from "@/hooks/useGoals"; // Gabungkan import
import { Fonts } from "@/theme/theme";
import { useAppTheme } from "@/theme/themeContext";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";

import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Goals() {
  const { colors, theme } = useAppTheme();
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);
  const { user } = useAuth();

  const userId = user?.id;

  const {
    goals,
    loading,
    refetch,
    addGoal: createGoal,
  } = useGoals({
    userId: userId ?? "",
    includeCompleted: true,
    enabled: !!userId,
  });

  const handleSubmitGoals = async (data: {
    title: string;
    target_amount: number;
  }) => {
    try {
      const payload = {
        name: data.title,
        target_amount: data.target_amount,
      };

      const result = await createGoal(payload);

      if (result?.error) throw new Error(result.error);

      setModalVisible(false);
      refetch();
    } catch (err: any) {
      Alert.alert("Error", err.message || "Gagal menyimpan");
    }
  };
  if (!user) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  const formatRupiah = (number: number) => {
    return "Rp" + number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  const renderGoalItem = ({ item }: { item: any }) => {
    const current = item.current_amount || 0;
    const target = item.target_amount || 1;
    const progress = current / target;
    const percentage = Math.round(progress * 100);

    return (
      <TouchableOpacity
        activeOpacity={0.7}
        style={[
          styles.goalCard,
          { backgroundColor: theme === "dark" ? "#1E1E1E" : colors.secondary },
        ]}
        onPress={() =>
          router.push({
            pathname: "/(tabs)/goal/[id]",
            params: { id: item.id },
          } as any)
        }>
        <View style={styles.cardHeader}>
          <Text style={[styles.goalTitle, { color: colors.text }]}>
            {item.name}
          </Text>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={colors.text}
            style={{ opacity: 0.3 }}
          />
        </View>

        <View style={styles.progressContainer}>
          <View style={styles.progressBarBg}>
            <View
              style={[
                styles.progressBarFill,
                {
                  width: `${Math.min(percentage, 100)}%`,
                  backgroundColor: colors.accent,
                },
              ]}
            />
          </View>
          <Text style={[styles.percentText, { color: colors.accent }]}>
            {percentage}%
          </Text>
        </View>

        <View style={styles.footerRow}>
          <View>
            <Text style={styles.label}>Terkumpul</Text>
            <Text style={[styles.amount, { color: colors.text }]}>
              {formatRupiah(item.current_amount)}
            </Text>
          </View>
          <View style={{ alignItems: "flex-end" }}>
            <Text style={styles.label}>Target</Text>
            <Text style={[styles.targetAmount, { color: colors.text }]}>
              {formatRupiah(item.target_amount)}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          My Goals
        </Text>
        <Text style={[styles.headerSub, { color: colors.text }]}>
          Pantau target finansialmu
        </Text>
      </View>

      {loading ? (
        <ActivityIndicator
          size="large"
          color={colors.primary}
          style={{ flex: 1 }}
        />
      ) : (
        <FlatList
          data={goals}
          keyExtractor={(item) => item.id}
          renderItem={renderGoalItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons
                name="flag-outline"
                size={60}
                color={colors.text}
                style={{ opacity: 0.2, marginBottom: 10 }}
              />
              <Text style={[styles.emptyText, { color: colors.text }]}>
                Belum ada goal dibuat
              </Text>
            </View>
          }
        />
      )}

      {/* FAB untuk membuka Modal */}
      <FAB onPress={() => setModalVisible(true)} />

      {/* Modal Form Tambah Goal */}
      <ModalFormGoal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSubmit={handleSubmitGoals}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingTop: 60, marginBottom: 20 },
  headerTitle: { fontSize: 28, fontFamily: Fonts.main },
  headerSub: { fontSize: 14, fontFamily: Fonts.sub, opacity: 0.6 },
  listContent: { paddingHorizontal: 20, paddingBottom: 100 },
  goalCard: {
    padding: 20,
    borderRadius: 20,
    marginBottom: 15,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  goalTitle: { fontSize: 18, fontFamily: Fonts.main },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  progressBarBg: {
    flex: 1,
    height: 10,
    backgroundColor: "#E0E0E0",
    borderRadius: 5,
    overflow: "hidden",
  },
  progressBarFill: { height: "100%", borderRadius: 5 },
  percentText: {
    marginLeft: 10,
    fontSize: 14,
    fontFamily: Fonts.main,
    width: 40,
  },
  footerRow: { flexDirection: "row", justifyContent: "space-between" },
  label: {
    fontSize: 12,
    color: "#888",
    fontFamily: Fonts.sub,
    marginBottom: 2,
  },
  amount: { fontSize: 15, fontFamily: Fonts.main },
  targetAmount: { fontSize: 15, fontFamily: Fonts.main, opacity: 0.6 },
  emptyState: { alignItems: "center", marginTop: 100 },
  emptyText: { fontFamily: Fonts.sub, opacity: 0.5 },
});
