import { ModalFormTransaction } from "@/components/modalForm";
import { useAuth } from "@/hooks/useAuth";
import { useGoals } from "@/hooks/useGoals";
import { useTransactions } from "@/hooks/useTransactions";
import { useAppTheme } from "@/theme/themeContext";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function DetailGoal() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { colors, theme } = useAppTheme();
  const [modalVisible, setModalVisible] = useState(false);

  const { user } = useAuth();
  // Gunakan optional chaining dan fallback string kosong untuk menghindari error tipe data
  const userId = user?.id || "";

  const {
    goals,
    loading: loadingGoal,
    refetch: refetchGoal,
    deleteGoal,
  } = useGoals({ userId });

  const currentGoal = goals.find((g) => g.id === id);

  const {
    transactions,
    addTransaction,
    refetch: refetchTrans,
  } = useTransactions({ userId });

  const goalTransactions = transactions.filter((t) => t.goal_id === id);

  const handleDelete = () => {
    Alert.alert("Hapus Goal", "Apakah Anda yakin ingin menghapus target ini?", [
      { text: "Batal", style: "cancel" },
      {
        text: "Hapus",
        style: "destructive",
        onPress: async () => {
          try {
            const result = await deleteGoal(id as string);
            if (result?.error) throw new Error(result.error);
            router.back();
          } catch (err: any) {
            Alert.alert("Error", err.message || "Gagal menghapus goal");
          }
        },
      },
    ]);
  };

  // Pastikan userId sudah ada sebelum merender konten
  if (!userId || loadingGoal || !currentGoal) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.background, justifyContent: "center" },
        ]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  const progress = currentGoal.current_amount / currentGoal.target_amount;
  const percentage = Math.round(progress * 100);

  const handleAddSaving = async (data: any) => {
    const result = await addTransaction({
      ...data,
      goal_id: id,
      user_id: userId,
    });
    if (!result?.error) {
      refetchGoal();
      refetchTrans();
      setModalVisible(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          Detail Goal
        </Text>
        <TouchableOpacity onPress={handleDelete}>
          <Ionicons name="trash-outline" size={24} color="#FF4444" />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20 }}>
        <View
          style={[
            styles.mainCard,
            {
              backgroundColor: theme === "dark" ? "#1E1E1E" : colors.secondary,
            },
          ]}>
          <Text style={[styles.goalName, { color: colors.text }]}>
            {currentGoal.name}
          </Text>
          <Text style={[styles.percentLabel, { color: colors.accent }]}>
            {percentage}% Tercapai
          </Text>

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

          <View style={styles.statsRow}>
            <View>
              <Text style={styles.statLabel}>Terkumpul</Text>
              <Text style={[styles.statValue, { color: colors.text }]}>
                Rp{currentGoal.current_amount.toLocaleString("id-ID")}
              </Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.statLabel}>Target</Text>
              <Text style={[styles.statValue, { color: colors.text }]}>
                Rp{currentGoal.target_amount.toLocaleString("id-ID")}
              </Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.addBtn, { backgroundColor: colors.primary }]}
          onPress={() => setModalVisible(true)}>
          <Ionicons name="add-circle-outline" size={22} color="#FFF" />
          <Text style={styles.addBtnText}>Tambah Tabungan</Text>
        </TouchableOpacity>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Riwayat Tabungan
        </Text>

        {goalTransactions.length === 0 ? (
          <Text style={styles.emptyText}>Belum ada riwayat tabungan.</Text>
        ) : (
          goalTransactions.map((t) => (
            <View key={t.id} style={styles.historyItem}>
              <View
                style={[
                  styles.iconBox,
                  { backgroundColor: colors.background },
                ]}>
                <Ionicons
                  name="wallet-outline"
                  size={20}
                  color={colors.primary}
                />
              </View>
              <View style={{ flex: 1, marginLeft: 15 }}>
                <Text style={[styles.historyNote, { color: colors.text }]}>
                  {t.note || "Tanpa catatan"}
                </Text>
                <Text style={styles.historyDate}>{t.date}</Text>
              </View>
              <Text style={[styles.historyAmount, { color: "#10B981" }]}>
                + Rp{t.amount.toLocaleString("id-ID")}
              </Text>
            </View>
          ))
        )}
      </ScrollView>

      <ModalFormTransaction
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSubmit={handleAddSaving}
        userId={userId}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 10,
  },
  headerTitle: { fontSize: 18, fontWeight: "bold" }, // Font dihapus
  mainCard: { padding: 25, borderRadius: 25, marginBottom: 20 },
  goalName: { fontSize: 22, fontWeight: "bold" }, // Font dihapus
  percentLabel: { fontSize: 16, fontWeight: "bold", marginVertical: 10 }, // Font dihapus
  progressBarBg: {
    height: 12,
    backgroundColor: "#E0E0E0",
    borderRadius: 6,
    marginBottom: 20,
  },
  progressBarFill: { height: "100%", borderRadius: 6 },
  statsRow: { flexDirection: "row", justifyContent: "space-between" },
  statLabel: { fontSize: 12, color: "#888" },
  statValue: { fontSize: 16, fontWeight: "bold", marginTop: 4 }, // Font dihapus
  addBtn: {
    flexDirection: "row",
    padding: 18,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
    gap: 10,
  },
  addBtnText: { color: "#FFF", fontWeight: "bold", fontSize: 16 }, // Font dihapus
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 15 }, // Font dihapus
  historyItem: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  iconBox: {
    width: 45,
    height: 45,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  historyNote: { fontSize: 15, fontWeight: "bold" }, // Font dihapus
  historyDate: { fontSize: 12, color: "#888" },
  historyAmount: { fontSize: 15, fontWeight: "bold" }, // Font dihapus
  emptyText: {
    color: "#888",
    textAlign: "center",
    marginTop: 20,
  },
});
