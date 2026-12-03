import { Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/src/ui";

const profileOptions = [
  { icon: "mail-outline", label: "Email addresses", detail: "Mailboxes you can access", path: "/profile/emails" },
  { icon: "create-outline", label: "Email signature", detail: "Set a signature for your messages", path: "/profile/signature" },
  { icon: "card-outline", label: "Subscription", detail: "View your current subscription", path: "/profile/subscription" },
  { icon: "shield-checkmark-outline", label: "Spam score", detail: "Review sending score and guidelines", path: "/profile/scores" },
  { icon: "eye-outline", label: "Email tracking", detail: "Manage open tracking preferences", path: "/profile/tracking" },
] as const;

// Renders the signed-in account overview and profile options.
export default function ProfileScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.canvas }} edges={["top"]}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 24 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
            <Pressable accessibilityLabel="Back to inbox" onPress={() => router.back()} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: "#fff", alignItems: "center", justifyContent: "center" }}>
              <Ionicons name="arrow-back" size={20} color={colors.ink} />
            </Pressable>
            <Text style={{ color: colors.ink, fontSize: 22, fontWeight: "800", letterSpacing: -0.6 }}>Profile</Text>
          </View>
        </View>
        <View style={{ alignItems: "center", paddingHorizontal: 24, paddingBottom: 26 }}>
          <View style={{ width: 88, height: 88, borderRadius: 30, backgroundColor: colors.softAccent, alignItems: "center", justifyContent: "center" }}>
            <Text style={{ color: colors.accent, fontSize: 34, fontWeight: "800" }}>K</Text>
          </View>
          <Text style={{ color: colors.ink, fontSize: 21, fontWeight: "800", marginTop: 15 }}>Kishor Neupane</Text>
          <Text style={{ color: colors.muted, fontSize: 14, marginTop: 5 }}>kishor@neupgroup.com</Text>
          <View style={{ marginTop: 17, borderRadius: 20, backgroundColor: "#fff", paddingHorizontal: 14, paddingVertical: 8, flexDirection: "row", alignItems: "center", gap: 7 }}>
            <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: "#35b77a" }} />
            <Text style={{ color: colors.ink, fontSize: 12, fontWeight: "700" }}>Mail account active</Text>
          </View>
        </View>
        <View style={{ flex: 1, backgroundColor: "#fff", borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: 20, paddingTop: 24, paddingBottom: 32 }}>
          <Text style={{ color: colors.ink, fontSize: 16, fontWeight: "800", marginBottom: 10 }}>Account</Text>
          {profileOptions.map((option) => (
            <Pressable key={option.label} onPress={() => router.push(option.path)} style={{ minHeight: 76, flexDirection: "row", alignItems: "center", gap: 14, borderBottomWidth: 1, borderBottomColor: colors.line }}>
              <View style={{ width: 42, height: 42, borderRadius: 15, backgroundColor: colors.canvas, alignItems: "center", justifyContent: "center" }}>
                <Ionicons name={option.icon} size={20} color={colors.ink} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ color: colors.ink, fontSize: 14, fontWeight: "700" }}>{option.label}</Text>
                <Text style={{ color: colors.muted, fontSize: 12, marginTop: 4 }}>{option.detail}</Text>
              </View>
              <Ionicons name="chevron-forward" size={17} color="#b9bec9" />
            </Pressable>
          ))}
          <Text style={{ color: colors.muted, fontSize: 12, textAlign: "center", marginTop: 28 }}>Neup Mail · Version 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
