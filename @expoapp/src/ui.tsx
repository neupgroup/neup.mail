import { Text, View } from "react-native";

export const colors = { canvas: "#f2f4f8", ink: "#172235", muted: "#7c8799", line: "#edf0f4", accent: "#4f6df5", softAccent: "#eef0ff", gold: "#eba93a" };

// Renders a colored initial avatar shared by inbox and message views.
export function Avatar({ label, color, size = 44 }: { label: string; color: string; size?: number }) {
  return <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color, alignItems: "center", justifyContent: "center" }}><Text style={{ color: colors.ink, fontSize: size * 0.31, fontWeight: "800" }}>{label}</Text></View>;
}

// Creates a two-letter sender monogram.
export function initials(name: string) { return name.split(" ").slice(0, 2).map((part) => part[0]).join("").toUpperCase(); }

// Formats recent mail dates compactly for the inbox list.
export function formatMessageDate(date: string) {
  const value = new Date(date);
  const today = new Date();
  if (value.toDateString() === today.toDateString()) return value.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  if (Date.now() - value.getTime() < 6 * 24 * 60 * 60_000) return value.toLocaleDateString([], { weekday: "short" });
  return value.toLocaleDateString([], { month: "short", day: "numeric" });
}

// Formats the full message timestamp for the reader view.
export function formatFullDate(date: string) { return new Date(date).toLocaleDateString([], { month: "short", day: "numeric" }); }
