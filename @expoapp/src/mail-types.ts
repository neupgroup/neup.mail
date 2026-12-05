export type MailFolder = "inbox" | "sent" | "drafts" | "archive";

export type MailMessage = {
  id: string;
  sender: string;
  email: string;
  subject: string;
  preview: string;
  body: string;
  summary?: string | null;
  truthfulScore?: number | null;
  spamScore?: number | null;
  htmlBody?: string;
  date: string;
  read: boolean;
  starred: boolean;
  folder: MailFolder;
  label?: string;
  avatarColor: string;
  meta?: {
    returnPath?: string;
    smtpEnvelope?: { from?: string; to?: string[] };
    headers?: Record<string, string[]>;
  };
};

export type SendMessageInput = { to: string; subject: string; body: string };
