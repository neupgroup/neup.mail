import { useMemo, useRef, useState } from "react";
import { Animated, FlatList, Image, Pressable, RefreshControl, Text, View } from "react-native";
import { Link, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { Avatar, colors, formatMessageDate, initials } from "@/src/ui";
import { useMail } from "@/src/mail-context";
import { Button } from "@neup/components/ui/button";
import { HeaderFloating, HeaderStatic } from "@neup/components/ui/header";

const folders = ["Inbox", "Starred", "Sent", "Drafts", "Archive"] as const;
type Folder = (typeof folders)[number];

// Renders the selected title and inbox actions for a header state.
function InboxHeaderContents({ title }: { title: string }) {
  return (
    <View style={{ minHeight: 68, paddingHorizontal: 20, paddingVertical: 10, backgroundColor: "#fff", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 9 }}>
        <Image source={require("../@base/images/icon.png")} style={{ width: 38, height: 38, borderRadius: 10 }} resizeMode="contain" />
        <Text style={{ color: colors.ink, fontSize: 19, fontWeight: "700" }}>{title}</Text>
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 9 }}>
        <Pressable accessibilityLabel="Search messages" onPress={() => router.push("/search")} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: colors.canvas, alignItems: "center", justifyContent: "center" }}>
          <Ionicons name="search" size={19} color={colors.ink} />
        </Pressable>
        <Pressable accessibilityLabel="Open profile" onPress={() => router.push("/profile")} style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: colors.softAccent, alignItems: "center", justifyContent: "center" }}>
          <Text style={{ color: colors.accent, fontWeight: "800", fontSize: 13 }}>K</Text>
        </Pressable>
      </View>
    </View>
  );
}

// Renders inbox navigation, search, and the selected message list.
export default function InboxScreen() {
  const { messages, refresh, loading, error, toggleStar } = useMail();
  const [folder, setFolder] = useState<Folder>("Inbox");
  const [staticHeaderHeight, setStaticHeaderHeight] = useState(0);
  const scrollY = useRef(new Animated.Value(0)).current;
  const filteredMessages = useMemo(() => messages.filter((message) => {
    const matchesFolder = folder === "Starred" ? message.starred : folder === "Sent" ? message.folder === "sent" : folder === "Drafts" ? message.folder === "drafts" : folder === "Archive" ? message.folder === "archive" : message.folder === "inbox";
    return matchesFolder;
  }), [folder, messages]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }} edges={["top"]}>
      <HeaderFloating scrollY={scrollY} headerHeight={staticHeaderHeight} style={{ paddingHorizontal: 0 }}>
        <InboxHeaderContents title="Neup Mail" />
      </HeaderFloating>
      <FlatList
        data={filteredMessages}
        keyExtractor={(item) => item.id}
        scrollEventThrottle={16}
        onScroll={(event) => scrollY.setValue(event.nativeEvent.contentOffset.y)}
        alwaysBounceVertical
        refreshControl={<RefreshControl refreshing={loading} onRefresh={() => { void refresh().catch(() => undefined); }} tintColor={colors.accent} />}
        style={{ flex: 1, backgroundColor: "#fff" }}
        contentContainerStyle={{ paddingHorizontal: 18, paddingBottom: 110, flexGrow: 1 }}
        ListHeaderComponent={<>
          <HeaderStatic onHeightChange={setStaticHeaderHeight} style={{ marginHorizontal: -18, paddingTop: 20, paddingHorizontal: 0, paddingBottom: 14 }}>
            <InboxHeaderContents title="Hello Kishor" />
          </HeaderStatic>
          <View style={{ paddingBottom: 6, paddingTop: 6, backgroundColor: "#fff" }}>
            <View style={{ flexDirection: "row", gap: 9 }}>
              {folders.map((item) => <Button key={item} onPress={() => setFolder(item)} variant={item === folder ? "solid" : "outlined"} size="sm" style={{ borderRadius: 20, borderColor: item === folder ? colors.ink : colors.line, backgroundColor: item === folder ? colors.ink : "#fff" }}><Text style={{ color: item === folder ? "#fff" : colors.muted, fontSize: 13, fontWeight: "700" }}>{item}</Text></Button>)}
            </View>
          </View>
          <View style={{ paddingTop: 9, backgroundColor: "#fff" }}>
            {error ? <View accessibilityRole="alert" style={{ marginBottom: 10, padding: 14, borderRadius: 16, backgroundColor: "#fff", flexDirection: "row", alignItems: "center", gap: 11 }}><Ionicons name="cloud-offline-outline" size={20} color="#c94f43" /><Text style={{ flex: 1, color: colors.ink, fontSize: 12, lineHeight: 18 }}>{error}</Text></View> : null}
          </View>
        </>}
        ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: colors.line, marginLeft: 64 }} />}
        renderItem={({ item }) => (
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
        )}
        ListEmptyComponent={<View style={{ alignItems: "center", paddingTop: 70, paddingHorizontal: 30 }}><Ionicons name="file-tray-outline" size={38} color="#c1c7d2" /><Text style={{ color: colors.ink, fontWeight: "700", marginTop: 14 }}>Nothing here yet</Text><Text style={{ color: colors.muted, textAlign: "center", marginTop: 6 }}>Your {folder.toLowerCase()} messages will show up here.</Text></View>}
      />
      <Link href="/compose" asChild><Pressable accessibilityLabel="Compose email" style={{ position: "absolute", right: 22, bottom: 28, height: 58, paddingHorizontal: 21, borderRadius: 20, backgroundColor: colors.ink, flexDirection: "row", alignItems: "center", gap: 10, shadowColor: colors.ink, shadowOpacity: 0.2, shadowRadius: 12, elevation: 6 }}><Ionicons name="create-outline" size={20} color="#fff" /><Text style={{ color: "#fff", fontSize: 14, fontWeight: "700" }}>Compose</Text></Pressable></Link>
    </SafeAreaView>
  );
}
