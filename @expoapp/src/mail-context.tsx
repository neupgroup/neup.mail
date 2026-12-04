import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { MailMessage, SendMessageInput } from "./mail-types";
import { sampleMessages } from "./sample-messages";

const storageKey = "neup-mail.messages.v1";
const apiBaseUrl = (process.env.EXPO_PUBLIC_API_BASE_URL?.trim() || "https://neupgroup.com/mail").replace(/\/$/, "");
const avatarColors = ["#e8d9fa", "#d6e9df", "#f4dfd5", "#f8e8bf", "#d8e4fb"];
type MailContextValue = { messages: MailMessage[]; loading: boolean; refresh: () => Promise<void>; markRead: (id: string) => void; toggleStar: (id: string) => void; archive: (id: string) => void; send: (input: SendMessageInput) => Promise<void> };
const MailContext = createContext<MailContextValue | null>(null);

type ApiMail = {
  id: string;
  name: string;
  email: string;
  subject: string;
  text: string;
  date: string;
  read: boolean;
  labels: string[];
};

// Converts the provider API message shape into the fields used by the mobile screens.
function mapApiMail(mail: ApiMail, index: number): MailMessage {
  return {
    id: mail.id,
    sender: mail.name,
    email: mail.email,
    subject: mail.subject,
    preview: mail.text.replace(/\s+/g, " ").trim().slice(0, 140),
    body: mail.text,
    date: mail.date,
    read: mail.read,
    starred: false,
    folder: "inbox",
    label: mail.labels[0],
    avatarColor: avatarColors[index % avatarColors.length],
  };
}

// Loads cached messages and refreshes from the configured mail API.
export function MailProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState(sampleMessages);
  const [loading, setLoading] = useState(false);

  const persistMessages = useCallback(async (nextMessages: MailMessage[]) => {
    setMessages(nextMessages);
    await AsyncStorage.setItem(storageKey, JSON.stringify(nextMessages));
  }, []);

  const refresh = useCallback(async () => {
    if (!apiBaseUrl) return;
    setLoading(true);
    try {
      const response = await fetch(`${apiBaseUrl}/bridge/api.v1/mails`);
      if (!response.ok) throw new Error("Mail server could not load your inbox.");
      const payload: { result?: ApiMail[] } = await response.json();
      if (Array.isArray(payload.result)) await persistMessages(payload.result.map(mapApiMail));
    } finally { setLoading(false); }
  }, [persistMessages]);

  useEffect(() => {
    let mounted = true;
    const loadMessages = async () => {
      const cached = await AsyncStorage.getItem(storageKey);
      if (cached && mounted) setMessages(JSON.parse(cached) as MailMessage[]);
      try { await refresh(); } catch { /* Cached messages remain available offline. */ }
    };
    void loadMessages();
    return () => { mounted = false; };
  }, [refresh]);

  const markRead = useCallback((id: string) => { void persistMessages(messages.map((message) => message.id === id ? { ...message, read: true } : message)); }, [messages, persistMessages]);
  const toggleStar = useCallback((id: string) => { void persistMessages(messages.map((message) => message.id === id ? { ...message, starred: !message.starred } : message)); }, [messages, persistMessages]);
  const archive = useCallback((id: string) => { void persistMessages(messages.map((message) => message.id === id ? { ...message, folder: "archive" } : message)); }, [messages, persistMessages]);
  const send = useCallback(async (input: SendMessageInput) => {
    const response = await fetch(`${apiBaseUrl}/bridge/api.v1/mails`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(input) });
    const payload = await response.json() as { error?: { description?: string } };
    if (!response.ok) throw new Error(payload.error?.description ?? "Mail server could not send this message.");
    await refresh();
  }, [refresh]);

  const value = useMemo(() => ({ messages, loading, refresh, markRead, toggleStar, archive, send }), [messages, loading, refresh, markRead, toggleStar, archive, send]);
  return <MailContext.Provider value={value}>{children}</MailContext.Provider>;
}

// Reads mail actions and state from the nearest provider.
export function useMail() {
  const context = useContext(MailContext);
  if (!context) throw new Error("useMail must be used inside MailProvider.");
  return context;
}
