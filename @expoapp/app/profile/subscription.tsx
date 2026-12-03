import { Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/src/ui";

// Shows subscription information available to the current app build.
export default function ProfileSubscriptionScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.canvas }} edges={["top"]}>
      <View style={{ padding: 20, flexDirection: "row", alignItems: "center", gap: 14 }}><Pressable accessibilityLabel="Back to profile" onPress={() => router.back()}><Ionicons name="arrow-back" size={22} color={colors.ink} /></Pressable><Text style={{ color: colors.ink, fontSize: 22, fontWeight: "800" }}>Subscription</Text></View>
      <ScrollView style={{ flex: 1, backgroundColor: "#fff", borderTopLeftRadius: 28, borderTopRightRadius: 28 }} contentContainerStyle={{ padding: 22 }}>
        <View style={{ padding: 20, borderRadius: 20, backgroundColor: colors.ink }}><Text style={{ color: "#cbd3e0", fontSize: 12, fontWeight: "700", textTransform: "uppercase", letterSpacing: 0.8 }}>Current plan</Text><Text style={{ color: "#fff", fontSize: 24, fontWeight: "800", marginTop: 10 }}>Plan unavailable</Text><Text style={{ color: "#d2d8e2", fontSize: 13, lineHeight: 19, marginTop: 8 }}>Subscription details are not connected to this app yet.</Text></View>
        <View style={{ marginTop: 18, padding: 16, borderRadius: 16, backgroundColor: colors.canvas, flexDirection: "row", gap: 12 }}><Ionicons name="information-circle-outline" size={20} color={colors.accent} /><Text style={{ flex: 1, color: colors.muted, fontSize: 13, lineHeight: 20 }}>Connect a subscription service to show your plan, billing period, and renewal details here.</Text></View>
      </ScrollView>
    </SafeAreaView>
  );
}
