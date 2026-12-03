import { useMemo, useState } from "react";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { Avatar, colors, formatMessageDate, initials } from "@/src/ui";
import { useMail } from "@/src/mail-context";

// Renders searchable mail results and opens a selected message.
export default function SearchScreen() {
  const { messages } = useMail();
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!normalizedQuery) return [];
    return messages.filter((message) => `${message.sender} ${message.email} ${message.subject} ${message.preview} ${message.body}`.toLowerCase().includes(normalizedQuery));
  }, [messages, normalizedQuery]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.canvas }} edges={["top"]}>
      <View style={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 18 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 14, marginBottom: 22 }}>
          <Pressable accessibilityLabel="Back to inbox" onPress={() => router.back()} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: "#fff", alignItems: "center", justifyContent: "center" }}>
            <Ionicons name="arrow-back" size={20} color={colors.ink} />
          </Pressable>
          <View>
            <Text style={{ color: colors.ink, fontSize: 22, fontWeight: "800", letterSpacing: -0.6 }}>Search mail</Text>
            <Text style={{ color: colors.muted, fontSize: 12, marginTop: 2 }}>Find messages across your mailbox</Text>
          </View>
        </View>
        <View style={{ height: 52, flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: "#fff", borderRadius: 16, paddingHorizontal: 15 }}>
          <Ionicons name="search" size={19} color={colors.muted} />
          <TextInput autoFocus value={query} onChangeText={setQuery} placeholder="Sender, subject, or keyword" placeholderTextColor={colors.muted} returnKeyType="search" clearButtonMode="while-editing" style={{ flex: 1, height: "100%", color: colors.ink, fontSize: 14 }} />
        </View>
      </View>
      <View style={{ flex: 1, backgroundColor: "#fff", borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingTop: 22 }}>
        <View style={{ paddingHorizontal: 22, flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <Text style={{ color: colors.ink, fontSize: 17, fontWeight: "800" }}>{normalizedQuery ? "Results" : "Search your mail"}</Text>
          {normalizedQuery ? <Text style={{ color: colors.muted, fontSize: 12 }}>{results.length} found</Text> : null}
        </View>
        {normalizedQuery ? (
          <FlatList data={results} keyExtractor={(item) => item.id} contentContainerStyle={{ paddingHorizontal: 18, paddingBottom: 30, flexGrow: 1 }} ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: colors.line, marginLeft: 64 }} />} renderItem={({ item }) => (
            <Pressable onPress={() => router.push(`/message/${item.id}`)} style={{ flexDirection: "row", alignItems: "center", paddingVertical: 15, gap: 12 }}>
              <Pressable accessibilityLabel={`View account for ${item.email}`} onPress={() => router.push({ pathname: "/account", params: { mail: item.email } })}>
                <Avatar label={initials(item.sender)} color={item.avatarColor} />
              </Pressable>
              <View style={{ flex: 1, minWidth: 0 }}>
                <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                  <Text numberOfLines={1} style={{ flex: 1, color: item.read ? colors.muted : colors.ink, fontSize: 14, fontWeight: item.read ? "500" : "800" }}>{item.sender}</Text>
                  <Text style={{ color: colors.muted, fontSize: 11, marginLeft: 8 }}>{formatMessageDate(item.date)}</Text>
                </View>
                <Text numberOfLines={1} style={{ color: colors.ink, fontSize: 13, fontWeight: "700", marginBottom: 4 }}>{item.subject}</Text>
                <Text numberOfLines={1} style={{ color: colors.muted, fontSize: 12 }}>{item.preview}</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#b9bec9" />
            </Pressable>
          )} ListEmptyComponent={<View style={{ alignItems: "center", paddingTop: 70, paddingHorizontal: 30 }}><Ionicons name="search-outline" size={38} color="#c1c7d2" /><Text style={{ color: colors.ink, fontWeight: "700", marginTop: 14 }}>No matching messages</Text><Text style={{ color: colors.muted, textAlign: "center", marginTop: 6 }}>Try another sender, subject, or keyword.</Text></View>} />
        ) : (
          <View style={{ alignItems: "center", paddingTop: 76, paddingHorizontal: 34 }}>
            <View style={{ width: 62, height: 62, borderRadius: 22, backgroundColor: colors.softAccent, alignItems: "center", justifyContent: "center" }}><Ionicons name="mail-open-outline" size={27} color={colors.accent} /></View>
            <Text style={{ color: colors.ink, fontSize: 15, fontWeight: "700", marginTop: 16 }}>Search all messages</Text>
            <Text style={{ color: colors.muted, textAlign: "center", fontSize: 13, lineHeight: 19, marginTop: 6 }}>Look through senders, email addresses, subjects, and message content.</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
