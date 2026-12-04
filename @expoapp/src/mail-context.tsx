import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { MailMessage, SendMessageInput } from "./mail-types";

const storageKey = "neup-mail.messages.v1";
const apiBaseUrl = (process.env.EXPO_PUBLIC_API_BASE_URL?.trim() || "https://neupgroup.com/mail").replace(/\/$/, "");
const avatarColors = ["#e8d9fa", "#d6e9df", "#f4dfd5", "#f8e8bf", "#d8e4fb"];
const fetchErrorMessage = "Unable to fetch emails, We're working on solving this. Please try again later.";
type MailContextValue = { messages: MailMessage[]; loading: boolean; error: string | null; refresh: () => Promise<void>; markRead: (id: string) => void; toggleStar: (id: string) => void; archive: (id: string) => void; deleteMessage: (id: string) => Promise<void>; send: (input: SendMessageInput) => Promise<void> };
const MailContext = createContext<MailContextValue | null>(null);

type ApiMail = {
  id: string;
  name: string;
  email: string;
  subject: string;
  text: string;
  body?: string;
  date: string;
  read: boolean;
  labels: string[];
  meta?: MailMessage["meta"];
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
    htmlBody: mail.body,
    date: mail.date,
    read: mail.read,
    starred: false,
    folder: "inbox",
    label: mail.labels[0],
    avatarColor: avatarColors[index % avatarColors.length],
    meta: mail.meta,
  };
}

// Loads cached messages and refreshes from the configured mail API.
export function MailProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<MailMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const persistMessages = useCallback(async (nextMessages: MailMessage[]) => {
    setMessages(nextMessages);
    await AsyncStorage.setItem(storageKey, JSON.stringify(nextMessages));
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${apiBaseUrl}/bridge/api.v1/mails`);
      if (!response.ok) throw new Error("Mail server could not load your inbox.");
      const payload: { status?: string; result?: ApiMail[]; error?: { description?: string } } = await response.json();
      if (!Array.isArray(payload.result)) throw new Error(payload.error?.description ?? "Mail server returned an invalid inbox response.");
      await persistMessages(payload.result.map(mapApiMail));
    } catch (cause) {
      setError(fetchErrorMessage);
      throw cause;
    } finally { setLoading(false); }
  }, [persistMessages]);

  useEffect(() => {
    let mounted = true;
    const loadMessages = async () => {
      const cached = await AsyncStorage.getItem(storageKey);
      if (cached && mounted) {
        const cachedMessages = JSON.parse(cached) as MailMessage[];
        const inboxMessages = cachedMessages.filter((message) => !message.id.startsWith("welcome-"));
        setMessages(inboxMessages);
        if (inboxMessages.length !== cachedMessages.length) {
          await AsyncStorage.setItem(storageKey, JSON.stringify(inboxMessages));
        }
      }
      try { await refresh(); } catch { /* Cached messages remain available offline. */ }
    };
    void loadMessages();
    return () => { mounted = false; };
  }, [refresh]);

  // markRead updates the local inbox and persists the read state through the mail API.
  const markRead = useCallback((id: string) => {
    const message = messages.find((item) => item.id === id);
    if (!message || message.read) return;

    void persistMessages(messages.map((item) => item.id === id ? { ...item, read: true } : item));
    void fetch(`${apiBaseUrl}/bridge/api.v1/emails/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ read: true }),
    }).then(async (response) => {
      if (!response.ok) {
        const payload = await response.json() as { error?: { description?: string } };
        throw new Error(payload.error?.description ?? "Email read status could not be saved.");
      }
    }).catch((cause) => {
      console.warn("Could not persist email read status:", cause);
    });
  }, [messages, persistMessages]);
  const toggleStar = useCallback((id: string) => { void persistMessages(messages.map((message) => message.id === id ? { ...message, starred: !message.starred } : message)); }, [messages, persistMessages]);
  const archive = useCallback((id: string) => { void persistMessages(messages.map((message) => message.id === id ? { ...message, folder: "archive" } : message)); }, [messages, persistMessages]);
  // deleteMessage removes a message from the database and the locally cached inbox.
  const deleteMessage = useCallback(async (id: string) => {
    const response = await fetch(`${apiBaseUrl}/bridge/api.v1/emails/${encodeURIComponent(id)}`, { method: "DELETE" });
    const payload = await response.json() as { error?: { description?: string } };
    if (!response.ok) throw new Error(payload.error?.description ?? "Email could not be deleted.");

    await persistMessages(messages.filter((message) => message.id !== id));
  }, [messages, persistMessages]);
  const send = useCallback(async (input: SendMessageInput) => {
    const response = await fetch(`${apiBaseUrl}/bridge/api.v1/mails`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(input) });
    const payload = await response.json() as { error?: { description?: string } };
    if (!response.ok) throw new Error(payload.error?.description ?? "Mail server could not send this message.");
    await refresh();
  }, [refresh]);

  const value = useMemo(() => ({ messages, loading, error, refresh, markRead, toggleStar, archive, deleteMessage, send }), [messages, loading, error, refresh, markRead, toggleStar, archive, deleteMessage, send]);
  return <MailContext.Provider value={value}>{children}</MailContext.Provider>;
}

// Reads mail actions and state from the nearest provider.
export function useMail() {
  const context = useContext(MailContext);
  if (!context) throw new Error("useMail must be used inside MailProvider.");
  return context;
}
