import { useMemo, useRef, useState } from "react";
import { Animated, FlatList, Pressable, RefreshControl, Text, View } from "react-native";
import { Link, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { Avatar, colors, formatMessageDate, initials } from "@/src/ui";
import { MailHeader } from "@/src/mail-header";
import { useMail } from "@/src/mail-context";

const folders = ["Inbox", "Starred", "Sent", "Drafts", "Archive"] as const;
type Folder = (typeof folders)[number];

// Renders inbox navigation, search, and the selected message list.
export default function InboxScreen() {
  const { messages, refresh, loading, error, toggleStar } = useMail();
  const [folder, setFolder] = useState<Folder>("Inbox");
  const [foldersVisible, setFoldersVisible] = useState(true);
  const folderRowHeight = useRef(new Animated.Value(42)).current;
  const lastScrollOffset = useRef(0);
  const filteredMessages = useMemo(() => messages.filter((message) => {
    const matchesFolder = folder === "Starred" ? message.starred : folder === "Sent" ? message.folder === "sent" : folder === "Drafts" ? message.folder === "drafts" : folder === "Archive" ? message.folder === "archive" : message.folder === "inbox";
    return matchesFolder;
  }), [folder, messages]);

  // Animates the folder shortcuts away while reading and restores them on upward scroll.
  function updateFolderVisibility(offset: number) {
    const previousOffset = lastScrollOffset.current;
    lastScrollOffset.current = offset;
    if (offset <= 0) return;

    const scrollingDown = offset > previousOffset + 3;
    if (scrollingDown && foldersVisible) {
      setFoldersVisible(false);
      Animated.timing(folderRowHeight, { toValue: 0, duration: 220, useNativeDriver: false }).start();
    }
  }

  // Restores folder shortcuts when the list reaches the top after the user scrolls back.
  function revealFoldersAtTop() {
    if (lastScrollOffset.current > 0) return;
    lastScrollOffset.current = 0;
    setFoldersVisible(true);
    Animated.timing(folderRowHeight, { toValue: 42, duration: 220, useNativeDriver: false }).start();
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }} edges={["top"]}>
      <MailHeader onSearch={() => router.push("/search")} onProfile={() => router.push("/profile")} />
      <FlatList
        data={filteredMessages}
        keyExtractor={(item) => item.id}
        onScroll={(event) => updateFolderVisibility(event.nativeEvent.contentOffset.y)}
        onScrollToTop={revealFoldersAtTop}
        scrollEventThrottle={16}
        alwaysBounceVertical
        refreshControl={<RefreshControl refreshing={loading} onRefresh={() => { void refresh().catch(() => undefined); }} tintColor={colors.accent} />}
        style={{ flex: 1, backgroundColor: "#fff" }}
        contentContainerStyle={{ paddingHorizontal: 18, paddingBottom: 110, flexGrow: 1 }}
        ListHeaderComponent={<>
      <View style={{ paddingBottom: 14, backgroundColor: "#fff", zIndex: 0 }}>
        <View style={{ paddingHorizontal: 22, paddingTop: 14 }}>
        <Animated.View style={{ height: folderRowHeight, opacity: folderRowHeight.interpolate({ inputRange: [0, 42], outputRange: [0, 1] }), overflow: "hidden" }}>
        <View style={{ flexDirection: "row", gap: 9, paddingBottom: 4 }}>
          {folders.map((item) => <Pressable key={item} onPress={() => setFolder(item)} style={{ paddingHorizontal: 15, paddingVertical: 9, borderRadius: 20, backgroundColor: item === folder ? colors.ink : "#fff" }}><Text style={{ color: item === folder ? "#fff" : colors.muted, fontSize: 13, fontWeight: "700" }}>{item}</Text></Pressable>)}
        </View>
        </Animated.View>
        </View>
      </View>
      <View style={{ paddingTop: 23, backgroundColor: "#fff" }}>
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
