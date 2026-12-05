import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Alert, Pressable, ScrollView, Text, View, useWindowDimensions } from "react-native";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import RenderHtml from "@native-html/render";
import { Avatar, colors, formatFullDate, initials } from "@/src/ui";
import { useMail } from "@/src/mail-context";
import type { MailMessage } from "@/src/mail-types";

// Reads the first matching RFC message header without depending on field casing.
function getHeaderValue(message: MailMessage, name: string) {
  const entry = Object.entries(message.meta?.headers ?? {}).find(([headerName]) => headerName.toLowerCase() === name.toLowerCase());
  return entry?.[1][0];
}

// Gets the sending domain from the SMTP envelope or the message Return-Path.
function getMailedBy(message: MailMessage) {
  const address = message.meta?.smtpEnvelope?.from || message.meta?.returnPath || getHeaderValue(message, "Return-Path");
  return address?.match(/@([^>\s,]+)/)?.[1]?.toLowerCase();
}

// Displays a message and actions for starring, archiving, and replying.
export default function MessageScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { width } = useWindowDimensions();
  const { messages, markRead, toggleStar, archive, deleteMessage, summarize } = useMail();
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [summaryError, setSummaryError] = useState<string | null>(null);
  const message = messages.find((item) => item.id === id);
  useEffect(() => { if (message && !message.read) markRead(message.id); }, [markRead, message]);
  useFocusEffect(useCallback(() => {
    if (!message || message.summary) return;
    let active = true;
    setSummaryLoading(true);
    setSummaryError(null);
    void summarize(message.id).catch((error) => {
      if (active) setSummaryError(error instanceof Error ? error.message : "Email summary could not be generated.");
    }).finally(() => {
      if (active) setSummaryLoading(false);
    });
    return () => { active = false; };
  }, [message?.id, message?.summary]));
  // confirmDeleteMessage removes the selected message from the database after user confirmation.
  const confirmDeleteMessage = () => {
    if (!message) return;
    Alert.alert("Delete email?", "This email will be permanently deleted.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          void deleteMessage(message.id)
            .then(() => router.back())
            .catch((error) => Alert.alert("Couldn't delete email", error instanceof Error ? error.message : "Please try again."));
        },
      },
    ]);
  };
  if (!message) return <SafeAreaView style={{ flex: 1, backgroundColor: colors.canvas, alignItems: "center", justifyContent: "center" }}><Text>Message not found.</Text><Pressable onPress={() => router.back()}><Text style={{ color: colors.accent, marginTop: 12 }}>Go back</Text></Pressable></SafeAreaView>;
  const mailedBy = getMailedBy(message);
  const via = getHeaderValue(message, "X-Mailer") ?? getHeaderValue(message, "User-Agent");
  const isSummaryLoading = summaryLoading || (!message.summary && !summaryError);
  const summaryTone = message.spam?.likeliness === "low"
    ? { backgroundColor: "#fffbeb", borderColor: "#fcd34d", foregroundColor: "#a16207" }
    : message.spam?.likeliness === "mid"
      ? { backgroundColor: "#fff7ed", borderColor: "#fdba74", foregroundColor: "#c2410c" }
      : message.spam?.likeliness === "high"
        ? { backgroundColor: "#fef2f2", borderColor: "#fca5a5", foregroundColor: "#b91c1c" }
        : { backgroundColor: colors.canvas, borderColor: colors.line, foregroundColor: colors.accent };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.canvas }} edges={["top"]}>
      <View style={{ paddingHorizontal: 18, paddingVertical: 10, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <Pressable accessibilityLabel="Back to inbox" onPress={() => router.back()} style={{ padding: 8 }}><Ionicons name="arrow-back" size={22} color={colors.ink} /></Pressable>
        <View style={{ flexDirection: "row", gap: 18 }}><Pressable accessibilityLabel="Archive message" onPress={() => { archive(message.id); router.back(); }}><Ionicons name="archive-outline" size={21} color={colors.ink} /></Pressable><Pressable accessibilityLabel={message.starred ? "Unstar message" : "Star message"} onPress={() => toggleStar(message.id)}><Ionicons name={message.starred ? "star" : "star-outline"} size={21} color={message.starred ? colors.gold : colors.ink} /></Pressable><Pressable accessibilityLabel="Delete email" onPress={confirmDeleteMessage}><Ionicons name="trash-outline" size={21} color={colors.ink} /></Pressable></View>
      </View>
      <ScrollView style={{ flex: 1, backgroundColor: "#fff", borderTopLeftRadius: 26, borderTopRightRadius: 26 }} contentContainerStyle={{ padding: 24, paddingTop: 30 }}>
        <Text style={{ fontSize: 25, lineHeight: 32, letterSpacing: -0.5, fontWeight: "800", color: colors.ink, marginBottom: 22 }}>{message.subject}</Text>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 22 }}><Pressable accessibilityLabel={`View account for ${message.email}`} onPress={() => router.push({ pathname: "/account", params: { mail: message.email } })}><Avatar label={initials(message.sender)} color={message.avatarColor} size={46} /></Pressable><View style={{ flex: 1 }}><Text style={{ color: colors.ink, fontWeight: "800", fontSize: 14 }}>{message.sender}</Text><Text style={{ color: colors.muted, fontSize: 12, marginTop: 3 }}>{message.email}</Text></View><Text style={{ color: colors.muted, fontSize: 11 }}>{formatFullDate(message.date)}</Text></View>
        {(mailedBy || via) ? <View style={{ marginTop: -12, marginBottom: 18, marginLeft: 58, gap: 3 }}>
          {mailedBy ? <Text style={{ color: colors.muted, fontSize: 11 }}>Mailed by {mailedBy}</Text> : null}
          {via ? <Text numberOfLines={1} style={{ color: colors.muted, fontSize: 11 }}>Via {via}</Text> : null}
        </View> : null}
        {message.summary || isSummaryLoading || summaryError ? (
          <View accessibilityLabel="Email summary" accessibilityState={{ busy: isSummaryLoading }} style={{ marginBottom: 20, padding: 15, borderRadius: 14, backgroundColor: isSummaryLoading ? "#09090b" : summaryTone.backgroundColor, borderWidth: 1, borderColor: isSummaryLoading ? "#27272a" : summaryTone.borderColor }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 7, marginBottom: 7 }}>
              <Ionicons name={message.spam ? "warning-outline" : "sparkles-outline"} size={16} color={isSummaryLoading ? "#a1a1aa" : summaryTone.foregroundColor} />
              <Text style={{ color: isSummaryLoading ? "#e4e4e7" : colors.ink, fontSize: 13, fontWeight: "800" }}>Summary</Text>
              {summaryLoading ? <ActivityIndicator size="small" color={colors.accent} /> : null}
            </View>
            {isSummaryLoading ? (
              <View accessibilityLabel="Loading summary" style={{ gap: 9, paddingTop: 5 }}>
                <View style={{ height: 10, width: "100%", borderRadius: 6, backgroundColor: "#27272a" }} />
                <View style={{ height: 10, width: "92%", borderRadius: 6, backgroundColor: "#27272a" }} />
                <View style={{ height: 10, width: "68%", borderRadius: 6, backgroundColor: "#27272a" }} />
              </View>
            ) : message.spam ? <Text style={{ color: summaryTone.foregroundColor, fontSize: 11, fontWeight: "700", marginBottom: 5, textTransform: "capitalize" }}>{message.spam.likeliness} scam chances</Text> : null}
            {!isSummaryLoading && message.summary ? <Text style={{ color: colors.ink, fontSize: 13, lineHeight: 20 }}>{message.summary}</Text> : null}
            {!isSummaryLoading && summaryError ? <View><Text style={{ color: colors.muted, fontSize: 13, lineHeight: 20 }}>{summaryError}</Text>{summaryError.toLowerCase().includes("sign in") ? <Pressable onPress={() => router.push("/auth")} style={{ marginTop: 10 }}><Text style={{ color: colors.accent, fontSize: 13, fontWeight: "700" }}>Sign in</Text></Pressable> : null}</View> : null}
          </View>
        ) : null}
        {message.htmlBody ? (
          <View style={{ borderWidth: 1, borderColor: "rgba(66, 75, 92, 0.12)", borderRadius: 12, padding: 12 }}>
            <RenderHtml
              contentWidth={width - 74}
              source={{ html: message.htmlBody }}
              ignoredDomTags={["meta"]}
              baseStyle={{ color: "#424b5c", fontSize: 15, lineHeight: 25 }}
            />
          </View>
        ) : (
          <Text style={{ fontSize: 15, lineHeight: 25, color: "#424b5c" }}>{message.body}</Text>
        )}
        {message.label && <View style={{ alignSelf: "flex-start", marginTop: 26, backgroundColor: colors.softAccent, borderRadius: 9, paddingHorizontal: 11, paddingVertical: 6 }}><Text style={{ color: colors.accent, fontSize: 11, fontWeight: "700" }}>{message.label}</Text></View>}
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10, marginTop: 28 }}>
          <Pressable onPress={() => router.push({ pathname: "/compose", params: { to: message.email, subject: `Re: ${message.subject}` } })} style={{ minWidth: 132, height: 46, paddingHorizontal: 18, borderWidth: 1, borderColor: colors.line, borderRadius: 15, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 }}><Ionicons name="return-up-back-outline" size={18} color={colors.ink} /><Text style={{ color: colors.ink, fontWeight: "700" }}>Reply</Text></Pressable>
          <Pressable accessibilityLabel="Forward message" onPress={() => router.push({ pathname: "/compose", params: { subject: `Fwd: ${message.subject}`, body: `\n\n---------- Forwarded message ----------\n${message.body}` } })} style={{ width: 50, height: 46, borderWidth: 1, borderColor: colors.line, borderRadius: 15, alignItems: "center", justifyContent: "center" }}><Ionicons name="arrow-forward-outline" size={19} color={colors.ink} /></Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
