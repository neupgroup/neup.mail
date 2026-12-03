import { Pressable, ScrollView, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { Avatar, colors, initials } from "@/src/ui";
import { useMail } from "@/src/mail-context";

// Renders the sender account associated with a mail address.
export default function AccountScreen() {
  const { mail } = useLocalSearchParams<{ mail?: string }>();
  const { messages } = useMail();
  const email = Array.isArray(mail) ? mail[0] : mail;
  const senderMessages = messages.filter((message) => message.email.toLowerCase() === email?.toLowerCase());
  const sender = senderMessages[0];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.canvas }} edges={["top"]}>
      <View style={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 24, flexDirection: "row", alignItems: "center", gap: 14 }}>
        <Pressable accessibilityLabel="Go back" onPress={() => router.back()} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: "#fff", alignItems: "center", justifyContent: "center" }}>
          <Ionicons name="arrow-back" size={20} color={colors.ink} />
        </Pressable>
        <Text style={{ color: colors.ink, fontSize: 22, fontWeight: "800", letterSpacing: -0.6 }}>Account</Text>
      </View>
      <ScrollView style={{ flex: 1, backgroundColor: "#fff", borderTopLeftRadius: 28, borderTopRightRadius: 28 }} contentContainerStyle={{ alignItems: "center", paddingHorizontal: 24, paddingTop: 34, paddingBottom: 32 }}>
        {sender ? <Avatar label={initials(sender.sender)} color={sender.avatarColor} size={84} /> : <View style={{ width: 84, height: 84, borderRadius: 42, backgroundColor: colors.softAccent, alignItems: "center", justifyContent: "center" }}><Ionicons name="person-outline" size={34} color={colors.accent} /></View>}
        <Text style={{ color: colors.ink, fontSize: 21, fontWeight: "800", marginTop: 16, textAlign: "center" }}>{sender?.sender ?? "Unknown sender"}</Text>
        <Text style={{ color: colors.muted, fontSize: 14, marginTop: 5, textAlign: "center" }}>{email || "No email address provided"}</Text>
        <View style={{ alignSelf: "stretch", marginTop: 30, borderRadius: 18, backgroundColor: colors.canvas, padding: 17 }}>
          <Text style={{ color: colors.muted, fontSize: 12, fontWeight: "700", textTransform: "uppercase", letterSpacing: 0.5 }}>Messages</Text>
          <Text style={{ color: colors.ink, fontSize: 18, fontWeight: "800", marginTop: 6 }}>{senderMessages.length}</Text>
        </View>
        {senderMessages.length > 0 && <View style={{ alignSelf: "stretch", marginTop: 26 }}>
          <Text style={{ color: colors.ink, fontSize: 16, fontWeight: "800", marginBottom: 8 }}>Recent mail</Text>
          {senderMessages.map((message) => (
            <Pressable key={message.id} onPress={() => router.push(`/message/${message.id}`)} style={{ minHeight: 68, borderBottomWidth: 1, borderBottomColor: colors.line, justifyContent: "center" }}>
              <Text numberOfLines={1} style={{ color: colors.ink, fontSize: 14, fontWeight: "700" }}>{message.subject}</Text>
              <Text numberOfLines={1} style={{ color: colors.muted, fontSize: 12, marginTop: 5 }}>{message.preview}</Text>
            </Pressable>
          ))}
        </View>}
      </ScrollView>
    </SafeAreaView>
  );
}
