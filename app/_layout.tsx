import { AuthProvider, useAuth } from "@/hooks/useAuth";
import { ThemeProvider, useAppTheme } from "@/theme/themeContext";
import { Ionicons } from "@expo/vector-icons";
import Airbridge from "airbridge-react-native-sdk";
import * as Linking from "expo-linking";
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { StatusBar, TouchableOpacity, View } from "react-native";

function RootLayoutNav() {
  const { user, loading } = useAuth();
  const { theme, colors, toggleTheme } = useAppTheme();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    const handleDeepLink = (event: { url: string }) => {
      let data = Linking.parse(event.url);
      console.log("Deep link received:", data);

      if (data.path) {
        // Expo Router uses the path for internal navigation
        router.push(`/${data.path}` as any);
      }
    };

    const subscription = Linking.addEventListener("url", handleDeepLink);

    // Also check for initial URL if app was closed
    Linking.getInitialURL().then((url) => {
      if (url) {
        let data = Linking.parse(url);
        if (data.path) {
          router.push(`/${data.path}` as any);
        }
      }
    });

    return () => {
      subscription.remove();
    };
  }, [router]);

  useEffect(() => {
    if (Airbridge && (Airbridge as any).init) {
      (Airbridge as any).init("goalfin", "0fdaac4f4e104d07a95afd144a97791e");
    } else {
      console.log("Airbridge is not available");
    }
  }, []);

  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0]?.startsWith("(auth)");

    if (!user && !inAuthGroup) {
      router.replace("/(auth)/login");
    } else if (user && inAuthGroup) {
      router.replace("/(tabs)");
    }
  }, [user, loading, segments, router]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar
        barStyle={theme === "dark" ? "light-content" : "dark-content"}
        backgroundColor={colors.primary}
      />

      <Stack
        screenOptions={{
          headerShown: true,
          headerTitle: "GoalFin",
          headerStyle: { backgroundColor: colors.primary },
          headerTintColor: colors.screen,
          headerTitleAlign: "center",
          headerTitleStyle: { fontWeight: "bold" },
          contentStyle: { backgroundColor: colors.background },
          headerRight: () => (
            <TouchableOpacity onPress={toggleTheme} style={{ marginRight: 15 }}>
              <Ionicons
                name={theme === "dark" ? "moon" : "sunny"}
                size={22}
                color={colors.screen}
              />
            </TouchableOpacity>
          ),
        }}>
        {/* auth */}
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />

        {/* main tabs */}
        <Stack.Screen name="(tabs)" options={{ headerShown: true }} />
      </Stack>
    </View>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <RootLayoutNav />
      </AuthProvider>
    </ThemeProvider>
  );
}
