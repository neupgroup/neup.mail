import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { MailProvider } from "@/src/mail-context";

// Provides app-wide mail state and a consistent native navigation stack.
export default function RootLayout() {
  return (
    <MailProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, animation: "slide_from_right" }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="message/[id]" />
        <Stack.Screen name="compose" options={{ presentation: "modal", animation: "slide_from_bottom" }} />
      </Stack>
    </MailProvider>
  );
}
