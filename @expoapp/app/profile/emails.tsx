import { Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/src/ui";

const accessibleEmails = ["kishor@neup.com"];

// Displays mailbox addresses available in the current mobile account.
export default function ProfileEmailsScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.canvas }} edges={["top"]}>
      <View style={{ padding: 20, flexDirection: "row", alignItems: "center", gap: 14 }}>
        <Pressable accessibilityLabel="Back to profile" onPress={() => router.back()}><Ionicons name="arrow-back" size={22} color={colors.ink} /></Pressable>
        <Text style={{ color: colors.ink, fontSize: 22, fontWeight: "800" }}>Email addresses</Text>
      </View>
      <ScrollView style={{ flex: 1, backgroundColor: "#fff", borderTopLeftRadius: 28, borderTopRightRadius: 28 }} contentContainerStyle={{ padding: 22 }}>
        <Text style={{ color: colors.muted, fontSize: 13, lineHeight: 20, marginBottom: 16 }}>These are the mailboxes currently configured in this app.</Text>
        {accessibleEmails.map((email) => <View key={email} style={{ minHeight: 68, flexDirection: "row", alignItems: "center", gap: 13, borderBottomWidth: 1, borderBottomColor: colors.line }}><View style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: colors.softAccent, alignItems: "center", justifyContent: "center" }}><Ionicons name="mail" size={18} color={colors.accent} /></View><View style={{ flex: 1 }}><Text style={{ color: colors.ink, fontSize: 14, fontWeight: "700" }}>{email}</Text><Text style={{ color: colors.muted, fontSize: 12, marginTop: 4 }}>Default sending address</Text></View><Ionicons name="checkmark-circle" size={19} color="#35b77a" /></View>)}
      </ScrollView>
    </SafeAreaView>
  );
}
