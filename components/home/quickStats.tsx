import { useAuth } from "@/hooks/useAuth";
import { useTransactions } from "@/hooks/useTransactions";
import { Fonts } from "@/theme/theme";
import { useAppTheme } from "@/theme/themeContext";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export function QuickStats() {
  const { colors } = useAppTheme();
  const { user } = useAuth();

  const userId = user?.id ?? "";

  // ⚠️ Hook HARUS tetap dipanggil
  const { transactions, loading } = useTransactions({
    userId,
    enabled: !!userId, // ← ini kuncinya
  });

  // Kalau user belum login, jangan render apa-apa
  if (!userId) {
    return null;
  }

  const calculateStats = () => {
    let income = 0;
    let expense = 0;

    transactions.forEach((t) => {
      if (t.type === "income") {
        income += t.amount;
      } else {
        expense += t.amount;
      }
    });

    const total = income + expense;

    return {
      expenseRatio: total ? Math.round((expense / total) * 100) : 0,
      incomeRatio: total ? Math.round((income / total) * 100) : 0,
    };
  };

  const { expenseRatio, incomeRatio } = calculateStats();

  if (loading) {
    return (
      <View style={styles.section}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Quick Stats
      </Text>

      <View style={styles.row}>
        <View
          style={[
            styles.chartCard,
            {
              backgroundColor: colors.third,
            },
          ]}>
          <Text style={[styles.chartTitle, { color: colors.text }]}>
            Pengeluaran
          </Text>
          <View style={[styles.donut, { borderColor: colors.accent }]} />
          <Text style={[styles.chartCenterText, { color: colors.text }]}>
            {expenseRatio}%
          </Text>
        </View>

        <View
          style={[
            styles.chartCard,
            {
              backgroundColor: colors.third,
            },
          ]}>
          <Text style={[styles.chartTitle, { color: colors.text }]}>
            Pemasukan
          </Text>
          <View style={[styles.donut, { borderColor: "#2ECC40" }]} />
          <Text style={[styles.chartCenterText, { color: colors.text }]}>
            {incomeRatio}%
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 25, paddingHorizontal: 20 },
  sectionTitle: { fontFamily: Fonts.main, fontSize: 18 },
  row: { flexDirection: "row", justifyContent: "space-between", marginTop: 10 },
  chartCard: {
    width: "48%",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
  },
  chartTitle: { fontFamily: Fonts.sub, fontSize: 12, marginBottom: 10 },
  donut: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 10,
    borderLeftColor: "transparent",
    borderBottomColor: "transparent",
    transform: [{ rotate: "45deg" }],
    marginBottom: -50,
    opacity: 0.8,
  },
  chartCenterText: {
    fontFamily: Fonts.main,
    fontSize: 16,
    marginBottom: 25,
  },
});
