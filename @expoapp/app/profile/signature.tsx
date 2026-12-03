import { useEffect, useState } from "react";
import { Alert, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/src/ui";

const signatureKey = "neup-mail.signature.v1";

// Edits and saves the signature stored for this installation.
export default function ProfileSignatureScreen() {
  const [signature, setSignature] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => { void AsyncStorage.getItem(signatureKey).then((value) => setSignature(value ?? "Kishor Neupane\nkishor@neup.com")); }, []);

  const saveSignature = async () => {
    await AsyncStorage.setItem(signatureKey, signature.trim());
    setSaved(true);
    Alert.alert("Signature saved", "Your signature is saved on this device.");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.canvas }} edges={["top"]}>
      <View style={{ padding: 20, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}><View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}><Pressable accessibilityLabel="Back to profile" onPress={() => router.back()}><Ionicons name="arrow-back" size={22} color={colors.ink} /></Pressable><Text style={{ color: colors.ink, fontSize: 22, fontWeight: "800" }}>Email signature</Text></View><Pressable accessibilityLabel="Save signature" onPress={() => void saveSignature()}><Ionicons name="checkmark" size={24} color={colors.accent} /></Pressable></View>
      <ScrollView style={{ flex: 1, backgroundColor: "#fff", borderTopLeftRadius: 28, borderTopRightRadius: 28 }} contentContainerStyle={{ padding: 22 }}>
        <Text style={{ color: colors.muted, fontSize: 13, lineHeight: 20, marginBottom: 16 }}>Write the sign-off to use at the end of your emails. It is stored on this device.</Text>
        <TextInput multiline value={signature} onChangeText={(value) => { setSignature(value); setSaved(false); }} placeholder="Add your signature" placeholderTextColor={colors.muted} textAlignVertical="top" style={{ minHeight: 170, padding: 16, borderRadius: 16, backgroundColor: colors.canvas, color: colors.ink, fontSize: 15, lineHeight: 23 }} />
        <Pressable onPress={() => void saveSignature()} style={{ height: 50, borderRadius: 15, backgroundColor: colors.ink, alignItems: "center", justifyContent: "center", marginTop: 18 }}><Text style={{ color: "#fff", fontSize: 14, fontWeight: "700" }}>{saved ? "Saved" : "Save signature"}</Text></Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
