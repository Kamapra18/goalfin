import { FAB } from "@/components/FAB";
import { ModalFormTransaction } from "@/components/modalForm";
import { useAuth } from "@/hooks/useAuth";
import { useTransactions } from "@/hooks/useTransactions";
import { useAppTheme } from "@/theme/themeContext";
import { useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { BalanceCard } from "@/components/home/balanceCard";
import { GoalsSummary } from "@/components/home/goalsSummary";
import { HomeHeader } from "@/components/home/header";
import { QuickStats } from "@/components/home/quickStats";
import { RecentTransactions } from "@/components/home/recentTransactions";

export default function Index() {
  const { colors } = useAppTheme();
  const { user, loading: authLoading } = useAuth();
  const [modalVisible, setModalVisible] = useState(false);

  const { transactions, loading, addTransaction } = useTransactions({
    userId: user?.id || "",
    limit: 5,
  });

  const handleSubmitTransaction = async (data: any) => {
    try {
      const result = await addTransaction(data);
      if (result.error) throw new Error(result.error);
      setModalVisible(false);
    } catch (err) {
      console.error(err);
    }
  };

  if (authLoading || !user) {
    return (
      <View
        style={[
          styles.container,
          styles.center,
          { backgroundColor: colors.background },
        ]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={{ color: colors.text, marginTop: 10 }}>Loading...</Text>
      </View>
    );
  }

  const userName =
    user.user_metadata?.name || user.email?.split("@")[0] || "User";

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}>
        <HomeHeader name={userName} />

        <BalanceCard transactions={transactions} />

        <QuickStats />

        <GoalsSummary />

        <RecentTransactions transactions={transactions} loading={loading} />
      </ScrollView>

      <FAB onPress={() => setModalVisible(true)} />

      <ModalFormTransaction
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSubmit={handleSubmitTransaction}
        userId={user.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: {
    justifyContent: "center",
    alignItems: "center",
  },
});
