import { useMemo, useState } from "react";
import { FlatList, Pressable, RefreshControl, Text, View } from "react-native";
import { Link, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { Avatar, colors, formatMessageDate, initials } from "@/src/ui";
import { useMail } from "@/src/mail-context";

const folders = ["Inbox", "Starred", "Sent", "Drafts", "Archive"] as const;
type Folder = (typeof folders)[number];

// Renders inbox navigation, search, and the selected message list.
export default function InboxScreen() {
  const { messages, refresh, loading, error, toggleStar } = useMail();
  const [folder, setFolder] = useState<Folder>("Inbox");
  const filteredMessages = useMemo(() => messages.filter((message) => {
    const matchesFolder = folder === "Starred" ? message.starred : folder === "Sent" ? message.folder === "sent" : folder === "Drafts" ? message.folder === "drafts" : folder === "Archive" ? message.folder === "archive" : message.folder === "inbox";
    return matchesFolder;
  }), [folder, messages]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.canvas }} edges={["top"]}>
      <View style={{ paddingHorizontal: 22, paddingTop: 8, paddingBottom: 14 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 11 }}>
            <View style={{ width: 38, height: 38, borderRadius: 14, backgroundColor: colors.ink, alignItems: "center", justifyContent: "center" }}><Ionicons name="mail" size={19} color="#fff" /></View>
            <View><Text style={{ fontSize: 22, fontWeight: "800", color: colors.ink, letterSpacing: -0.7 }}>Mail</Text><Text style={{ color: colors.muted, fontSize: 12 }}>Good morning, Kishor</Text></View>
          </View>
          <View style={{ flexDirection: "row", gap: 9 }}>
            <Pressable accessibilityLabel="Search messages" onPress={() => router.push("/search")} style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: "#fff", alignItems: "center", justifyContent: "center" }}><Ionicons name="search" size={20} color={colors.ink} /></Pressable>
            <Pressable accessibilityLabel="Open profile" onPress={() => router.push("/profile")} style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: colors.softAccent, alignItems: "center", justifyContent: "center" }}><Text style={{ color: colors.accent, fontWeight: "800", fontSize: 13 }}>K</Text></Pressable>
          </View>
        </View>
        <View style={{ flexDirection: "row", gap: 9, paddingBottom: 4 }}>
          {folders.map((item) => <Pressable key={item} onPress={() => setFolder(item)} style={{ paddingHorizontal: 15, paddingVertical: 9, borderRadius: 20, backgroundColor: item === folder ? colors.ink : "#fff" }}><Text style={{ color: item === folder ? "#fff" : colors.muted, fontSize: 13, fontWeight: "700" }}>{item}</Text></Pressable>)}
        </View>
      </View>
      <View style={{ flex: 1, backgroundColor: "#fff", borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingTop: 23 }}>
        <View style={{ paddingHorizontal: 22, flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}><Text style={{ color: colors.ink, fontSize: 17, fontWeight: "800" }}>{folder}</Text><Text style={{ color: colors.muted, fontSize: 12 }}>{filteredMessages.length} messages</Text></View>
        <FlatList data={filteredMessages} keyExtractor={(item) => item.id} refreshControl={<RefreshControl refreshing={loading} onRefresh={refresh} tintColor={colors.accent} />} contentContainerStyle={{ paddingHorizontal: 18, paddingBottom: 110 }} ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: colors.line, marginLeft: 64 }} />} renderItem={({ item }) => (
          <Pressable onPress={() => router.push(`/message/${item.id}`)} style={{ flexDirection: "row", alignItems: "center", paddingVertical: 15, gap: 12 }}>
            <Pressable accessibilityLabel={`View account for ${item.email}`} onPress={() => router.push({ pathname: "/account", params: { mail: item.email } })}>
              <Avatar label={initials(item.sender)} color={item.avatarColor} />
            </Pressable>
            <View style={{ flex: 1, minWidth: 0 }}>
              <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}><Text numberOfLines={1} style={{ flex: 1, color: item.read ? colors.muted : colors.ink, fontSize: 14, fontWeight: item.read ? "500" : "800" }}>{item.sender}</Text><Text style={{ color: colors.muted, fontSize: 11, marginLeft: 8 }}>{formatMessageDate(item.date)}</Text></View>
              <Text numberOfLines={1} style={{ color: colors.ink, fontSize: 13, fontWeight: item.read ? "500" : "700", marginBottom: 4 }}>{item.subject}</Text>
              <Text numberOfLines={1} style={{ color: colors.muted, fontSize: 12 }}>{item.preview}</Text>
            </View>
            <Pressable accessibilityLabel={item.starred ? "Unstar message" : "Star message"} hitSlop={10} onPress={() => toggleStar(item.id)} style={{ padding: 4 }}><Ionicons name={item.starred ? "star" : "star-outline"} size={17} color={item.starred ? colors.gold : "#b9bec9"} /></Pressable>
          </Pressable>
        )} ListEmptyComponent={<View style={{ alignItems: "center", paddingTop: 70, paddingHorizontal: 30 }}><Ionicons name={error ? "cloud-offline-outline" : "file-tray-outline"} size={38} color="#c1c7d2" /><Text style={{ color: colors.ink, fontWeight: "700", marginTop: 14 }}>{error ? "Couldn’t connect to Neup Mail" : "Nothing here yet"}</Text><Text style={{ color: colors.muted, textAlign: "center", marginTop: 6 }}>{error ?? `Your ${folder.toLowerCase()} messages will show up here.`}</Text>{error ? <Pressable onPress={() => { void refresh().catch(() => undefined); }} style={{ marginTop: 16, paddingHorizontal: 18, paddingVertical: 10, borderRadius: 16, backgroundColor: colors.ink }}><Text style={{ color: "#fff", fontWeight: "700" }}>Try again</Text></Pressable> : null}</View>} />
      </View>
      <Link href="/compose" asChild><Pressable accessibilityLabel="Compose email" style={{ position: "absolute", right: 22, bottom: 28, height: 58, paddingHorizontal: 21, borderRadius: 20, backgroundColor: colors.ink, flexDirection: "row", alignItems: "center", gap: 10, shadowColor: colors.ink, shadowOpacity: 0.2, shadowRadius: 12, elevation: 6 }}><Ionicons name="create-outline" size={20} color="#fff" /><Text style={{ color: "#fff", fontSize: 14, fontWeight: "700" }}>Compose</Text></Pressable></Link>
    </SafeAreaView>
  );
}
