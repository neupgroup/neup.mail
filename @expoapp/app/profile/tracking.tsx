import { useEffect, useState } from "react";
import { Pressable, ScrollView, Switch, Text, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/src/ui";

const trackingKey = "neup-mail.tracking.v1";

// Manages locally saved message open-tracking preferences.
export default function ProfileTrackingScreen() {
  const [enabled, setEnabled] = useState(false);
  const [trackerNotice, setTrackerNotice] = useState(false);

  useEffect(() => {
    void AsyncStorage.getItem(trackingKey).then((value) => {
      if (value) {
        const settings = JSON.parse(value) as { enabled?: boolean; trackerNotice?: boolean };
        setEnabled(Boolean(settings.enabled));
        setTrackerNotice(Boolean(settings.trackerNotice));
      }
    });
  }, []);

  const saveSettings = (nextEnabled: boolean, nextNotice: boolean) => {
    setEnabled(nextEnabled);
    setTrackerNotice(nextNotice);
    void AsyncStorage.setItem(trackingKey, JSON.stringify({ enabled: nextEnabled, trackerNotice: nextNotice }));
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.canvas }} edges={["top"]}>
      <View style={{ padding: 20, flexDirection: "row", alignItems: "center", gap: 14 }}><Pressable accessibilityLabel="Back to profile" onPress={() => router.back()}><Ionicons name="arrow-back" size={22} color={colors.ink} /></Pressable><Text style={{ color: colors.ink, fontSize: 22, fontWeight: "800" }}>Email tracking</Text></View>
      <ScrollView style={{ flex: 1, backgroundColor: "#fff", borderTopLeftRadius: 28, borderTopRightRadius: 28 }} contentContainerStyle={{ padding: 22 }}>
        <Text style={{ color: colors.muted, fontSize: 13, lineHeight: 20, marginBottom: 18 }}>Choose whether to add open tracking to emails you send. These preferences are saved on this device; tracking insertion is not connected yet.</Text>
        <View style={{ minHeight: 76, flexDirection: "row", alignItems: "center", gap: 12, borderBottomWidth: 1, borderBottomColor: colors.line }}><View style={{ flex: 1 }}><Text style={{ color: colors.ink, fontSize: 14, fontWeight: "700" }}>Track email opens</Text><Text style={{ color: colors.muted, fontSize: 12, marginTop: 4 }}>Add a tracker to outgoing emails</Text></View><Switch value={enabled} onValueChange={(value) => saveSettings(value, trackerNotice)} trackColor={{ true: colors.accent }} /></View>
        <View style={{ minHeight: 76, flexDirection: "row", alignItems: "center", gap: 12, borderBottomWidth: 1, borderBottomColor: colors.line, opacity: enabled ? 1 : 0.5 }}><View style={{ flex: 1 }}><Text style={{ color: colors.ink, fontSize: 14, fontWeight: "700" }}>Notify me when opened</Text><Text style={{ color: colors.muted, fontSize: 12, marginTop: 4 }}>Show an alert when a recipient views mail</Text></View><Switch disabled={!enabled} value={trackerNotice} onValueChange={(value) => saveSettings(enabled, value)} trackColor={{ true: colors.accent }} /></View>
        <View style={{ marginTop: 20, padding: 16, borderRadius: 16, backgroundColor: colors.canvas, flexDirection: "row", gap: 11 }}><Ionicons name="information-circle-outline" size={20} color={colors.accent} /><Text style={{ flex: 1, color: colors.muted, fontSize: 12, lineHeight: 19 }}>Open tracking typically uses a remote image and can be blocked by mail apps. Follow applicable privacy rules and tell recipients when tracking is used.</Text></View>
      </ScrollView>
    </SafeAreaView>
  );
}
