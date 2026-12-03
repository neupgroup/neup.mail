import { Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/src/ui";

const guidelines = ["Send only to people who agreed to receive your email.", "Use a clear subject that matches the message content.", "Keep your sender name and sending domain consistent.", "Include a working way for recipients to unsubscribe from bulk mail."];

// Explains spam score status and practical steps for healthier email delivery.
export default function ProfileScoresScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.canvas }} edges={["top"]}>
      <View style={{ padding: 20, flexDirection: "row", alignItems: "center", gap: 14 }}><Pressable accessibilityLabel="Back to profile" onPress={() => router.back()}><Ionicons name="arrow-back" size={22} color={colors.ink} /></Pressable><Text style={{ color: colors.ink, fontSize: 22, fontWeight: "800" }}>Spam score</Text></View>
      <ScrollView style={{ flex: 1, backgroundColor: "#fff", borderTopLeftRadius: 28, borderTopRightRadius: 28 }} contentContainerStyle={{ padding: 22 }}>
        <View style={{ alignItems: "center", padding: 22, borderRadius: 20, backgroundColor: colors.canvas }}><View style={{ width: 58, height: 58, borderRadius: 20, backgroundColor: "#fff", alignItems: "center", justifyContent: "center" }}><Ionicons name="analytics-outline" size={27} color={colors.accent} /></View><Text style={{ color: colors.ink, fontSize: 17, fontWeight: "800", marginTop: 14 }}>No score available</Text><Text style={{ color: colors.muted, fontSize: 13, textAlign: "center", lineHeight: 19, marginTop: 6 }}>Sent mail scoring is not connected yet, so there is no score to display.</Text></View>
        <Text style={{ color: colors.ink, fontSize: 16, fontWeight: "800", marginTop: 26, marginBottom: 8 }}>Sending guidelines</Text>
        {guidelines.map((guideline) => <View key={guideline} style={{ flexDirection: "row", gap: 11, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: colors.line }}><Ionicons name="checkmark-circle-outline" size={19} color="#35a876" /><Text style={{ flex: 1, color: colors.muted, fontSize: 13, lineHeight: 20 }}>{guideline}</Text></View>)}
      </ScrollView>
    </SafeAreaView>
  );
}
