import { useGoals } from "@/hooks/useGoals";
import { supabase } from "@/lib/supabase";
import { Fonts } from "@/theme/theme";
import { useAppTheme } from "@/theme/themeContext";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export function GoalsSummary() {
  const { colors } = useAppTheme();
  const [userId, setUserId] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // 🔹 Ambil user login
  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      if (data?.user) {
        setUserId(data.user.id);
      }
      setAuthLoading(false);
    };

    getUser();
  }, []);

  // 🔹 Fetch goals (hook tetap dipanggil di level atas)
  const { goals, loading } = useGoals({
    userId: userId ?? "",
    includeCompleted: true,
  });

  const formatRupiah = (num: number) => "Rp" + num.toLocaleString("id-ID");

  // 🔒 Guard sebelum auth siap
  if (authLoading || !userId) {
    return (
      <View style={styles.section}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Goals Summary
      </Text>

      {loading ? (
        <ActivityIndicator
          size="small"
          color={colors.primary}
          style={{ marginTop: 20 }}
        />
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginTop: 10 }}>
          {goals.length === 0 ? (
            <Text style={[styles.emptyText, { color: colors.text }]}>
              Belum ada target dibuat.
            </Text>
          ) : (
            goals.map((item) => {
              const current = item.current_amount || 0;
              const target = item.target_amount || 1;
              const percentage = Math.min(
                Math.round((current / target) * 100),
                100
              );

              return (
                <Pressable
                  key={item.id}
                  onPress={() =>
                    router.push({
                      pathname: "/(tabs)/goal/[id]",
                      params: { id: item.id },
                    })
                  }>
                  <View
                    style={[
                      styles.goalCard,
                      { backgroundColor: colors.secondary },
                    ]}>
                    <View style={styles.goalHeader}>
                      <Text
                        numberOfLines={1}
                        style={[styles.goalTitle, { color: colors.text }]}>
                        {item.name}
                      </Text>
                      <Text
                        style={{
                          fontSize: 12,
                          fontFamily: Fonts.main,
                          color: colors.accent,
                        }}>
                        {percentage}%
                      </Text>
                    </View>

                    <View style={styles.progressBarBg}>
                      <View
                        style={[
                          styles.progressBarFill,
                          {
                            width: `${percentage}%`,
                            backgroundColor: colors.accent,
                          },
                        ]}
                      />
                    </View>

                    <View style={styles.amountRow}>
                      <Text style={styles.goalAmount}>
                        {formatRupiah(current)}
                      </Text>
                      <Text style={styles.goalTarget}>
                        / {formatRupiah(target)}
                      </Text>
                    </View>
                  </View>
                </Pressable>
              );
            })
          )}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 25, paddingHorizontal: 20 },
  sectionTitle: { fontFamily: Fonts.main, fontSize: 18 },
  goalCard: {
    width: 170,
    padding: 15,
    borderRadius: 20,
    marginRight: 15,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  goalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  goalTitle: {
    fontFamily: Fonts.main,
    fontSize: 14,
    flex: 1,
    marginRight: 5,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: "#E0E0E0",
    borderRadius: 3,
    marginBottom: 8,
    overflow: "hidden",
  },
  progressBarFill: { height: "100%", borderRadius: 3 },
  amountRow: { marginTop: 4 },
  goalAmount: {
    fontSize: 10,
    fontFamily: Fonts.main,
    color: "#888",
  },
  goalTarget: {
    fontSize: 9,
    fontFamily: Fonts.sub,
    color: "#AAA",
    marginTop: 2,
  },
  emptyText: {
    fontFamily: Fonts.sub,
    fontSize: 12,
    opacity: 0.5,
    marginTop: 10,
  },
});
