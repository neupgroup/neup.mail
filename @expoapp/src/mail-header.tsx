import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/src/ui";

type MailHeaderProps = {
  onSearch: () => void;
  onProfile: () => void;
};

// Renders the app identity and actions in the compact native header style used by Neup Estate.
export function MailHeader({ onSearch, onProfile }: MailHeaderProps) {
  return (
    <View style={{ minHeight: 68, paddingHorizontal: 20, paddingVertical: 10, backgroundColor: "#fff", flexDirection: "row", alignItems: "center", justifyContent: "space-between", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 5, elevation: 2, zIndex: 1 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 9 }}>
        <View style={{ width: 38, height: 38, borderRadius: 12, backgroundColor: colors.ink, alignItems: "center", justifyContent: "center" }}>
          <Ionicons name="mail" size={19} color="#fff" />
        </View>
        <Text style={{ color: colors.ink, fontSize: 19, fontWeight: "700" }}>Mail</Text>
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 9 }}>
        <Pressable accessibilityLabel="Search messages" onPress={onSearch} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: colors.canvas, alignItems: "center", justifyContent: "center" }}>
          <Ionicons name="search" size={19} color={colors.ink} />
        </Pressable>
        <Pressable accessibilityLabel="Open profile" onPress={onProfile} style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: colors.softAccent, alignItems: "center", justifyContent: "center" }}>
          <Text style={{ color: colors.accent, fontWeight: "800", fontSize: 13 }}>K</Text>
        </Pressable>
      </View>
    </View>
  );
}
