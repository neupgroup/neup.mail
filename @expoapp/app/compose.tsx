import { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/src/ui";
import { useMail } from "@/src/mail-context";

// Provides a native compose form that can send through a configured API.
export default function ComposeScreen() {
  const params = useLocalSearchParams<{ to?: string; subject?: string; body?: string }>();
  const [to, setTo] = useState(params.to ?? "");
  const [subject, setSubject] = useState(params.subject ?? "");
  const [body, setBody] = useState(params.body ?? "");
  const [sending, setSending] = useState(false);
  const { send } = useMail();
  const sendMessage = async () => {
    if (!to.trim() || !subject.trim() || !body.trim()) { Alert.alert("Complete your email", "Add a recipient, subject, and message before sending."); return; }
    setSending(true);
    try { await send({ to: to.trim(), subject: subject.trim(), body: body.trim() }); Alert.alert("Email sent", "Your message has been sent.", [{ text: "Done", onPress: () => router.back() }]); }
    catch (error) { Alert.alert("Couldn't send", error instanceof Error ? error.message : "Please try again."); }
    finally { setSending(false); }
  };

  return <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }} edges={["top", "bottom"]}><KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}><View style={{ height: 62, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: colors.line, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}><Pressable accessibilityLabel="Close compose" onPress={() => router.back()}><Ionicons name="close" size={25} color={colors.ink} /></Pressable><Text style={{ color: colors.ink, fontWeight: "800", fontSize: 16 }}>New message</Text><Pressable accessibilityLabel="Send email" disabled={sending} onPress={sendMessage} style={{ width: 42, height: 42, borderRadius: 15, backgroundColor: colors.ink, alignItems: "center", justifyContent: "center", opacity: sending ? 0.6 : 1 }}><Ionicons name="send" size={17} color="#fff" /></Pressable></View><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingHorizontal: 24 }}><TextInput autoCapitalize="none" keyboardType="email-address" value={to} onChangeText={setTo} placeholder="To" placeholderTextColor={colors.muted} style={{ height: 55, color: colors.ink, borderBottomWidth: 1, borderBottomColor: colors.line }} /><TextInput value={subject} onChangeText={setSubject} placeholder="Subject" placeholderTextColor={colors.muted} style={{ height: 55, color: colors.ink, borderBottomWidth: 1, borderBottomColor: colors.line, fontWeight: "700" }} /><TextInput multiline value={body} onChangeText={setBody} placeholder="Write your message..." placeholderTextColor={colors.muted} textAlignVertical="top" style={{ minHeight: 280, paddingTop: 20, color: colors.ink, fontSize: 15, lineHeight: 24 }} /></ScrollView><View style={{ paddingHorizontal: 24, paddingVertical: 14, borderTopWidth: 1, borderTopColor: colors.line }}><Text style={{ fontSize: 12, color: colors.muted }}>Sending from kishor@neup.com</Text></View></KeyboardAvoidingView></SafeAreaView>;
}
