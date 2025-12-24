import { Fonts } from "@/theme/theme";
import { useAppTheme } from "@/theme/themeContext";
import { Transaction } from "@/types/type";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

export function BalanceCard({ transactions }: { transactions: Transaction[] }) {
  const { colors } = useAppTheme();

  const formatRupiah = (num: number) => "Rp" + num.toLocaleString("id-ID");

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  return (
    <View style={[styles.card, { backgroundColor: colors.third }]}>
      <View style={styles.cardHeader}>
        <Text style={[styles.cardTitle, { color: colors.text }]}>Saldo</Text>
        <Ionicons name="wallet-outline" size={20} color={colors.accent} />
      </View>

      <Text style={[styles.balanceText, { color: colors.accent }]}>
        {formatRupiah(balance)}
      </Text>

      <View style={[styles.divider, { backgroundColor: colors.screen }]} />

      <View style={styles.statsRow}>
        <View>
          <Text style={styles.statsLabel}>Pemasukan</Text>
          <Text style={[styles.statsValue, { color: "#2ECC40" }]}>
            {formatRupiah(totalIncome)}
          </Text>
        </View>

        <View style={{ alignItems: "flex-end" }}>
          <Text style={styles.statsLabel}>Pengeluaran</Text>
          <Text style={[styles.statsValue, { color: "#FF4136" }]}>
            {formatRupiah(totalExpense)}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 20,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  cardTitle: {
    fontFamily: Fonts.sub,
    fontSize: 14,
    opacity: 0.8,
  },
  balanceText: {
    fontFamily: Fonts.main,
    fontSize: 32,
    marginVertical: 10,
  },
  divider: {
    height: 1,
    marginVertical: 15,
    opacity: 0.4,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  statsLabel: {
    fontFamily: Fonts.sub,
    fontSize: 12,
    color: "#888",
    marginBottom: 4,
  },
  statsValue: {
    fontFamily: Fonts.main,
    fontSize: 16,
  },
});
