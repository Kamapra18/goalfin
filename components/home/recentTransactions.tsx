import { Fonts } from "@/theme/theme";
import { useAppTheme } from "@/theme/themeContext";
import { Transaction } from "@/types/type";
import { Ionicons } from "@expo/vector-icons";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface Props {
  transactions: Transaction[];
  loading: boolean;
}

export function RecentTransactions({ transactions, loading }: Props) {
  const { colors, theme } = useAppTheme();
  const formatRupiah = (num: number) => "Rp" + num.toLocaleString("id-ID");

  return (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Transaksi Terbaru
      </Text>
      <View style={{ marginTop: 10 }}>
        {loading ? (
          <ActivityIndicator color={colors.primary} style={{ margin: 20 }} />
        ) : (
          transactions.map((item) => (
            <View
              key={item.id}
              style={[
                styles.item,
                {
                  backgroundColor:
                    theme === "dark" ? "#1E1E1E" : colors.secondary,
                },
              ]}>
              <View
                style={[
                  styles.iconBox,
                  {
                    backgroundColor: item.category?.color || colors.background,
                  },
                ]}>
                <Ionicons
                  name={(item.category?.icon as any) || "receipt-outline"}
                  size={24}
                  color="#FFF"
                />
              </View>
              <View style={{ flex: 1, marginLeft: 15 }}>
                <Text style={[styles.transTitle, { color: colors.text }]}>
                  {item.note || item.category?.name}
                </Text>
                <Text style={styles.transDate}>
                  {new Date(item.date).toLocaleDateString()}
                </Text>
              </View>
              <Text
                style={[
                  styles.transAmount,
                  { color: item.type === "income" ? "#2ECC40" : colors.text },
                ]}>
                {item.type === "expense" ? "-" : "+"}{" "}
                {formatRupiah(item.amount)}
              </Text>
            </View>
          ))
        )}
      </View>
      <TouchableOpacity style={styles.viewAll}>
        <Text style={{ fontFamily: Fonts.sub, color: colors.accent }}>
          Lihat Semua
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 25, paddingHorizontal: 20 },
  sectionTitle: { fontFamily: Fonts.main, fontSize: 18 },
  item: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    elevation: 1,
  },
  iconBox: {
    width: 45,
    height: 45,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  transTitle: { fontFamily: Fonts.main, fontSize: 14 },
  transDate: { fontFamily: Fonts.sub, fontSize: 11, color: "#888" },
  transAmount: { fontFamily: Fonts.main, fontSize: 14 },
  viewAll: { alignItems: "center", marginTop: 15 },
});
